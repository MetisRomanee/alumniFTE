"use client";

import { useEffect, useRef, useState } from "react";

// แผงแชทลอยที่เปิด/ปิดจาก FloatingContact — คุยกับ /api/chat (Gemini + ข้อมูลจาก DB จริง)
// dict มาจาก parent Server Component (getDictionary()) — ตัวข้อความทักทาย/ป้ายต่างๆ สลับตามภาษาที่เลือก
// (คำตอบจริงของแชทบอทมาจาก Gemini แล้วแต่ภาษาที่ผู้ใช้พิมพ์ ไม่ได้ผูกกับตัวสลับภาษานี้)
// หมายเหตุ: FloatingContact ใส่ key={dict.greeting} ให้ตอน render — สลับภาษาแล้ว component นี้จะ
// remount ใหม่ทั้งตัว (reset ข้อความทักทาย/ประวัติแชท) แทนการ setState ใน effect ซึ่ง React ไม่แนะนำ
export default function ChatWidget({ dict, open, onClose }) {
  const [greeting] = useState(() => ({ role: "assistant", text: dict.greeting }));
  const [messages, setMessages] = useState([greeting]);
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
      .filter((m) => m !== greeting)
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
      const reply = res.ok ? data.reply : data.error || dict.genericError;
      setMessages((prev) => [...prev, { role: "assistant", text: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: dict.connectionError },
      ]);
    } finally {
      setLoading(false);
    }
  }

  if (!open) return null;

  return (
    <div className="fixed bottom-24 right-6 z-40 w-[calc(100vw-3rem)] max-w-sm h-[28rem] max-h-[70vh] bg-white rounded-2xl shadow-2xl border border-border-light flex flex-col overflow-hidden">
      <div className="bg-primary text-on-primary px-4 py-3 flex items-center justify-between shrink-0">
        <p className="font-bold text-sm">{dict.title}</p>
        <button
          type="button"
          onClick={onClose}
          aria-label={dict.close}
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
            {dict.typing}
          </div>
        )}
      </div>

      <form onSubmit={sendMessage} className="border-t border-border-light p-3 flex gap-2 shrink-0">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={dict.placeholder}
          disabled={loading}
          className="flex-1 min-w-0 px-3 py-2 rounded-full border border-border-light text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label={dict.send}
          className="w-10 h-10 shrink-0 rounded-full bg-primary text-on-primary flex items-center justify-center disabled:opacity-40"
        >
          <span className="material-symbols-outlined text-xl">send</span>
        </button>
      </form>
    </div>
  );
}
