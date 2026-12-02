# Open-source slot math engines, RTP simulators, and server-side slot logic engines (as of 2 Dec 2026)

Method note: repo metadata (stars, forks, language, license, last-push date) comes from GitHub search API results retrieved 2026-12-02 and/or the repo page. "Last push" = GitHub `pushedAt`. Feature claims come from each project's own README/docs and were NOT verified by running the code. One host (stakeengine.github.io, the official Stake Engine math docs) was unreachable from this session, so Stake SDK feature details are thinner than they should be. Items flagged [UNVERIFIED] were seen only in search listings or are self-reported and unconfirmed.

## 1. What open-source slot math/RTP calculators and simulators exist? (catalogue + ranking)

### Takeaway
There are roughly five projects with real substance (slotopol/server, pokie, Stake Engine math-sdk, slot-engine, problab) plus a long tail of 0-5 star one-off portfolio simulators; none is a mature, widely adopted "standard" library. For a home multi-game machine, slotopol/server (Go, MIT, 353 games, exact full-cycle PAR sheets) and pokie (TypeScript, ISC, lines/ways/clusters/cascades/lock-and-spin, exact + Monte Carlo) are the two most directly usable.

### Cited Findings

Ranked, most useful first for this use case:

**1. slotopol/server** — Go, MIT, 245 stars / 144 forks, last push 2026-11-28, 613 commits. Server + math in one.
- "Slots games server. Releases functionality for CT Interactive, Novomatic, NetEnt, BetSoft, and some others"; 353 games, 179 algorithms, 11 providers (largest: CT Interactive 149, Novomatic 86, AGT 65) — [slotopol/server](https://github.com/slotopol/server)
- RTP by full-cycle enumeration: "Built-in reels scanner helps to get parsheet with math description"; example output shows "completed 100% (50722560)" for a Gonzo's Quest-type game. Some games have Lua scripts "with mathematical RTP calculation without full reels brute force" (analytic). Monte Carlo is not mentioned — [slotopol/server](https://github.com/slotopol/server)
- Models: paylines with selectable lines, scatters, wilds, multipliers, free spins incl. recursive retriggers, cascades/avalanche and cluster-cascade (reports cascade metrics), bonus/feature buy, double-up gamble. Ways-to-win and hold-and-spin/respins are not mentioned on the README — [slotopol/server](https://github.com/slotopol/server)
- Reel strips are external YAML: "You can provide your own reels sets for any game at external yaml-file with same data structure as it in the sources" — [slotopol/server](https://github.com/slotopol/server)
- Wiki has math-model pages: single/dual reel set with recursive free spins, bonus-buy pricing, "PAR Sheet Statistical Metrics" (page bodies could not be loaded) — [slotopol wiki](https://github.com/slotopol/server/wiki)
- Reusable: yes as a server; game algorithms are Go packages. A separate community web front-end exists: crazycodertr/slotopol-web, "browse 170+ games, play with animated reels" (1 star, last push 2026-05-26) — [GitHub search listing](https://github.com/crazycodertr/slotopol-web)

**2. pokie (fromstan/pokie; formerly listed as sta-ger/pokie)** — TypeScript, ISC, 63 stars / 14 forks, last push 2026-12-01, 5,195 commits. npm: `@fromstan/pokie` (all-in-one), `@fromstan/pokie-core`.
- "an ISC-licensed TypeScript toolkit for video-slot game math"; a game-logic library plus CLI and local Studio; explicitly "not a casino backend" — [fromstan/pokie](https://github.com/fromstan/pokie)
- Models: line wins, "ways/megaways-style", clusters, scatter wins, wilds, free games, cascades, "sticky respins", "Lock & Spin" (hold-and-spin), and jackpots (type of jackpot not established from the page) — [fromstan/pokie](https://github.com/fromstan/pokie)
- RTP by both methods: an outcome library can list "every possible paid-spin outcome and its weight" (exact), and simulation reports "Monte Carlo RTP, hit frequency, volatility and 95% confidence intervals" — [fromstan/pokie](https://github.com/fromstan/pokie)
- Older listing describes it as "a server-side video slot game logic framework in JavaScript" (~48 stars at the time of that index) — [ecosyste.ms entry](https://awesome.ecosyste.ms/projects/github.com%2Fsta-ger%2Fpokie)

**3. Stake Engine Math SDK (engineio/math-sdk, also referenced as StakeEngine/math-sdk)** — Python (>= 3.12) with a Rust/Cargo optimizer, MIT, 130 stars / 241 forks, 319 commits. Last-commit date not obtained.
- Purpose: defines game rules, simulates outcomes, optimizes win distributions; "generates all necessary backend and configuration files, lookup tables, and simulation results" — [engineio/math-sdk](https://github.com/engineio/math-sdk)
- Model is pre-computed static outcome files (Monte Carlo "books" + lookup tables) rather than live math; Stake Engine requires every game to consist of static files with no real-time math on the RGS [UNVERIFIED beyond search summary] — [Stake Engine docs FAQ](https://stakeengine.github.io/docs/faq/math)
- Community refactored fork: Raw-Fun-Gaming stake-engine-math (removes AWS/S3 deployment code; Jan 2026 major refactor) [UNVERIFIED beyond search summary] — [fork docs](https://raw-fun-gaming.github.io/stake-engine-math/migration-history)

**4. slot-engine/slot-engine** — TypeScript, 36 stars / 8 forks, 572 commits, license not shown on page [UNVERIFIED]. npm: `@slot-engine/core`, `@slot-engine/panel`, `@slot-engine/optimizer`, `@slot-engine/lgs`.
- "TypeScript libraries for building Slot Games"; core is for "configuring and simulating slot games"; optimizer will "Optimize lookup tables to reach a target RTP"; includes a web panel and a local gaming server (lgs). "Slot Engine is a community project and is not affiliated with Stake or Engine"; output is "compatible with Engine" — [slot-engine/slot-engine](https://github.com/slot-engine/slot-engine)
- Specific mechanics (lines/ways/cluster/hold-and-spin/jackpots) are not stated on the repo landing page — [slot-engine/slot-engine](https://github.com/slot-engine/slot-engine)

**5. problab (zintix-labs/problab)** — Go, Apache-2.0, 3 stars / 2 forks, created 2025-12-30, last push 2026-11-25, v0.18.5 (pre-1.0).
- "high-performance slot math engine for math designers and engineers"; same logic for simulation, reproduction and production; includes runtime/machine pools, a `Spin` entry point, server API packages and `cmd/svr` — [pkg.go.dev problab](https://pkg.go.dev/github.com/zintix-labs/problab)
- Monte Carlo with CI (example: 100M spins, 95% confidence interval); self-reported ~7.0M spins/s single core on 5x3 15-line, ~1.7M spins/s for cascade/cluster (MacBook Air M3) — [pkg.go.dev problab](https://pkg.go.dev/github.com/zintix-labs/problab)
- Line games and cascade/cluster games shown; free games appear in sample output; **jackpot support is a roadmap item, not a current feature**; APIs may change before v1.0.0; 0 importers — [pkg.go.dev problab](https://pkg.go.dev/github.com/zintix-labs/problab)
- Companion: zintix-labs/problab-scaffold, "scaffold for building production-ready slot games with configs + logic" (1 star) — [GitHub](https://github.com/zintix-labs/problab-scaffold)

**6. walidelkersh/slot-simulation-engine** — Python + JavaScript (FastAPI backend, browser web workers), 1 star, last push 2026-11-29, 75 commits. README says MIT but no LICENSE file visible.
- "lines and ways evaluators, free spins with cascades, hold-and-spin, an exact base-game PAR sheet and a Robbins-Monro RTP tuner"; README claims it is "fully supporting cascades, hold-and-spin, and progressive jackpots" — [repo](https://github.com/walidelkersh/slot-simulation-engine)
- Exact base-game PAR sheet: `analytical.py` "iterates all 59,049 base combinations and outputs 'par_sheet.csv'"; features via Monte Carlo (claims 100k+ spins/s), Welford online variance, 95% CIs — [repo](https://github.com/walidelkersh/slot-simulation-engine)
- An application/portfolio project, no published package. Same author has C# browser games tagged slot-math: last-breath (hold-and-spin, "Each dive is solved exactly", MIT) and aether-loom (5x3 243-ways on physical reel strips with a three-state Markov chain selecting reel sets, MIT), both 0 stars, pushed Nov-Dec 2026 — [last-breath](https://github.com/walidelkersh/last-breath); [aether-loom](https://github.com/walidelkersh/aether-loom)

**7. Z1000k/open-source-slots** — TypeScript + PixiJS, code MIT / art CC BY 4.0, 5 stars, last push 2026-10-24, 14 commits. Complete games (client + math), not a library.
- 12 playable games (3x3 5-line and 5x3 5-25 line), RTP 94.14%-95.66%; simulator uses "exact enumeration and Monte Carlo in every game" plus "a closed-form par sheet and a reel strip check against the source yaml" — [repo](https://github.com/Z1000k/open-source-slots)
- Math is "ported from slotopol/server by schwarzlichtbezirk, MIT. The reel strips and paytables are theirs"; art/sound/clients are the project's own. No hold-and-spin, jackpots, or ways mentioned — [repo](https://github.com/Z1000k/open-source-slots)

**8. zhs007/slotsgamecore7** — Go, 16 stars / 3 forks, last push 2026-06-26, 2,943 commits. License conflict: sidebar/LICENSE say Apache-2.0, README says MIT.
- Framework with core engine (reels, symbols, paytables, player state), math toolset for reel generation and "RTP/statistics analysis, and configuration validation", low-code modules, JSON/YAML/XLSX configs, gRPC/HTTP/WebSocket serving. Documentation is thin; specific mechanics, RTP method and RNG are not documented on the page — [repo](https://github.com/zhs007/slotsgamecore7)

**9. sta-ger/slotify4j** — Java, 20 stars, last push 2020-04-18 (dormant), no license listed. "A server-side video slot game logic framework for Java" (Java sibling of pokie) — [repo](https://github.com/sta-ger/slotify4j)

**10. jhurt/slotmath** — Python/C/CUDA, BSD-2-Clause, 20 stars / 16 forks, last push 2013-08-07 (dead). "Tools for calculating expected payouts for single and multi-line reel casino slot games. Not well-documented but includes Python, C, and CUDA implementations" — [repo](https://github.com/jhurt/slotmath)

**11. Todor Balabanov's repos** (academic, GPL-3.0, old): SlotMachineBaseGameEvolutionaryOptimization (C++/MPI, 34 stars, 2016, evolutionary optimisation of reels to hit target RTP); BingoSlotDifferentialEvolutionOptimization (C#, 11 stars, 2015); TheoGaliatsosBaseGameRTP (C#, 9 stars, 2016, "RTP calculation of a simple slot machine") — [GitHub](https://github.com/TodorBalabanov/SlotMachineBaseGameEvolutionaryOptimization)

**Long tail (0-14 stars, one-offs, mostly 2026 portfolio projects; descriptions are self-reported):**
- SahniNitish/reelproof — C#, MIT, 1 star, 2026-08-05, "Deterministic C# slot math engine and RTP verification harness" — [repo](https://github.com/SahniNitish/reelproof)
- bsokur/Talgha.SlotEngine — C#, MIT, 1 star, 2026-12-02, "Deterministic .NET slot engine with configurable paylines, wilds, scatters, modular gamble features, replay verification, and simulation tools" — [repo](https://github.com/bsokur/Talgha.SlotEngine)
- SoulsTogetherX/Slot-Machine-Math-Simulator — C++17, Apache-2.0, 0 stars, 2026-07-16 — [repo](https://github.com/SoulsTogetherX/Slot-Machine-Math-Simulator)
- nvmangell/slot-math-engine — C#/.NET 9 Monte Carlo, 0 stars — [repo](https://github.com/nvmangell/slot-math-engine)
- vardst/slotbalancer — TypeScript, "RTP balancer, reel strip editor, Monte Carlo simulator", 0 stars — [repo](https://github.com/vardst/slotbalancer)
- cavidanalizade/RTPForge — Python, exact RTP + Monte Carlo + Streamlit, 2 stars — [repo](https://github.com/cavidanalizade/RTPForge)
- sams-chw/Slot-Game-RTP — Jupyter, MIT, 14 stars, 2020 — [repo](https://github.com/sams-chw/Slot-Game-RTP)
- aam263/Slot-Machine-Lines-Evaluator — Java, 4 stars, 2021; fast RTP from symbol counts + paytable — [repo](https://github.com/aam263/Slot-Machine-Lines-Evaluator)
- xufushen521/social-slots-243ways and social-slots-20lines — Python, 1 star each, 2026-11-10; 243-ways with respin/free spin; 20-line with RTP/hit-rate/volatility — [repo](https://github.com/xufushen521/social-slots-243ways)
- stone8000/Freedom-Star — Go, 0 stars, "slot game simulation engine with advanced statistical analysis and Respin mechanics" — [repo](https://github.com/stone8000/Freedom-Star)
- Katunyu-Boonchumjai/The-Chamelot-Engine — Python, MIT, 1 star; "PID Controller for RTP Stability" (i.e. adaptive/compensated RTP, not independent-spin math) — [repo](https://github.com/Katunyu-Boonchumjai/The-Chamelot-Engine)
- Slot Math Toolkit — Python, MIT, on SourceForge; Monte Carlo RTP verification, bonus-buy ROI, variance scoring; "Educational use only" [UNVERIFIED, search summary only] — [SourceForge](https://sourceforge.net/projects/slot-math-toolkit/)
- Carrot Math Engine (TWIST Gaming) — framework that outputs files for the Carrot RGS [UNVERIFIED, search summary only; license/repo not confirmed] — [docs](https://twist-gaming.github.io/carrot-math-engine)

### Inferences
- The ecosystem splits into two architectures: (a) live-math engines that evaluate reel strips per spin (slotopol, pokie, problab, slotsgamecore7), and (b) pre-computed outcome-table engines built for Stake Engine's RGS (math-sdk, slot-engine). For an offline home cabinet either works, but (a) is simpler to modify and (b) carries Stake-specific packaging that is dead weight.
- Exact full-cycle enumeration is available in slotopol, pokie, Z1000k and walidelkersh; everything else is Monte Carlo only. Enumeration is only practical for base games and simple features; hold-and-spin and cascades are simulated (or solved by custom Markov/closed-form work) in every project found.
- Most 2026 repos with 0-2 stars look like job-portfolio projects; expect no maintenance. Only slotopol, pokie, math-sdk and slot-engine show evidence of a user base (forks, sustained commits).
- sta-ger/pokie and fromstan/pokie appear to be the same project after an account/org rename (same description, the old name still appears in indexes); not explicitly confirmed.

### Gaps
- Stake math-sdk sample-game list, mechanics, RNG, and last-commit date were not obtained (docs host blocked; repo page capture was sparse). Its docs are widely reported to include lines, ways, cluster, scatter-pay and expanding-wild samples, but I could not verify that here.
- No dedicated Rust crate or notable PyPI/npm/crates.io package for slot math was found beyond pokie and slot-engine on npm; registries were not searched directly.
- slot-engine license, and exact last-commit dates for several repos, not confirmed.

## 2. Open-source server-side slot engines / casino back-ends; are game configs original or clones?

### Takeaway
slotopol/server is the only substantial open-source slot back-end with many game configs, and its games are re-implementations of commercial titles' math (Novomatic, CT Interactive, NetEnt, BetSoft, AGT etc.), not original designs. The many "full casino platform" repos on GitHub are mostly PHP "Goldsvet"-style bundles of copied commercial games and should be avoided.

### Cited Findings
- slotopol/server self-describes as releasing "functionality for CT Interactive, Novomatic, NetEnt, BetSoft, and some others"; game list includes commercial titles by name (Book of Ra Deluxe, Gonzo's Quest, Fruit Shop, Fire Joker, Ultra Sevens) — [slotopol/server](https://github.com/slotopol/server)
- slotopol back-end features: HTTP API on Gin (`/game/new`, `/slot/spin`, `/slot/doubleup`, `/slot/collect`, `/signin`, `/signup`); accepts JSON/XML/YAML/TOML; JWT auth; "by default sqlite is used" with MySQL/PostgreSQL via XORM; reads tables at start and "avoids any `select` requests at all"; "clubs" each with their own bank, jackpot fund and deposit; per-user-per-club balances; per-user "master RTP" setting — [slotopol/server](https://github.com/slotopol/server)
- Z1000k/open-source-slots re-themes slotopol math with original art: "The reel strips and paytables are theirs [slotopol's]" while games, art, sound, clients and simulators are the project's own — [repo](https://github.com/Z1000k/open-source-slots)
- pokie explicitly is "not a casino backend" (library/CLI/Studio only) — [fromstan/pokie](https://github.com/fromstan/pokie)
- problab ships server packages (server API v1, dev panel, `cmd/svr`) with only demo games ("demo_normal") — [pkg.go.dev problab](https://pkg.go.dev/github.com/zintix-labs/problab)
- slot-engine includes `@slot-engine/lgs`, a local gaming server for development — [slot-engine](https://github.com/slot-engine/slot-engine)
- slotsgamecore7 offers gRPC/HTTP/WebSocket serving and "Relax/third-party engine config generation" — [repo](https://github.com/zhs007/slotsgamecore7)
- Platform-style repos found in search (self-descriptions only): "goldsvet-casino-open-source-engine" (PHP, MIT, 80 stars, "2500 local slots + API, sportsbook module"); "TopSoftdeveloper/Casino-Slot-Machine-Games" (130 stars, no license, "RTP managable"); LucasHazardous/OpenSourceCasino (Vue, GPL-3.0, 159 stars, last push 2024-06) — [goldsvet repo](https://github.com/Code-Core-Next-Gen-Gaming-AI-Systems/goldsvet-casino-open-source-engine); [OpenSourceCasino](https://github.com/LucasHazardous/OpenSourceCasino)
- Small Go/Node/Java slot servers exist but are toy projects: lavumi/slot-server (Go/Gin, 2 stars, 2024), wizinfantry/Websocket-GameServer (JS, MIT, 6 stars, 2021), joanbabyfet/game-api (Go, MIT, 2 stars, provider API bridging to a Skynet slot server) — [lavumi/slot-server](https://github.com/lavumi/slot-server); [Websocket-GameServer](https://github.com/wizinfantry/Websocket-GameServer)

### Inferences
- slotopol's MIT license covers its code, but the reel strips/paytables reproduce commercial games' math and the game names are third-party trademarks. For private home use this is a low practical risk, but anything shared or published should be renamed and re-skinned (as Z1000k did) or use original strips.
- "2500 local slots" PHP bundles are almost certainly unlicensed copies of commercial games with "RTP manageable" (operator-adjustable, non-independent outcome) logic; they are poor math references and a malware/legal risk. This is a judgement from their descriptions, not from code inspection.
- slotopol's per-user "master RTP" implies multiple reel sets per game at different RTPs with selection by target; that is a legitimate (real-casino-style) way to offer selectable payback and is useful for tuning home game feel. The selection mechanism itself was not verified.

### Gaps
- Whether slotopol carries any disclaimer about commercial-title rights was not found.
- No open-source back-end was found that is both multi-game and built on original (non-clone) math at scale.

## 3. Which implement progressive jackpots (standalone, multi-level, mystery/must-hit-by) and hold-and-spin?

### Takeaway
No open-source project found implements must-hit-by/mystery progressives or a documented multi-level (Mini/Minor/Major/Grand) linked progressive system; GitHub searches for "must hit by jackpot", "mystery jackpot" and "progressive jackpot slot engine" returned zero repos. Hold-and-spin exists in pokie ("Lock & Spin") and in two tiny projects; progressive support is limited to slotopol's per-club jackpot fund and unverified README claims. The jackpot layer will have to be written in-house.

### Cited Findings
- GitHub repo searches for "must hit by jackpot", "mystery jackpot", "progressive jackpot slot engine", and "slot progressive jackpot simulator" returned no results (2026-12-02) — [GitHub search](https://github.com/search?q=must+hit+by+jackpot&type=repositories)
- slotopol: each club has a "jackpot fund with rate to this fund from spins" (a contribution-rate-fed pool); some games have fixed jackpots ("with 3 jackpots", "with jackpot on lined pays"). Trigger rules, levels and must-hit-by are not described; respins/hold-and-spin not mentioned — [slotopol/server](https://github.com/slotopol/server)
- pokie: lists "sticky respins", "Lock & Spin" and jackpots among modelled features; jackpot type (fixed vs progressive) not established — [fromstan/pokie](https://github.com/fromstan/pokie)
- problab: jackpot support is on the roadmap only — [pkg.go.dev problab](https://pkg.go.dev/github.com/zintix-labs/problab)
- walidelkersh/slot-simulation-engine: README claims "fully supporting cascades, hold-and-spin, and progressive jackpots" (1-star project, claim not verified) — [repo](https://github.com/walidelkersh/slot-simulation-engine)
- walidelkersh/last-breath: "A hold-and-spin game in the browser... Each dive is solved exactly" with a show-the-maths switch (C#, MIT, 0 stars) — [repo](https://github.com/walidelkersh/last-breath)
- enocketienne-eng/BubbleGum: "web-playable Hold-and-Spin slot demo" (JS, 0 stars, no license) — [repo](https://github.com/enocketienne-eng/BubbleGum)
- Stake math-sdk, slot-engine, slotsgamecore7, Z1000k: no jackpot or hold-and-spin support stated on their repo pages — [math-sdk](https://github.com/engineio/math-sdk); [slot-engine](https://github.com/slot-engine/slot-engine); [slotsgamecore7](https://github.com/zhs007/slotsgamecore7); [open-source-slots](https://github.com/Z1000k/open-source-slots)

### Inferences
- Plainly: there is no reusable open-source progressive-jackpot controller (multi-level, linked across games, must-hit-by). It is a small amount of code (meters, contribution rates, seed/reset, hidden trigger value, persistence) and is best built as a separate service that all games on the cabinet report wagers to.
- Hold-and-spin with fixed Mini/Minor/Major/Grand prizes awarded by coin symbols or full-screen fill is a game feature, and pokie is the only established library that names it; in any other engine it must be custom-coded and its RTP obtained by Monte Carlo (or a Markov-chain solve over number of locked positions).
- Absence on the Stake-oriented tools is structural: pre-computed static outcome tables cannot express a shared, state-dependent progressive meter.

### Gaps
- pokie's jackpot and Lock & Spin implementation details (README sub-page returned 404) — needs reading the repo docs/source.
- slotopol jackpot win condition and default rate — needs source inspection.

## 4. Free references for designing slot math (PAR sheets, papers, books, blogs) incl. progressive contribution, seed values, jackpots in RTP

### Takeaway
Good free material exists for base-game math (real PAR sheets analysed by Harrigan & Dixon, slotopol's wiki math models and scanner output, Balabanov's book repo) and for must-hit-by math (Wizard of Odds), but there is no single free, authoritative text on progressive design; the best book (Barboianu) is paid.

### Cited Findings
- Harrigan & Dixon, "PAR Sheets, probabilities, and slot machine play: Implications for problem and non-problem gambling", Journal of Gambling Issues 23, June 2009, pp. 81-110; based on PAR sheets for four Ontario slot games obtained via Freedom of Information requests; free full text — [JGI archive](https://epe.bac-lac.gc.ca/100/201/300/jrn_gambling_issues/html/2009/no23/issue23/06harrigan.html)
- Follow-up Harrigan/Dixon work on multiple payback versions of the same game ("Government sanctioned 'tight' and 'loose' slot machines") is also freely hosted — [PDF](https://uwaterloo.ca/reasoning-decision-making-lab/sites/default/files/uploads/files/HarDixMacCol_2011.pdf)
- Wizard of Odds "Mystery Progressives": assumes "a jackpot is equally likely to trigger anywhere between the starting value and must-hit-by maximum"; average value of a must-hit-by jackpot as a fraction of coin-in is "r + 2*r*n/(m-n)" (r = meter rise rate, m = must-hit-by max; n is the start/seed value by context); break-even jackpot "j = m × (1-f)/(1-f+r)" (short-term) and "j = m × (1-f-r)/(1-f+r)" (long-term), f = return from fixed wins; rule of thumb to triple the meter rise to account for reseed value; WMS example levels: Minor $25 start / $50 must-hit, Major $200 start / $500 must-hit; on WMS games the meter rose at ~0.00582 x money won — [Wizard of Odds](https://wizardofodds.com/games/slots/mystery-jackpot/)
- Same page warns AGS must-hit-by machines do not follow the uniform assumption; a River Dragons version with $4,000 start / $5,000 max had a calculated average hit point of $4,945.49 (i.e. heavily back-loaded trigger) — [Wizard of Odds](https://wizardofodds.com/games/slots/mystery-jackpot/)
- Wizard of Odds slots section also has deconstructions/appendices (e.g. "Analysis of the 21 Bell slot machine", "Analysis of Red, White, & Blue slot machine", ~4,000 recorded spins on a Reno machine) and an Ainsworth mystery-jackpot page — [Wizard of Odds slots](https://wizardofodds.com/games/slots/)
- Pennsylvania regulation example for a must-hit-by mystery bonus: trigger is "a random dollar value preselected by an electronic random number generator" between a minimum and maximum; one rule shows max $1,000 with 2% incremental contribution rate [search-summary level] — [58 Pa. Code § 643c.1](https://www.law.cornell.edu/regulations/pennsylvania/58-Pa-Code-SS-643c-1)
- Nevada Gaming Control Board document on a configurable Must Hit By modification (operator may reduce the increment rate of meters) [search-summary level] — [NGCB PDF](https://prod.gaming.nv.gov/contentassets/3a632692f87340bf9890a9784fd3f1aa/must-hit-by.pdf)
- Wikipedia: on a win the progressive "is reset to a predetermined value, and resumes increasing under the same rule"; break-even is hard to compute for slots because base payback is normally unknown — [Wikipedia: Progressive jackpot](https://en.wikipedia.org/wiki/Progressive_jackpot)
- Quigley & Revie (2014), "Risk assessment of progressive casino games" (Strathclyde) — academic treatment of progressive jackpot risk; free PDF [title seen in search; content not read] — [Strathprints](https://strathprints.strath.ac.uk/51988/1/Quigley_Revie_GBE_2014_Risk_assessment_of_progressive_casino_games.pdf)
- Todor Balabanov, "Secrets of Slot Machine Mathematics Development Revealed": GitHub repo of book materials with `book`, `simulator` folders and a sample PAR sheet file `PAR-Sheet-Bingo-Tropical-Hot.ods`; 73 commits, last push 2026-08-20 — [repo](https://github.com/TodorBalabanov/Secrets-of-Slot-Machine-Mathematics-Development-Revealed)
- slotopol wiki: math model write-ups (single/dual reel set with recursive free spins, bonus-buy pricing, PAR sheet statistical metrics) and scanner output serve as worked open PAR sheets for 350+ games — [slotopol wiki](https://github.com/slotopol/server/wiki)
- Catalin Barboianu, "The Mathematics of Slots: Configurations, Combinations, Probabilities" (Infarom, 2013, 366 pp.) is a paid book (~$39); he also has a free paper on retrieving a slot's missing parametric configuration — [Infarom](https://www.probability.infarom.ro/retrieval.html)
- easy.vegas hosts a "Slot Machine PAR Sheets" page (collection/explainer of real PAR sheets) [content not read] — [easy.vegas](https://www.easy.vegas/games/slots/par-sheets)
- AndrewShmig/SlotMathCanBeFun — repo for a book "SlotMath (can be fun?)" (2014, 1 star) [content not read] — [repo](https://github.com/AndrewShmig/SlotMathCanBeFun)

### Inferences
- Jackpot RTP accounting (derivation, consistent with the Wizard of Odds expression): for a must-hit-by level with seed s, ceiling m, contribution rate r (fraction of each wager) and a uniform hidden trigger, the average payout is (s+m)/2, the average coin-in per hit is (m-s)/(2r), so the level's RTP = r(m+s)/(m-s) = r + 2rs/(m-s). The first term is the visible increment; the second is the cost of reseeding. Example: s=$25, m=$50, r=0.5% gives 0.5% + 0.5% = 1.0% of RTP. Narrow seed-to-ceiling ranges make reseed cost dominate.
- For a symbol-triggered (non-mystery) progressive with per-spin hit probability p at bet b: RTP contribution = r + p·s/b (increment rate plus seed value times hit frequency per unit wagered). Total game RTP = base-game + features + sum over jackpot levels of those terms. This is standard industry accounting but I did not find a free authoritative source stating it in this form.
- Home-build design implication: because no money is at stake, a back-loaded trigger distribution (like the AGS behaviour described) or a uniform one is a pure game-feel choice; uniform gives more surprise, back-loaded gives more "it's about to hit" tension.
- Typical commercial splits (roughly 1-5% of RTP devoted to all progressive levels combined) are commonly cited in the industry but I have no verified source for specific numbers; the only sourced rate here is the 2% Pennsylvania example.

### Gaps
- No free, authoritative source found giving typical contribution rates/seed values per level for Mini/Minor/Major/Grand link-style games.
- No free published PAR sheet for a modern hold-and-spin or ways game was located; published PAR sheets are older stepper/5-reel line games.
- Balabanov book: license and whether a compiled PDF is free were not confirmed.

## 5. RNG approaches used by these projects; what is appropriate for a non-regulated home build

### Takeaway
Projects use ordinary fast PRNGs by default (Math.random, PCG64, Xoshiro) with optional CSPRNGs (ChaCha20, Node crypto, Python secrets); nobody claims certification. For a home machine any well-seeded modern PRNG or the OS CSPRNG is more than adequate; the things that matter for feel are unbiased index selection, independent spins, and seedable reproducibility for simulation.

### Cited Findings
- pokie: default `PseudorandomNumberGenerator` "uses `Math.random()` and is not cryptographically secure"; `SecureRandomNumberGenerator` uses Node `crypto.randomInt` and is "a building block, not an RNG certification" — [fromstan/pokie](https://github.com/fromstan/pokie)
- problab: default RNG is ChaCha20 with an explicit PCG64 mode; seeds are reproducible with seed-based replay — [pkg.go.dev problab](https://pkg.go.dev/github.com/zintix-labs/problab)
- walidelkersh/slot-simulation-engine: JavaScript side uses Xoshiro128++; Python backend uses the `secrets` CSPRNG for spins — [repo](https://github.com/walidelkersh/slot-simulation-engine)
- slotopol/server: has a `prng` package in the repo; algorithm not named on the README — [slotopol/server](https://github.com/slotopol/server)
- Regulated practice for mystery jackpots: trigger value is preselected by an electronic RNG within a min-max range — [58 Pa. Code § 643c.1](https://www.law.cornell.edu/regulations/pennsylvania/58-Pa-Code-SS-643c-1)

### Inferences
- Recommended for the home build: use the platform CSPRNG for live play (Go `crypto/rand` or ChaCha8/`math/rand/v2`, Node `crypto.randomInt`, Python `secrets`, .NET `RandomNumberGenerator`) since speed is irrelevant at one spin per few seconds; use a fast seedable PRNG (PCG64, xoshiro256**) for Monte Carlo runs of 10^8-10^9 spins so results are reproducible.
- Avoid modulo bias when mapping random numbers to reel stops (use rejection sampling / library bounded-int functions), draw each reel stop independently, and do not use "RTP controller"/PID-style outcome steering (as in The-Chamelot-Engine and "RTP manageable" bundles) if authentic casino feel is the goal: real Class III machines produce independent spins from fixed reel strips, and compensated behaviour feels different and invalidates the PAR-sheet math.
- Persist jackpot meters and the hidden must-hit-by trigger to disk atomically; that state, not RNG quality, is the practical reliability risk on a home cabinet.
- Hardware RNGs and certification (GLI-11/GLI-19 statistical testing) are unnecessary for an amusement-only device; this is a judgement, no source was consulted on Florida law in this note (out of scope).

### Gaps
- RNG used by Stake math-sdk, slot-engine, slotsgamecore7 and slotopol's `prng` package not determined.
- No source consulted on GLI RNG standards; mentioned only as context.
