import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Layout ใช้ร่วมกันสำหรับทุกหน้าเมนูย่อย (about, news, events, ...)
// ครอบ Navbar + Footer เหมือนหน้าแรก โดยไม่ต้องเขียนซ้ำในแต่ละ page.js
// วงเล็บ (pages) เป็น route group ของ Next.js — ไม่ปรากฏใน URL จริง
export default function PagesLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="mt-20">{children}</main>
      <Footer />
    </>
  );
}
