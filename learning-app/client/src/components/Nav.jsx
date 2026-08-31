const TABS = [
  { id: "lessons", label: "Lessons" },
  { id: "flashcards", label: "Flashcards" },
  { id: "quiz", label: "Quiz" },
  { id: "tutor", label: "Tutor Chat" },
  { id: "progress", label: "Progress" },
];

export default function Nav({ active, onChange }) {
  return (
    <nav className="nav">
      <div className="nav-brand">Volts &amp; Ohms</div>
      <div className="nav-tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`nav-tab ${active === tab.id ? "active" : ""}`}
            onClick={() => onChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
