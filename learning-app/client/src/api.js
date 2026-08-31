async function request(path, options) {
  const res = await fetch(`/api${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(data?.error || `Request failed: ${res.status}`);
  }
  return data;
}

export const api = {
  getLessons: () => request("/lessons"),
  getLesson: (id) => request(`/lessons/${id}`),
  getFlashcards: (id) => request(`/lessons/${id}/flashcards`),
  getQuiz: (id) => request(`/lessons/${id}/quiz`),
  gradeQuiz: (id, answers) =>
    request(`/lessons/${id}/quiz/grade`, {
      method: "POST",
      body: JSON.stringify({ answers }),
    }),
  recordFlashcardResult: (conceptId, correct) =>
    request(`/progress/${conceptId}/flashcard-result`, {
      method: "POST",
      body: JSON.stringify({ correct }),
    }),
  getProgress: () => request("/progress"),
  getDueConcepts: () => request("/progress/due"),
  tutorChat: (messages) =>
    request("/tutor/chat", {
      method: "POST",
      body: JSON.stringify({ messages }),
    }),
};
