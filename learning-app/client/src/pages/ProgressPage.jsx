import { useEffect, useState } from "react";
import { api } from "../api.js";
import StatusBadge from "../components/StatusBadge.jsx";

function formatDate(iso) {
  if (!iso) return "never";
  return new Date(iso).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function ProgressPage() {
  const [progress, setProgress] = useState([]);
  const [due, setDue] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([api.getProgress(), api.getDueConcepts()])
      .then(([p, d]) => {
        setProgress(p);
        setDue(new Set(d.map((c) => c.id)));
      })
      .catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (progress.length === 0) {
    return <p className="muted">No progress recorded yet — study a flashcard or take a quiz to get started.</p>;
  }

  return (
    <div className="progress-page">
      <table className="progress-table">
        <thead>
          <tr>
            <th>Concept</th>
            <th>Status</th>
            <th>Attempts</th>
            <th>Correct</th>
            <th>Incorrect</th>
            <th>Last reviewed</th>
            <th>Next review</th>
          </tr>
        </thead>
        <tbody>
          {progress.map((c) => (
            <tr key={c.id} className={due.has(c.id) ? "due-row" : ""}>
              <td>{c.title}</td>
              <td>
                <StatusBadge status={c.status} />
              </td>
              <td>{c.attempts}</td>
              <td>{c.correct}</td>
              <td>{c.incorrect}</td>
              <td>{formatDate(c.lastReviewed)}</td>
              <td>{due.has(c.id) ? "Due now" : formatDate(c.nextReview)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
