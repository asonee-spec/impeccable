import fs from "fs";
import path from "path";
import matter from "gray-matter";

const CONTENT_DIR = path.resolve(import.meta.dirname, "..", "..", "content");

function parseFlashcards(section) {
  if (!section) return [];
  const lines = section.split("\n");
  const cards = [];
  let current = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    const qMatch = line.match(/^-\s*Q:\s*(.+)$/i);
    const aMatch = line.match(/^A:\s*(.+)$/i);

    if (qMatch) {
      if (current) cards.push(current);
      current = { question: qMatch[1].trim(), answer: "" };
    } else if (aMatch && current) {
      current.answer = aMatch[1].trim();
    }
  }
  if (current) cards.push(current);
  return cards;
}

function parseQuiz(section) {
  if (!section) return [];
  const lines = section.split("\n");
  const questions = [];
  let current = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    const qMatch = line.match(/^\d+\.\s*(.+)$/);
    const optMatch = line.match(/^-\s*\[([ xX])\]\s*(.+)$/);

    if (qMatch) {
      if (current) questions.push(current);
      current = { question: qMatch[1].trim(), options: [], correctIndex: -1 };
    } else if (optMatch && current) {
      const isCorrect = optMatch[1].toLowerCase() === "x";
      if (isCorrect) current.correctIndex = current.options.length;
      current.options.push(optMatch[2].trim());
    }
  }
  if (current) questions.push(current);
  return questions;
}

function splitSections(body) {
  const flashcardsIdx = body.search(/^##\s*Flashcards\s*$/im);
  const quizIdx = body.search(/^##\s*Quiz\s*$/im);

  const boundaries = [flashcardsIdx, quizIdx].filter((i) => i >= 0).sort((a, b) => a - b);
  const lessonEnd = boundaries.length > 0 ? boundaries[0] : body.length;

  const lesson = body.slice(0, lessonEnd).trim();

  let flashcardsSection = "";
  let quizSection = "";

  if (flashcardsIdx >= 0) {
    const slice = quizIdx >= 0 && quizIdx > flashcardsIdx
      ? body.slice(flashcardsIdx, quizIdx)
      : body.slice(flashcardsIdx);
    flashcardsSection = slice.replace(/^##\s*Flashcards\s*$/im, "");
  }

  if (quizIdx >= 0) {
    quizSection = body.slice(quizIdx).replace(/^##\s*Quiz\s*$/im, "");
  }

  return { lesson, flashcardsSection, quizSection };
}

function loadLessonFile(filePath, moduleFolder) {
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const { lesson, flashcardsSection, quizSection } = splitSections(content);

  return {
    id: data.id,
    title: data.title,
    module: data.module || moduleFolder,
    order: data.order ?? 0,
    body: lesson,
    flashcards: parseFlashcards(flashcardsSection),
    quiz: parseQuiz(quizSection),
  };
}

export function loadAllLessons() {
  const lessons = [];
  if (!fs.existsSync(CONTENT_DIR)) return lessons;

  const moduleFolders = fs
    .readdirSync(CONTENT_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name));

  moduleFolders.forEach((folder, folderIndex) => {
    const folderPath = path.join(CONTENT_DIR, folder.name);
    const files = fs
      .readdirSync(folderPath)
      .filter((f) => f.endsWith(".md"))
      .sort();

    for (const file of files) {
      const lesson = loadLessonFile(path.join(folderPath, file), folder.name);
      lesson.moduleFolderIndex = folderIndex;
      lessons.push(lesson);
    }
  });

  lessons.sort((a, b) => {
    if (a.moduleFolderIndex !== b.moduleFolderIndex) return a.moduleFolderIndex - b.moduleFolderIndex;
    return a.order - b.order;
  });

  return lessons.map(({ moduleFolderIndex, ...lesson }) => lesson);
}

export function getLessonById(id) {
  return loadAllLessons().find((l) => l.id === id) || null;
}
