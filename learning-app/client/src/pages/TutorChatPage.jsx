import { useState, useRef, useEffect } from "react";
import { api } from "../api.js";

export default function TutorChatPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function send() {
    const text = input.trim();
    if (!text || sending) return;

    const next = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setSending(true);
    setError(null);

    try {
      const { reply } = await api.tutorChat(next);
      setMessages([...next, { role: "assistant", content: reply }]);
    } catch (e) {
      setError(e.message);
    } finally {
      setSending(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  return (
    <div className="tutor-chat">
      <div className="chat-log">
        {messages.length === 0 && (
          <p className="muted">
            Ask the tutor to explain a concept in beginner terms, or say "quiz me on Ohm's Law." It
            knows what you've already learned and adjusts explanations accordingly.
          </p>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`chat-message ${m.role}`}>
            <div className="chat-bubble">{m.content}</div>
          </div>
        ))}
        {sending && <div className="chat-message assistant"><div className="chat-bubble muted">Thinking…</div></div>}
        <div ref={bottomRef} />
      </div>

      {error && <p className="error">{error}</p>}

      <div className="chat-input-row">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about voltage, current, resistance, Ohm's Law…"
          rows={2}
        />
        <button className="btn" onClick={send} disabled={sending || !input.trim()}>
          Send
        </button>
      </div>
    </div>
  );
}
