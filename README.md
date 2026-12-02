# Pranya

A home amusement multi-game slot machine. Play money only: the player picks a
simulated buy-in, nothing of value goes in or comes out, and "cash out" just
clears the meter.

## Status

Phase 1 (engine, no graphics) is in place:

- `src/core/rng.ts`: cryptographic generator for play, seeded generator for tests and simulation.
- `src/core/evaluate.ts`: paylines, wilds, scatters and free spins.
- `src/core/wallet.ts`: play-money meter with selectable buy-in and denomination (1c, 5c, 25c, $1).
- `src/core/progressive.ts`: Mini / Minor / Major / Grand jackpots with separate meters per denomination, shared by every game.
- `src/core/machine.ts`: one paid spin from bet to settled balance.
- `src/core/analysis.ts`: exact return-to-player and a Monte Carlo simulator.
- `src/games/coralFortune.ts`: the first game, 5x3 with 20 lines.

## Commands

    npm install
    npm test            # unit tests
    npm run typecheck
    npm run analyze     # prints each game's maths; optional round count argument

## Research

Background research on existing software, hardware and Florida law is in
`reports/` with the supporting notes in `research_notes/`.
