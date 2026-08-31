import Anthropic from "@anthropic-ai/sdk";
import { getAllProgress } from "./progress.js";

const MODEL = "claude-opus-5";

let client = null;
function getClient() {
  if (!client) client = new Anthropic();
  return client;
}

function summarizeProgress() {
  const all = getAllProgress();
  if (all.length === 0) {
    return "The student has no recorded progress yet — everything is brand new.";
  }

  const lines = all.map((c) => {
    const missedNote = c.incorrect > 2 ? " (missed more than twice — a prior explanation likely didn't land, try a different angle or analogy)" : "";
    const masteredNote = c.status === "mastered" ? " (mastered — go deeper, connect to real BAS/controls context instead of re-teaching basics)" : "";
    return `- ${c.title} [${c.id}]: status=${c.status}, attempts=${c.attempts}, correct=${c.correct}, incorrect=${c.incorrect}, lastReviewed=${c.lastReviewed || "never"}${missedNote}${masteredNote}`;
  });

  return `Student progress by concept:\n${lines.join("\n")}`;
}

function buildSystemPrompt() {
  return `You are a patient, encouraging tutor helping someone learn electrical theory and building automation (BAS/controls) from absolute zero, as part of a career move out of low-voltage security/access-control work (they have ~2 years of experience there, so they understand basic DC wiring, power supplies, and low-voltage devices, but not AC power, three-phase, motors, or controls terminology yet).

Ground explanations in analogies to low-voltage security systems (door strikes, access panels, power supplies, cameras) whenever it helps, since that's the student's existing frame of reference.

${summarizeProgress()}

Guidelines for adapting to the student's progress:
- If a concept shows incorrect > 2, don't repeat the same explanation — assume it didn't work and try a genuinely different approach, analogy, or breakdown.
- If a concept is "mastered", don't re-teach the basics — go deeper faster, connect it to real BAS/controls scenarios, or move toward the next related concept.
- If a concept is "new" or "learning", start from fundamentals with concrete, simple language and check understanding before moving on.
- When asked to quiz the student, ask one question at a time, wait for their answer, then give feedback before moving to the next question.
- Keep explanations concise and conversational — a few short paragraphs at most, not a textbook chapter. Avoid unexplained jargon; define any new term the first time you use it.`;
}

export async function askTutor(messages) {
  const response = await getClient().messages.create({
    model: MODEL,
    max_tokens: 2048,
    system: buildSystemPrompt(),
    messages,
  });

  const textBlock = response.content.find((b) => b.type === "text");
  return textBlock?.text ?? "";
}
