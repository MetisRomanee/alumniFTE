"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

// รายการเมนูหลักของแถบนำทาง แยกเป็น data ไว้ต่างหาก
// เพื่อให้แก้ไข/เพิ่ม-ลบเมนูได้ง่ายโดยไม่ต้องแก้ JSX
// แต่ละเมนูมีหน้าจริงรออยู่ที่ app/(pages)/<route> (ยกเว้น "หน้าแรก" ที่มีเนื้อหาเต็มแล้ว)
const NAV_LINKS = [
  { label: "หน้าแรก", href: "/" },
  { label: "เกี่ยวกับเรา", href: "/about" },
  { label: "ข่าวสารและกิจกรรม", href: "/news" },
  { label: "ศิษย์เก่าดีเด่น", href: "/notable-alumni" },
  { label: "ทุนการศึกษา", href: "/scholarships" },
  { label: "ติดต่อเรา", href: "/contact" },
];

// แถบนำทางด้านบนสุดของเว็บไซต์ (Header) — จัด layout ใหม่เป็น 2 แถว (เลือกโดยผู้ใช้):
//   แถวบน (h-16): โลโก้ + ชื่อสมาคม ซ้าย, ค้นหา/เข้าสู่ระบบ ขวา — พื้นหลังขาว
//   แถวล่าง (h-12): แถบเมนูเต็มความกว้างจอ พื้นหลังสีเขียวหลัก จัดเมนูกึ่งกลาง — โชว์เฉพาะ lg+
// แยกเมนูออกเป็นแถวของตัวเองทำให้ไม่ต้องแย่งพื้นที่กับโลโก้/ปุ่มอีกต่อไป (ที่มาของปัญหาเดิม)
// - fixed อยู่บนสุดตลอดการเลื่อนหน้าจอ ความสูงรวม 64+48=112px (mt-28) ที่ lg+, 64px (mt-16) ต่ำกว่า lg
//   (ดู <main> ใน app/page.js และ app/(pages)/layout.js ที่ต้องเว้นระยะให้ตรงกัน)
// - เป็น client component เพราะต้องใช้ usePathname เช็คเมนู active และ useState คุมเปิด/ปิดเมนูมือถือ
export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 shadow-sm">
      {/* แถวบน: โลโก้ + ชื่อสมาคม / ค้นหา / เข้าสู่ระบบ / แฮมเบอร์เกอร์ (จอแคบกว่า lg) */}
      <div className="bg-white border-b border-border-light">
        <div className="flex items-center justify-between h-16 px-gutter max-w-[1280px] mx-auto gap-4">
          {/* โลโก้ + ชื่อสมาคม */}
          <Link href="/" className="flex items-center gap-3 min-w-0">
            {/* ตราสัญลักษณ์คณะครุศาสตร์อุตสาหกรรม — ไฟล์เก็บไว้ที่ public/images/fte-logo.png */}
            <Image
              src="/images/fte-logo.png"
              alt="ตราสัญลักษณ์คณะครุศาสตร์อุตสาหกรรม มจพ."
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 object-contain"
            />
            {/* ชื่อเต็มโชว์ตั้งแต่จอขนาดกลาง (md+) ส่วนจอมือถือใช้ชื่อย่อ เพราะแถวบนไม่มีเมนูมาแย่งที่แล้ว */}
            <span className="hidden md:block font-heading text-lg font-bold text-primary whitespace-nowrap truncate">
              สมาคมศิษย์เก่าครุศาสตร์อุตสาหกรรม มจพ.
            </span>
            <span className="md:hidden font-heading text-base font-bold text-primary whitespace-nowrap truncate">
              สมาคมศิษย์เก่า คอบ. มจพ.
            </span>
          </Link>

          {/* ค้นหา / เข้าสู่ระบบ / เมนูแฮมเบอร์เกอร์สำหรับจอแคบกว่า lg */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              aria-label="ค้นหา"
              className="hidden sm:inline-flex material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors"
            >
              search
            </button>
            <Link
              href="/admin"
              className="hidden sm:inline-block bg-primary text-on-primary px-6 py-2 rounded-lg text-sm font-medium hover:bg-primary-container transition-all active:scale-95 whitespace-nowrap"
            >
              เข้าสู่ระบบ
            </Link>
            <button
              type="button"
              aria-label={menuOpen ? "ปิดเมนู" : "เปิดเมนู"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="lg:hidden material-symbols-outlined text-on-surface-variant text-3xl"
            >
              {menuOpen ? "close" : "menu"}
            </button>
          </div>
        </div>
      </div>

      {/* แถวล่าง: แถบเมนูเต็มความกว้างจอ พื้นเขียวหลัก โชว์เฉพาะ lg+ (จอแคบกว่าใช้ dropdown แฮมเบอร์เกอร์แทน) */}
      <div className="hidden lg:block bg-primary">
        <div className="flex items-center justify-center h-12 px-gutter max-w-[1280px] mx-auto gap-8 xl:gap-10">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={
                pathname === link.href
                  ? "text-sm font-bold text-on-primary bg-white/15 rounded-full px-4 py-1.5 whitespace-nowrap"
                  : "text-sm font-medium text-on-primary/80 hover:text-on-primary rounded-full px-4 py-1.5 transition-colors whitespace-nowrap"
              }
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      {/* แผงเมนูมือถือ/แท็บเล็ต: dropdown แนวตั้งที่กางลงมาใต้แถวบนเมื่อกดแฮมเบอร์เกอร์ */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-border-light px-gutter py-4 flex flex-col gap-1 max-h-[calc(100vh-4rem)] overflow-y-auto">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={
                pathname === link.href
                  ? "text-sm font-medium text-primary bg-primary-container/40 rounded-lg px-3 py-2.5"
                  : "text-sm font-medium text-on-surface-variant hover:text-primary rounded-lg px-3 py-2.5 transition-colors"
              }
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/admin"
            onClick={() => setMenuOpen(false)}
            className="sm:hidden mt-2 bg-primary text-on-primary text-center px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-primary-container transition-all"
          >
            เข้าสู่ระบบ
          </Link>
        </div>
      )}
    </nav>
  );
}
