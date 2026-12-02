# DIY Home Slot Machine Cabinet and Hardware Builds (as of December 2026)

> **Researcher's note on verification.** Page fetching was blocked in this session (ultimarc.com and flsenate.gov did not resolve; they are outside the session's allowed network domains), so **every finding below comes from web-search result summaries, not from reading the primary page in full**. Treat all prices and quotes as "search-snippet verified only". Items I could not source at all are in the Gaps sections, some with clearly labelled unverified background knowledge. Scope constraint honoured: no bill acceptors, coin mechs, hoppers or ticket printers are recommended; where a cited build used one, that is flagged as deliberately excluded.

## 1. What documented DIY slot machine builds exist?

### Takeaway
Full-size, PC-driven, multi-game *video* slot builds are thinly documented: the best sources are a handful of forum threads (Poker Chip Forum, BYOAC/arcadecontrols, Desert Island Fruits, Fruit-Emu, NewLifeGames). Instructables/Hackaday/Hackster coverage is almost entirely small Arduino or Pi novelty reel machines, useful for lever and button ideas but not for cabinets.

### Cited Findings

**Closest matches to the target build (PC + touchscreen + real slot buttons, amusement only)**

- **Poker Chip Forum, "Making a slot machine for my casino parties" (original thread).** Goal: a portable, realistic slot that runs on a laptop in landscape mode on a large touchscreen, for no-wager "fun night" parties, so cash-handling peripherals were skipped. The builder made custom backgrounds and reels in Word. He found new touchscreens larger than laptop size cost $500+ and bought a used 24" Dell touchscreen monitor for about $299. — [Poker Chip Forum](https://www.pokerchipforum.com/threads/making-a-slot-machine-for-my-casino-parties.84686/)
- **Poker Chip Forum, "Adding hardware to step up our slot machine game!" (follow-up).** The same builder has run slot software on a touchscreen laptop mirrored to a large touchscreen monitor since 2021. Added hardware: genuine IGT buttons, a button control module, a beacon (candle) light, a speaker and a USB hub. Stated budget $1,500 to $2,000 and a 4 to 6 month timeline. Software is AllJ slot software, configured to hit on about 25 to 30 percent of spins with a 135 percent payout of "bet" (party-friendly). Cabinet: built around the monitor and control panel, acrylic control panel from TAP Plastics, side profile drawn full size on plywood and two copies cut with a jigsaw. He also notes real full-size slot machines are "too big, too heavy (400 pounds and up)", which is why he builds from parts. **Note: this build also adds a TransAct Epic 950 TITO voucher printer; that component is deliberately excluded from our build.** — [Poker Chip Forum](https://www.pokerchipforum.com/threads/adding-hardware-to-step-up-our-slot-machine-game.112811/)
- **AllJ Software, "Build Your Own Slot Machine (DIY): Parts List & Steps".** Vendor guide listing component categories: cabinet, touchscreen, mini-PC, buttons, software, speakers, optional lights and printer. No prices given. — [AllJ Software](https://www.alljsoftware.com/build-your-own-slot-machine.asp)
- **BYOAC (arcadecontrols.com), "Build your own Video Slot machine" (started Feb 20, 2010, ~21,300 views).** A member runs Masque Publishing slot games (titles named: Little Green Men, Texas Tea, WMS Double Pack) on a touchscreen and wired a real slot machine spin button through an I-PAC so either the screen or the button spins. Another member reported newer Phantom EFX games lost touch calibration in full-screen mode but worked windowed. — [BYOAC forum](http://forum.arcadecontrols.com/index.php?topic=100427.0)
- **Desert Island Fruits, "Building a Dual Screen slot cabinet with Novomatic Emulator".** Dual-screen cabinet running the Novomatic "gaminator" emulator (10 slot games), button panel through an Ultimarc I-PAC2, cheap used Windows XP PC. The builder noted the MFME fruit-machine emulator does not fit well full screen. Post is roughly six years old. — [Desert Island Fruits](https://www.desertislandfruits.com/forum/index.php?%2Ftopic%2F2604-building-a-dual-screen-slot-cabinet-with-novomatic-emulator%2F=)
- **Fruit-Emu, "slots R Fun table top".** Table-top cabinet: I-PAC2 for 16 buttons, Ultimarc PacDrive for button lamps, 16:10 monitor, PC. Games mapped to I-PAC2 button numbers and PacDrive light outputs. Lesson: "the wiring takes a lot more room than planned". — [Fruit-Emu](https://www.fruit-emu.com/forums/topic/54451-slots-r-fun-table-top/)
- **NewLifeGames, "Homemade video slot?"** Builder swapped a 17" CRT touchscreen for a 19" LCD touchscreen, runs IGT slot games, cabinet made of 3/4" plywood. — [NewLifeGames forum](http://newlifegames.net/nlg/index.php?topic=3178)
- **Poker Chip Forum, "Raspberry Pi slot machines? Video poker?"** A thread exists on Pi-based slot/video poker machines (content not retrieved). — [Poker Chip Forum](https://www.pokerchipforum.com/threads/raspberry-pi-slot-machines-video-poker.62964/)

**Smaller maker builds (useful for lever, button and enclosure technique)**

- **Instructables, "Chocolate Slot Machine".** Raspberry Pi 3 plus a servo controller HAT driving physical reels; spin triggered by space bar or a switch on GPIO 18. Pull arm made from a cheap Home Depot door lever, PVC pipe and a 3D-printed knob. First prototype framed from 2x2 lumber and plywood. — [Instructables](https://instructables.com/Chocolate-Slot-Machine)
- **Hackaday / Hackster, John Bradnam "One Arm Bandit".** Open-source three-colour LED matrix slot on an Arduino Pro Mini with a spring-loaded 3D-printed handle that triggers the spin. — [Hackaday tag page](https://hackaday.com/tag/fruit-machine); [Hackster](https://www.hackster.io/john-bradnam/one-arm-bandit-7755ef)
- **Hackaday 2024 Tiny Games Contest micro one-armed bandit.** Adafruit 5x5 NeoPixel grid on a SAMD21 QT Py. — [Hackaday](https://hackaday.com/2024/09/11/2024-tiny-games-contest-micro-one-armed-bandit-hits-the-cuteness-jackpot)
- **Hackster, "Alien Invasion Slot Machine".** Two ATmega328P microcontrollers, 20x4 I2C LCD menu, enclosure added after the electronics were complete. — [Hackster](https://www.hackster.io/bitsandbots/alien-invasion-slot-machine-f40173)
- **Adafruit Learn, "RGB Matrix Slot Machine".** — [Adafruit](https://learn.adafruit.com/rgb-matrix-slot-machine.md?view=all)
- **Playful Technology, arduino-fruitmachine (GitHub).** — [GitHub](https://github.com/playfultechnology/arduino-fruitmachine)
- **element14, "Raspberry PySlots".** Pi slot machine costume with NeoPixels and a pull arm. — [element14](https://community.element14.com/products/raspberry-pi/raspberrypi_projects/b/blog/posts/raspberry-pyslots-the-costume---the-slot-machine-neopixels-pull-arm-and-finishing-things-up)
- **Tom's Hardware, Pi slot machine that plays random videos.** 3D-printed case, 13,000 mAh power bank. — [Tom's Hardware](https://www.tomshardware.com/news/this-raspberry-pi-slot-machine-plays-random-videos)
- **Instructables "Slot Machine Game"** suggests adding a coin acceptor and crank switch; **the coin acceptor is deliberately excluded here**, the crank switch idea is usable. — [Instructables](https://instructables.com/Slot-Machine-Game)

**Arcade-cabinet build references (transferable woodworking and layout)**

- Full-size Pi arcade cabinet for a reported total of $650 CAD; largest expenses were monitor, paint, joysticks, Pi and wood. — [Medium / The Startup](https://medium.com/swlh/how-to-build-a-raspberry-pi-arcade-machine-3de4df2894c6)
- Engadget advises mocking up controls on cardboard before drilling, and notes an old monitor and PC remove two major purchases and a DIY enclosure can beat a CNC-cut kit. — [Engadget](https://engadget.com/2245480/diy-retro-arcade-cabinet-what-you-need/)
- Raspberry Pi magazine's cabinet series covers fitting a Pi, monitor, speakers and control panel into an empty cabinet. — [raspberrypi.com](https://www.raspberrypi.com/news/build-an-arcade-cabinet-hackspace-35/)
- A Hackaday.io builder found third-party Pi power supplies caused under-voltage; use the official supply. — [Hackaday.io](https://hackaday.io/project/20093-desktop-arcade-machine-3d-printed-retropie)

### Inferences
- The proven hobbyist recipe is consistent across threads: PC (laptop or mini-PC) + touchscreen monitor + genuine slot buttons wired to a keyboard-emulating encoder (I-PAC2) + optional lamp driver (PacDrive/PacLED64) + plywood or MDF cabinet. A browser/PixiJS game slots into this unchanged because the encoder just sends keystrokes.
- The Poker Chip Forum builder's $1,500 to $2,000 budget included a TITO printer; without it the same build should land lower.
- Design the software so that touch and physical buttons are both first-class inputs, and test fullscreen touch calibration early (the Phantom EFX fullscreen calibration issue is the kind of problem that appears late).
- Leave much more internal volume for wiring than seems necessary (Fruit-Emu lesson).

### Gaps
- No YouTube build logs, Reddit threads (r/cade, r/raspberry_pi, slot collector subs) or GitHub cabinet projects surfaced in search with enough detail to cite. They likely exist but were not found.
- Thread contents were seen only as search summaries; full parts lists, photos and exact costs for the Desert Island Fruits, NewLifeGames and BYOAC builds were not retrieved.
- No documented build was found that uses a Raspberry Pi 5 or N100 with a browser-based (HTML5/PixiJS) slot game in a full cabinet.

## 2. Compute: Raspberry Pi 5 vs N100-class mini-PC; Chromium kiosk on Linux

### Takeaway
An Intel N100/N150 mini-PC is the safer choice for 1080p60 WebGL on one or two displays: its iGPU is materially stronger and Chromium GPU acceleration on Intel is less fragile than on the Pi. In 2026 the DRAM shortage erased most of the Pi 5's price advantage, so the mini-PC is also competitive on cost.

### Cited Findings

**Performance**
- CNX Software's comparison lists FP32 GPU throughput of roughly 288 GFLOPS for the N100's UHD Graphics (24 EUs) versus about 120 for the Pi 5's VideoCore VII, and characterises the N100's iGPU as well beyond the Pi 5's. — [CNX Software](https://www.cnx-software.com/2024/04/29/raspberry-pi-5-intel-n100-mini-pc-comparison-features-benchmarks-price/)
- CPU results vary by workload: Geekbench puts the N100 well ahead, while one reviewer's sysbench run found the N100 only about 9% faster. — [cpu-monkey](https://www.cpu-monkey.com/en/compare_cpu-raspberry_pi_5_b_broadcom_bcm2712-vs-intel_processor_n100); [The DIY Life](https://www.the-diy-life.com/raspberry-pi-5-vs-intel-n100-pc-which-is-right-for-you/)
- Jeff Geerling has a dedicated comparison on whether an N100 is better value than a Pi. — [jeffgeerling.com](https://jeffgeerling.com/blog/2025/intel-n100-better-value-raspberry-pi)
- Real-world Pi 5 WebGL data point (forum user, WebGL Aquarium): about 38 FPS at 500 fish and 18 FPS at 5,000 fish, where a 2021 Amazon Fire tablet held 60 FPS at 500. Overclocking the V3D GPU to 1150 MHz made a noticeable difference. — [Raspberry Pi Forums, Pi 5 discussion thread](https://forums.raspberrypi.com/viewtopic.php?t=356922&start=1050)
- Pi Chromium can silently fall back to software WebGL ("WebGL: Software only, hardware acceleration unavailable"); one user found enabling Vulkan broke WebGL and disabling it restored WebGL and better FPS. Check `chrome://gpu`. — [Raspberry Pi Forums](https://forums.raspberrypi.com/viewtopic.php?t=390106)
- On older Pi hardware, overlapping transparent HTML elements over a WebGL canvas had a large performance cost. — [Raspberry Pi Forums](https://forums.raspberrypi.com/viewtopic.php?p=754220)

**Prices (2026 DRAM shortage)**
- Raspberry Pi raised prices several times in 2026 citing memory costs; the Pi 5 8GB was $80 MSRP as of November 2025. — [raspberrypi.com](https://raspberrypi.com/news/more-memory-driven-price-rises); [Tom's Hardware](https://www.tomshardware.com/raspberry-pi/component-shortages-drive-raspberry-pi-prices-up-by-up-to-23-percent-escalating-lpddr4-lpddr5-costs-trigger-the-third-price-hike-of-the-year)
- Pi 5 current pricing is **conflicting**: Phoronix reporting gives 4GB $110, 8GB $180, 16GB $305 before a November 2, 2026 round that took the 16GB to $385 — [Phoronix](https://phoronix.com/news/Raspberry-Pi-5-16GB-385); a Tom's Hardware table lists the 8GB at $130 in April and October 2026 — [Tom's Hardware](https://www.tomshardware.com/raspberry-pi/raspberry-pi-5-price-increases-drastically-as-ai-shortage-bites-16gb-version-now-usd205-second-price-increase-in-three-months-over-70-percent-more-expensive-than-original-msrp). An October 2026 round raised 2GB models (Pi 5 2GB to $77.50). — [Phoronix](https://www.phoronix.com/news/Raspberry-Pi-5-2GB-Price-77.50); November 2026 increase: [GamingOnLinux](https://www.gamingonlinux.com/2026/11/raspberry-pi-has-another-price-increase-thanks-to-ai-data-centres/)
- Jeff Geerling (January 2026): a fully kitted 16GB/512GB Pi 5 setup had reached the same price as a comparable mini-PC. — [jeffgeerling.com](https://www.jeffgeerling.com/blog/2026/raspberry-pi-cheaper-than-mini-pc/)
- A GMKtec N100 mini-PC was cited at $246.99 as of January 2026. — [StarryHope](https://www.starryhope.com/minipcs/dram-price-spike-mini-pc-raspberry-pi-2026/)
- N150 mini-PCs with 16GB RAM and 500/512GB SSD: 15 in-stock listings ranged $280.79 to $549.99, median $349 (Beelink Mini S13 at $349). — [ComputingForGeeks](https://computingforgeeks.com/mini-pc-prices/)
- Pre-shortage baseline was about $150 for an N100/N150 with 16GB and 256GB storage. — [Slickdeals thread](https://slickdeals.net/f/19595052-any-decent-deals-on-budget-mini-pc-intel-n150-or-similar-for-home-automation-server)
- Alternative deal points: a Ryzen mini-PC with 16GB at $208 — [PCWorld](https://www.pcworld.com/article/3042527/this-ryzen-mini-pc-with-16gb-ram-is-a-steal-for-just-208-right-now.html); TechRadar's best sub-$300 PC pick for October 2026 — [TechRadar](https://www.techradar.com/pro/what-is-the-best-pc-under-usd300-in-october-2026-this-16-core-xeon-mini-pc-with-16gb-ram-from-newegg-gets-my-vote)

**Chromium kiosk setup**
- Raspberry Pi's official kiosk tutorial launches Chromium from a labwc autostart file at desktop load, with a wait loop that checks Chromium is running. — [raspberrypi.com tutorial](https://www.raspberrypi.com/tutorials/how-to-use-a-raspberry-pi-in-kiosk-mode/)
- labwc is the default Wayland compositor on current Raspberry Pi OS (replaced wayfire). — [raspberrypi.com](https://www.raspberrypi.com/news/a-new-release-of-raspberry-pi-os/)
- Typical flags: `--kiosk --ozone-platform=wayland` — [Core Electronics](https://core-electronics.com.au/guides/raspberry-pi-kiosk-mode-setup/); plus `--noerrdialogs --disable-infobars`, DPMS disabled via `wlr-randr` in autostart, and labwc screensaver timeout set to 0 in `rc.xml`. — [linuxjunkies.org](https://linuxjunkies.org/guides/raspberry-pi-kiosk-mode)
- `wlr-randr --output <name>` targets and transforms (rotates) a specific output, e.g. for a portrait screen. — [Home Assistant community](https://community.home-assistant.io/t/kiosk-mode-for-raspberry-pi-with-touch-display/821196?page=6)

**Dual-monitor kiosk**
- Working pattern reported on a Pi 4 with two monitors (X11): one Chromium command per screen with `DISPLAY=:0`, `--kiosk --start-fullscreen`, `--window-position=0,0` and `--window-position=1920,0`, and a **different `--user-data-dir` for each**. — [MagicMirror forum](https://forum.magicmirror.builders/topic/12125/rpi-4-and-two-monitors/51)
- Without separate user-data dirs you get one Chromium instance with two windows, not two instances. Combining `--kiosk` with `--window-size` is contradictory. Older Chromium versions sometimes ignored `--window-position` in kiosk mode and stacked both windows on one display. — [chromium-discuss: kiosk with 2 monitors](https://groups.google.com/a/chromium.org/g/chromium-discuss/c/az7Vct41XsM); [chromium-discuss: --kiosk does not respect --window-position](https://groups.google.com/a/chromium.org/g/chromium-discuss/c/iF9_3pY18_E)
- Separate profiles do **not** share localStorage, which broke one user's two-screen app. — [chromium-discuss](https://groups.google.com/a/chromium.org/g/chromium-discuss/c/zPi3gOzT-9w)

### Inferences
- For a PixiJS slot (2D sprites, particles, a few filters) a Pi 5 can probably hold 60 fps at 1080p on one screen if effects are restrained, but headroom is thin and a second 1080p display plus video/animated toppers makes it risky. The N100 gives comfortable headroom for dual 1080p. This is inferred from the GPU gap and the Aquarium numbers; no direct PixiJS benchmark was found.
- Because separate Chromium profiles do not share localStorage, a two-screen game should sync the top screen (paytable/attract/bonus) to the main screen via a local WebSocket server or BroadcastChannel within one profile, or simpler: run **one** kiosk window spanning both displays as a single 1920x2160 (stacked) canvas. Electron or a Godot/Unity native build avoids the browser multi-window problem entirely.
- On Wayland, `--window-position` is generally not honoured by compositors; per-output placement needs compositor window rules (labwc) or running the kiosk under X11. This is my inference; the cited working examples are X11.
- Given late-2026 pricing (Pi 5 8GB at $130 to $180 plus PSU, cooler, case and storage versus a complete N150 16GB box at roughly $280 to $350), the Pi no longer wins clearly on cost for this use.

### Gaps
- No primary benchmark of PixiJS, Unity WebGL or Godot exports at 1080p60 on a Pi 5 or N100 was found. Must be tested with the actual game.
- Exact current (December 2026) Pi 5 8GB price is unresolved ($130 vs $180 in conflicting reports); check an authorised reseller.
- No late-2026 retail price for a specific N100 unit was found; the $281 to $550 range is for N150 16GB units and dates from the first half of 2026.
- Unverified background (researcher's general knowledge, not sourced): on Ubuntu/Debian with an N100, a common kiosk recipe is auto-login plus a systemd user service or a minimal compositor such as `cage` launching `chromium --kiosk`; Unity builds for Linux x86-64 run natively on an N100 but Unity has no official Raspberry Pi desktop player, while Godot 4 exports to Linux arm64. Verify before relying on these.

## 3. Displays and touchscreens

### Takeaway
Commercial open-frame PCAP touch monitors at 32" cost $1,000 to $1,900 new, which dominates the budget; hobby builders instead buy used consumer or commercial touch monitors in the 19" to 24" range for a few hundred dollars. Reusing a real slot cabinet's LCD is possible but poorly documented.

### Cited Findings
- ViewSonic TD3207: 32" open-frame, 1080p, 450 nits, 10-point PCAP, USB-B touch, VESA 200x100 and 400x200, rated for 24/7 operation; $1,029.99. — [ViewSonic](https://www.viewsonic.com/us/products/td3207.html); [B&H](https://www.bhphotovideo.com/c/product/1798898-REG/viewsonic_td3207_32_open_frame_touch.html)
- Elo 3263L: 32" Full HD open-frame, PCAP (TouchPro, 40 touch), mountable landscape, portrait or face-up; listed at $1,433.78 at Walmart. — [Elo](https://elotouch.com/open-frame-touchscreens-3263l.html); [Walmart listing](https://www.walmart.com/ip/119989157)
- Elo E343671 31.5" PCAP: $1,209.99 at Newegg (out of stock when seen). — [Newegg](https://www.newegg.com/elo-touch-solutions-e343671-31-5-pcap/p/N82E16849109189)
- Faytech 32" open-frame capacitive: $1,898.87, front IP65. — [Faytech](https://www.faytech.us/product/32-capacitive-touchscreen-monitor/)
- An Elo 43" commercial PCAP touch monitor was seen at $2,006.14 (model not identified in the result). — [Walmart listing](https://www.walmart.com/ip/119989157) (unverified: price surfaced in the same search result set; confirm model and listing)
- Hobby reality check: new touchscreens above laptop size were $500+; a used 24" Dell touchscreen monitor cost about $299. — [Poker Chip Forum](https://www.pokerchipforum.com/threads/making-a-slot-machine-for-my-casino-parties.84686/)
- A NewLifeGames builder used a 19" LCD touchscreen (replacing a 17" CRT touch unit) for IGT games. — [NewLifeGames](http://newlifegames.net/nlg/index.php?topic=3178)
- Existing hobby builds used dual-screen layouts (Novomatic-style top and bottom) and a 16:10 monitor for a table-top. — [Desert Island Fruits](https://www.desertislandfruits.com/forum/index.php?%2Ftopic%2F2604-building-a-dual-screen-slot-cabinet-with-novomatic-emulator%2F=); [Fruit-Emu](https://www.fruit-emu.com/forums/topic/54451-slots-r-fun-table-top/)
- For arcade-cabinet retrofits, builders fit 17" or larger LCDs into small casino cabinets and 25" 1080p LCDs into arcade cabinets. — [BYOAC](https://forum.arcadecontrols.com/index.php/topic,112667.0.html)

### Inferences
- The cost-effective layout for a home build is dual 22" to 24" 1080p monitors stacked (bottom one touch, top one non-touch), using a used touch monitor ($150 to $300) and any consumer monitor. A single 32" portrait open-frame PCAP unit gives the modern look but adds roughly $1,000.
- USB HID PCAP touch monitors work driverless on Linux and Windows; with two displays the touch device must be mapped to the correct output (compositor/xinput setting), otherwise touches land scaled across both screens. This is general knowledge, not from a cited source.
- Touchscreen is optional if the button deck covers bet/lines/spin/menu; several cited builds used both.

### Gaps
- No pricing or sourcing found for curved "J" slot monitors (43" class) or for consumer 43" curved monitors used in slot builds. Unverified background: genuine J-curve casino panels are proprietary to cabinets such as IGT CrystalCurve or Aristocrat Arc and usually use LVDS/V-by-One interfaces that are impractical to drive from a PC without the original controller; a 32" to 43" portrait flat panel is the realistic DIY substitute.
- No verified used-market prices for open-frame Elo units (eBay) were retrieved. Unverified background: used 19" to 22" Elo open-frame units commonly sell well under $150 and are a standard hobbyist choice.
- No source found on reusing original slot LCDs. Unverified background: many 2000s-2010s cabinets (IGT, Bally, WMS) use Kortek, Wells-Gardner or Ceronix LCDs with VGA or DVI input that work on a PC, while their touch overlays are often 3M MicroTouch or Elo serial (RS-232) controllers that need a serial-to-USB adapter and driver; treat as needing confirmation per model.

## 4. Button decks, encoders and LED control

### Takeaway
Genuine Gamesman/Suzo-Happ illuminated gaming pushbuttons cost about $23 to $33 each new; an Ultimarc I-PAC 2 (about $50) turns them into keyboard keys, and a PacLED64 ($59 to $73) or an I-PAC Ultimate I/O ($104, inputs plus LED outputs on one board) lights them under software control. Generic zero-delay encoders ($9 to $22) are the budget route.

### Cited Findings

**Buttons**
- Gamesman GPB350-Z3 LED pushbutton (for Aristocrat games): $32.77 each. — [Suzo-Happ](https://na.suzohapp.com/products/pushbuttons/GPB350-Z3)
- Gamesman GPB510 illuminated pushbutton for Konami, 12V LED, includes legend and cap, square: $23.12 each. — [Suzo-Happ](https://na.suzohapp.com/products/pushbuttons/GPB510)
- Gamesman GPB583 six-sided pushbutton for Konami games (price not shown). — [Suzo-Happ](https://na.suzohapp.com/products/pushbuttons/GPB583)
- Suzo-Happ 54L-0004-512P1Z rectangular illuminated pushbutton, 14 VDC (price not shown). — [Suzo-Happ](https://na.suzohapp.com/products/pushbuttons/54L-0004-512P1Z)
- Suzo-Happ "14V Economy Illuminated Pushbutton Set (6 Buttons)", part CMBGKIT (price not shown). — [Suzo-Happ](https://na.suzohapp.com/products/pushbuttons/CMBGKIT)
- Used "Medium Rectangular Video Lottery Terminal Pushbutton" (Suzo-Happ brand) sold on eBay. — [eBay](https://ebay.com/itm/184804353921)
- Used genuine IGT buttons with a button control module were the choice of the Poker Chip Forum builder. — [Poker Chip Forum](https://www.pokerchipforum.com/threads/adding-hardware-to-step-up-our-slot-machine-game.112811/)

**Encoders**
- Ultimarc I-PAC 2: 32 inputs plus trackball/spinner connector; $49.99 at one reseller; about GBP 49.99 on eBay UK with USB cable and wiring kit. Appears to the PC as a keyboard. — [reach.dog listing](https://reach.dog/shop/performance-gaming/products/i-pac2); [eBay UK](https://www.ebay.com/itm/111743087973)
- Ultimarc I-PAC Ultimate I/O (inputs plus LED outputs): $104. — [Paradise Arcade Shop](https://paradisearcadeshop.com/products/i-pac-ultimate-io); [Arcade Renovations](https://www.arcaderenovations.com/ultimarc-ipac-ultimate-io.html)
- Zero Delay USB encoder PCB: $13.95 at Paradise Arcade Shop, works with Raspberry Pi; generic kits on eBay about $9 to $13; LED-capable variants $21.99 to $37.99. — [Paradise Arcade Shop](https://paradisearcadeshop.com/products/pc-zero-delay-encoder-pcb); [eBay](https://www.ebay.com/p/1379447649)

**LED control**
- Ultimarc PacLED64: 64 LED channels, 256 brightness levels; $72.95 at Paradise Arcade Shop, from $58.95 at Arcade Renovations. — [Paradise Arcade Shop](https://paradisearcadeshop.com/products/pacled64); [Arcade Renovations](https://www.arcaderenovations.com/ultimarc-pacled64.html); [Ultimarc](https://ultimarc.com/led-and-output-controllers/pacled64)
- Ultimarc PacDrive (USB output/LED driver) was used to drive button lamps in the Fruit-Emu table-top build. — [Ultimarc](https://www.ultimarc.com/output/led-and-output-controllers/pac-drive/); [Fruit-Emu](https://www.fruit-emu.com/forums/topic/54451-slots-r-fun-table-top/)

### Inferences
- A typical deck needs 6 to 12 buttons (e.g. cash-out/menu, help, bet one, bet max, 3 to 5 line or bet-level buttons, and a large spin button). At $23 to $33 each new, a genuine deck costs about $150 to $400; used pulls from eBay or a donor button panel are much cheaper.
- Voltage matters: gaming buttons are 12V to 14V lamps/LEDs (per the Suzo-Happ listings), so they need a 12V supply and a driver (PacLED64 channels sink current for 5V LEDs; 12V lamps need the PacDrive, a MOSFET/ULN2803 stage or the button's own LED board). Check each button's lamp spec before wiring.
- Zero-delay encoders present as a gamepad, not a keyboard. Browser games would need the Gamepad API, so the I-PAC (keyboard) or a Pico/Arduino running keyboard-HID firmware is a better match for a browser-based game.
- The I-PAC Ultimate I/O at $104 is cheaper than I-PAC 2 plus PacLED64 ($109 to $123) and uses one USB port.

### Gaps
- No source retrieved for Raspberry Pi Pico or Arduino (Pro Micro/Leonardo) HID encoder builds or WS2812 control via Pico. Unverified background: a Pico (about $4 to $7) running CircuitPython/KMK or QMK-style firmware can act as a USB keyboard for 20+ buttons and drive WS2812 strips from one GPIO; an Arduino Pro Micro (ATmega32U4) does the same with the Keyboard and FastLED libraries; browser control of lighting can go over WebSerial or WebHID. Needs verification.
- Official Ultimarc direct prices could not be read (site blocked); reseller prices are used instead.
- Prices for large dedicated "spin" buttons (e.g. IGT or Aristocrat bash buttons) were not found.
- PacLED64/I-PAC Ultimate software control from Linux or a browser (LEDBlinky is Windows-only, to my knowledge) was not verified.

## 5. Cabinets: used slot cabinets vs custom builds; Florida legal issues; conversions

### Takeaway
A custom plywood/MDF cabinet or a gutted arcade cabinet is the low-risk route in Florida. Florida prohibits possession of slot machines (s. 849.15/849.16) with a narrow defense for antique machines at least 20 years old not used for gambling (s. 849.235), so buying a real slot machine or its cabinet with working gaming internals carries legal exposure, and complete used machines are expensive ($1,600 to $7,500).

### Cited Findings

**Florida and federal law**
- Fla. Stat. 849.235: it is a defense to prosecution under ss. 849.15 to 849.233 for possession of a gambling device that the device is an antique slot machine and is not being used for gambling; "an antique slot machine is one which was manufactured at least 20 years prior to such action or prosecution"; after a successful defense the machine is returned to the person it was seized from. — [Florida Senate (2017 text)](https://www.flsenate.gov/Laws/Statutes/2017/0849.235); [Justia current version](https://law.justia.com/codes/florida/title-xlvi/chapter-849/section-849-235/)
- Chapter 849 still lists s. 849.15 (manufacture, sale, possession of slot machines prohibited), s. 849.16 (machines or devices which come within provisions of law defined) and s. 849.235 in the 2025 statutes. — [Florida Senate, Chapter 849 (2025)](https://flsenate.gov/Laws/Statutes/2025/Chapter849/All)
- Federal Johnson Act, 15 U.S.C. 1171 defines "gambling device" to include slot machines and devices with a drum or reel with insignia that deliver money or property by chance; s. 1172(a) makes it unlawful knowingly to transport a gambling device into a state, subject to exceptions. — [Cornell LII, 15 U.S.C. 1172](https://www.law.cornell.edu/uscode/text/15/1172); [govinfo, 15 U.S.C. 1171](https://www.govinfo.gov/link/uscode/15/1171)

**Used machine and cabinet prices**
- A price guide puts a used IGT G20 or G23 at about $1,590 to $3,500+, and Bally Alpha / IGT G20-G23 class newer cabinets at $2,500 to $7,500+ (complete machines). — [ThePricer](https://www.thepricer.org/slot-machine-cost/)
- Dealer listings for refurbished Bally cabinets: $2,495 (V32) to $4,995 (Alpha 2 V2727). — [Wild Rock Gaming](https://www.wildrockgaming.com/category/bally)
- Other dealers/wholesalers: Nomad Gaming (Austin TX, machines and parts) — [Nomad Gaming](https://nomadgaming.com/); Gett Slots inventory — [gettslots.com](https://gettslots.com/slot-inventory/)
- eBay has standing categories for slot machine cabinets and parts; example part prices: IGT G20v2/G23 cabinet controller $84.99 OBO, WMS BB2 CPU $175 OBO. — [eBay cabinet search](https://www.ebay.com/sch/i.html?_nkw=slot+machine+cabinet&_sop=12)
- A used slot machine listing located in Altha, Florida was priced $2,500 OBO. — [eBay](https://www.ebay.com/itm/314269886481) (unverified which listing; legality in Florida not stated)
- Real full-size slot machines weigh 400 lb and up. — [Poker Chip Forum](https://www.pokerchipforum.com/threads/adding-hardware-to-step-up-our-slot-machine-game.112811/)

**Custom and converted cabinets**
- Hobby slot cabinets are built from 3/4" plywood. — [NewLifeGames](http://newlifegames.net/nlg/index.php?topic=3178)
- Plywood sides traced full size and jigsawed in pairs; acrylic control panel from TAP Plastics. — [Poker Chip Forum](https://www.pokerchipforum.com/threads/adding-hardware-to-step-up-our-slot-machine-game.112811/page-2)
- Arcade cabinet conversions commonly replace original hardware with a PC and LCD while keeping the cabinet; a full walkthrough exists. — [Medium / The Startup](https://medium.com/swlh/how-to-turn-an-old-arcade-machine-into-a-5-000-game-super-machine-7017ac03f560); [BYOAC](https://forum.arcadecontrols.com/index.php/topic,98481.0/wap2.html)

### Inferences
- A machine with no gambling logic, no money in and no money or prize out is the user's stated legal design; a custom cabinet that never was a slot machine keeps the hardware clearly outside "antique slot machine" questions. **This is not legal advice; s. 849.16's definition is broad and was not read in full, so the software/payout design matters and should be reviewed against the statute.**
- Buying a complete casino machine younger than 20 years (anything made after about December 2006, which covers most LCD video cabinets worth converting) and bringing it into Florida looks risky under s. 849.15 and the Johnson Act. An empty shell with the CPU/logic, bill validator, hopper and printer removed is a weaker case for being a "gambling device", but I found no source confirming that as a safe harbor.
- Freight for a 300 to 400 lb cabinet is typically LTL; many sellers restrict shipments by state. No sourced figures were found (see Gaps).
- Practical ranking for Florida: (1) custom plywood/MDF cabinet, (2) used or flat-pack arcade/virtual-pinball cabinet adapted to a slot layout, (3) genuinely gutted older slot cabinet bought in-state, (4) complete machine, only if 20+ years old and never used for gambling.

### Gaps
- Could not read the current text of Fla. Stat. 849.15, 849.16 or 849.235 from the official site (blocked). The 20-year wording is from search summaries of the 2017/earlier text; confirm no amendment.
- No source found on sellers' Florida shipping policies, state "will not ship" lists, or freight costs. Unverified background: US dealers commonly publish lists of states they will not ship to or where a 25-year age rule applies, and LTL freight for a slot machine commonly runs a few hundred dollars. Needs verification with specific dealers.
- No sourced price for genuinely empty/gutted slot cabinets, toppers or candle lights. No documented conversion of a modern slot cabinet (IGT G20/G23, Bally Alpha, WMS Bluebird) to PC was found, so reuse of original LCDs, button panels, toppers and speakers is undocumented in my results.
- No pricing found for flat-pack arcade or purpose-made slot cabinet kits.

## 6. Audio, lighting and a physical lever

### Takeaway
Sourced detail here is thin: hobby builds add a single speaker, a beacon/candle light and LED lighting driven from PacDrive/PacLED-class controllers, and DIY pull arms are made from a door lever or 3D-printed spring-loaded handle acting on a microswitch.

### Cited Findings
- The Poker Chip Forum build adds a speaker, a beacon light and a USB hub alongside IGT buttons. — [Poker Chip Forum](https://www.pokerchipforum.com/threads/adding-hardware-to-step-up-our-slot-machine-game.112811/)
- AllJ's parts list treats speakers as required and lights as optional. — [AllJ Software](https://www.alljsoftware.com/build-your-own-slot-machine.asp)
- DIY lever: cheap Home Depot door lever + PVC pipe + 3D-printed knob, triggering a switch on a GPIO pin (equivalent to a key press). — [Instructables](https://instructables.com/Chocolate-Slot-Machine)
- DIY lever: 3D-printed spring-loaded handle that triggers the spin. — [Hackster, One Arm Bandit](https://www.hackster.io/john-bradnam/one-arm-bandit-7755ef)
- NeoPixels (WS2812) used for slot-themed lighting on Pi and QT Py builds. — [element14](https://community.element14.com/products/raspberry-pi/raspberrypi_projects/b/blog/posts/raspberry-pyslots-the-costume---the-slot-machine-neopixels-pull-arm-and-finishing-things-up); [Hackaday](https://hackaday.com/2024/09/11/2024-tiny-games-contest-micro-one-armed-bandit-hits-the-cuteness-jackpot)
- PacLED64 provides 64 channels with 256 brightness levels for cabinet and button lighting. — [Paradise Arcade Shop](https://paradisearcadeshop.com/products/pacled64)

### Inferences
- A lever is electrically just one more normally-open switch on the encoder, mapped to the same key as the spin button; the work is mechanical (spring return, end stop, sturdy side-panel mounting).
- Audio can be a pair of small full-range speakers with a class-D amp or powered PC speakers fed from the mini-PC's 3.5 mm or HDMI audio; no special hardware is needed.

### Gaps
- No sourced prices for amps, speakers, LED strips, toppers or candle/tower lights. Unverified background: a small class-D amp board plus two 3" to 4" speakers is roughly $25 to $50; WS2812B strip is roughly $10 to $20 per 5 m plus a 5V supply; used genuine slot candle lights and toppers appear on eBay.
- No source found for genuine slot handle mechanisms (e.g. IGT S2000 or Bally handle assemblies) or their prices. Unverified background: these are sold used as parts and contain an optical or microswitch sensor that can be wired to an encoder.

## 7. Typical total budget ranges

### Takeaway
No source gives budget tiers for this exact build; the one documented comparable (Poker Chip Forum) budgeted $1,500 to $2,000 including a printer we exclude. Tiers below are my estimates assembled from the cited component prices.

### Cited Findings
- Documented comparable budget: $1,500 to $2,000 for laptop-driven touchscreen slot with IGT buttons, beacon, speaker, custom cabinet and (excluded here) TITO printer. — [Poker Chip Forum](https://www.pokerchipforum.com/threads/adding-hardware-to-step-up-our-slot-machine-game.112811/)
- Full-size Pi arcade cabinet total: $650 CAD. — [Medium / The Startup](https://medium.com/swlh/how-to-build-a-raspberry-pi-arcade-machine-3de4df2894c6)
- Component anchors: N150 16GB mini-PC $281 to $550 (median $349) — [ComputingForGeeks](https://computingforgeeks.com/mini-pc-prices/); used 24" touch monitor about $299 — [Poker Chip Forum](https://www.pokerchipforum.com/threads/making-a-slot-machine-for-my-casino-parties.84686/); new 32" open-frame PCAP $1,030 to $1,900 — [ViewSonic](https://www.viewsonic.com/us/products/td3207.html), [Faytech](https://www.faytech.us/product/32-capacitive-touchscreen-monitor/); genuine buttons $23 to $33 each — [Suzo-Happ](https://na.suzohapp.com/products/pushbuttons/GPB510); I-PAC 2 $50 — [reach.dog](https://reach.dog/shop/performance-gaming/products/i-pac2); PacLED64 $59 to $73 — [Arcade Renovations](https://www.arcaderenovations.com/ultimarc-pacled64.html); I-PAC Ultimate I/O $104 — [Paradise Arcade Shop](https://paradisearcadeshop.com/products/i-pac-ultimate-io); zero-delay encoder $9 to $22 — [Paradise Arcade Shop](https://paradisearcadeshop.com/products/pc-zero-delay-encoder-pcb); complete used casino machines $1,590 to $7,500 — [ThePricer](https://www.thepricer.org/slot-machine-cost/)

### Inferences
Estimated tiers (researcher's estimates; cabinet materials, audio and lighting lines are not sourced):
- **Low, about $400 to $800:** reused PC or Pi 5, one or two secondhand non-touch monitors, generic arcade buttons with zero-delay or Pico encoder, plywood/MDF bartop or simple upright, PC speakers, a WS2812 strip.
- **Mid, about $1,000 to $2,000:** N100/N150 mini-PC (about $280 to $350), dual 22" to 24" monitors with a used touch unit on the bottom (about $300 to $450 for the pair), 8 to 10 genuine Gamesman/IGT illuminated buttons (about $150 to $330 new, less used), I-PAC Ultimate I/O ($104) or I-PAC 2 + PacLED64, custom 3/4" plywood cabinet with laminate or vinyl, speakers and amp, LED lighting and candle light, optional lever.
- **High, about $2,500 to $5,000+:** new 32" portrait open-frame PCAP display ($1,030 to $1,900) or dual commercial panels, stronger mini-PC, full genuine button deck and lighting, professionally cut/CNC or converted genuine cabinet (a complete donor machine alone is $1,600 to $7,500, plus freight and the Florida legal exposure noted above), topper and custom artwork.

### Gaps
- No sourced figures for cabinet materials (plywood/MDF, laminate, T-molding, printed artwork), audio, lighting or freight; those lines in the tiers are estimates.
- Late-2026 component prices are volatile because of the DRAM shortage; compute prices should be rechecked at purchase time.
