/** Builds a reel strip from symbol counts, the same way every time. */

import { seededRng } from "./rng.js";
import type { SymbolId } from "./types.js";

/**
 * Shuffle the ordinary symbols with a fixed seed, then drop the scatters in at
 * even spacing so that no window can ever show two on one reel.
 */
export function buildStrip(
    counts: Record<SymbolId, number>,
    scatter: SymbolId,
    rows: number,
    seed: number,
): SymbolId[] {
    const ordinary: SymbolId[] = [];
    for (const [symbol, count] of Object.entries(counts)) {
        if (symbol === scatter) continue;
        for (let i = 0; i < count; i++) ordinary.push(symbol);
    }
    const rng = seededRng(seed);
    for (let i = ordinary.length - 1; i > 0; i--) {
        const j = rng.int(i + 1);
        [ordinary[i], ordinary[j]] = [ordinary[j], ordinary[i]];
    }

    const scatters = counts[scatter] ?? 0;
    if (scatters === 0) return ordinary;
    const length = ordinary.length + scatters;
    if (Math.floor(length / scatters) < rows) {
        throw new Error("Too many scatters to keep them out of the same window.");
    }
    const scatterAt = new Set<number>();
    for (let i = 0; i < scatters; i++) scatterAt.add(Math.floor((i * length) / scatters));

    const strip: SymbolId[] = [];
    let next = 0;
    for (let position = 0; position < length; position++) {
        strip.push(scatterAt.has(position) ? scatter : ordinary[next++]);
    }
    return strip;
}
