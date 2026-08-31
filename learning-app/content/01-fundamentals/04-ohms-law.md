---
id: ohms-law
title: Ohm's Law
module: fundamentals
order: 4
---

# Ohm's Law

You now have the three pieces: **voltage** (pressure), **current** (flow), and **resistance** (opposition to flow). Ohm's Law is the equation that ties all three together — it's the single most-used formula in all of electrical work, and everything else you'll learn builds on it.

**Ohm's Law:**

```
V = I × R
```

Where:
- **V** = voltage, in volts
- **I** = current, in amps
- **R** = resistance, in ohms

That's it. One equation, three variables. Given any two, you can always solve for the third:

- **V = I × R** — voltage equals current times resistance
- **I = V ÷ R** — current equals voltage divided by resistance
- **R = V ÷ I** — resistance equals voltage divided by current

**Intuition check, back to the water tank:** more pressure (V) pushes more flow (I) through the same pipe. A narrower pipe (higher R) reduces flow (I) for the same pressure (V). If you want more flow through a narrow pipe, you need more pressure. That relationship — V goes up when I or R goes up — is exactly what the equation says.

**A worked example you'll recognize:** say you've got a 12V power supply driving a door strike that pulls 0.5A. What's the strike's resistance? `R = V ÷ I = 12 ÷ 0.5 = 24Ω`. If you swapped in a different strike model with a lower resistance — say 12Ω — and kept the same 12V supply, current would jump to `I = V ÷ R = 12 ÷ 12 = 1A`, double the draw. This is exactly why you can't just swap devices on a shared power supply without checking the total current draw against what the supply can deliver — Ohm's Law is quietly running underneath every spec sheet you've ever read.

**One more thing worth knowing now:** Ohm's Law describes **resistive** circuits (like a simple resistor, an incandescent load, or a wire). Once you get to AC power and motors later in this course, you'll meet a related-but-more-complete idea called **impedance** (symbol Z) that accounts for coils and capacitors reacting to *changing* current, not just steady flow. Don't worry about that yet — Ohm's Law as written above is exactly correct for everything in this fundamentals module, and it remains the foundation everything else builds on.

## Flashcards

- Q: What is Ohm's Law?
  A: V = I × R — voltage equals current multiplied by resistance, relating the three fundamental electrical quantities.

- Q: Rearrange Ohm's Law to solve for current (I).
  A: I = V ÷ R

- Q: Rearrange Ohm's Law to solve for resistance (R).
  A: R = V ÷ I

- Q: If voltage stays the same and resistance decreases, what happens to current?
  A: Current increases (I = V ÷ R, so a smaller R with the same V gives a larger I).

- Q: A 24V supply drives a load with 8Ω of resistance. What's the current?
  A: I = V ÷ R = 24 ÷ 8 = 3A.

- Q: What related concept do you meet later (in AC/motors) that extends Ohm's Law beyond simple resistance?
  A: Impedance (Z) — accounts for how coils and capacitors react to changing current, not just steady-state flow.

## Quiz

1. What is the correct form of Ohm's Law?
   - [ ] I = V × R
   - [x] V = I × R
   - [ ] R = I × V
   - [ ] V = I ÷ R

2. A circuit has 10V across a 5Ω resistor. What is the current?
   - [ ] 0.5A
   - [x] 2A
   - [ ] 5A
   - [ ] 50A

3. A device draws 2A from a 12V supply. What is its resistance?
   - [ ] 24Ω
   - [x] 6Ω
   - [ ] 2Ω
   - [ ] 0.16Ω

4. If resistance increases while voltage stays constant, current will:
   - [ ] Increase
   - [x] Decrease
   - [ ] Stay exactly the same
   - [ ] Become negative

5. Which formula correctly solves for voltage given current and resistance?
   - [x] V = I × R
   - [ ] V = R ÷ I
   - [ ] V = I ÷ R
   - [ ] V = I + R

6. What concept extends Ohm's Law for AC circuits with coils and capacitors?
   - [ ] Wattage
   - [ ] Conductance
   - [x] Impedance
   - [ ] Voltage drop
