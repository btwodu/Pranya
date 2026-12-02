# Phase 0 — parts and bench checklist

Purpose: replace assumptions with measurements before any detector is
designed. Output is one capability sheet per sensor. No custom code needed;
everything here uses released firmware and a laptop.

## Parts

Prices are approximate and were last checked 2026-12-02.

| Qty | Part | Role | ~Cost |
|---|---|---|---|
| 2 | ESP32-S3 dev board (8 MB flash; RuView's production target) | CSI nodes | $8–15 each |
| 1 | Seeed MR60FDA2 kit (60 GHz fall radar + XIAO ESP32-C6) | Ceiling fall sensor | ~$25 |
| 2 | HLK-LD2450 (24 GHz x/y tracker) + any ESP32 to host it | Position / stillness / target count | ~$10–15 each |
| 1 | Hub: Raspberry Pi 4/5 or any spare Linux box, wired Ethernet preferred | Logger now, hub later | have / ~$60–80 |
| — | USB power supplies, cables, removable ceiling/wall mounts | | ~$20 |
| 1 | Crash mat or thick mattress | Staged falls | have |
| (opt.) | DFRobot C1001 60 GHz | Comparison: claims lying-posture output | — |

Buy two LD2450s: one for the bench, one to test two-radar interference.
Hold off on anything in the TI IWR6843 class until the questions below say
whether we need real elevation data.

## Bench checklist

Record every answer with the raw log that supports it.

### A. CSI (ESP32-S3 + RuView firmware at the pinned commit's release)

- [ ] Packet rate on your actual router, idle and with normal traffic. Need ≥ 20 pkt/s sustained for 1 hour.
- [ ] Empty-room noise floor over 1 hour (fans, fridge, microwave on/off).
- [ ] Through-wall presence: does walking in the next room register?
- [ ] Pet alone in the room: how different from a person walking?
- [ ] Is a motionless person distinguishable from an empty room? (Expect "barely" — this decides how much CSI can contribute to the long-lie path.)

### B. MR60FDA2 (ceiling, ESPHome firmware publishing to MQTT)

- [ ] Reflash for fall detection — kits may ship with breathing/heart-rate firmware.
- [ ] Staged falls on the mat at 0.5 / 1 / 1.5 / 2 / 2.5 m from centre: detected? latency?
- [ ] Confusers: hard sit on chair, lie down on bed, kneel, bend to floor, drop a box. Does the flag fire?
- [ ] Pet under the sensor, moving and lying still: presence? fall flag?
- [ ] Two people under the sensor: what happens to the fall flag?
- [ ] Person lying still on the floor for 10 minutes: does presence hold?
- [ ] How long does the fall flag stay set, and what clears it?
- [ ] Capture raw UART for 10 minutes: are there frames beyond the two binary outputs (targets, height, point data)?
- [ ] Effect of the install-height and height-threshold settings.

### C. LD2450 (wall, ~1.5 m high, ESPHome using the single-frame `xy` output)

- [ ] Real update rate and position jitter for a standing person.
- [ ] **Person lies still on the floor: for how long is the target kept?** 1 / 5 / 15 / 30 minutes. This decides whether the long-lie path can rest on this sensor.
- [ ] Person sitting still in a chair for 15 minutes: target kept?
- [ ] Pet: is it reported as a target? Same as a person, or distinguishable by speed/position pattern?
- [ ] Two people, then one leaves: does target count follow correctly?
- [ ] Ghost targets from fans, curtains, mirrors, the bathroom's tile and water.
- [ ] Two LD2450s with overlapping fields: interference?

### D. Bathroom specifically

- [ ] Repeat B and C in the bathroom, with the shower running and steam.
- [ ] Is there a mounting spot that survives humidity and covers the floor by the toilet and shower?

## Exit

A capability sheet per sensor, and answers to three questions:

1. Is the MR60FDA2 fall flag good enough to be Path 1's trigger, given its ~2 m radius?
2. Does the LD2450 hold a motionless floor target long enough for Path 2?
3. Can any of these separate a resting pet from a person on the floor?

If 2 or 3 is "no", we evaluate an elevation-capable radar before Phase 1's
recording campaign, not after.
