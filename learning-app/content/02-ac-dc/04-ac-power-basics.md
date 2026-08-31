---
id: ac-power-basics
title: AC Power Basics
module: ac-dc
order: 4
---

# AC Power Basics

You already know the DC power formula: `P = V × I`, giving power in **watts (W)**. For a resistive AC load — a heating element, an incandescent bulb, anything that just converts electricity straight to heat with no coils or motors involved — that exact same formula works, as long as you use RMS values for both voltage and current:

```
P = V(RMS) × I(RMS)
```

**Worked example:** a 120VAC heater draws 8A. Power = 120 × 8 = **960W**. Same formula, same units, same math you already trust from DC — RMS is what makes this drop-in compatibility possible, which is exactly why the previous lesson matters so much here.

**Where this gets more complicated (and why you don't need it yet):** the moment a load involves a **coil** (a motor winding, a transformer, a solenoid) or a **capacitor**, the voltage and current waveforms stop rising and falling in perfect step with each other — they shift out of phase. When that happens, `P = V × I` using RMS values no longer gives you the real power consumed; it gives you something called **apparent power**, measured in **volt-amps (VA)** instead of watts. The ratio between real power and apparent power is called the **power factor**, and it's a genuinely important concept for motors, VFDs, and transformer sizing — important enough that it gets its own proper treatment once you're in the motors module, where coils are the whole point.

**For now, the practical takeaway:**

- **Resistive loads** (heaters, incandescent lighting, most simple loads): `P = V(RMS) × I(RMS)` gives you real power in watts, full stop. No caveats.
- **Anything with a motor, transformer, or coil**: the same formula gives you *apparent* power (VA), not real power (W) — treat these as "more complicated, covered later" for now rather than trying to force the simple formula to be exactly right.

**Why this distinction matters on the job even before you formally learn power factor:** if you ever see a spec sheet listing both **watts (W)** and **volt-amps (VA)** for the same piece of equipment, and they're different numbers, you'll now understand *why* two different numbers exist for "power" on the same device — instead of assuming it's a typo or that someone made a mistake. That recognition alone will save you real confusion in the field long before you need the full math behind it.

## Flashcards

- Q: What is the power formula for a resistive AC load, using RMS values?
  A: P = V(RMS) × I(RMS), giving real power in watts — same form as the DC power formula.

- Q: A 120VAC heater draws 8A. What is its power consumption?
  A: 960W (120 × 8).

- Q: What kinds of loads make P = V(RMS) × I(RMS) give "apparent power" instead of true real power?
  A: Loads involving coils (motors, transformers, solenoids) or capacitors, where voltage and current shift out of phase with each other.

- Q: What unit is apparent power measured in, as opposed to real power's watts?
  A: Volt-amps (VA).

- Q: What is the name for the ratio between real power and apparent power?
  A: Power factor — covered in depth in the motors module, since motors are where it becomes essential.

## Quiz

1. For a resistive AC load, what formula gives real power (in watts)?
   - [x] P = V(RMS) × I(RMS)
   - [ ] P = V(peak) × I(peak)
   - [ ] P = V ÷ I
   - [ ] P = I² only, with no voltage term

2. A 120VAC resistive heater draws 5A. What is its power?
   - [ ] 24W
   - [x] 600W
   - [ ] 125W
   - [ ] 5W

3. What kind of load causes voltage and current to shift out of phase, complicating the simple power formula?
   - [ ] A simple resistor
   - [ ] An incandescent bulb
   - [x] A motor winding (a coil)
   - [ ] A length of straight copper wire

4. What is "apparent power" measured in?
   - [ ] Watts
   - [x] Volt-amps (VA)
   - [ ] Ohms
   - [ ] Amps

5. What is the name for the ratio between real power and apparent power?
   - [ ] Ohm's Law
   - [ ] Frequency ratio
   - [x] Power factor
   - [ ] RMS ratio
