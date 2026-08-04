"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

// รายการเมนูหลักของแถบนำทาง แยกเป็น data ไว้ต่างหาก
// เพื่อให้แก้ไข/เพิ่ม-ลบเมนูได้ง่ายโดยไม่ต้องแก้ JSX
// แต่ละเมนูมีหน้าจริงรออยู่ที่ app/(pages)/<route> (ยกเว้น "หน้าแรก" ที่มีเนื้อหาเต็มแล้ว)
const NAV_LINKS = [
  { label: "หน้าแรก", href: "/" },
  { label: "เกี่ยวกับเรา", href: "/about" },
  { label: "ข่าวสาร", href: "/news" },
  { label: "ปฏิทินกิจกรรม", href: "/events" },
  { label: "ศิษย์เก่าดีเด่น", href: "/notable-alumni" },
  { label: "ติดต่อเรา", href: "/contact" },
  { label: "ระบบสารสนเทศ", href: "/info-system" },
];

// แถบนำทางด้านบนสุดของเว็บไซต์ (Header)
// - fixed อยู่บนสุดตลอดการเลื่อนหน้าจอ (ต้องเว้น margin-top ให้ <main> เท่ากับความสูง navbar)
// - พื้นหลังสีขาวทึบ
// - เป็น client component เพราะต้องใช้ usePathname เช็คว่าเมนูไหนกำลังเปิดอยู่ (ไฮไลต์ active)
export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 w-full z-50 bg-white border-b border-border-light shadow-sm">
      <div className="flex justify-between items-center h-20 px-gutter max-w-[1280px] mx-auto">
        {/* โลโก้ + ชื่อสมาคม */}
        <div className="flex items-center gap-4">
          {/* ตราสัญลักษณ์คณะครุศาสตร์อุตสาหกรรม — ไฟล์เก็บไว้ที่ public/images/fte-logo.png */}
          <Image
            src="/images/fte-logo.png"
            alt="ตราสัญลักษณ์คณะครุศาสตร์อุตสาหกรรม มจพ."
            width={40}
            height={40}
            className="h-10 w-10 shrink-0 object-contain"
          />
          <div className="border-t-4 border-primary pt-1">
            <span className="font-heading text-headline-md font-bold text-primary">
              สมาคมศิษย์เก่าครุศาสตร์อุตสาหกรรม มจพ.
            </span>
          </div>
        </div>

        {/* เมนูหลัก: ซ่อนบนจอมือถือ (แสดงเฉพาะ md ขึ้นไป) */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={
                pathname === link.href
                  ? "font-label-md text-sm text-primary border-b-2 border-primary pb-1"
                  : "font-label-md text-sm text-on-surface-variant hover:text-primary transition-colors duration-200"
              }
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* ปุ่มค้นหา / เข้าสู่ระบบ / เมนูแฮมเบอร์เกอร์สำหรับมือถือ */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="ค้นหา"
            className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors"
          >
            search
          </button>
          <button
            type="button"
            className="bg-primary text-on-primary px-6 py-2 rounded-lg font-label-md text-sm hover:bg-primary-container transition-all active:scale-95"
          >
            เข้าสู่ระบบ
          </button>
          <button
            type="button"
            aria-label="เปิดเมนู"
            className="md:hidden material-symbols-outlined text-on-surface-variant"
          >
            menu
          </button>
        </div>
      </div>
    </nav>
  );
}
