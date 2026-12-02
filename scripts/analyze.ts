/** Prints the maths for every game: exact RTP, a simulation, and jackpots. */

import { exactReport, simulate } from "../src/core/analysis.js";
import { ProgressiveController } from "../src/core/progressive.js";
import { seededRng } from "../src/core/rng.js";
import { DEFAULT_DENOMS_CENTS } from "../src/core/wallet.js";
import { coralFortune } from "../src/games/coralFortune.js";

const pct = (x: number): string => `${(x * 100).toFixed(3)}%`;
const rounds = Number(process.argv[2] ?? 2_000_000);
const jackpots = new ProgressiveController(DEFAULT_DENOMS_CENTS).expectedReturn();

for (const game of [coralFortune]) {
    const exact = exactReport(game);
    const sim = simulate(game, seededRng(20261202), rounds);
    console.log(`\n${game.name} (strip lengths ${game.reels.map((r) => r.length).join(", ")})`);
    console.log(`  exact: lines ${pct(exact.lineReturn)}, scatter ${pct(exact.scatterReturn)}, free spins ${pct(exact.freeSpinReturn)}`);
    console.log(`  exact RTP ${pct(exact.rtp)}; free spins trigger 1 in ${(1 / exact.triggerChance).toFixed(1)} spins`);
    console.log(`  simulated RTP ${pct(sim.rtp)} +/- ${pct(sim.rtpMargin)} over ${sim.rounds.toLocaleString()} rounds`);
    console.log(`  hit frequency ${pct(sim.hitFrequency)}, volatility ${sim.volatility.toFixed(2)}x bet, max win ${sim.maxWin.toFixed(0)}x bet`);
    console.log(`  jackpots add ${pct(jackpots)}; total ${pct(exact.rtp + jackpots)}`);
}
