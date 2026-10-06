"use client";

import { useEffect, useState } from "react";
import ChatWidget from "@/components/ChatWidget";

// ปุ่มช่องทางติดต่อลอยมุมขวาล่าง แสดงทุกหน้าฝั่งสาธารณะ (ไม่รวม /admin)
// เรียงจากบนลงล่าง: แชทบอท (เปิด/ปิด ChatWidget) และ Facebook เพจสมาคม
const FACEBOOK_URL = "https://www.facebook.com/KMITNB.TEA/?locale=th_TH";

// ป้ายชวนคุยแชทบอท — โผล่ครั้งเดียวต่อ session (sessionStorage) ตอนเข้าเว็บ ไม่กวนซ้ำทุกครั้งที่เปลี่ยนหน้า
const INTRO_SEEN_KEY = "chatbotIntroSeen";
const INTRO_SHOW_DELAY_MS = 1200;
const INTRO_AUTO_HIDE_MS = 8000;

export default function FloatingContact({ dict }) {
  const [chatOpen, setChatOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    let alreadySeen = true;
    try {
      alreadySeen = sessionStorage.getItem(INTRO_SEEN_KEY) === "1";
    } catch {
      alreadySeen = false;
    }
    if (alreadySeen) return;

    const showTimer = setTimeout(() => {
      setShowIntro(true);
      try {
        sessionStorage.setItem(INTRO_SEEN_KEY, "1");
      } catch {}
    }, INTRO_SHOW_DELAY_MS);

    return () => clearTimeout(showTimer);
  }, []);

  useEffect(() => {
    if (!showIntro) return;
    const hideTimer = setTimeout(() => setShowIntro(false), INTRO_AUTO_HIDE_MS);
    return () => clearTimeout(hideTimer);
  }, [showIntro]);

  return (
    <>
      <ChatWidget key={dict.greeting} dict={dict} open={chatOpen} onClose={() => setChatOpen(false)} />

      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
        {/* แถวบน: ป้ายชวนคุย (ถ้ากำลังโชว์) ต่อด้วยปุ่มแชทบอทวงกลม */}
        <div className="flex items-center">
          {showIntro && !chatOpen && (
            <div className="flex items-center mr-3">
              <div
                role="button"
                tabIndex={0}
                onClick={() => {
                  setShowIntro(false);
                  setChatOpen(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    setShowIntro(false);
                    setChatOpen(true);
                  }
                }}
                className="relative cursor-pointer bg-white rounded-2xl shadow-xl px-4 py-3 max-w-[13rem]"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowIntro(false);
                  }}
                  aria-label={dict.introClose}
                  className="absolute -top-2 -left-2 w-5 h-5 rounded-full bg-white shadow border border-border-light flex items-center justify-center text-on-surface-variant hover:text-primary"
                >
                  <span className="material-symbols-outlined text-[13px] leading-none">close</span>
                </button>
                <p className="text-sm text-on-surface leading-snug">{dict.introText}</p>
              </div>
              {/* หางบอลลูนแหลมเข้าหาปุ่มวงกลม */}
              <span className="w-3 h-3 bg-white rotate-45 -ml-[6px] shrink-0 relative z-0" />
            </div>
          )}
          <button
            type="button"
            onClick={() => {
              setShowIntro(false);
              setChatOpen((open) => !open);
            }}
            aria-label={chatOpen ? dict.close : dict.open}
            title={dict.title}
            className="relative z-10 -ml-1.5 w-14 h-14 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-lg hover:scale-105 transition-transform shrink-0"
          >
            <span className="material-symbols-outlined">
              {chatOpen ? "close" : "smart_toy"}
            </span>
            {showIntro && !chatOpen && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-[11px] font-bold flex items-center justify-center shadow ring-2 ring-white">
                1
              </span>
            )}
          </button>
        </div>
        <a
          href={FACEBOOK_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={dict.facebookTitle}
          title={dict.facebookTitle}
          className="w-14 h-14 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7" aria-hidden="true">
            <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.89h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94Z" />
          </svg>
        </a>
      </div>
    </>
  );
}
