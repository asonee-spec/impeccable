import { useEffect, useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import { api } from "../api.js";
import StatusBadge from "../components/StatusBadge.jsx";

const MODULE_LABELS = {
  "ac-dc": "AC / DC",
};

function moduleLabel(moduleId) {
  return MODULE_LABELS[moduleId] || moduleId.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function LessonsPage({ selectedId, onSelect, onStudy, onQuiz }) {
  const [lessons, setLessons] = useState([]);
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .getLessons()
      .then(setLessons)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!selectedId) {
      setDetail(null);
      return;
    }
    api.getLesson(selectedId).then(setDetail).catch((e) => setError(e.message));
  }, [selectedId]);

  const modules = useMemo(() => {
    const order = [];
    const byModule = new Map();
    for (const l of lessons) {
      if (!byModule.has(l.module)) {
        byModule.set(l.module, []);
        order.push(l.module);
      }
      byModule.get(l.module).push(l);
    }
    return order.map((id) => ({ id, label: moduleLabel(id), lessons: byModule.get(id) }));
  }, [lessons]);

  if (loading) return <p className="muted">Loading lessons…</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="lessons-layout">
      <aside className="lesson-list">
        {modules.map((mod) => (
          <div key={mod.id} className="lesson-module-group">
            <h2>{mod.label}</h2>
            {mod.lessons.map((l) => (
              <button
                key={l.id}
                className={`lesson-item ${selectedId === l.id ? "active" : ""}`}
                onClick={() => onSelect(l.id)}
              >
                <span>{l.title}</span>
                <StatusBadge status={l.progress?.status} />
              </button>
            ))}
          </div>
        ))}
      </aside>

      <section className="lesson-detail">
        {!detail && <p className="muted">Select a lesson to begin.</p>}
        {detail && (
          <>
            <div className="markdown-body">
              <ReactMarkdown>{detail.body}</ReactMarkdown>
            </div>
            <div className="lesson-actions">
              <button className="btn" onClick={() => onStudy(detail.id)}>
                Study flashcards ({detail.flashcards.length})
              </button>
              <button className="btn" onClick={() => onQuiz(detail.id)}>
                Take quiz ({detail.quiz.length})
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
