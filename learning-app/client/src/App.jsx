import { useEffect, useState } from "react";
import Nav from "./components/Nav.jsx";
import LessonsPage from "./pages/LessonsPage.jsx";
import FlashcardsPage from "./pages/FlashcardsPage.jsx";
import QuizPage from "./pages/QuizPage.jsx";
import TutorChatPage from "./pages/TutorChatPage.jsx";
import ProgressPage from "./pages/ProgressPage.jsx";
import { api } from "./api.js";

export default function App() {
  const [tab, setTab] = useState("lessons");
  const [selectedLessonId, setSelectedLessonId] = useState(null);
  const [lessons, setLessons] = useState([]);

  useEffect(() => {
    api.getLessons().then(setLessons).catch(() => {});
  }, []);

  function goTo(tabId, lessonId) {
    if (lessonId) setSelectedLessonId(lessonId);
    setTab(tabId);
  }

  return (
    <div className="app">
      <Nav active={tab} onChange={setTab} />
      <main className="main">
        {tab === "lessons" && (
          <LessonsPage
            selectedId={selectedLessonId}
            onSelect={setSelectedLessonId}
            onStudy={(id) => goTo("flashcards", id)}
            onQuiz={(id) => goTo("quiz", id)}
          />
        )}
        {tab === "flashcards" && (
          <FlashcardsPage lessons={lessons} selectedId={selectedLessonId} onSelect={setSelectedLessonId} />
        )}
        {tab === "quiz" && (
          <QuizPage lessons={lessons} selectedId={selectedLessonId} onSelect={setSelectedLessonId} />
        )}
        {tab === "tutor" && <TutorChatPage />}
        {tab === "progress" && <ProgressPage />}
      </main>
    </div>
  );
}
