import "dotenv/config";
import express from "express";
import cors from "cors";
import { loadAllLessons, getLessonById } from "./lib/content.js";
import { recordAttempt, getAllProgress, getConceptProgress, getDueConcepts } from "./lib/progress.js";
import { askTutor } from "./lib/tutor.js";
import Anthropic from "@anthropic-ai/sdk";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/api/lessons", (req, res) => {
  const lessons = loadAllLessons();
  const progress = new Map(getAllProgress().map((p) => [p.id, p]));
  res.json(
    lessons.map((l) => ({
      id: l.id,
      title: l.title,
      module: l.module,
      order: l.order,
      flashcardCount: l.flashcards.length,
      quizCount: l.quiz.length,
      progress: progress.get(l.id) || null,
    }))
  );
});

app.get("/api/lessons/:id", (req, res) => {
  const lesson = getLessonById(req.params.id);
  if (!lesson) return res.status(404).json({ error: "Lesson not found" });
  res.json(lesson);
});

app.get("/api/lessons/:id/flashcards", (req, res) => {
  const lesson = getLessonById(req.params.id);
  if (!lesson) return res.status(404).json({ error: "Lesson not found" });
  res.json(lesson.flashcards);
});

app.get("/api/lessons/:id/quiz", (req, res) => {
  const lesson = getLessonById(req.params.id);
  if (!lesson) return res.status(404).json({ error: "Lesson not found" });
  // Strip correctIndex before sending so the client can't peek at answers in devtools.
  res.json(lesson.quiz.map((q) => ({ question: q.question, options: q.options })));
});

app.post("/api/lessons/:id/quiz/grade", (req, res) => {
  const lesson = getLessonById(req.params.id);
  if (!lesson) return res.status(404).json({ error: "Lesson not found" });

  const { answers } = req.body; // array of selected option indexes, same order as quiz
  if (!Array.isArray(answers)) {
    return res.status(400).json({ error: "answers must be an array of option indexes" });
  }

  const results = lesson.quiz.map((q, i) => ({
    question: q.question,
    correctIndex: q.correctIndex,
    selectedIndex: answers[i] ?? null,
    correct: answers[i] === q.correctIndex,
  }));

  const allCorrect = results.length > 0 && results.every((r) => r.correct);
  const progress = recordAttempt(lesson.id, {
    correct: allCorrect,
    type: "quiz",
    meta: { title: lesson.title, module: lesson.module },
  });

  res.json({ results, score: results.filter((r) => r.correct).length, total: results.length, progress });
});

app.post("/api/progress/:conceptId/flashcard-result", (req, res) => {
  const { correct } = req.body;
  if (typeof correct !== "boolean") {
    return res.status(400).json({ error: "correct must be a boolean" });
  }
  const lesson = getLessonById(req.params.conceptId);
  const progress = recordAttempt(req.params.conceptId, {
    correct,
    type: "flashcard",
    meta: lesson ? { title: lesson.title, module: lesson.module } : undefined,
  });
  res.json(progress);
});

app.get("/api/progress", (req, res) => {
  res.json(getAllProgress());
});

app.get("/api/progress/due", (req, res) => {
  res.json(getDueConcepts());
});

app.get("/api/progress/:conceptId", (req, res) => {
  const progress = getConceptProgress(req.params.conceptId);
  if (!progress) return res.status(404).json({ error: "No progress recorded for this concept" });
  res.json(progress);
});

app.post("/api/tutor/chat", async (req, res) => {
  const { messages } = req.body;
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "messages must be a non-empty array" });
  }

  try {
    const reply = await askTutor(messages);
    res.json({ reply });
  } catch (err) {
    if (err instanceof Anthropic.AuthenticationError || /apiKey or authToken/.test(err.message || "")) {
      return res.status(500).json({
        error: "No Anthropic API credentials found. Add ANTHROPIC_API_KEY=your-key to learning-app/server/.env, then restart the server.",
      });
    }
    console.error(err);
    res.status(500).json({ error: "Tutor request failed. See server logs for details." });
  }
});

app.listen(PORT, () => {
  console.log(`Learning app server running at http://localhost:${PORT}`);
});
