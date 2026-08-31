---
id: dc-vs-ac
title: DC vs. AC
module: ac-dc
order: 1
---

# DC vs. AC

Everything in the fundamentals module — voltage, current, resistance, Ohm's Law — applies equally to both kinds of electricity you're about to meet. What changes is the *shape* of the current over time.

**DC (Direct Current)** is what you already know cold: current flows in one direction only, and the voltage is steady. A 12V battery, a 24V access control power supply, a PoE camera run — all DC. The voltage sits at a constant value (say, +12V relative to ground) and doesn't change sign.

**AC (Alternating Current)** is current that periodically reverses direction — the voltage swings from positive to negative and back, over and over, in a smooth repeating pattern (almost always a sine wave). The power coming out of a wall outlet — 120V in North America — is AC. It's not a steady 120V; it's swinging between roughly +170V and −170V, 60 times a second, in a pattern where 120V is the *effective* value (more on that in the RMS lesson).

**Why does AC even exist, if you already had DC?** Two big reasons, both about *getting power from point A to point B efficiently*:

1. **Transformers only work on AC.** A transformer changes voltage level (step up or step down) using nothing but coils of wire and a changing magnetic field — no moving parts, no electronics, extremely reliable. But it *only* works if the current is constantly changing (AC) — a steady DC current produces no changing magnetic field, so a transformer does nothing to it. This is why power is generated, transmitted over long distance at very high voltage (to reduce losses), and stepped back down to usable voltage — all using transformers — and why that entire chain has to be AC.
2. **Lower transmission losses at high voltage.** Sending the same amount of power at higher voltage means lower current for the same power, and resistive losses in wire scale with current squared. High-voltage AC transmission, stepped down at the destination, is dramatically more efficient than trying to do the same thing with DC over long distances (there are DC transmission technologies too, but they're specialized and expensive compared to a simple AC transformer).

**Where you'll meet each one going forward:** building power distribution (the 120V/208V/240V/480V feeding a building, and the panels/breakers you'll see in mechanical rooms) is AC. Once that power reaches a control system, it's frequently converted down to DC again — a 24VAC control transformer feeds a control board that rectifies it to DC internally, or a 24VDC supply runs sensors and actuators directly. You'll be moving between AC and DC domains constantly in BAS/controls work, so telling at a glance which domain you're in (and why) matters.

## Flashcards

- Q: What's the fundamental difference between DC and AC?
  A: DC current flows in one direction with steady voltage; AC current periodically reverses direction, with voltage swinging between positive and negative in a repeating pattern (usually a sine wave).

- Q: Give two examples of DC sources you already work with.
  A: A 12V/24V access control power supply, or a battery — both hold a steady, one-direction voltage.

- Q: Why must power transmission and distribution use AC rather than DC?
  A: Because transformers — which step voltage up or down efficiently with no moving parts — only work on AC; a changing current is required to induce the changing magnetic field a transformer depends on.

- Q: Why is high-voltage AC transmission more efficient than low-voltage transmission for the same amount of power?
  A: Resistive losses in wire scale with current squared, so delivering the same power at higher voltage (and correspondingly lower current) dramatically reduces losses — transformers make it practical to step voltage up for transmission and back down for use.

- Q: In a BAS/controls context, where might you encounter both AC and DC in the same system?
  A: Building power distribution and control transformers (e.g., 24VAC) are AC, while many sensors, actuators, and control boards run on DC after that AC is rectified/stepped down internally.

## Quiz

1. What best describes AC (Alternating Current)?
   - [ ] Current that flows in one direction at a constant voltage
   - [x] Current whose direction and voltage periodically reverse in a repeating pattern
   - [ ] Current that only exists in batteries
   - [ ] Current with no defined direction at all

2. Why does long-distance power transmission use AC instead of DC?
   - [ ] AC is inherently safer at any voltage
   - [x] Transformers, which enable efficient high-voltage transmission, only work on AC
   - [ ] DC cannot travel more than a few feet
   - [ ] AC requires less insulation on the wires

3. A 24V access control power supply, providing a steady one-direction voltage, is an example of:
   - [x] DC
   - [ ] AC
   - [ ] Neither — power supplies don't have a "type"
   - [ ] Both simultaneously

4. What shape does AC voltage typically take over time?
   - [ ] A flat, unchanging line
   - [ ] A random, unpredictable signal
   - [x] A smooth, repeating sine wave
   - [ ] A single sharp spike, once per second
