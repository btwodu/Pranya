# Must-hit-by (mystery) progressives and other meter-based slot plays

**Read this first: source quality.** In this session only `wizardofodds.com` could be opened. The two Wizard of Odds pages were read in full and everything attributed to them is quoted or transcribed from the page text. Every other source (Wizard of Vegas forum, Know Your Slots, Flip The Switch, APslot, EdgeTilt, Run the Slots, Wikipedia, GLI) was seen **only as a search-engine summary**, not as the opened page. Those items are marked **[snippet]**. Treat them as leads to verify, not as confirmed quotations. No Reddit thread surfaced in any search. Items labelled **Derivation** are my own algebra, not from a source.

---

## 1. How must-hit-by jackpots work

### Takeaway
A hidden hit point is drawn at each reset between the reset value and the posted ceiling; a share of play feeds the meter, and the jackpot pays on the bet that carries the meter across the hidden point. The standard model (and the Wizard of Odds maths) assumes a uniform draw, which is reported true for all makers except AGS.

### Cited Findings
- General rules, verbatim: "The jackpot starts at a defined minimum amount. A point at which the jackpot will hit is randomly chosen on a uniform distribution between the starting value and maximum possible jackpot. A certain percentage of money bet, known as the 'meter rise,' will be directed towards the jackpot. When the meter crosses the predestined win point the player will be awarded the jackpot." — [Wizard of Odds, Must-Hit-By Progressives (page dated Aug 03, 2026)](https://wizardofodds.com/games/slots/mystery-jackpot/)
- Uniform assumption and its exception: "This page assumes that a jackpot is equally likely to trigger anywhere between the starting value and must-hit-by maximum. This seems to be true for all makers except AGS." — [Wizard of Odds](https://wizardofodds.com/games/slots/mystery-jackpot/)
- Ainsworth example parameters (Red Rock, games played May 9, 2013): Minor starts $20, must hit by $50, rise 0.45% of bet; Major starts $350, must hit by $400, rise 0.20% of bet. "Other Ainsworth games may have different criteria." — [Wizard of Odds, Ainsworth page (dated Nov 26, 2026)](https://wizardofodds.com/games/slots/mystery-jackpot-ainsworth/)
- WMS example: two jackpots; "The meter rises by the amount won, not the amount bet." Minor starts $25, must hit by $50; Major starts $200, must hit by $500; measured rise "0.00582 times money won" for each meter. — [Wizard of Odds](https://wizardofodds.com/games/slots/mystery-jackpot/)
- [snippet] The hidden trigger value is set right after the previous jackpot is won, and the jackpot pays on the wager that brings the meter to or past it. The operator funds each jackpot's reset amount from the house edge of the main game. — [Wikipedia, Progressive jackpot](https://en.wikipedia.org/wiki/Progressive_jackpot)
- [snippet] GLI-19 wording: "The hidden trigger amount shall be set randomly upon each jackpot reset and shall remain unknown at all times." Reselection is allowed only if the new value lies between the current payoff and the ceiling. This is the interactive-gaming standard, not a Nevada rule. — [GLI-19 v3.0 PDF](https://gaminglabs.com/wp-content/uploads/2024/06/GLI-19-Interactive-Gaming-Systems-v3.0.pdf)
- [snippet] Most MHB meters increment on bet; some increment on win. Designs differ by manufacturer, including "an unweighted or weighted selection" of the target. — [Flip The Switch](https://fliptheswitch.com/must-hit-by-progressives-how-they-work/)
- [snippet] Larger bets are "proportionally rewarded because they can increment the meter faster"; the feature is not limited to max bettors. — [Know Your Slots, Must Hit By Progressives: An Overview](https://www.knowyourslots.com/must-hit-by-progressives-an-overview/)
- [snippet] Reported denomination scaling on Ainsworth: on $1 machines, Major starts $9,000 and hits by $10,000; Minor starts $350 and hits by $500 (forum report, not a spec). — [Wizard of Vegas thread 28186](https://wizardofvegas.com/forum/gambling/slots/28186-must-hit-by-progressive-question/)
- [snippet] A blog post titled "A 'must hit by' progressive fails to hit" exists (2014); content not seen. — [Vegas off the Strip](http://vegasoffthestrip.blogspot.com/2014/12/a-must-hit-by-progressive-fails-to-hit.html)

### Inferences
- With a bet-based meter the probability that a bet of size b triggers the jackpot is (r × b) / (ceiling − current meter) under the uniform model, so chance of winning is proportional to bet. Bet size changes speed and variance, not the percentage edge. (Derivation.)
- Win-based meters (WMS G+ Deluxe) do not move on dead spins, so the fixed-coin-in arithmetic below does not apply directly; Wizard of Odds publishes separate tables for those.
- On a linked bank every player's coin-in moves the same meter, so your share of the jackpot chance equals your share of the bank's coin-in while you play. On a stand-alone machine you own all of it.

### Gaps
- No primary regulatory text (Nevada technical standards, GLI-11/GLI-12) was opened. A Nevada Gaming Control Board PDF titled "must hit by" exists at `prod.gaming.nv.gov` and could not be opened; it is probably the best primary description.
- No source seen states a universal minimum bet to qualify. Check each game's help screen.
- Reset-value funding rate ("hidden meter"/reserve) per manufacturer was not found.

---

## 2. Break-even formulas and published tables

### Takeaway
Wizard of Odds publishes two closed-form break-even formulas (first-bet-positive, and play-until-hit) plus lookup tables for a two-meter Ainsworth game and a two-meter WMS game. Inputs are ceiling, meter rise rate and the return of the fixed (non-progressive) pays; current meter is then compared with the result. All assume a uniform hit point.

### Cited Findings

**Formula A, short-term player (first bet already positive)** — [Wizard of Odds](https://wizardofodds.com/games/slots/mystery-jackpot/)

    j = m × (1-f)/(1-f+r)

- j = Breakeven jackpot size (with 0% house edge)
- f = Value of all fixed wins plus slot club points and incentives
- m = Maximum jackpot (the must-hit-by point)
- r = Rate of meter rise

**Formula B, long-term player (plays until the jackpot hits)** — [Wizard of Odds](https://wizardofodds.com/games/slots/mystery-jackpot/)

    j = m × (1-f-r)/(1-f+r)

Described as "the breakeven jackpot size for the player who will play until the jackpot is hit"; this player "is willing to suffer a slightly negative expected value at first because as he plays the expected value will grow."

**Average value of a must-hit-by jackpot to the game's return** — [Wizard of Odds](https://wizardofodds.com/games/slots/mystery-jackpot/)

    r + 2*r*n/(m-n)

(n is the starting value; the page does not define n explicitly, but the algebra confirms it, see Inferences.) Rule of thumb from the same page: "I would triple the meter rise to all must-hit-by jackpots. The reason you triple is for the value of the game reseeding the jackpot."

**Formula C, Ainsworth page "Target Point"** — [Wizard of Odds, Ainsworth](https://wizardofodds.com/games/slots/mystery-jackpot-ainsworth/)

    t = m × (h + r) / (h + 2r)

- t = Target Point; m = Max jackpot; r = Rise of meter rate
- h = House edge of game (taking into consideration the average value of the progressive)

**Forum form (attributed to Frank Kneeland)** [snippet] — [Wizard of Vegas, Mystery Progressives](https://wizardofvegas.com/forum/gambling/slots/13748-mystery-progressives/)

    break-even jackpot (target point) = (must hit point)/[1+(meter rise)/(house edge)]

Worked example on page 2 of that thread [snippet]: must hit by $500, meter rise $0.0145, house edge 0.13, break-even $449.82. Same page: for mystery progressives "the optimal play number, or target point, is NOT equal to the breakeven point, unlike with video poker progressives." — [page 2](https://wizardofvegas.com/forum/gambling/slots/13748-mystery-progressives/2/)

**How to choose the house edge** — [Wizard of Odds](https://wizardofodds.com/games/slots/mystery-jackpot/)
- "That will be roughly 10%." "I think it is safe to assume a house edge of 8% to 12% in Las Vegas. The nicer the casino and closer to the Strip the casino is, the higher the house edge will generally be. Outside of Vegas, you're on your own."
- "If the casino has video keno, I would use the house edge from that, which can be quantified, as a close estimate of the house edge of the reeled slots."
- For fixed wins: "I would subtract from the house edge the value of all must-hit-by jackpots."
- Clark County slot win, 11/1/2017 to 10/31/2018 (Nevada Gaming Control Board, as reproduced on the page):

| Denomination | Casino win |
|---|---|
| $0.01 | 9.97% |
| $0.05 | 5.54% |
| $0.25 | 7.11% |
| $1.00 | 6.34% |
| $5.00 | 5.51% |
| $25.00 | 4.99% |
| $100.00 | 6.22% |
| Megabucks | 12.34% |
| Multi-denomination | 5.26% |
| Total | 6.82% |

  Note: the Ainsworth page text says penny slots are 10.77% while its table shows 9.97%. The page contradicts itself; the table is the dated figure.

**Published table 1: Ainsworth Major target point** (Major $350 to $400 at 0.20%; Minor $20 to $50 at 0.45%). "In most situations, it will need to be about $392." — [Wizard of Odds, Ainsworth](https://wizardofodds.com/games/slots/mystery-jackpot-ainsworth/)

| Minor at | HE 14% | HE 12% | HE 10% | HE 8% | HE 6% |
|---|---|---|---|---|---|
| $25 | $395.51 | $394.94 | $394.20 | $393.22 | $391.84 |
| $30 | $395.45 | $394.86 | $394.11 | $393.09 | $391.64 |
| $35 | $395.35 | $394.74 | $393.94 | $392.86 | $391.30 |
| $40 | $395.14 | $394.46 | $393.57 | $392.34 | $390.53 |
| $42 | $394.96 | $394.24 | $393.27 | $391.91 | $389.86 |
| $44 | $394.65 | $393.82 | $392.69 | $391.06 | $388.49 |
| $45 | $394.37 | $393.44 | $392.16 | $390.24 | $387.10 |
| $46 | $393.88 | $392.78 | $391.18 | $388.69 | $384.24 |
| $47 | $392.86 | $391.30 | $388.89 | $384.62 | $375.00 |

(Source table has every dollar from $25 to $47; rows above are a subset, values exact.)

**Published table 2: Ainsworth Minor target point.** "In most situations, it will need to be about $48." — [Wizard of Odds, Ainsworth](https://wizardofodds.com/games/slots/mystery-jackpot-ainsworth/)

| Major at | HE 14% | HE 12% | HE 10% | HE 8% | HE 6% |
|---|---|---|---|---|---|
| $350 | $48.68 | $48.51 | $48.28 | $47.97 | $47.53 |
| $360 | $48.65 | $48.47 | $48.23 | $47.90 | $47.41 |
| $370 | $48.60 | $48.40 | $48.13 | $47.76 | $47.20 |
| $380 | $48.47 | $48.23 | $47.90 | $47.41 | $46.64 |
| $384 | $48.36 | $48.08 | $47.68 | $47.08 | $46.05 |
| $388 | $48.13 | $47.76 | $47.20 | $46.27 | $44.42 |
| $390 | $47.90 | $47.41 | $46.64 | $45.21 | $41.67 |
| $392 | $47.41 | $46.64 | $45.21 | $41.67 | (blank) |

(Source has every $2 from $350 to $392; subset shown.)

**Published table 3: WMS (win-based meters), short-term player.** Major target "in most situations... about $482"; Minor "about $48". "The math for the WMS games gets rather complicated because of the two jackpot and that they go up by amount won, not amount bet. So, you'll have to take it on faith that the tables below are correct." — [Wizard of Odds](https://wizardofodds.com/games/slots/mystery-jackpot/)

| Minor at | HE 14% | HE 12% | HE 10% | HE 8% | HE 6% |
|---|---|---|---|---|---|
| $25 | $484.82 | $482.32 | $479.03 | $474.47 | $467.77 |
| $30 | $484.59 | $482.01 | $478.58 | $473.80 | $466.69 |
| $35 | $484.18 | $481.45 | $477.78 | $472.61 | $464.74 |
| $40 | $483.30 | $480.23 | $476.01 | $469.85 | $460.04 |
| $45 | $479.95 | $475.35 | $468.43 | $456.84 | $433.44 |
| $47 | $472.64 | $463.29 | $445.49 | $398.35 | (blank) |

| Major at | HE 14% | HE 12% | HE 10% | HE 8% | HE 6% |
|---|---|---|---|---|---|
| $200 | $48.50 | $48.25 | $47.93 | $47.49 | $46.84 |
| $300 | $48.46 | $48.20 | $47.86 | $47.38 | $46.67 |
| $400 | $48.33 | $48.02 | $47.60 | $46.99 | $46.00 |
| $450 | $48.00 | $47.54 | $46.84 | $45.68 | $43.34 |
| $470 | $47.26 | $46.33 | $44.55 | $39.84 | (blank) |

(Source has every $1 for Minor and every $10 for Major; subset shown.)

- [snippet] Third-party calculators exist: EdgeTilt (presets for Ainsworth, AGS and IGT plus manual; uses the midpoint of the remaining range), Run the Slots "Is It a Play?", and mhbslots.com. Their internals were not seen. — [EdgeTilt](https://edgetilt.com/slots/must-hit-by-calculator), [Run the Slots calculators](https://runtheslots.com/calculators), [MHB Slots Calculator](https://mhbslots.com/)

### Inferences (all Derivations; checked against the sourced numbers)
- **Formula A is the zero of the per-bet EV.** With bet-based rise r, uniform hit point and current meter j, EV per $1 bet = f − 1 + r × j / (m − j). Setting this to 0 gives j = m(1−f)/(1−f+r). The forum form m/[1 + r/h] is the same thing with h = 1 − f; it reproduces the forum example (500 × 0.13/0.1445 = $449.83 against the quoted $449.82).
- **Formula B is the zero of the whole-play EV.** From meter j: expected coin-in to hit = (m − j)/(2r); expected prize = (m + j)/2; so EV of playing to the hit = (m + j)/2 − (1 − f)(m − j)/(2r). Setting to 0 gives j = m(1−f−r)/(1−f+r).
- **Average-value formula check.** Mean jackpot (m+n)/2 divided by mean coin-in per cycle (m−n)/(2r) = r(m+n)/(m−n) = r + 2rn/(m−n). Matches the sourced expression, confirming n = reset value.
- **Formula C is Formula A with 1 − f = h + r**, that is, with only the bare meter rise (no reseed value) added back to the overall house edge.
- **How the Ainsworth tables are built (reverse-engineered, exact to the cent on every cell tested).** Fixed-pay deficit = h + sum of each jackpot's average value. For this game: Minor 0.0045 + 2×0.0045×20/30 = 0.0105; Major 0.002 + 2×0.002×350/50 = 0.0300; total 0.0405. The target is where Σ rᵢ × jᵢ/(mᵢ − jᵢ) = h + 0.0405. Check: Minor $25, h = 10% gives Major term 0.1405 − 0.0045 = 0.136, so j = 400 × 68/69 = $394.20 (table: $394.20). Minor $47, h = 6% gives j = $375.00 (table: $375.00).
- **General multi-meter calculator rule that follows:** EV per $1 bet = −(h + Σ avgValueᵢ) + Σ rᵢ × jᵢ/(mᵢ − jᵢ), where h is the game's overall house edge. Positive means the next bet is positive. Two modest meters can add up to a play when neither is a play alone.
- **Terminology trap for the calculator.** "House edge" means different things in Formula A (1 − f, fixed pays only) and Formula C (overall, progressives included). Entering an overall 10% edge into Formula A understates the threshold. With Wizard's "triple the meter rise" rule, 1 − f ≈ overall edge + 3r per meter.

### Gaps
- The WMS table construction (win-based rise) was not reverse-engineered; Wizard of Odds gives no formula.
- I could not read Frank Kneeland's original derivation or the forum's distinction between "target point" and "break-even point" beyond the one-line snippet.

---

## 3. Community rules of thumb

### Takeaway
The folk rule is "play at 90% (or 90 to 95%) of the ceiling", but the Wizard of Odds numbers show real thresholds for slow-rising meters sit at roughly 96 to 99% of the ceiling. The correct threshold depends strongly on rise rate and fixed-pay return, so a flat percentage is unsafe.

### Cited Findings
- "As a rule of thumb, I would triple the meter rise to all must-hit-by jackpots" (to value jackpots plus reseed when backing out fixed pays). — [Wizard of Odds](https://wizardofodds.com/games/slots/mystery-jackpot/)
- Ainsworth $400 Major: "In most situations, it will need to be about $392" (98.0% of ceiling). Ainsworth $50 Minor: "about $48" (96%). WMS $500 Major: "about $482" (96.4%). WMS $50 Minor: "about $48". — [Wizard of Odds, Ainsworth](https://wizardofodds.com/games/slots/mystery-jackpot-ainsworth/); [Wizard of Odds](https://wizardofodds.com/games/slots/mystery-jackpot/)
- "As a rule of thumb, the nicer the casino, the higher the house edge." — [Wizard of Odds](https://wizardofodds.com/games/slots/mystery-jackpot/)
- [snippet] "Within 10 percent of the top number is usually a good bet to try for"; other pages say look for meters "within 90-95% of their must-hit amount". The search summary attributes these to low-authority guides without naming which. — candidates: [Know Your Slots overview](https://www.knowyourslots.com/must-hit-by-progressives-an-overview/), [Run the Slots](https://runtheslots.com/learn/how-to-win-at-slots)
- [snippet] Below 90% of the jackpot a machine is "probably less likely to be a strong AP". — [Easy Vegas, Advantage Play on Slot Machines](https://easy.vegas/games/slots/advantage)
- [snippet] Forum pushback that a flat 90% is too simple: split the game into base game, minor and major percentages; do not count the major's share of return if you will not hit it. — [Wizard of Vegas, "Must Hit By" progressives for dummies](https://wizardofvegas.com/forum/gambling/slots/18030-must-hit-by-progressives-for-dummies/)
- [snippet] Forum example: base return taken as 90% before progressives; for a minor one-tenth the size of the major, target $484.29 × 0.1 = $48.43 "to be at 100% ER". — [Wizard of Vegas, Mystery Progressives](https://wizardofvegas.com/forum/gambling/slots/13748-mystery-progressives/)
- [snippet] Bet-incrementing MHB meters are "more advantageous than those that increment based on win". — [Know Your Slots overview](https://www.knowyourslots.com/must-hit-by-progressives-an-overview/)
- [snippet] Anecdote: a Konami $50 must-hit-by found at $48.50 and incrementing on bet was low risk. — [Know Your Slots overview](https://www.knowyourslots.com/must-hit-by-progressives-an-overview/)
- [snippet] Unsupported claims to ignore: that a near-cap MHB "lifts EV by 20–30%" or "15–25%" versus a fresh reset (two sites, conflicting, no method); bet "1% of bankroll per spin, 3% near the cap" (heuristic with no derivation). — search summary of low-quality pages; no reliable URL.

### Inferences
- **Derivation: threshold as % of ceiling, single bet-based meter, uniform hit point.** h′ = 1 − f (fixed pays only). First figure is Formula A (next bet positive); second is Formula B (break-even if played to the hit).

| h′ (1 − fixed return) | r = 0.2% | r = 0.5% | r = 1.0% | r = 2.0% |
|---|---|---|---|---|
| 8% | 97.6% / 95.1% | 94.1% / 88.2% | 88.9% / 77.8% | 80.0% / 60.0% |
| 10% | 98.0% / 96.1% | 95.2% / 90.5% | 90.9% / 81.8% | 83.3% / 66.7% |
| 12% | 98.4% / 96.7% | 96.0% / 92.0% | 92.3% / 84.6% | 85.7% / 71.4% |
| 15% | 98.7% / 97.4% | 96.8% / 93.5% | 93.8% / 87.5% | 88.2% / 76.5% |

- The "90%" rule is roughly right only when the meter rises about 1% of coin-in and fixed pays return about 90%. At the 0.2% to 0.45% rates Wizard of Odds measured on Ainsworth, 90% of ceiling is clearly negative.
- Thresholds are fractions of the **ceiling**, not of the reset-to-ceiling range. A $350 to $400 meter at 90% of ceiling ($360) has barely left reset.
- Formula B thresholds are break-even points, not sensible entry points: entering there yields zero expected profit for maximum risk. A practical entry lies between the two columns, nearer Formula A.

### Gaps
- No source seen gives a rise-rate-dependent rule of thumb in words; the table above is my derivation from the Wizard of Odds formulas.
- No Reddit rules of thumb were found (no Reddit results returned at all).

---

## 4. Estimating meter rise and base return on the floor

### Takeaway
Rise rate is measured directly (meter change divided by coin-in); base return cannot be observed and must be assumed from jurisdiction or denomination averages, video keno paytables at the same casino, or a default of 8 to 12% house edge.

### Cited Findings
- Wizard of Odds obtained rise rates by playing: WMS "Based on my own play, the rate of meter rise, for each meter, is 0.00582 times money won"; Ainsworth rates were found "in playing one of these games to determine the rate of increase". — [Wizard of Odds](https://wizardofodds.com/games/slots/mystery-jackpot/); [Ainsworth page](https://wizardofodds.com/games/slots/mystery-jackpot-ainsworth/)
- House edge proxies: default "roughly 10%", range 8 to 12% in Las Vegas, higher at nicer or Strip casinos; video keno at the same casino as a quantifiable proxy; Clark County denomination table (see section 2). — [Wizard of Odds](https://wizardofodds.com/games/slots/mystery-jackpot/)
- [snippet] WMS G+ Deluxe meters go up a penny for every $1.70 in wins (≈0.588% of wins, consistent with Wizard's 0.582%). — [Know Your Slots, G+ Deluxe](https://www.knowyourslots.com/g-deluxe-must-hit-by-jackpots-an-overview/)
- [snippet] G+ Deluxe shows a light border around a progressive once it reaches 90% of its must-hit-by value (a visual scouting cue). — [Know Your Slots, G+ Deluxe](https://www.knowyourslots.com/g-deluxe-must-hit-by-jackpots-an-overview/)
- [snippet] "Typical" rise quoted as $250 to $667 of coin-in per $1 of meter (0.15% to 0.40%). — [Run the Slots, Must-Hit-By mechanics](https://runtheslots.com/mechanics/must-hit-by)
- [snippet] EdgeTilt lists return contributions of 2.27% for a $500 MHB level and 2.85% for a $10,000 MHB level; which game and whether this includes reseed is not visible. — [EdgeTilt](https://edgetilt.com/slots/must-hit-by-calculator)
- [snippet] General statement that progressives are fed by "usually a couple of percent" of the bet in total. — [Know Your Slots overview](https://www.knowyourslots.com/must-hit-by-progressives-an-overview/)
- [snippet] Wikipedia: slot break-even is "difficult to calculate" because payback is usually unknown to the player. — [Wikipedia](https://en.wikipedia.org/wiki/Progressive_jackpot)
- [snippet] Forum warning that an Ainsworth base game "can play <30% for a long time" (short-run return, illustrating variance). — [Wizard of Vegas thread 32302](https://wizardofvegas.com/forum/gambling/slots/32302-ainsworth-machine-apply-fake-randomness-like-ags-machine/)

### Inferences
- **Floor procedure (derivation from the definitions):** note meter A, play or watch a counted number of spins at a known bet, note meter B. r = (B − A) / total coin-in. Use at least a few hundred dollars of coin-in so rounding to the cent does not dominate; on a linked bank, count everyone's coin-in or measure when alone. For win-based meters divide by total wins instead.
- A rise rate once measured for a title, denomination and casino is reusable, so the app should store r per game/casino and let the user override it.
- Because base return is the weakest input, the calculator should show the threshold across a range (for example h = 8%, 10%, 12%, 15%) rather than one number, mirroring the Wizard of Odds table layout.

### Gaps
- No source seen gives a method to measure base return on the floor; none exists short of regulator or par-sheet data.
- No published rise-rate list by title was accessible (APslot, EdgeTilt and Run the Slots appear to hold such data but could not be opened).

---

## 5. Manufacturers and product families

### Takeaway
Ainsworth and AGS are the two families most discussed by advantage players: Ainsworth is treated as uniform and bet-based, AGS as heavily weighted toward the ceiling, which breaks the standard formulas. WMS G+ Deluxe is win-based. Evidence for Konami, IGT, Aristocrat, Light & Wonder and Everi is thin or unreliable in what I could reach.

### Cited Findings
- **AGS (weighted):** "AGS must-hit-by jackpots tend to hit near the must-hit-by-point. For example, on a version of River Dragons, where the large jackpot starts at $4,000 and must hit by $5000, I calculate the average point it does hit is $4,945.49." Also: "the large jackpots are supposed to hit by $5,000, but it is rumored in the advantage player slot community that they rarely hit below $4,990. So, please do not apply the information in this page to AGS machines." — [Wizard of Odds](https://wizardofodds.com/games/slots/mystery-jackpot/)
- [snippet] AGS MHB progressives "seem to be weighted towards higher numbers, meaning generally a lot more betting must be done to win them." — [Know Your Slots overview](https://www.knowyourslots.com/must-hit-by-progressives-an-overview/)
- **Ainsworth (uniform, coin-in based):** measured parameters in section 1. — [Wizard of Odds, Ainsworth](https://wizardofodds.com/games/slots/mystery-jackpot-ainsworth/)
- [snippet] "The cult knowledge among APs regarding Ainsworth machines is that they award their must-hit-by progressives in a uniform distribution." Disputed by individual players reporting late hits; one reply speculates Ainsworth may have changed approach. Titles named: Thunder Cash, Mustang titles (Ainsworth) versus River Dragons (AGS). — [Wizard of Vegas thread 38374](https://wizardofvegas.com/forum/gambling/slots/38374-ainsworth-mhb-frustrations/); [thread 32302](https://wizardofvegas.com/forum/gambling/slots/32302-ainsworth-machine-apply-fake-randomness-like-ags-machine/); [thread 30406 on upward bias](https://wizardofvegas.com/forum/gambling/slots/30406-range-slots-especially-ainsworth-is-there-an-upward-bias-on-the-major/)
- [snippet] "Most Ainsworth's are truly random" (recent reply). — [Slot Slayers forum](https://slotslayers.com/forums/reply/6467/)
- [snippet] Ainsworth Bustin' Money uses must-hit-by **counters** rather than dollar meters: blue (Monkey) resets to 8, must hit by 15; green (Mouse) 10 to 20; purple (Rabbit) 20 to 35; red (Pig) 50 to 100. — [APslot, Must Hit By Slot Machines List (2026)](https://www.apslot.com/pages/must-hit-by-slots)
- **WMS / Light & Wonder (G+ Deluxe):** two meters, win-based rise. — [Wizard of Odds](https://wizardofodds.com/games/slots/mystery-jackpot/)
- [snippet] **Konami:** a Know Your Slots caption says Konami progressives increment on win at a penny per $1.70; the search summary itself flags this as probably a copied WMS caption. Elsewhere the same page describes a Konami $50 MHB incrementing on bet. Conflicting; unverified. — [Know Your Slots overview](https://www.knowyourslots.com/must-hit-by-progressives-an-overview/)
- [snippet] **Aristocrat:** APslot lists Phoenix Link and Buffalo Link / Lightning Buffalo Link under must-hit-by. Run the Slots claims the Major and Grand are must-hit-by "on most Aristocrat linked families" with ceilings and seeds scaling with bet. — [APslot](https://www.apslot.com/pages/must-hit-by-slots); [Run the Slots](https://runtheslots.com/learn/aristocrat-slot-machines)
- [snippet] **IGT:** only evidence is that EdgeTilt's calculator has an IGT preset. — [EdgeTilt](https://edgetilt.com/slots/must-hit-by-calculator)
- [snippet] **Everi:** listed by APslot as persistent-state collector games rather than must-hit-by. — [APslot game list](https://www.apslot.com/pages/game-list)

### Inferences
- **Derivation, AGS-type weighted meter.** If the hit point is effectively at the ceiling, there is no early-hit chance and the play is a fixed purchase: cost = (1 − f)(m − j)/r, prize ≈ m. Setting m = (1 − f)(m − j)/r gives a play-to-the-hit break-even of j = m × (1 − r/(1 − f)). Example m = $5,000, 1 − f = 12%, r = 0.5%: break-even j = $4,791.67. The comparable uniform-model figure (Formula B, also play-to-the-hit) is $4,600.00, so the uniform formula would send a player in about $192 of meter too early. Formula A ($4,800.00) is not comparable because under ceiling weighting no single bet is positive until the meter is essentially at the hit point. So for AGS use this "ceiling" model and never Formula B. With Wizard's mean hit of $4,945.49 on a $4,000 to $5,000 meter, a meter at reset has an expected $945 of rise still to fund.
- The Run the Slots claim about Aristocrat should be treated as doubtful until checked on a help screen: most Aristocrat hold-and-spin link jackpots are conventionally described as symbol-triggered, not must-hit-by, and the source is a commercial AP site seen only as a snippet.
- The app should carry a per-family "hit model" flag: uniform (Ainsworth, WMS, generic), ceiling-weighted (AGS), unknown (everything else, default to the conservative ceiling model).

### Gaps
- No verified data on IGT, Light & Wonder (post-WMS), Everi, Konami or Aristocrat must-hit-by parameters, bet-level eligibility or minimum qualifying bets.
- No dataset of observed AGS or Ainsworth hit points was reachable; the AGS weighting rests on one Wizard of Odds calculation plus community rumour, as that page itself says.
- Whether ceilings and reset values scale with denomination or bet level on each family is only supported by one Ainsworth forum report.

---

## 6. Cost to resolve, variance and bankroll

### Takeaway
No published variance or bankroll figure for must-hit-by plays was found. Cost to resolve is bounded and computable from ceiling, meter and rise rate; base-game variance is the unquantified part.

### Cited Findings
- The long-term player "has a large bankroll and can sit an play a game until a must-hit-by jackpot is hit, regardless how long it takes"; the short-term player "might have a limited bankroll or time". — [Wizard of Odds](https://wizardofodds.com/games/slots/mystery-jackpot/)
- [snippet] A forum thread asks whether $2,000 is a safe bankroll for a $500 Ainsworth minor sitting at $480; replies not seen (8 replies, Oct 2021). — [Wizard of Vegas thread 36587](https://wizardofvegas.com/forum/gambling/slots/36587-must-hit-by-progressive-jackpot-safety-bankroll/)
- [snippet] Because the trigger point is fixed, a player can work out the maximum coin-in to trip the jackpot, subtract the house edge and compare with the jackpot. — [Wizard of Vegas thread 34145](https://wizardofvegas.com/forum/gambling/slots/34145-must-hit-slot-questions/)
- [snippet] A poster describes the fear of "being 20 grand in without tripping a $1,000 major jackpot". — [Wizard of Vegas, forum search result](https://wizardofvegas.com/forum/gambling/slots/36587-must-hit-by-progressive-jackpot-safety-bankroll/)
- [snippet] Required bankroll "varies significantly for each slot machine based on its volatility and the nature of its advantage play." — [Easy Vegas](https://easy.vegas/games/slots/advantage)
- [snippet] Trade-press observation that play increases sharply as a meter nears its ceiling (competition for the play). — [CDC Gaming, Frank Floor Talk: Slots 101, Progressives](https://cdcgaming.com/commentary/frank-floor-talk-slots-101-progressives/)

### Inferences (Derivations, uniform model, single bet-based meter at j, ceiling m, rise r, fixed-pay deficit h′ = 1 − f)
- Remaining meter distance D is uniform on (0, m − j).
- Coin-in to resolve: mean (m − j)/(2r); maximum (m − j)/r; standard deviation (m − j)/(r × √12).
- Expected base-game loss: mean h′(m − j)/(2r); at maximum coin-in h′(m − j)/r.
- Expected prize: (m + j)/2. Expected profit: (m + j)/2 − h′(m − j)/(2r).
- Spins to resolve: coin-in ÷ bet. Time: spins ÷ spins per hour.
- Worked example (illustrative inputs): m = $500, j = $480, r = 1%, h′ = 13%. Maximum coin-in $2,000, mean $1,000. Expected loss $130 (worst-case expected $260). Expected prize $490. EV ≈ +$360. With the forum's r = 1.45%: maximum coin-in $1,379.
- Bankroll: the meter guarantees an end point, so the bankroll question is "can I fund the maximum coin-in through a bad base-game run". A defensible floor is the expected loss at maximum coin-in, h′(m − j)/r, plus a cushion for base-game swings; the snippet about sub-30% short-run returns suggests the cushion should be a large fraction of maximum coin-in itself on short plays. Maximum coin-in is the strict upper bound on loss (only if every spin returned nothing).
- For ceiling-weighted (AGS) meters, use maximum coin-in as the expected coin-in.
- On linked banks, other players' coin-in also advances the meter and can take the jackpot: your win probability is your share of coin-in from now to the hit, so EV scales down by that share while your cost does not fall proportionally per dollar bet. The per-bet EV formula (section 2) still holds; the "play to the hit" formula assumes you are alone.

### Gaps
- No source seen gives base-game variance (standard deviation per spin) for any must-hit-by title, so risk of ruin cannot be computed from sources.
- The replies to the $2,000 bankroll thread were not readable.

---

## 7. Other meter-based plays with published thresholds

### Takeaway
Within reach of this session, published numeric thresholds beyond must-hit-by were found only for video poker progressives (royal-flush break-even meters). Slot stand-alone progressives and banked-bonus plays are documented on AP sites that could not be opened.

### Cited Findings
- [snippet] Quarter 9/6 Jacks or Better progressive: break-even royal $1,220 (4,880 coins). — search summary; source page not opened, candidates [Tunica Travel](https://tunicatravel.com/?p=15097) and [Vegas off the Strip](https://vegasoffthestrip.blogspot.com/search/label/jacks%20or%20better)
- [snippet] 8/5 Jacks or Better: 100% return when the royal reaches 8,666 coins (base 4,000), stated elsewhere as $2,166 on quarters. — same candidate pages as above; the two figures agree arithmetically but no source states the conversion
- [snippet] 7/5 Bonus Poker (98.0% at reset): break-even 7,254 coins. — same search summary
- [snippet] The Frugal Video Poker Scouting Guide is cited as the reference for break-even amounts across video poker versions. — search summary
- [snippet] A Bob Dancer article "How to Calculate Breakeven Points" exists. — [Las Vegas Advisor](https://www.lasvegasadvisor.com/gambling-with-an-edge/how-to-calculate-breakeven-points/)
- [snippet] Unlike mystery progressives, on video poker progressives the target point equals the break-even point. — [Wizard of Vegas, Mystery Progressives p.2](https://wizardofvegas.com/forum/gambling/slots/13748-mystery-progressives/2/)
- [snippet] Generic slot progressive break-even framing: break-even jackpot = (1 − base RTP) × (1 ÷ hit probability) × bet. Requires the hit probability, which slots do not publish. — [Effortless Math blog](https://www.effortlessmath.com/blog/progressive-jackpot-math-big-enough/)
- [snippet] "If the jackpot is bigger than 3× the average hit then it is +EV", with the answerer unsure of its accuracy. — [Las Vegas Advisor, Gambling With an Edge Q&A](https://www.lasvegasadvisor.com/gambling-with-an-edge/?p=64069)
- [snippet] Counter-style must-hit meters (Ainsworth Bustin' Money, see section 5) and persistent-state collectors (Everi titles) are catalogued by APslot. — [APslot](https://www.apslot.com/pages/must-hit-by-slots); [APslot game list](https://www.apslot.com/pages/game-list)
- Wizard of Odds "Further Reading" for this topic: *The Secret World of Video Poker Progressives* by Frank Kneeland; *Million Dollar Slots* by Peter Liston. — [Wizard of Odds](https://wizardofodds.com/games/slots/mystery-jackpot/)

### Inferences
- Counter meters such as Bustin' Money fit the same uniform model with "units" in place of dollars: chance of trigger on the next increment = 1/(ceiling − current), if the draw is uniform. The value of the triggered bonus and the cost per increment must be measured, so no threshold can be stated from sources.
- The "3× the average hit" rule has no derivation behind it and should not be coded as a rule.

### Gaps
- No verified thresholds for stand-alone non-mystery slot progressives or banked free-game plays; these need the APslot, Know Your Slots, Easy Vegas and Wizard of Vegas pages opened.
- Video poker break-even figures above are unverified snippets; confirm against a video poker calculator before use.

---

## Calculator specification implied by the above (derivation, for the app)

Inputs per meter: ceiling m, reset n, current j, rise rate r, rise basis (bet or win), hit model (uniform / ceiling-weighted / unknown). Per game: overall house edge h (default 10%, range 8 to 15%), or fixed-pay deficit h′ directly; bet size; spins per hour; linked or stand-alone; player-club and promo value (added to f per Wizard of Odds).

Outputs:
1. h′ = h + Σ [rᵢ + 2rᵢnᵢ/(mᵢ − nᵢ)] (or h + 3Σrᵢ if resets unknown, per Wizard's rule of thumb).
2. Next-bet EV per $1 = −h′ + Σ rᵢjᵢ/(mᵢ − jᵢ). Play flag when positive.
3. Single-meter thresholds: Formula A and Formula B, shown across several h values.
4. Play-to-hit figures: mean and maximum coin-in, expected loss, expected prize, expected profit, spins and hours.
5. For ceiling-weighted meters: threshold j = m(1 − r/h′); coin-in = (m − j)/r.
6. Not supported by formula: win-based meters (use the Wizard of Odds WMS tables).

---

## Could not access

All of these failed with DNS resolution errors (`getaddrinfo ENOTFOUND`), meaning the host is outside this session's allowed network domains. They need to be added to the environment's allowed hosts, or opened manually by the user and the text pasted in.

| URL or site | What it was wanted for |
|---|---|
| https://www.lasvegasadvisor.com/gambling-with-an-edge/checking-the-meter/ | Meter-checking practice (Gambling With an Edge) |
| https://www.lasvegasadvisor.com/blog/a-different-sort-of-breakpoint-calculation/ | Break-even calculation article |
| https://www.lasvegasadvisor.com/gambling-with-an-edge/how-to-calculate-breakeven-points/ | Bob Dancer break-even method (not attempted after host failed) |
| https://prod.gaming.nv.gov/contentassets/3a632692f87340bf9890a9784fd3f1aa/must-hit-by.pdf | Nevada Gaming Control Board "must hit by" document (primary) |
| https://www.skool.com/slotstrat-5773/how-to-read-a-must-hit-by-progressive-meter | AP community guide |
| https://wizardofvegas.com/forum/gambling/slots/18030-must-hit-by-progressives-for-dummies/ | Forum thread; also threads 13748, 13916, 28186, 30406, 32302, 34145, 36587, 36727, 37955, 38374, 38443 on the same host |
| https://www.knowyourslots.com/must-hit-by-progressives-an-overview/ | Manufacturer behaviour overview |
| https://www.knowyourslots.com/g-deluxe-must-hit-by-jackpots-an-overview/ | WMS G+ Deluxe details |
| https://www.knowyourslots.com/ainsworth-must-hit-by-progressives-do-the-math/ | Ainsworth maths (not attempted after host failed) |
| https://easy.vegas/games/slots/advantage | Slot AP overview and bankroll advice |
| https://cdcgaming.com/commentary/frank-floor-talk-slots-101-progressives/ | Operator-side description of mystery progressives |

Not attempted because the pattern was established (same block expected): `apslot.com`, `edgetilt.com`, `runtheslots.com`, `mhbslots.com`, `fliptheswitch.com`, `slotslayers.com`, `gaminglabs.com`, `en.wikipedia.org`, `vegasoffthestrip.blogspot.com`, `reddit.com`, `web.archive.org`. A shell reachability test of Wizard of Vegas, Las Vegas Advisor, Reddit and the Wayback Machine was blocked by the session's permission system, so those four were not probed by curl.

Reddit: no Reddit thread appeared in any search result, so nothing from Reddit is in these notes.

Wizard of Odds paths that returned 404 (pages do not exist at these guessed paths): `/ask-the-wizard/slots/2/` to `/5/`, `/games/slots/advantage-play/`, `/games/video-poker/progressive/`, `/ask-the-wizard/progressives/`. `/ask-the-wizard/slots/` and `/games/slots/` loaded but contain no must-hit-by content.

**Highest-value manual fetches for the user**, in order: (1) the Nevada GCB "must hit by" PDF; (2) Wizard of Vegas threads 13748 (both pages), 18030 and 36587; (3) Know Your Slots "Ainsworth Must Hit By Progressives: Do the Math" and the overview; (4) APslot must-hit-by list; (5) EdgeTilt calculator page for its preset rise rates.
