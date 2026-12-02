/**
 * Random number sources.
 *
 * Live play uses the platform's cryptographic generator. Simulation and tests
 * use a seeded generator so that a run can be reproduced exactly.
 */

const UINT32_RANGE = 0x1_0000_0000;

export interface Rng {
    /** A uniformly distributed integer in [0, 2^32). */
    nextUint32(): number;
    /** A uniformly distributed integer in [0, n), with no modulo bias. */
    int(n: number): number;
}

function unbiasedInt(next: () => number, n: number): number {
    if (!Number.isInteger(n) || n <= 0 || n > UINT32_RANGE) {
        throw new Error(`Rng.int requires an integer in [1, 2^32], got ${n}`);
    }
    // Reject the top sliver of the range so every residue is equally likely.
    const limit = UINT32_RANGE - (UINT32_RANGE % n);
    for (;;) {
        const x = next();
        if (x < limit) return x % n;
    }
}

/** Deterministic generator (sfc32, seeded through splitmix32). */
export function seededRng(seed: number): Rng {
    let s = seed >>> 0;
    const splitmix = (): number => {
        s = (s + 0x9e3779b9) >>> 0;
        let z = s;
        z = Math.imul(z ^ (z >>> 16), 0x85ebca6b);
        z = Math.imul(z ^ (z >>> 13), 0xc2b2ae35);
        return (z ^ (z >>> 16)) >>> 0;
    };
    let a = splitmix();
    let b = splitmix();
    let c = splitmix();
    let d = 1;
    const nextUint32 = (): number => {
        const t = (((a + b) >>> 0) + d) >>> 0;
        d = (d + 1) >>> 0;
        a = b ^ (b >>> 9);
        b = (c + (c << 3)) >>> 0;
        c = ((c << 21) | (c >>> 11)) >>> 0;
        c = (c + t) >>> 0;
        return t;
    };
    for (let i = 0; i < 12; i++) nextUint32();
    return { nextUint32, int: (n) => unbiasedInt(nextUint32, n) };
}

/** Non-deterministic generator for live play. */
export function cryptoRng(): Rng {
    const buffer = new Uint32Array(256);
    let index = buffer.length;
    const nextUint32 = (): number => {
        if (index >= buffer.length) {
            globalThis.crypto.getRandomValues(buffer);
            index = 0;
        }
        return buffer[index++];
    };
    return { nextUint32, int: (n) => unbiasedInt(nextUint32, n) };
}
