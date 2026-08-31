---
id: rms-voltage
title: RMS Voltage
module: ac-dc
order: 3
---

# RMS Voltage

Here's a question that trips almost everyone up the first time: if AC voltage in North America swings all the way up to about +170V and all the way down to −170V, why do we call it "120V"?

The answer is **RMS** — root mean square — and it's the single most important practical idea in this lesson.

**The problem RMS solves:** a sine wave's *average* voltage over a full cycle is actually zero — it spends equal time positive and negative, so the positive and negative halves cancel out if you just average them. But obviously a 120V AC outlet delivers real, usable power — averaging to zero doesn't match reality. What we actually care about is: *how much steady DC voltage would deliver the same amount of power (the same heating effect in a resistor, for instance) as this AC waveform does?* That equivalent value is the RMS voltage.

**For a clean sine wave specifically**, RMS works out to a simple ratio of the peak voltage:

```
V(RMS) = V(peak) ÷ √2  ≈  V(peak) × 0.707
```

So for North American power: peak voltage ≈ 170V, and 170 × 0.707 ≈ **120V** — that's exactly the number you're used to seeing. The "120V" on every outlet, transformer, and nameplate is *always* the RMS value unless explicitly stated otherwise — this is the universal convention, not a special case.

**Why RMS and not just peak?** Because RMS is the number that lets you keep using Ohm's Law and power formulas exactly as you already know them. If you plug RMS voltage and RMS current into `V = I × R` or `P = V × I`, you get the correct real-world power result — as if it were a steady DC value doing the same work. That's the entire point of RMS: it makes AC math behave like DC math for power and heating calculations, without you needing calculus to average a sine wave.

**Quick reference (both directions):**

```
V(RMS)  = V(peak) × 0.707       V(peak)  = V(RMS) × 1.414
```

**Worked example:** a control transformer is rated 24VAC. That "24V" is RMS. Peak voltage across its output actually reaches `24 × 1.414 ≈ 34V`. This isn't a trick or an edge case — it's true of every AC voltage rating you'll ever read, and it's worth internalizing now so nothing about AC nameplate voltages surprises you later.

**One more term you'll see:** "peak-to-peak" voltage is the full swing from the positive peak to the negative peak (roughly 2 × peak, or ~340V for 120VAC) — mostly relevant when reading an oscilloscope trace, not something you'll calculate day to day, but good to recognize if you see "Vpp" on test equipment.

## Flashcards

- Q: What does RMS voltage represent, conceptually?
  A: The steady DC-equivalent voltage that would deliver the same power (same heating effect) as the AC waveform — the "effective" value of an AC voltage.

- Q: What's the formula relating RMS voltage to peak voltage for a sine wave?
  A: V(RMS) = V(peak) ÷ √2, approximately V(peak) × 0.707.

- Q: When a nameplate or spec sheet says "120VAC" or "24VAC," is that peak or RMS?
  A: RMS — AC voltage ratings are always RMS unless explicitly stated otherwise.

- Q: A 24VAC control transformer — what's the approximate peak voltage across its output?
  A: About 34V (24 × 1.414 ≈ 34).

- Q: Why does using RMS values let you keep using Ohm's Law and power formulas (V=IR, P=VI) unchanged for AC?
  A: Because RMS is specifically defined so that plugging RMS voltage and current into those formulas gives the correct real power/heating result, as if it were an equivalent steady DC value.

## Quiz

1. Why isn't a sine wave's simple average voltage used to describe AC power?
   - [x] Because it averages to zero over a full cycle, since positive and negative halves cancel
   - [ ] Because sine waves don't have an average
   - [ ] Because it's always equal to the peak voltage
   - [ ] Because AC voltage never goes negative

2. What is the approximate relationship between RMS and peak voltage for a sine wave?
   - [ ] V(RMS) = V(peak) × 2
   - [x] V(RMS) = V(peak) × 0.707
   - [ ] V(RMS) = V(peak) × 1
   - [ ] V(RMS) = V(peak) ÷ 4

3. A "120VAC" rating on a nameplate refers to:
   - [ ] The peak voltage
   - [ ] The peak-to-peak voltage
   - [x] The RMS voltage
   - [ ] The average voltage over one cycle

4. What is the approximate peak voltage of a 24VAC control transformer?
   - [ ] 17V
   - [ ] 24V
   - [x] 34V
   - [ ] 48V

5. What is the main practical reason RMS is used for AC voltage/current ratings?
   - [ ] It's easier to measure with cheap meters
   - [x] It lets Ohm's Law and power formulas give correct real-world results, as with DC
   - [ ] It's always a rounder number than peak voltage
   - [ ] Regulations require it for no technical reason
