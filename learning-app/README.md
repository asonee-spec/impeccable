# Volts & Ohms — Electrical Theory & BAS/Controls Trainer

A personal learning app for going from low-voltage security basics to electrical
theory, three-phase power, motors, and BAS/controls terminology — built for a
career move into building automation.

Currently built out: **Fundamentals** (voltage, current, resistance, Ohm's Law)
and **AC/DC** (DC vs. AC, frequency & waveforms, RMS voltage, AC power basics) —
lessons, flashcards, quiz, tutor chat, and spaced-repetition progress tracking,
all end-to-end. Later modules (three-phase, motors, BAS/controls) follow the
same content format and need no code changes to add.

## Structure

```
learning-app/
  content/                   # Markdown lessons, one concept per file
    01-fundamentals/
      01-voltage.md
      02-current.md
      03-resistance.md
      04-ohms-law.md
    02-ac-dc/
      01-dc-vs-ac.md
      02-frequency-and-waveforms.md
      03-rms-voltage.md
      04-ac-power-basics.md
  server/                    # Express API
    lib/
      content.js              # parses lesson markdown -> lesson/flashcards/quiz
      progress.js              # progress.json store + Leitner spaced-repetition
      tutor.js                 # Anthropic-backed tutor chat, progress-aware
    data/progress.json         # generated on first run, gitignored (your data)
  client/                     # Vite + React frontend
    src/
      pages/                   # Lessons, Flashcards, Quiz, Tutor Chat, Progress
```

## Running it

```bash
# one-time setup
cd learning-app/server && npm install
cd ../client && npm install

# terminal 1
cd learning-app/server && npm run dev     # http://localhost:4000

# terminal 2
cd learning-app/client && npm run dev     # http://localhost:5173
```

Open http://localhost:5173.

### Tutor chat setup

The tutor chat calls the Anthropic API. Copy `server/.env.example` to
`server/.env` and set your key:

```
ANTHROPIC_API_KEY=your-api-key-here
```

Without a key, every other tab (lessons, flashcards, quiz, progress) still works —
only the Tutor Chat tab needs it.

## Content format

Each lesson is one markdown file with frontmatter, a lesson body, then a
`## Flashcards` section and a `## Quiz` section:

```markdown
---
id: unique-concept-id
title: Display Title
module: fundamentals
order: 1
---

Lesson body in markdown...

## Flashcards

- Q: Question text?
  A: Answer text.

## Quiz

1. Question text?
   - [ ] Wrong option
   - [x] Correct option
   - [ ] Wrong option
```

`id` is the concept key used for progress tracking and spaced repetition — keep it
stable once you start studying a lesson, since renaming it resets that concept's
history.

To add a new module, create a new numbered folder under `content/` (e.g.
`02-ac-dc/`) with lesson files in the same format — no code changes needed. The
server orders modules and lessons by folder/file name, then by the `order`
frontmatter field within a module.

## Spaced repetition

`server/data/progress.json` tracks, per concept: attempts, correct, incorrect,
last-reviewed date, and a Leitner "box" (0–6). A correct answer advances the box;
an incorrect answer drops it back two boxes. Each box maps to a review interval
(0, 1, 3, 7, 14, 30, 60 days) — concepts you keep getting right space out further
apart, concepts you miss resurface sooner. The Progress tab shows status (New /
Learning / Reviewing / Mastered) and flags anything due for review now.

The tutor chat reads this same file on every request and adjusts explanation
depth: it re-explains differently for concepts missed more than twice, and skips
straight to deeper/applied explanations for concepts marked Mastered.
