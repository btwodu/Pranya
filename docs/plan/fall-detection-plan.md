# Pranya — camera-less fall detection for older adults: plan v0.1

Status: **proposal, awaiting decisions in §9.** No code written yet.
Reference system: [RuView review](../reference/ruview-review.md).

## 1. Goal and non-goals

**Goal.** When an older adult living at home falls and cannot get up, a
caregiver is alerted within minutes, using only sensors that capture no image
and no audio and need nothing worn or charged.

**Non-goals (v1).** Pose skeletons, vital signs, identity, fall *prediction*,
multi-resident attribution, any medical-device claim.

**The outcome that matters is the long lie.** Most harm from a fall at home
comes from lying undiscovered for hours. So the requirement is ordered:

1. Never miss "person is on the floor and has not got up" (minutes).
2. Detect the fall event itself quickly (seconds) — useful, but secondary.
3. Stay quiet enough that nobody unplugs it.

This ordering is deliberate and differs from RuView, which only attempts #2.

## 2. Assumptions I am challenging

These are worth settling before any build, because each one changes the design.

**"ESP32 WiFi CSI can detect falls."** Partly. CSI sees that the RF channel
changed abruptly. It carries no range or height, so on its own it cannot
tell a fall from a hard sit-down, and cannot tell floor from sofa afterwards.
RuView's own code confirms this: its detector is a threshold on the second
difference of one subcarrier's phase, with no post-event check. Published
CSI fall-detection results are mostly single-room, same-people lab numbers
and degrade when the room or furniture changes. CSI-only is the highest-risk
path to the stated goal.

**"Minimum intrusive" means "WiFi only."** I'd separate the two. The
intrusion that matters to a resident is cameras, microphones, and wearables.
A small ceiling- or wall-mounted mmWave radar captures none of those, and
gives the one thing CSI lacks — target height/range. It is the same privacy
class as CSI.

**"RuView is really close to what I want."** Close on plumbing (ESP32 CSI
capture, HA integration), far on the actual requirement. Its fall logic is
a placeholder. Adopting it wholesale would import ~70 crates of unrelated
scope to gain a detector we would have to replace anyway.

**"Fall detection is the hard part."** The harder parts are (a) false alarms
over months, (b) knowing the system is silently dead, and (c) getting ground
truth without real falls. The plan gives each its own phase.

**"One resident."** Visitors, carers and pets break naive presence logic.
v1 should state plainly that it degrades to "suppress alerts" when it sees
more than one person, rather than guess.

## 3. Sensing modality — recommendation

| Option | Floor-vs-chair | Whole-home coverage | Node cost | Risk to goal |
|---|---|---|---|---|
| A. CSI only | No | Good (through walls) | ~$8 | High |
| B. mmWave radar only | Yes | One room per radar, line of sight | ~$15–35 | Medium |
| **C. Radar in high-risk rooms + CSI everywhere** | Yes where it matters | Good | mixed | **Lowest** |

**Recommend C.** Radar is the primary fall/long-lie sensor in the rooms where
falls happen and matter most (bathroom, bedroom, the hallway between them,
stairs). CSI on the same ESP32 boards adds cheap whole-home presence and
"which room was last active", and gives a second opinion on stillness.

Candidate radar parts — **specs to be verified on the bench in Phase 0, not
assumed**: a 60 GHz module with a vendor fall/height output (e.g. Seeed
MR60FDA2 class), and a 24 GHz x/y tracking module (e.g. HLK-LD2450 class) for
position in larger rooms. RuView's firmware already drives MR60BHA2 and
LD2410 over UART; neither reports falls, so that driver needs extending.

If you want to hold the line at CSI-only (option A), the plan still works
structurally, but the acceptance targets in §7 should be read as "long-lie
only" and I would expect Phase 2 to end at its kill criterion.

## 4. Architecture

```
 Room node (ESP32-S3)                    Hub (Pi / mini-PC, on UPS)
 ┌───────────────────────┐   UDP/MQTT   ┌──────────────────────────────┐
 │ CSI capture  (20 Hz)  │─────────────▶│ Ingest + raw logger          │
 │ Radar UART   (opt.)   │              │ Per-room feature extraction  │
 │ Local features        │              │ Fall state machine (§5)      │
 │ Heartbeat (1 Hz)      │              │ Node-health watchdog         │
 └───────────────────────┘              │ Alert escalation             │
                                        │ Replay harness (same code)   │
 Check-in device (per home)             └──────────┬───────────────────┘
 ┌───────────────────────┐                         │
 │ Chime + "I'm OK" button│◀────────────────────────┤ push / SMS / call
 └───────────────────────┘                         ▼   to caregivers
```

Design rules:

- **Local-first.** Detection and the first escalation step work with the
  internet down. Only the outbound caregiver message needs connectivity.
- **Nodes are dumb, hub decides.** Nodes send features and raw frames; all
  fall logic lives on the hub where it can be replayed and changed without
  reflashing. (RuView puts its fall threshold in firmware; we won't.)
- **One code path for live and replay.** The detector consumes a recorded
  stream exactly as it consumes a live one. Every claimed number comes from
  a replay anyone can rerun.
- **Silent failure is an alert.** A node missing heartbeats, or a radar
  reporting nothing for longer than its room's normal pattern allows,
  raises a "system degraded" notice to the caregiver.

Stack (proposed, open to challenge): RuView's released `esp32-csi-node`
binary for CSI nodes in Phase 0–1; ESPHome for radar bring-up; Python hub
for Phases 1–3 (fastest to iterate on recorded data); Home Assistant as the
optional notification/UI surface over MQTT rather than a dependency.

## 5. Detection logic

Two independent paths. Either can raise an alert.

**Path 1 — Fall event (seconds).**
```
IDLE ─impact candidate─▶ CANDIDATE ─low height + low motion for T1─▶ SUSPECTED
SUSPECTED ─no recovery for T2─▶ CHECK-IN (chime, "press if OK")
CHECK-IN ─no response for T3─▶ ALERT
any state ─upright/walking or button─▶ IDLE (logged as a labelled negative)
```
- Impact candidate: radar vertical velocity / height drop; CSI abrupt-change
  as a weak corroborating feature.
- Confirmation needs *posture evidence* (radar height near floor), which is
  the stage RuView lacks.
- Starting values T1 ≈ 10 s, T2 ≈ 30 s, T3 ≈ 60 s; tuned from Phase 1 data.

**Path 2 — Long lie (minutes).** No impact needed.
```
present AND at floor height AND not in a "lying is normal" zone AND
motion below threshold for T4   ─▶ CHECK-IN ─▶ ALERT
```
- Catches slow slides, faints, and every fall Path 1 missed.
- Zones (bed, sofa, floor exercise mat) are configured at install.
- T4 starts at 5 min outside bedtime hours.
- A coarser CSI-only variant runs in rooms without radar: "presence, in a
  room, no motion for far longer than this resident's baseline for that room
  and hour". Baselines are persisted (RuView's are lost on restart).

**Guards.** More than one person present → suppress Path 1, keep Path 2 with
longer timers, and say so in the status. Pets → radar height/size gate.

## 6. Phases

Each phase ends with something testable and a stop condition.

**Phase 0 — Bench truth (≈1–2 weeks).**
Buy 2× ESP32-S3, one fall-capable 60 GHz radar, one x/y tracking radar.
Flash RuView firmware, confirm CSI ≥ 20 pkt/s on your router. Bring radars up
under ESPHome and record what they actually output.
*Exit:* a one-page capability sheet per sensor from measurement.
*Stop if:* no radar gives a usable height/floor signal → re-open §3.

**Phase 1 — Logger, labels, replay (≈2–3 weeks).**
Hub ingest + lossless raw logger; a phone-friendly labelling page (tap
"start fall / sit / lie on bed / drop object / pet / leave room"); replay
harness. Record staged events: able-bodied volunteer falling onto a crash
mat in several directions, plus the confusers (hard sit, lying on sofa,
kneeling to pick something up, dropped box, vacuum, second person, pet).
*Exit:* ≥100 staged falls and ≥300 confusers across ≥2 rooms, replayable.

**Phase 2 — Detector v1, offline (≈2–3 weeks).**
Implement §5 against recordings only. Rules first; a small learned
classifier only if rules plateau.
*Exit / kill criterion:* on held-out rooms, staged-fall recall ≥ 90% with
radar, and Path 2 fires on 100% of staged long lies. If CSI-only was chosen
and recall is < 70%, stop and revisit §3.

**Phase 3 — Hub, alerting, health (≈2 weeks).**
Escalation ladder, check-in device, caregiver notifications, node watchdog,
UPS behaviour, alert audit log with the `Reason` for every transition.

**Phase 4 — Shadow pilot (≥4 weeks, one real home).**
Full system running, alerts go only to you. Count false check-ins.
*Exit:* targets in §7 met for 4 consecutive weeks. Only then do alerts
reach a real caregiver.

**Phase 5 — Hardening.** OTA, enclosures, install/zone-setup flow, second
home to test generalisation.

## 7. Acceptance targets (v1)

| Metric | Target | Measured by |
|---|---|---|
| Long-lie detection, radar rooms | 100% of staged, alert ≤ T4 + 2 min | replay + live drill |
| Fall-event recall, radar rooms | ≥ 90% staged, held-out room | replay |
| False **caregiver** alerts | ≤ 1 per home per month | shadow pilot |
| False check-in chimes | ≤ 2 per home per week | shadow pilot |
| Node-down detected | ≤ 5 min | fault injection |
| Works with internet down | detection + chime yes; outbound queued | drill |

Staged falls by healthy volunteers are softer and more controlled than real
falls by frail people. These numbers are an upper bound; the long-lie path
is the safety net for that gap.

## 8. Risks

| Risk | Mitigation |
|---|---|
| False reassurance — family relaxes in-person checks | Onboarding states limits; "degraded" notices; never call it a medical device |
| Alert fatigue → unplugged | Check-in step before any caregiver alert; shadow pilot gate |
| Bathroom RF (tile, water, steam, small room) | Radar placement tested there first in Phase 0; it is the highest-value room |
| Staged ≠ real falls | Long-lie path; conservative claims |
| Radar module output is a vendor black box | Phase 0 measures it; prefer modules exposing point/target data |
| Regulatory: marketing "fall detection" can make it a medical device | Fine for personal/family use; get advice before selling |
| Privacy: presence logs reveal routines | Local storage, retention limit, resident consent |

## 9. Decisions needed from you

1. **Modality:** accept radar + CSI (recommended), or hold to CSI-only?
2. **Who is this for:** one specific person/home, or a product for many
   homes? Changes Phase 5 and the regulatory line.
3. **Household:** lives alone? pets? regular carers/visitors?
4. **Hub:** already running Home Assistant, or standalone?
5. **Your earlier architecture:** this repo held only a README stub, so I
   planned from scratch. If you have the earlier notes, share them and I'll
   reconcile rather than overwrite.

## 10. Proposed first build step (after approval)

Phase 0 needs hardware in hand and nothing from me but a parts list and a
bench checklist. The first code is Phase 1: UDP ingest + raw logger + replay
skeleton (~3 small Python modules). I will propose that design for sign-off
before writing it.
