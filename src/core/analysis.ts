/**
 * Game maths: exact return-to-player from the reel strips, and a Monte Carlo
 * simulator to cross-check it and measure volatility.
 */

import { linePay, playRound } from "./evaluate.js";
import type { Rng } from "./rng.js";
import type { GameDefinition, SymbolId } from "./types.js";

export interface ExactReport {
    /** Return from line wins on a paid spin, as a share of the bet. */
    lineReturn: number;
    /** Return from scatter pays on a paid spin. */
    scatterReturn: number;
    /** Chance that a spin triggers free spins. */
    triggerChance: number;
    /** Average free spins played per paid spin, retriggers included. */
    freeSpinsPerPaidSpin: number;
    /** Return from free spins, as a share of the bet. */
    freeSpinReturn: number;
    /** Whole-round return to player, jackpots excluded. */
    rtp: number;
}

/** Chance of each symbol appearing in any one cell of a reel. */
function symbolChances(strip: readonly SymbolId[]): Map<SymbolId, number> {
    const chances = new Map<SymbolId, number>();
    for (const symbol of strip) chances.set(symbol, (chances.get(symbol) ?? 0) + 1 / strip.length);
    return chances;
}

/** Chance of seeing 0, 1, 2... scatters in one reel's visible window. */
function scatterWindowChances(game: GameDefinition, strip: readonly SymbolId[]): number[] {
    const chances = new Array<number>(game.rows + 1).fill(0);
    for (let stop = 0; stop < strip.length; stop++) {
        let count = 0;
        for (let row = 0; row < game.rows; row++) {
            if (strip[(stop + row) % strip.length] === game.scatter) count++;
        }
        chances[count] += 1 / strip.length;
    }
    return chances;
}

/**
 * Exact RTP. Every payline uses one cell per reel, so its expected pay depends
 * only on how often each symbol appears on each strip; scatters are counted
 * from the real windows. Assumes the free-spin award is the same for any
 * triggering count, which is how GameDefinition expresses it.
 */
export function exactReport(game: GameDefinition): ExactReport {
    const perReel = game.reels.map((strip) => [...symbolChances(strip).entries()]);

    let lineReturn = 0;
    const line: SymbolId[] = [];
    const walk = (reel: number, chance: number): void => {
        if (reel === perReel.length) {
            const win = linePay(line, game);
            if (win) lineReturn += chance * win.pay;
            return;
        }
        for (const [symbol, p] of perReel[reel]) {
            line[reel] = symbol;
            walk(reel + 1, chance * p);
        }
    };
    walk(0, 1);

    // Distribution of the total scatter count across all reels.
    let totals = [1];
    for (const strip of game.reels) {
        const reelChances = scatterWindowChances(game, strip);
        const next = new Array<number>(totals.length + reelChances.length - 1).fill(0);
        totals.forEach((p, i) => reelChances.forEach((q, j) => (next[i + j] += p * q)));
        totals = next;
    }
    let scatterReturn = 0;
    let triggerChance = 0;
    totals.forEach((p, count) => {
        scatterReturn += p * (game.scatterPays[count] ?? 0);
        if (count >= game.freeSpins.triggerCount) triggerChance += p;
    });

    const spinReturn = lineReturn + scatterReturn;
    const growth = triggerChance * game.freeSpins.spins;
    if (growth >= 1) throw new Error("Free spins retrigger too often: the feature never ends.");
    const freeSpinsPerPaidSpin = growth / (1 - growth);
    const freeSpinReturn = freeSpinsPerPaidSpin * game.freeSpins.multiplier * spinReturn;

    return {
        lineReturn,
        scatterReturn,
        triggerChance,
        freeSpinsPerPaidSpin,
        freeSpinReturn,
        rtp: spinReturn + freeSpinReturn,
    };
}

export interface SimulationReport {
    rounds: number;
    rtp: number;
    /** Half-width of the 95% confidence interval on rtp. */
    rtpMargin: number;
    /** Share of paid spins that return anything. */
    hitFrequency: number;
    /** Standard deviation of the round return, in multiples of the bet. */
    volatility: number;
    triggerFrequency: number;
    /** Largest single round, in multiples of the bet. */
    maxWin: number;
}

export function simulate(game: GameDefinition, rng: Rng, rounds: number): SimulationReport {
    const lines = game.paylines.length;
    let sum = 0;
    let sumSquares = 0;
    let hits = 0;
    let triggers = 0;
    let maxWin = 0;
    for (let i = 0; i < rounds; i++) {
        const round = playRound(game, rng);
        const x = round.totalPay / lines;
        sum += x;
        sumSquares += x * x;
        if (x > 0) hits++;
        if (round.base.freeSpinsWon > 0) triggers++;
        if (x > maxWin) maxWin = x;
    }
    const rtp = sum / rounds;
    const volatility = Math.sqrt(Math.max(0, sumSquares / rounds - rtp * rtp));
    return {
        rounds,
        rtp,
        rtpMargin: (1.96 * volatility) / Math.sqrt(rounds),
        hitFrequency: hits / rounds,
        volatility,
        triggerFrequency: triggers / rounds,
        maxWin,
    };
}
