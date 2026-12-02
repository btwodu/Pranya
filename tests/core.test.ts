import { describe, expect, it } from "vitest";
import { exactReport, simulate } from "../src/core/analysis.js";
import { evaluateGrid, linePay, playRound } from "../src/core/evaluate.js";
import { SlotMachine } from "../src/core/machine.js";
import { ProgressiveController, type ProgressiveLevel } from "../src/core/progressive.js";
import { seededRng, type Rng } from "../src/core/rng.js";
import { DEFAULT_DENOMS_CENTS, Wallet } from "../src/core/wallet.js";
import { coralFortune as game } from "../src/games/coralFortune.js";

/** A generator that never triggers anything rolled as "int(n) < small". */
const neverHits: Rng = { nextUint32: () => 0xffffffff, int: (n) => n - 1 };
/** A generator that always triggers. */
const alwaysHits: Rng = { nextUint32: () => 0, int: () => 0 };

describe("rng", () => {
    it("is reproducible from a seed and stays in range", () => {
        const a = seededRng(42);
        const b = seededRng(42);
        for (let i = 0; i < 1000; i++) {
            const x = a.int(37);
            expect(x).toBe(b.int(37));
            expect(x).toBeGreaterThanOrEqual(0);
            expect(x).toBeLessThan(37);
        }
    });

    it("spreads values evenly", () => {
        const rng = seededRng(7);
        const counts = new Array<number>(10).fill(0);
        for (let i = 0; i < 100_000; i++) counts[rng.int(10)]++;
        for (const c of counts) expect(Math.abs(c - 10_000)).toBeLessThan(500);
    });
});

describe("line evaluation", () => {
    it("pays left to right and stops at the first break", () => {
        expect(linePay(["A", "A", "A", "K", "A"], game)).toEqual({ symbol: "A", count: 3, pay: 10 });
        expect(linePay(["K", "A", "A", "A", "A"], game)).toBeNull();
    });

    it("lets wilds substitute but not for the scatter", () => {
        expect(linePay(["A", "PEARL", "PEARL", "A", "TEN"], game)).toEqual({ symbol: "A", count: 4, pay: 40 });
        expect(linePay(["TRIDENT", "PEARL", "SHELL", "TRIDENT", "TRIDENT"], game)).toEqual({
            symbol: "TRIDENT",
            count: 2,
            pay: 5,
        });
    });

    it("pays two of a kind only for the top symbols", () => {
        expect(linePay(["DOLPHIN", "DOLPHIN", "A", "A", "A"], game)?.pay).toBe(3);
        expect(linePay(["A", "A", "K", "K", "K"], game)).toBeNull();
    });

    it("pays scatters anywhere against the total bet and awards free spins", () => {
        const grid = [
            ["SHELL", "A", "K"],
            ["Q", "J", "TEN"],
            ["A", "SHELL", "K"],
            ["TEN", "Q", "J"],
            ["K", "A", "SHELL"],
        ];
        const result = evaluateGrid(game, [0, 0, 0, 0, 0], grid);
        expect(result.scatterCount).toBe(3);
        expect(result.scatterPay).toBe(2 * game.paylines.length);
        expect(result.freeSpinsWon).toBe(10);
        expect(evaluateGrid(game, [0, 0, 0, 0, 0], grid, 2).scatterPay).toBe(4 * game.paylines.length);
    });

    it("never shows two scatters on one reel", () => {
        for (const strip of game.reels) {
            for (let stop = 0; stop < strip.length; stop++) {
                let seen = 0;
                for (let row = 0; row < game.rows; row++) {
                    if (strip[(stop + row) % strip.length] === game.scatter) seen++;
                }
                expect(seen).toBeLessThanOrEqual(1);
            }
        }
    });

    it("settles a round as the sum of its spins", () => {
        const rng = seededRng(99);
        for (let i = 0; i < 5000; i++) {
            const round = playRound(game, rng);
            const sum = round.base.totalPay + round.freeSpins.reduce((t, s) => t + s.totalPay, 0);
            expect(round.totalPay).toBe(sum);
        }
    });
});

describe("game maths", () => {
    it("has the designed return to player", () => {
        const exact = exactReport(game);
        expect(exact.rtp).toBeGreaterThan(0.92);
        expect(exact.rtp).toBeLessThan(0.93);
    });

    it("agrees between exact calculation and simulation", () => {
        const exact = exactReport(game);
        const sim = simulate(game, seededRng(2026), 400_000);
        expect(Math.abs(sim.rtp - exact.rtp)).toBeLessThan(3 * sim.rtpMargin);
        expect(Math.abs(sim.triggerFrequency - exact.triggerChance)).toBeLessThan(0.002);
    });
});

describe("wallet", () => {
    it("converts a buy-in to credits by denomination without losing play money", () => {
        const wallet = new Wallet();
        wallet.buyIn(10_000); // $100
        expect(wallet.credits).toBe(10_000);
        wallet.setDenom(25);
        expect(wallet.credits).toBe(400);
        wallet.wager(3);
        wallet.payCents(7);
        expect(wallet.balanceCents).toBe(10_000 - 75 + 7);
        expect(wallet.residualCents).toBe((10_000 - 75 + 7) % 25);
        wallet.setDenom(1);
        expect(wallet.credits).toBe(9932);
    });

    it("refuses bets it cannot cover and denominations it does not offer", () => {
        const wallet = new Wallet(DEFAULT_DENOMS_CENTS, 100);
        wallet.buyIn(250);
        expect(wallet.canAfford(2)).toBe(true);
        expect(wallet.canAfford(3)).toBe(false);
        expect(() => wallet.wager(3)).toThrow();
        expect(() => wallet.setDenom(10)).toThrow();
        expect(() => wallet.buyIn(0)).toThrow();
    });

    it("clears the meter on cash out", () => {
        const wallet = new Wallet();
        wallet.buyIn(2000);
        expect(wallet.cashOut()).toBe(2000);
        expect(wallet.balanceCents).toBe(0);
    });
});

describe("progressives", () => {
    it("start at the seed, scaled by denomination", () => {
        const jackpots = new ProgressiveController(DEFAULT_DENOMS_CENTS);
        const penny = Object.fromEntries(jackpots.getMeters(1).map((m) => [m.id, m.cents]));
        const dollar = Object.fromEntries(jackpots.getMeters(100).map((m) => [m.id, m.cents]));
        expect(penny).toEqual({ grand: 500_000, major: 25_000, minor: 2_500, mini: 500 });
        expect(dollar.grand).toBe(penny.grand * 100);
    });

    it("feed only the denomination being played, exactly", () => {
        const jackpots = new ProgressiveController(DEFAULT_DENOMS_CENTS);
        for (let i = 0; i < 1000; i++) jackpots.onWager(5, 200, neverHits);
        // 1000 spins x 200 credits x 5 cents = $10,000 wagered; Mini takes 0.5%.
        const mini = jackpots.getMeters(5).find((m) => m.id === "mini")!;
        expect(mini.cents).toBe(500 * 5 + 5_000);
        expect(jackpots.getMeters(1).find((m) => m.id === "mini")!.cents).toBe(500);
        expect(jackpots.getMeters(25).find((m) => m.id === "mini")!.cents).toBe(500 * 25);
    });

    it("award the meter, reseed it, and pay one level per spin", () => {
        const jackpots = new ProgressiveController(DEFAULT_DENOMS_CENTS);
        jackpots.onWager(1, 100, neverHits);
        const before = jackpots.getMeters(1).find((m) => m.id === "grand")!.cents;
        const award = jackpots.onWager(1, 100, alwaysHits)!;
        expect(award.levelId).toBe("grand");
        expect(award.amountCents).toBeGreaterThanOrEqual(before);
        expect(jackpots.getMeters(1).find((m) => m.id === "grand")!.cents).toBe(500_000);
        // The other levels were fed but not paid.
        expect(jackpots.getMeters(1).find((m) => m.id === "mini")!.cents).toBe(501);
    });

    it("save and restore their meters", () => {
        const a = new ProgressiveController(DEFAULT_DENOMS_CENTS);
        for (let i = 0; i < 500; i++) a.onWager(25, 60, neverHits);
        const b = new ProgressiveController(DEFAULT_DENOMS_CENTS);
        b.restore(JSON.parse(JSON.stringify(a.serialize())));
        expect(b.getMeters(25)).toEqual(a.getMeters(25));
        expect(() => b.restore({ "25": { mini: 1 } })).toThrow();
    });

    it("return what the formula predicts over a long run", () => {
        const levels: ProgressiveLevel[] = [
            { id: "big", name: "Big", seedCredits: 1_000, contributionPer10k: 100, oddsPerCredit: 100_000 },
            { id: "small", name: "Small", seedCredits: 100, contributionPer10k: 100, oddsPerCredit: 5_000 },
        ];
        const jackpots = new ProgressiveController([1], levels);
        const rng = seededRng(555);
        const bet = 100;
        const spins = 2_000_000;
        let paid = 0;
        for (let i = 0; i < spins; i++) paid += jackpots.onWager(1, bet, rng)?.amountCents ?? 0;
        const actual = paid / (spins * bet);
        expect(jackpots.expectedReturn()).toBeCloseTo(0.05, 10);
        expect(Math.abs(actual - jackpots.expectedReturn())).toBeLessThan(0.004);
    });
});

describe("machine", () => {
    it("keeps the meter consistent with bets, wins and jackpots", () => {
        const wallet = new Wallet();
        const jackpots = new ProgressiveController(DEFAULT_DENOMS_CENTS);
        const machine = new SlotMachine(game, wallet, jackpots, seededRng(1234));
        wallet.buyIn(1_000_000);
        wallet.setDenom(5);
        let expected = wallet.balanceCents;
        for (let i = 0; i < 2000 && machine.canSpin(2); i++) {
            const outcome = machine.spin(2);
            expect(outcome.totalBetCredits).toBe(40);
            expected += (outcome.winCredits - outcome.totalBetCredits) * 5 + (outcome.jackpot?.amountCents ?? 0);
            expect(outcome.balanceCents).toBe(expected);
        }
    });

    it("refuses invalid bets and bets the meter cannot cover", () => {
        const wallet = new Wallet();
        const machine = new SlotMachine(game, wallet, new ProgressiveController(DEFAULT_DENOMS_CENTS), seededRng(1));
        expect(machine.canSpin(1)).toBe(false);
        expect(() => machine.spin(1)).toThrow();
        wallet.buyIn(100);
        expect(machine.canSpin(5)).toBe(true);
        expect(machine.canSpin(6)).toBe(false);
        expect(() => machine.spin(11)).toThrow();
        expect(() => machine.spin(0)).toThrow();
    });
});
