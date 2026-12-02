/** Shared types for game definitions and round results. */

export type SymbolId = string;

export interface FreeSpinRules {
    /** Scatters needed anywhere on screen to trigger (and retrigger). */
    triggerCount: number;
    /** Free spins awarded per trigger. */
    spins: number;
    /** Multiplier applied to every win during free spins. */
    multiplier: number;
}

export interface GameDefinition {
    id: string;
    name: string;
    /** Visible rows per reel. */
    rows: number;
    /** One strip per reel, read top to bottom, wrapping at the end. */
    reels: SymbolId[][];
    /** Each payline gives the row index used on every reel. */
    paylines: number[][];
    /** Line pays in multiples of the line bet, indexed by matching count. */
    paytable: Record<SymbolId, number[]>;
    wild: SymbolId;
    scatter: SymbolId;
    /** Scatter pays in multiples of the TOTAL bet, indexed by scatter count. */
    scatterPays: number[];
    freeSpins: FreeSpinRules;
}

export interface LineWin {
    line: number;
    symbol: SymbolId;
    count: number;
    /** In multiples of the line bet, before any free-spin multiplier. */
    pay: number;
}

export interface SpinResult {
    /** Reel stop positions (index of the top visible symbol on each strip). */
    stops: number[];
    /** grid[reel][row] */
    grid: SymbolId[][];
    lineWins: LineWin[];
    scatterCount: number;
    /** All pays below are in multiples of the line bet, multiplier applied. */
    scatterPay: number;
    totalPay: number;
    freeSpinsWon: number;
}

export interface RoundResult {
    base: SpinResult;
    freeSpins: SpinResult[];
    /** Whole round, in multiples of the line bet. */
    totalPay: number;
}
