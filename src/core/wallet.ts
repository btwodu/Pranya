/**
 * The play-money credit meter.
 *
 * Nothing here represents real value: a buy-in is a number the player picks,
 * and "cashing out" simply clears the meter. The balance is held in whole
 * cents so that changing denomination never loses or invents play money.
 */

/** Denominations offered by default, in cents per credit. */
export const DEFAULT_DENOMS_CENTS: readonly number[] = [1, 5, 25, 100];

export class Wallet {
    private balance = 0;
    private denom: number;

    constructor(
        private readonly denoms: readonly number[] = DEFAULT_DENOMS_CENTS,
        initialDenomCents: number = denoms[0],
    ) {
        if (denoms.length === 0 || denoms.some((d) => !Number.isInteger(d) || d <= 0)) {
            throw new Error("Denominations must be positive whole numbers of cents.");
        }
        this.assertDenom(initialDenomCents);
        this.denom = initialDenomCents;
    }

    get balanceCents(): number {
        return this.balance;
    }

    get denomCents(): number {
        return this.denom;
    }

    get availableDenoms(): readonly number[] {
        return this.denoms;
    }

    /** Whole credits playable at the current denomination. */
    get credits(): number {
        return Math.floor(this.balance / this.denom);
    }

    /** Cents left over that are too small to make a credit at this denomination. */
    get residualCents(): number {
        return this.balance % this.denom;
    }

    /** Load simulated play money chosen by the player. */
    buyIn(amountCents: number): void {
        this.assertAmount(amountCents);
        this.balance += amountCents;
    }

    setDenom(denomCents: number): void {
        this.assertDenom(denomCents);
        this.denom = denomCents;
    }

    canAfford(credits: number): boolean {
        return Number.isInteger(credits) && credits > 0 && credits <= this.credits;
    }

    /** Take a wager. Returns the amount taken, in cents. */
    wager(credits: number): number {
        if (!this.canAfford(credits)) {
            throw new Error(`Cannot wager ${credits} credits with ${this.credits} available.`);
        }
        const cents = credits * this.denom;
        this.balance -= cents;
        return cents;
    }

    /** Add a win expressed in credits at the current denomination. */
    payCredits(credits: number): number {
        return this.payCents(credits * this.denom);
    }

    payCents(cents: number): number {
        if (!Number.isInteger(cents) || cents < 0) {
            throw new Error(`Win must be a non-negative whole number of cents, got ${cents}.`);
        }
        this.balance += cents;
        return cents;
    }

    /** Clear the meter. Nothing is paid out; returns what was shown. */
    cashOut(): number {
        const shown = this.balance;
        this.balance = 0;
        return shown;
    }

    private assertDenom(denomCents: number): void {
        if (!this.denoms.includes(denomCents)) {
            throw new Error(`Denomination ${denomCents} is not offered.`);
        }
    }

    private assertAmount(cents: number): void {
        if (!Number.isInteger(cents) || cents <= 0) {
            throw new Error(`Amount must be a positive whole number of cents, got ${cents}.`);
        }
    }
}
