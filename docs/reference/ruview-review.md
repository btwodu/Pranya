# Reference: RuView (ruvnet/RuView)

| | |
|---|---|
| Repo | https://github.com/ruvnet/RuView |
| Reviewed at commit | `20fba4d97bb718f3f5a8e165ad810442d481443e` (2026-11-25, upstream merge of PR #2624) |
| Review date | 2026-11-30 |
| Licence | MIT OR Apache-2.0 (per `NOTICE`; vendored MediaTek patch is BSD-3-Clause-Clear) |
| How to re-read it | `git clone https://github.com/ruvnet/RuView && git -C RuView checkout 20fba4d97bb718f3f5a8e165ad810442d481443e` |

The repo is not vendored here (180 MB, ~70 Rust crates). This file is the
reference point: what it is, what is real, what we take, what we leave.
Paths below are relative to the RuView repo root at the pinned commit.

## What it is

A WiFi-CSI sensing platform: ESP32 nodes capture Channel State Information,
run a small DSP pipeline on-device, and stream to a Rust server that derives
"semantic" states and publishes them to Home Assistant / Matter / HomeKit.

Three layers matter to us:

1. **Node firmware** — `firmware/esp32-csi-node/` (ESP-IDF, C, ~12.8k lines).
   ESP32-S3 is the production target; C6 is "research", C5 "experimental".
2. **Sensing server** — `v2/crates/wifi-densepose-sensing-server/` (Rust).
   Ingests UDP frames, runs ten rule-based "semantic primitives", publishes
   over MQTT with HA discovery.
3. **Everything else** — pose models, world models, witness chains, an agent
   harness, ~40 WASM "edge modules". Not relevant to fall detection.

## What it actually does for falls

There are two fall-related mechanisms. Neither is a validated fall detector.

### 1. On-device "fall detection" — `firmware/esp32-csi-node/main/edge_processing.c` (step 10, ~line 1226)

```
velocity = phase[t] - phase[t-1]          // phase of ONE subcarrier
accel    = |velocity - prev_velocity|
if accel > fall_thresh for 3 consecutive frames, and 5 s since last alert:
    fall_detected = true
```

Observations from reading the code:

- The input is the unwrapped phase of a **single** subcarrier — the
  highest-variance one (`primary_phase = phases[s_top_k[0]]`, ~line 1151),
  reselected every 100 frames.
- It is a second difference of phase with a threshold. It detects *any abrupt
  RF change*: a door slam, someone sitting down hard, a second person
  walking past, a pet. Nothing in it is specific to a fall.
- **There is no post-event check.** No "is the person now on the floor", no
  "has motion stopped", no "is the person still present". That stage is what
  separates a fall from a sit-down in every serious fall detector.
- The threshold is documented as rad/s² (`Kconfig.projbuild`, default 15.0)
  but the code never divides by the frame interval, so it is really
  rad/frame². The DSP runs at 20 Hz on S3 and 8 Hz on C6/C5, so the same
  threshold means something different on each board.
- The firmware README's own contract for this row is only "Configurable
  sensitivity" — no accuracy figure is claimed. The top-level README's
  "Fall alert <2s" for elderly care is a latency statement, not accuracy.
- The only test input is `mock_csi.c` scenario 3: a synthetic phase jump
  built to cross the threshold. That proves the code path, not the detector.

### 2. Server-side `fall_risk_elevated` — `v2/crates/wifi-densepose-sensing-server/src/semantic/fall_risk.rs`

`score = clamp(10 * falls_in_24h + 50 * variance(motion, 60 s), 0, 100)`.
It is a *risk trend* score, not event detection, and it is fed by mechanism 1.

`docs/integrations/semantic-primitives-metrics.md` publishes precision 0.74 /
recall 0.55 for it, but states the replay tooling that would reproduce those
numbers "lands in P6" — i.e. not reproducible at this commit — and that the
set is a single-room, 1,077-sample capture. Treat as unverified.

### Credibility read

The project is unusually candid in places — `PROOF.md` and the firmware
README's "What this firmware does NOT do" section explicitly say: no trained
model runs on the node, person count is an arithmetic heuristic, edge-module
accuracy is UNVALIDATED, the shipped pose model scores PCK@20 = 3.0%. The
marketing README above those sections claims far more than the code supports.
For our purposes: **trust the plumbing, not the detection claims.**

Also note `MMWAVE_CAP_FALL` is defined in `mmwave_sensor.h` but never set by
any driver — the radar path supports MR60BHA2 (vitals) and LD2410 (presence),
not a fall-capable radar.

## What is worth reusing

| Asset | Path | Why |
|---|---|---|
| CSI capture + UDP streaming | `firmware/esp32-csi-node/main/csi_collector.c`, `stream_sender.c` | Solved problem; gets raw I/Q off an S3 at ≥20 pkt/s. Use the released binary as-is for data collection. |
| Wire format | firmware README "Wire Protocols" (ADR-018, magic-numbered UDP) | Stable, documented; our logger can parse it without their server. |
| Provisioning / OTA / NVS config | `provision.py`, `ota_update.c`, `nvs_config.c` | Tedious to rebuild. |
| mmWave UART driver skeleton | `mmwave_sensor.c` | Auto-detect + background parse task; extend for a fall radar. |
| Presence hysteresis | `presence_flag_update` in `edge_processing.c` | Small, correct debounce pattern. |
| Semantic primitive FSM pattern | `semantic/no_movement.rs`, `bed_exit.rs`, `bathroom.rs`, `elderly_anomaly.rs`, `common.rs` | Good shape: warm-up gate, dwell, refractory, a `Reason` on every transition. Port the pattern, not the crate. |
| HA MQTT discovery | `src/mqtt/discovery.rs` | Reference for entity layout. |

## What to leave behind

- The fall threshold as a detector (keep at most as one weak "impact
  candidate" feature).
- Pose estimation, person counting, vitals-from-CSI as inputs to safety logic.
- `elderly_anomaly.rs` baseline as written: it is "longest idle since process
  start", not persisted across restarts.
- Cognitum Seed hardware, witness/attestation chains, WASM runtime, the agent
  harness, the 40+ edge modules. None of it moves fall-detection accuracy.
- Forking the monorepo. The surface area is far larger than the value we need.

## Lessons for our design

1. A threshold on RF disturbance is not a fall detector. We need an explicit
   **event → posture/height → stillness** chain.
2. CSI from one ESP32 link has no height or range information. That is the
   physical reason RuView cannot tell floor from chair. See the plan's
   sensing-modality decision.
3. Publishing metrics without the replay tool that produces them is how
   credibility gets lost. Our replay harness comes *before* our detector.
4. Per-room recalibration and RF interference false positives are admitted
   upstream; plan for them rather than discover them.
