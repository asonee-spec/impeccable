import fs from "fs";
import path from "path";

const DATA_DIR = path.resolve(import.meta.dirname, "..", "data");
const PROGRESS_PATH = path.join(DATA_DIR, "progress.json");

// Leitner-style boxes: index = box level, value = days until next review.
// Box 0 is "new / just missed" (due immediately); each correct answer advances
// a box, each miss drops back two boxes (never below 0).
const BOX_INTERVALS_DAYS = [0, 1, 3, 7, 14, 30, 60];
const MAX_BOX = BOX_INTERVALS_DAYS.length - 1;

function emptyState() {
  return { concepts: {} };
}

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

export function loadProgress() {
  ensureDataDir();
  if (!fs.existsSync(PROGRESS_PATH)) {
    const initial = emptyState();
    fs.writeFileSync(PROGRESS_PATH, JSON.stringify(initial, null, 2));
    return initial;
  }
  try {
    return JSON.parse(fs.readFileSync(PROGRESS_PATH, "utf-8"));
  } catch {
    return emptyState();
  }
}

function saveProgress(state) {
  ensureDataDir();
  fs.writeFileSync(PROGRESS_PATH, JSON.stringify(state, null, 2));
}

function getOrCreateConcept(state, conceptId, meta) {
  if (!state.concepts[conceptId]) {
    state.concepts[conceptId] = {
      title: meta?.title || conceptId,
      module: meta?.module || null,
      attempts: 0,
      correct: 0,
      incorrect: 0,
      box: 0,
      lastReviewed: null,
      nextReview: new Date().toISOString(),
    };
  }
  return state.concepts[conceptId];
}

function statusForBox(box) {
  if (box === 0) return "new";
  if (box <= 2) return "learning";
  if (box <= 4) return "reviewing";
  return "mastered";
}

export function recordAttempt(conceptId, { correct, type = "quiz", meta } = {}) {
  const state = loadProgress();
  const concept = getOrCreateConcept(state, conceptId, meta);

  concept.attempts += 1;
  if (correct) {
    concept.correct += 1;
    concept.box = Math.min(concept.box + 1, MAX_BOX);
  } else {
    concept.incorrect += 1;
    concept.box = Math.max(concept.box - 2, 0);
  }

  const now = new Date();
  concept.lastReviewed = now.toISOString();
  const intervalDays = BOX_INTERVALS_DAYS[concept.box];
  const next = new Date(now.getTime() + intervalDays * 24 * 60 * 60 * 1000);
  concept.nextReview = next.toISOString();
  concept.lastAttemptType = type;

  saveProgress(state);
  return { ...concept, id: conceptId, status: statusForBox(concept.box) };
}

export function getConceptProgress(conceptId) {
  const state = loadProgress();
  const concept = state.concepts[conceptId];
  if (!concept) return null;
  return { ...concept, id: conceptId, status: statusForBox(concept.box) };
}

export function getAllProgress() {
  const state = loadProgress();
  return Object.entries(state.concepts).map(([id, c]) => ({
    ...c,
    id,
    status: statusForBox(c.box),
  }));
}

// Concepts due for review now, most overdue first. Never-reviewed concepts
// (nextReview <= now from creation) surface as "new" alongside overdue ones.
export function getDueConcepts() {
  const now = new Date();
  return getAllProgress()
    .filter((c) => new Date(c.nextReview) <= now)
    .sort((a, b) => new Date(a.nextReview) - new Date(b.nextReview));
}
