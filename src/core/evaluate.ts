/** Spin evaluation: line wins, scatter wins and whole rounds with free spins. */

import type { Rng } from "./rng.js";
import type { GameDefinition, LineWin, RoundResult, SpinResult, SymbolId } from "./types.js";

/** Hard stop so a mis-tuned game can never loop forever in free spins. */
const MAX_FREE_SPINS_PER_ROUND = 500;

export interface LinePay {
    symbol: SymbolId;
    count: number;
    pay: number;
}

/**
 * Best pay for one line of symbols, read left to right.
 *
 * Wilds substitute for everything except the scatter. A line that starts with
 * wilds is paid as the better of "wilds on their own" and "wilds standing in
 * for the first ordinary symbol".
 */
export function linePay(symbols: readonly SymbolId[], game: GameDefinition): LinePay | null {
    const { wild, scatter, paytable } = game;

    let wildRun = 0;
    while (wildRun < symbols.length && symbols[wildRun] === wild) wildRun++;

    let best: LinePay | null = null;
    const wildPay = paytable[wild]?.[wildRun] ?? 0;
    if (wildPay > 0) best = { symbol: wild, count: wildRun, pay: wildPay };

    const target = symbols[wildRun];
    if (target !== undefined && target !== scatter) {
        let count = wildRun;
        while (count < symbols.length && (symbols[count] === target || symbols[count] === wild)) count++;
        const pay = paytable[target]?.[count] ?? 0;
        if (pay > 0 && (best === null || pay > best.pay)) best = { symbol: target, count, pay };
    }
    return best;
}

/** The visible window for a set of reel stops. */
export function gridAt(game: GameDefinition, stops: readonly number[]): SymbolId[][] {
    return game.reels.map((strip, reel) => {
        const column: SymbolId[] = [];
        for (let row = 0; row < game.rows; row++) {
            column.push(strip[(stops[reel] + row) % strip.length]);
        }
        return column;
    });
}

/** Evaluate a finished grid. `multiplier` is the free-spin win multiplier. */
export function evaluateGrid(
    game: GameDefinition,
    stops: readonly number[],
    grid: SymbolId[][],
    multiplier = 1,
): SpinResult {
    const lineWins: LineWin[] = [];
    let linesTotal = 0;
    game.paylines.forEach((rows, line) => {
        const win = linePay(rows.map((row, reel) => grid[reel][row]), game);
        if (win) {
            lineWins.push({ line, ...win });
            linesTotal += win.pay;
        }
    });

    let scatterCount = 0;
    for (const column of grid) for (const symbol of column) if (symbol === game.scatter) scatterCount++;

    // Scatter pays are quoted against the total bet, i.e. line bet x lines.
    const scatterPay = (game.scatterPays[scatterCount] ?? 0) * game.paylines.length * multiplier;
    const freeSpinsWon = scatterCount >= game.freeSpins.triggerCount ? game.freeSpins.spins : 0;

    return {
        stops: [...stops],
        grid,
        lineWins,
        scatterCount,
        scatterPay,
        totalPay: linesTotal * multiplier + scatterPay,
        freeSpinsWon,
    };
}

export function spin(game: GameDefinition, rng: Rng, multiplier = 1): SpinResult {
    const stops = game.reels.map((strip) => rng.int(strip.length));
    return evaluateGrid(game, stops, gridAt(game, stops), multiplier);
}

/** One paid spin plus any free spins it leads to, settled in full. */
export function playRound(game: GameDefinition, rng: Rng): RoundResult {
    const base = spin(game, rng);
    const freeSpins: SpinResult[] = [];
    let remaining = base.freeSpinsWon;
    let totalPay = base.totalPay;

    while (remaining > 0 && freeSpins.length < MAX_FREE_SPINS_PER_ROUND) {
        remaining--;
        const result = spin(game, rng, game.freeSpins.multiplier);
        remaining += result.freeSpinsWon;
        totalPay += result.totalPay;
        freeSpins.push(result);
    }
    return { base, freeSpins, totalPay };
}
