/**
 * Coral Fortune: an original 5x3, 20-line game.
 *
 * The pearl is wild on the middle three reels. Three or more shells anywhere
 * pay and award 10 free spins at double pay, and can retrigger.
 */

import { buildStrip } from "../core/strips.js";
import type { GameDefinition, SymbolId } from "../core/types.js";

const WILD = "PEARL";
const SCATTER = "SHELL";
const ROWS = 3;

/** How many of each symbol sit on each reel's strip. */
const REEL_COUNTS: Record<SymbolId, number>[] = [
    { SHELL: 2, TRIDENT: 3, DOLPHIN: 4, TURTLE: 5, A: 6, K: 6, Q: 6, J: 6, TEN: 6 },
    { PEARL: 2, SHELL: 2, TRIDENT: 3, DOLPHIN: 4, TURTLE: 5, A: 6, K: 6, Q: 6, J: 6, TEN: 6 },
    { PEARL: 2, SHELL: 2, TRIDENT: 3, DOLPHIN: 4, TURTLE: 5, A: 6, K: 6, Q: 6, J: 6, TEN: 6 },
    { PEARL: 2, SHELL: 2, TRIDENT: 3, DOLPHIN: 4, TURTLE: 5, A: 6, K: 6, Q: 6, J: 6, TEN: 6 },
    { SHELL: 2, TRIDENT: 3, DOLPHIN: 4, TURTLE: 5, A: 6, K: 6, Q: 6, J: 6, TEN: 6 },
];

export const coralFortune: GameDefinition = {
    id: "coral-fortune",
    name: "Coral Fortune",
    rows: ROWS,
    reels: REEL_COUNTS.map((counts, reel) => buildStrip(counts, SCATTER, ROWS, 1000 + reel)),
    paylines: [
        [1, 1, 1, 1, 1], [0, 0, 0, 0, 0], [2, 2, 2, 2, 2], [0, 1, 2, 1, 0], [2, 1, 0, 1, 2],
        [0, 0, 1, 0, 0], [2, 2, 1, 2, 2], [1, 0, 0, 0, 1], [1, 2, 2, 2, 1], [1, 0, 1, 0, 1],
        [1, 2, 1, 2, 1], [0, 1, 0, 1, 0], [2, 1, 2, 1, 2], [1, 1, 0, 1, 1], [1, 1, 2, 1, 1],
        [0, 1, 1, 1, 0], [2, 1, 1, 1, 2], [0, 0, 2, 0, 0], [2, 2, 0, 2, 2], [0, 2, 0, 2, 0],
    ],
    //                 count: 0  1  2   3    4    5
    paytable: {
        TRIDENT: [0, 0, 5, 40, 150, 1000],
        DOLPHIN: [0, 0, 3, 30, 100, 500],
        TURTLE: [0, 0, 0, 20, 75, 300],
        A: [0, 0, 0, 10, 40, 150],
        K: [0, 0, 0, 10, 40, 150],
        Q: [0, 0, 0, 10, 30, 100],
        J: [0, 0, 0, 10, 30, 100],
        TEN: [0, 0, 0, 6, 20, 100],
    },
    wild: WILD,
    scatter: SCATTER,
    scatterPays: [0, 0, 0, 2, 10, 50],
    freeSpins: { triggerCount: 3, spins: 10, multiplier: 2 },
};
