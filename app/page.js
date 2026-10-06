import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import NewsSection from "@/components/NewsSection";
import AlumniSection from "@/components/AlumniSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import FloatingContact from "@/components/FloatingContact";
import { getDictionary, getLocale } from "@/lib/i18n/locale";
import { getMemberSession } from "@/lib/memberAuth";

// NewsSection/AlumniSection ดึงข้อมูลจาก MySQL ตรง ๆ ทุกครั้งที่ request
// ต้องบังคับ dynamic rendering ไว้ ไม่งั้น Next อาจ static render หน้านี้ครั้งเดียวแล้ว cache ทับข้อมูลใหม่จากแอดมิน
export const dynamic = "force-dynamic";

// หน้าแรก (Home) ของเว็บไซต์สมาคมศิษย์เก่า
// ประกอบร่างจาก component ย่อยตามลำดับที่ปรากฏบนหน้าเว็บจริง
// mt-16/lg:mt-28 บน <main> ชดเชยความสูงของ Navbar ที่เป็น fixed
// (ต่ำกว่า lg มีแถวเดียว h-16=64px, lg+ มี 2 แถว h-16+h-12=112px)
// dict/locale: Navbar และ FloatingContact เป็น client component อ่านคุกกี้ภาษาเองไม่ได้ จึงส่ง prop ลงไป
// ส่วน Hero/NewsSection/AlumniSection/CtaSection/Footer เป็น async server component ที่ดึง dictionary เองอยู่แล้ว
export default async function Home() {
  const [dict, locale, member] = await Promise.all([
    getDictionary(),
    getLocale(),
    getMemberSession(),
  ]);

  return (
    <>
      <Navbar dict={dict.nav} locale={locale} member={member} />
      <main className="mt-16 lg:mt-28">
        <Hero />
        <NewsSection />
        <AlumniSection />
        <CtaSection />
      </main>
      <Footer />
      <FloatingContact dict={dict.chat} />
      {/* ไม่ render UI แต่แนบเอฟเฟกต์ scroll-reveal ให้บล็อกเนื้อหาใน <main> */}
      <ScrollReveal />
    </>
  );
}
