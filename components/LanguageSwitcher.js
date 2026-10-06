"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { setLocaleAction } from "@/lib/i18n/actions";

// ปุ่มสลับภาษา ไทย/อังกฤษ — บันทึกลงคุกกี้แล้ว router.refresh() เพื่อให้ Server Component
// ทุกตัวที่อ่าน getDictionary()/getLocale() re-render ด้วยภาษาใหม่ทันทีทั้งเว็บ
export default function LanguageSwitcher({ locale }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function switchTo(next) {
    if (next === locale || isPending) return;
    startTransition(async () => {
      await setLocaleAction(next);
      router.refresh();
    });
  }

  return (
    <div
      role="group"
      aria-label="เปลี่ยนภาษา / Switch language"
      className="flex items-center rounded-full border border-border-light overflow-hidden shrink-0 text-xs font-bold"
    >
      <button
        type="button"
        onClick={() => switchTo("th")}
        aria-pressed={locale === "th"}
        disabled={isPending}
        className={`px-2.5 py-1.5 transition-colors disabled:opacity-60 ${
          locale === "th"
            ? "bg-primary text-on-primary"
            : "text-on-surface-variant hover:text-primary"
        }`}
      >
        TH
      </button>
      <button
        type="button"
        onClick={() => switchTo("en")}
        aria-pressed={locale === "en"}
        disabled={isPending}
        className={`px-2.5 py-1.5 transition-colors disabled:opacity-60 ${
          locale === "en"
            ? "bg-primary text-on-primary"
            : "text-on-surface-variant hover:text-primary"
        }`}
      >
        EN
      </button>
    </div>
  );
}
