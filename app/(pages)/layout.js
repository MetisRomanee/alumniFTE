import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import { getDictionary, getLocale } from "@/lib/i18n/locale";
import { getMemberSession } from "@/lib/memberAuth";

// Layout ใช้ร่วมกันสำหรับทุกหน้าเมนูย่อย (about, news, events, ...)
// ครอบ Navbar + Footer เหมือนหน้าแรก โดยไม่ต้องเขียนซ้ำในแต่ละ page.js
// วงเล็บ (pages) เป็น route group ของ Next.js — ไม่ปรากฏใน URL จริง
// dict/locale ส่งลง Navbar/FloatingContact เพราะเป็น client component อ่านคุกกี้ภาษาเองไม่ได้
export default async function PagesLayout({ children }) {
  const [dict, locale, member] = await Promise.all([
    getDictionary(),
    getLocale(),
    getMemberSession(),
  ]);

  return (
    <>
      <Navbar dict={dict.nav} locale={locale} member={member} />
      {/* mt-16/lg:mt-28 ชดเชยความสูงของ Navbar ที่เป็น fixed (ดูรายละเอียดใน components/Navbar.js) */}
      <main className="mt-16 lg:mt-28">{children}</main>
      <Footer />
      <FloatingContact dict={dict.chat} />
    </>
  );
}
