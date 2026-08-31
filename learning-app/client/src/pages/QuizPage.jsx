import { useEffect, useState } from "react";
import { api } from "../api.js";

export default function QuizPage({ lessons, selectedId, onSelect }) {
  const [questions, setQuestions] = useState([]);
  const [selections, setSelections] = useState([]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    setResult(null);
    if (!selectedId) {
      setQuestions([]);
      return;
    }
    api
      .getQuiz(selectedId)
      .then((qs) => {
        setQuestions(qs);
        setSelections(new Array(qs.length).fill(null));
      })
      .catch((e) => setError(e.message));
  }, [selectedId]);

  if (!selectedId) {
    return (
      <div className="page-picker">
        <p className="muted">Pick a lesson to take its quiz.</p>
        <div className="lesson-picker">
          {lessons.map((l) => (
            <button key={l.id} className="btn" onClick={() => onSelect(l.id)}>
              {l.title}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (error) return <p className="error">{error}</p>;
  if (questions.length === 0) return <p className="muted">Loading quiz…</p>;

  function pick(qIndex, optIndex) {
    if (result) return;
    const next = [...selections];
    next[qIndex] = optIndex;
    setSelections(next);
  }

  async function submit() {
    try {
      const res = await api.gradeQuiz(selectedId, selections);
      setResult(res);
    } catch (e) {
      setError(e.message);
    }
  }

  const allAnswered = selections.every((s) => s !== null);

  return (
    <div className="quiz">
      {questions.map((q, qi) => (
        <div key={qi} className="quiz-question">
          <p className="quiz-q-text">
            {qi + 1}. {q.question}
          </p>
          <div className="quiz-options">
            {q.options.map((opt, oi) => {
              const graded = result?.results[qi];
              let cls = "quiz-option";
              if (graded) {
                if (oi === graded.correctIndex) cls += " correct";
                else if (oi === graded.selectedIndex) cls += " incorrect";
              } else if (selections[qi] === oi) {
                cls += " selected";
              }
              return (
                <button key={oi} className={cls} onClick={() => pick(qi, oi)} disabled={!!result}>
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {!result && (
        <button className="btn" disabled={!allAnswered} onClick={submit}>
          Submit quiz
        </button>
      )}

      {result && (
        <div className="quiz-result">
          <p>
            Score: {result.score} / {result.total}
          </p>
          <button
            className="btn"
            onClick={() => {
              setResult(null);
              setSelections(new Array(questions.length).fill(null));
            }}
          >
            Retake
          </button>
        </div>
      )}
    </div>
  );
}
