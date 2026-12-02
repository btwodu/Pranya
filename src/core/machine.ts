/** Ties a game to the shared credit meter and the shared progressives. */

import { playRound } from "./evaluate.js";
import type { ProgressiveAward, ProgressiveController } from "./progressive.js";
import type { Rng } from "./rng.js";
import type { GameDefinition, RoundResult } from "./types.js";
import type { Wallet } from "./wallet.js";

export interface SpinOutcome {
    denomCents: number;
    lineBetCredits: number;
    totalBetCredits: number;
    round: RoundResult;
    /** Win from the reels, in credits at the denomination played. */
    winCredits: number;
    jackpot: ProgressiveAward | null;
    balanceCents: number;
}

export class SlotMachine {
    constructor(
        readonly game: GameDefinition,
        private readonly wallet: Wallet,
        private readonly progressives: ProgressiveController,
        private readonly rng: Rng,
        /** Largest allowed bet multiplier (credits per line). */
        readonly maxLineBet = 10,
    ) {}

    totalBetCredits(lineBetCredits: number): number {
        return lineBetCredits * this.game.paylines.length;
    }

    canSpin(lineBetCredits: number): boolean {
        return this.validLineBet(lineBetCredits) && this.wallet.canAfford(this.totalBetCredits(lineBetCredits));
    }

    /** Play one paid round: take the bet, settle reels and jackpots, pay wins. */
    spin(lineBetCredits: number): SpinOutcome {
        if (!this.validLineBet(lineBetCredits)) {
            throw new Error(`Line bet must be a whole number from 1 to ${this.maxLineBet}.`);
        }
        const totalBetCredits = this.totalBetCredits(lineBetCredits);
        const denomCents = this.wallet.denomCents;
        this.wallet.wager(totalBetCredits);

        const jackpot = this.progressives.onWager(denomCents, totalBetCredits, this.rng);
        const round = playRound(this.game, this.rng);
        const winCredits = round.totalPay * lineBetCredits;

        this.wallet.payCredits(winCredits);
        if (jackpot) this.wallet.payCents(jackpot.amountCents);

        return {
            denomCents,
            lineBetCredits,
            totalBetCredits,
            round,
            winCredits,
            jackpot,
            balanceCents: this.wallet.balanceCents,
        };
    }

    private validLineBet(lineBetCredits: number): boolean {
        return Number.isInteger(lineBetCredits) && lineBetCredits >= 1 && lineBetCredits <= this.maxLineBet;
    }
}
