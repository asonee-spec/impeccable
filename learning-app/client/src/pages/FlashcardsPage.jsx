import { useEffect, useState } from "react";
import { api } from "../api.js";

export default function FlashcardsPage({ lessons, selectedId, onSelect }) {
  const [cards, setCards] = useState([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [error, setError] = useState(null);
  const [sessionDone, setSessionDone] = useState(false);

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
    setSessionDone(false);
    if (!selectedId) {
      setCards([]);
      return;
    }
    api
      .getFlashcards(selectedId)
      .then(setCards)
      .catch((e) => setError(e.message));
  }, [selectedId]);

  if (!selectedId) {
    return (
      <div className="page-picker">
        <p className="muted">Pick a lesson to study its flashcards.</p>
        <LessonPicker lessons={lessons} onSelect={onSelect} />
      </div>
    );
  }

  if (error) return <p className="error">{error}</p>;
  if (cards.length === 0) return <p className="muted">Loading flashcards…</p>;

  async function answer(correct) {
    try {
      await api.recordFlashcardResult(selectedId, correct);
    } catch (e) {
      setError(e.message);
    }
    if (index + 1 >= cards.length) {
      setSessionDone(true);
    } else {
      setIndex(index + 1);
      setFlipped(false);
    }
  }

  if (sessionDone) {
    return (
      <div className="page-picker">
        <p>Nice work — you finished this flashcard set.</p>
        <button className="btn" onClick={() => { setIndex(0); setFlipped(false); setSessionDone(false); }}>
          Study again
        </button>
      </div>
    );
  }

  const card = cards[index];

  return (
    <div className="flashcards">
      <p className="muted">
        Card {index + 1} of {cards.length}
      </p>
      <div className={`flashcard ${flipped ? "flipped" : ""}`} onClick={() => setFlipped(!flipped)}>
        <div className="flashcard-face">{flipped ? card.answer : card.question}</div>
      </div>
      {!flipped && (
        <p className="muted center">Click the card to reveal the answer.</p>
      )}
      {flipped && (
        <div className="flashcard-actions">
          <button className="btn btn-wrong" onClick={() => answer(false)}>
            Got it wrong
          </button>
          <button className="btn btn-right" onClick={() => answer(true)}>
            Got it right
          </button>
        </div>
      )}
    </div>
  );
}

function LessonPicker({ lessons, onSelect }) {
  return (
    <div className="lesson-picker">
      {lessons.map((l) => (
        <button key={l.id} className="btn" onClick={() => onSelect(l.id)}>
          {l.title}
        </button>
      ))}
    </div>
  );
}
