const LABELS = {
  new: "New",
  learning: "Learning",
  reviewing: "Reviewing",
  mastered: "Mastered",
};

export default function StatusBadge({ status }) {
  const s = status || "new";
  return <span className={`badge badge-${s}`}>{LABELS[s] || s}</span>;
}
