import { cookies } from "next/headers";
import { dictionaries } from "./dictionaries";

// ภาษาที่รองรับสำหรับตัวอักษร UI ของหน้าเว็บสาธารณะ (ไม่รวม /admin และไม่รวมเนื้อหาที่แอดมินพิมพ์เองจาก DB)
export const LOCALE_COOKIE = "site_locale";
export const DEFAULT_LOCALE = "th";
export const LOCALES = ["th", "en"];

export async function getLocale() {
  const cookieStore = await cookies();
  const value = cookieStore.get(LOCALE_COOKIE)?.value;
  return LOCALES.includes(value) ? value : DEFAULT_LOCALE;
}

// เรียกจาก Server Component ใดก็ได้เพื่อดึงชุดคำแปลตามภาษาปัจจุบัน — ไม่ต้องส่ง prop ต่อกันเป็นทอด ๆ
export async function getDictionary() {
  const locale = await getLocale();
  return dictionaries[locale];
}
