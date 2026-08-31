---
id: frequency-and-waveforms
title: Frequency and Waveforms
module: ac-dc
order: 2
---

# Frequency and Waveforms

Since AC voltage swings back and forth in a repeating pattern, two new questions become meaningful that never applied to DC: **how fast does it repeat, and what shape is the repeat?**

**Waveform** is the shape of the voltage (or current) plotted against time. The overwhelming majority of AC power you'll deal with — anywhere in a building, anywhere on the grid — is a **sine wave**: a smooth curve that rises from zero to a peak, falls back through zero to an equal-and-opposite negative peak, and returns to zero, over and over. Electronic devices can produce other shapes (square waves, triangle waves, the "modified sine wave" output of some cheap inverters), but for building power and control transformers, assume sine wave unless told otherwise.

**Frequency** is how many complete cycles happen per second, measured in **hertz (Hz)**. One full cycle = voltage goes from zero, up to positive peak, back through zero, down to negative peak, and back to zero.

- In North America, building and grid power is **60 Hz** — 60 complete cycles every second.
- Much of the rest of the world (Europe, most of Asia and Africa) uses **50 Hz**.
- This matters practically: a piece of equipment rated for 50 Hz operation may not run correctly (or safely) on a 60 Hz supply, and vice versa — motors in particular are frequency-sensitive, since motor speed is tied directly to supply frequency (you'll see exactly how in the motors module).

**Period** is the flip side of frequency — the time one full cycle takes. Period (in seconds) = 1 ÷ frequency. At 60 Hz, one cycle takes 1/60th of a second, or about 16.7 milliseconds. You don't need to do this math often, but the relationship (higher frequency = shorter period, and vice versa) is worth having solid, because it's the same inverse relationship you'll see again with other rate-based quantities.

**Symbol and unit:** frequency is usually written as `f`, in Hz. (You'll sometimes see the Greek letter ω, "omega," in more advanced AC math — that's *angular* frequency, a related-but-different quantity used in some formulas. You don't need it yet.)

**Why this matters for BAS/controls:** you'll see "60Hz" printed on nameplates for transformers, motors, and VFDs (variable frequency drives) constantly. A VFD's whole job, as the name suggests, is to change the frequency fed to a motor in order to control its speed — which only makes sense once frequency's relationship to motor speed clicks. That's coming in the motors module; for now, just recognize frequency as "how fast the AC cycles back and forth," fixed at 60 Hz for the building power you'll be working with.

## Flashcards

- Q: What is a waveform?
  A: The shape of voltage (or current) plotted against time — for building/grid AC power, almost always a sine wave.

- Q: What is frequency, and what unit is it measured in?
  A: How many complete AC cycles happen per second, measured in hertz (Hz).

- Q: What is the standard grid/building power frequency in North America? Elsewhere?
  A: 60 Hz in North America; 50 Hz in most of Europe, Asia, and Africa.

- Q: What is the relationship between frequency and period?
  A: They're inversely related — period (seconds per cycle) = 1 ÷ frequency. Higher frequency means a shorter period.

- Q: Why does frequency matter specifically for motors and VFDs?
  A: Motor speed is directly tied to supply frequency; a VFD (variable frequency drive) controls motor speed precisely by varying the frequency fed to the motor.

## Quiz

1. What does "frequency" describe in an AC signal?
   - [ ] The peak voltage reached
   - [x] How many complete cycles occur per second
   - [ ] The direction current flows
   - [ ] The total energy delivered

2. What unit is frequency measured in?
   - [ ] Volts
   - [x] Hertz
   - [ ] Ohms
   - [ ] Watts

3. Standard grid frequency in North America is:
   - [ ] 50 Hz
   - [x] 60 Hz
   - [ ] 100 Hz
   - [ ] 120 Hz

4. If frequency increases, what happens to the period (time per cycle)?
   - [ ] It increases
   - [x] It decreases
   - [ ] It stays the same
   - [ ] Period and frequency are unrelated

5. What waveform shape is standard building/grid AC power?
   - [ ] Square wave
   - [ ] Triangle wave
   - [x] Sine wave
   - [ ] Random noise
