"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { memberLogoutAction } from "@/lib/member-actions";

// แถบนำทางด้านบนสุดของเว็บไซต์ (Header) — จัด layout ใหม่เป็น 2 แถว (เลือกโดยผู้ใช้):
//   แถวบน (h-16): โลโก้ + ชื่อสมาคม ซ้าย, ค้นหา/เข้าสู่ระบบ/สลับภาษา ขวา — พื้นหลังขาว
//   แถวล่าง (h-12): แถบเมนูเต็มความกว้างจอ พื้นหลังสีเขียวหลัก จัดเมนูกึ่งกลาง — โชว์เฉพาะ lg+
// แยกเมนูออกเป็นแถวของตัวเองทำให้ไม่ต้องแย่งพื้นที่กับโลโก้/ปุ่มอีกต่อไป (ที่มาของปัญหาเดิม)
// - fixed อยู่บนสุดตลอดการเลื่อนหน้าจอ ความสูงรวม 64+48=112px (mt-28) ที่ lg+, 64px (mt-16) ต่ำกว่า lg
//   (ดู <main> ใน app/page.js และ app/(pages)/layout.js ที่ต้องเว้นระยะให้ตรงกัน)
// - เป็น client component เพราะต้องใช้ usePathname เช็คเมนู active และ useState คุมเปิด/ปิดเมนูมือถือ
// - dict/locale มาจาก parent Server Component (getDictionary()/getLocale()) เพราะ component นี้เป็น client component
//   อ่านคุกกี้เองไม่ได้ — สลับภาษาแล้ว router.refresh() จะส่ง prop ชุดใหม่ลงมาให้ re-render
// - member ({ id, name } หรือ null) มาจาก getMemberSession() ใน parent เช่นกัน — ถ้าล็อกอินอยู่จะโชว์ชื่อสมาชิก
//   + ปุ่มออกจากระบบแทนปุ่ม "เข้าสู่ระบบ"
export default function Navbar({ dict, locale, member }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const navLinks = dict.links;

  return (
    <nav className="fixed top-0 w-full z-50 shadow-sm">
      {/* แถวบน: โลโก้ + ชื่อสมาคม / ค้นหา / สลับภาษา / เข้าสู่ระบบ / แฮมเบอร์เกอร์ (จอแคบกว่า lg) */}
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
              {dict.fullName}
            </span>
            <span className="md:hidden font-heading text-base font-bold text-primary whitespace-nowrap truncate">
              {dict.shortName}
            </span>
          </Link>

          {/* เข้าสู่ระบบ / สลับภาษา + เมนูแฮมเบอร์เกอร์สำหรับจอแคบกว่า lg */}
          <div className="flex items-center gap-4 shrink-0">
            {member ? (
              <div className="flex items-center gap-3 min-w-0">
                {/* ชื่อสมาชิกที่ล็อกอินอยู่ — จอมือถือตัดชื่อให้สั้นลงเพื่อไม่ให้ดันปุ่มอื่นตกแถว */}
                <Link
                  href="/profile"
                  className="flex items-center gap-1.5 text-sm font-medium text-primary min-w-0 hover:underline"
                  title={dict.profile}
                >
                  <span className="material-symbols-outlined text-2xl shrink-0">account_circle</span>
                  <span className="truncate max-w-[7rem] sm:max-w-[14rem]">
                    <span className="hidden sm:inline">{dict.greeting}, </span>
                    {member.name}
                  </span>
                </Link>
                <form action={memberLogoutAction} className="hidden sm:block">
                  <button
                    type="submit"
                    className="border border-outline-variant text-on-surface-variant px-4 py-2 rounded-lg text-sm font-medium hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
                  >
                    {dict.logout}
                  </button>
                </form>
              </div>
            ) : (
              <Link
                href="/login"
                className="hidden sm:inline-block bg-primary text-on-primary px-6 py-2 rounded-lg text-sm font-medium hover:bg-primary-container transition-all active:scale-95 whitespace-nowrap"
              >
                {dict.login}
              </Link>
            )}
            <button
              type="button"
              aria-label={menuOpen ? dict.closeMenu : dict.openMenu}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              // ล็อกอินเป็นสมาชิกอยู่ → โชว์แฮมเบอร์เกอร์ทุกขนาดจอ เพื่อให้เข้าเมนู "แก้ไขข้อมูลส่วนตัว" ได้แม้บนจอกว้าง
              className={`${member ? "" : "lg:hidden "}material-symbols-outlined text-on-surface-variant text-3xl`}
            >
              {menuOpen ? "close" : "menu"}
            </button>
            <LanguageSwitcher locale={locale} />
          </div>
        </div>
      </div>

      {/* แถวล่าง: แถบเมนูเต็มความกว้างจอ พื้นเขียวหลัก โชว์เฉพาะ lg+ (จอแคบกว่าใช้ dropdown แฮมเบอร์เกอร์แทน) */}
      <div className="hidden lg:block bg-primary">
        <div className="flex items-center justify-center h-12 px-gutter max-w-[1280px] mx-auto gap-8 xl:gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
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

      {/* แผงเมนูจากแฮมเบอร์เกอร์: dropdown แนวตั้งที่กางลงมาใต้แถบนำทาง
          จอแคบกว่า lg = เมนูหน้าเว็บทั้งหมด + เมนูบัญชี; จอ lg+ (เฉพาะตอนล็อกอิน) = เมนูบัญชีอย่างเดียว เพราะแถบเขียวมีเมนูหน้าเว็บอยู่แล้ว */}
      {menuOpen && (
        <div className={`${member ? "" : "lg:hidden "}bg-white border-t border-border-light px-gutter py-4 flex flex-col gap-1 max-h-[calc(100vh-4rem)] overflow-y-auto lg:items-end`}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={
                pathname === link.href
                  ? "lg:hidden text-sm font-medium text-primary bg-primary-container/40 rounded-lg px-3 py-2.5"
                  : "lg:hidden text-sm font-medium text-on-surface-variant hover:text-primary rounded-lg px-3 py-2.5 transition-colors"
              }
            >
              {link.label}
            </Link>
          ))}
          {member && (
            <Link
              href="/profile"
              onClick={() => setMenuOpen(false)}
              className={`mt-2 flex items-center gap-2 text-sm font-medium rounded-lg px-3 py-2.5 transition-colors ${
                pathname === "/profile" ? "text-primary bg-primary-container/40" : "text-on-surface-variant hover:text-primary"
              }`}
            >
              <span className="material-symbols-outlined text-xl">manage_accounts</span>
              {dict.profile}
            </Link>
          )}
          {member ? (
            <form action={memberLogoutAction} className="sm:hidden mt-2">
              <button
                type="submit"
                className="w-full border border-outline-variant text-on-surface-variant text-center px-6 py-2.5 rounded-lg text-sm font-medium hover:border-primary hover:text-primary transition-colors"
              >
                {dict.logout}
              </button>
            </form>
          ) : (
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="sm:hidden mt-2 bg-primary text-on-primary text-center px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-primary-container transition-all"
            >
              {dict.login}
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
