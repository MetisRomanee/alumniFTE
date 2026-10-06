"use server";

import { cookies } from "next/headers";
import { LOCALE_COOKIE, LOCALES } from "./locale";

// เรียกจาก LanguageSwitcher (client component) — บันทึกภาษาที่เลือกลงคุกกี้
// ฝั่ง client จะเรียก router.refresh() ต่อเพื่อให้ Server Component ทั้งหมดอ่านคุกกี้ใหม่แล้ว re-render
export async function setLocaleAction(locale) {
  const value = LOCALES.includes(locale) ? locale : "th";
  const cookieStore = await cookies();
  cookieStore.set(LOCALE_COOKIE, value, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
}
