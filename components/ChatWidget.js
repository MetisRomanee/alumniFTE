"use client";

import { useEffect, useRef, useState } from "react";

const GREETING = {
  role: "assistant",
  text: "สวัสดีครับ 👋 แชทบอทสมาคมศิษย์เก่า คอบ. มจพ. ถามเกี่ยวกับข่าวสาร กิจกรรม ทุนการศึกษา หรือช่องทางติดต่อได้เลยครับ",
};

// แผงแชทลอยที่เปิด/ปิดจาก FloatingContact — คุยกับ /api/chat (Gemini + ข้อมูลจาก DB จริง)
export default function ChatWidget({ open, onClose }) {
  const [messages, setMessages] = useState([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  async function sendMessage(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const history = messages
      .filter((m) => m !== GREETING)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history }),
      });
      const data = await res.json();
      const reply = res.ok ? data.reply : data.error || "เกิดข้อผิดพลาด";
      setMessages((prev) => [...prev, { role: "assistant", text: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "เชื่อมต่อไม่สำเร็จ กรุณาลองใหม่ภายหลัง" },
      ]);
    } finally {
      setLoading(false);
    }
  }

  if (!open) return null;

  return (
    <div className="fixed bottom-24 right-6 z-40 w-[calc(100vw-3rem)] max-w-sm h-[28rem] max-h-[70vh] bg-white rounded-2xl shadow-2xl border border-border-light flex flex-col overflow-hidden">
      <div className="bg-primary text-on-primary px-4 py-3 flex items-center justify-between shrink-0">
        <p className="font-bold text-sm">แชทบอทสมาคมศิษย์เก่า</p>
        <button
          type="button"
          onClick={onClose}
          aria-label="ปิดแชท"
          className="material-symbols-outlined text-xl hover:opacity-80"
        >
          close
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-3 bg-surface-subtle">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[85%] px-3 py-2 rounded-2xl text-sm whitespace-pre-wrap ${
              m.role === "user"
                ? "ml-auto bg-primary text-on-primary rounded-br-sm"
                : "mr-auto bg-white border border-border-light text-on-surface rounded-bl-sm"
            }`}
          >
            {m.text}
          </div>
        ))}
        {loading && (
          <div className="mr-auto bg-white border border-border-light text-on-surface-variant text-sm px-3 py-2 rounded-2xl rounded-bl-sm">
            กำลังพิมพ์...
          </div>
        )}
      </div>

      <form onSubmit={sendMessage} className="border-t border-border-light p-3 flex gap-2 shrink-0">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="พิมพ์คำถาม..."
          disabled={loading}
          className="flex-1 min-w-0 px-3 py-2 rounded-full border border-border-light text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label="ส่งข้อความ"
          className="w-10 h-10 shrink-0 rounded-full bg-primary text-on-primary flex items-center justify-center disabled:opacity-40"
        >
          <span className="material-symbols-outlined text-xl">send</span>
        </button>
      </form>
    </div>
  );
}
