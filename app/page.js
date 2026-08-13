import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import NewsSection from "@/components/NewsSection";
import AlumniSection from "@/components/AlumniSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

// NewsSection/AlumniSection ดึงข้อมูลจาก MySQL ตรง ๆ ทุกครั้งที่ request
// ต้องบังคับ dynamic rendering ไว้ ไม่งั้น Next อาจ static render หน้านี้ครั้งเดียวแล้ว cache ทับข้อมูลใหม่จากแอดมิน
export const dynamic = "force-dynamic";

// หน้าแรก (Home) ของเว็บไซต์สมาคมศิษย์เก่า
// ประกอบร่างจาก component ย่อยตามลำดับที่ปรากฏบนหน้าเว็บจริง
// mt-20 บน <main> ชดเชยความสูงของ Navbar ที่เป็น fixed (h-20 = 80px)
export default function Home() {
  return (
    <>
      <Navbar />
      <main className="mt-20">
        <Hero />
        <NewsSection />
        <AlumniSection />
        <CtaSection />
      </main>
      <Footer />
      {/* ไม่ render UI แต่แนบเอฟเฟกต์ scroll-reveal ให้บล็อกเนื้อหาใน <main> */}
      <ScrollReveal />
    </>
  );
}
