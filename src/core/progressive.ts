/**
 * Multi-level progressive jackpots with a separate set of meters per
 * denomination.
 *
 * Every wager feeds each level of its own denomination's meters. Each level
 * can then hit on that spin with a chance proportional to the credits
 * wagered, so a bigger bet buys a proportionally bigger chance and the
 * jackpots are fair across bet sizes. One controller is shared by every game
 * on the machine, so the meters grow whichever game is being played.
 *
 * Meters are kept as integers in units of 1/10,000 of a cent, which makes
 * contributions exact at any denomination and rate.
 */

import type { Rng } from "./rng.js";

const UNITS_PER_CENT = 10_000;

export interface ProgressiveLevel {
    id: string;
    name: string;
    /** Reset value, in credits of the denomination being played. */
    seedCredits: number;
    /** Share of every wager added to the meter, in parts per 10,000. */
    contributionPer10k: number;
    /** Average credits wagered between hits (chance per credit is 1 in this). */
    oddsPerCredit: number;
}

export const DEFAULT_LEVELS: readonly ProgressiveLevel[] = [
    { id: "grand", name: "Grand", seedCredits: 500_000, contributionPer10k: 20, oddsPerCredit: 500_000_000 },
    { id: "major", name: "Major", seedCredits: 25_000, contributionPer10k: 30, oddsPerCredit: 10_000_000 },
    { id: "minor", name: "Minor", seedCredits: 2_500, contributionPer10k: 50, oddsPerCredit: 500_000 },
    { id: "mini", name: "Mini", seedCredits: 500, contributionPer10k: 50, oddsPerCredit: 50_000 },
];

export interface ProgressiveAward {
    levelId: string;
    levelName: string;
    denomCents: number;
    amountCents: number;
}

/** Saved meters: denomination (cents) -> level id -> units. */
export type ProgressiveState = Record<string, Record<string, number>>;

export class ProgressiveController {
    private readonly meters = new Map<number, Map<string, number>>();

    constructor(
        private readonly denoms: readonly number[],
        /** Checked in order, so list the largest jackpot first. */
        private readonly levels: readonly ProgressiveLevel[] = DEFAULT_LEVELS,
    ) {
        for (const level of levels) {
            const ok =
                Number.isInteger(level.seedCredits) && level.seedCredits >= 0 &&
                Number.isInteger(level.contributionPer10k) && level.contributionPer10k >= 0 &&
                Number.isInteger(level.oddsPerCredit) && level.oddsPerCredit > 0 &&
                level.oddsPerCredit <= 0x1_0000_0000;
            if (!ok) throw new Error(`Invalid progressive level "${level.id}".`);
        }
        for (const denom of denoms) {
            const row = new Map<string, number>();
            for (const level of levels) row.set(level.id, this.seedUnits(level, denom));
            this.meters.set(denom, row);
        }
    }

    /** Current meter values for one denomination, in whole cents. */
    getMeters(denomCents: number): { id: string; name: string; cents: number }[] {
        const row = this.row(denomCents);
        return this.levels.map((level) => ({
            id: level.id,
            name: level.name,
            cents: Math.floor(row.get(level.id)! / UNITS_PER_CENT),
        }));
    }

    /**
     * Record a wager: feed the meters, then roll for a hit. At most one level
     * is awarded per spin. The caller credits the returned amount.
     */
    onWager(denomCents: number, betCredits: number, rng: Rng): ProgressiveAward | null {
        if (!Number.isInteger(betCredits) || betCredits <= 0) {
            throw new Error(`Bet must be a positive whole number of credits, got ${betCredits}.`);
        }
        const row = this.row(denomCents);
        const betCents = betCredits * denomCents;
        for (const level of this.levels) {
            row.set(level.id, row.get(level.id)! + betCents * level.contributionPer10k);
        }
        for (const level of this.levels) {
            if (rng.int(level.oddsPerCredit) < betCredits) {
                const units = row.get(level.id)!;
                const amountCents = Math.floor(units / UNITS_PER_CENT);
                // Any fraction of a cent stays behind on the reseeded meter.
                row.set(level.id, this.seedUnits(level, denomCents) + (units % UNITS_PER_CENT));
                return { levelId: level.id, levelName: level.name, denomCents, amountCents };
            }
        }
        return null;
    }

    /**
     * Long-run share of wagers returned through the jackpots (0.03 = 3%).
     * Each level returns its contribution rate plus the cost of reseeding.
     */
    expectedReturn(): number {
        let total = 0;
        for (const level of this.levels) {
            total += level.contributionPer10k / 10_000 + level.seedCredits / level.oddsPerCredit;
        }
        return total;
    }

    serialize(): ProgressiveState {
        const state: ProgressiveState = {};
        for (const [denom, row] of this.meters) state[String(denom)] = Object.fromEntries(row);
        return state;
    }

    /** Load saved meters. Unknown entries are ignored; bad values are rejected. */
    restore(state: ProgressiveState): void {
        for (const [denom, row] of this.meters) {
            const saved = state[String(denom)];
            if (!saved) continue;
            for (const level of this.levels) {
                const units = saved[level.id];
                if (units === undefined) continue;
                if (!Number.isSafeInteger(units) || units < this.seedUnits(level, denom)) {
                    throw new Error(`Saved meter for ${level.id} at denomination ${denom} is invalid.`);
                }
                row.set(level.id, units);
            }
        }
    }

    private seedUnits(level: ProgressiveLevel, denomCents: number): number {
        return level.seedCredits * denomCents * UNITS_PER_CENT;
    }

    private row(denomCents: number): Map<string, number> {
        const row = this.meters.get(denomCents);
        if (!row) throw new Error(`No progressive meters for denomination ${denomCents}.`);
        return row;
    }
}
