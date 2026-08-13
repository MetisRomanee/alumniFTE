"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/admin", label: "แดชบอร์ด" },
  { href: "/admin/news", label: "ข่าวสาร" },
  { href: "/admin/notable-alumni", label: "ศิษย์เก่าดีเด่น" },
  { href: "/admin/events", label: "ปฏิทินกิจกรรม" },
  { href: "/admin/info-system", label: "ระบบสารสนเทศ" },
  { href: "/admin/about", label: "เกี่ยวกับเรา" },
  { href: "/admin/contact", label: "ติดต่อเรา" },
];

// ไฮไลต์เมนูที่กำลังเปิดอยู่ในแถบด้านข้าง — /admin ไฮไลต์เฉพาะตอนอยู่หน้าแดชบอร์ดพอดี
// ส่วนเมนูอื่น ๆ ไฮไลต์ตราบใดที่ path ปัจจุบันอยู่ในโซนนั้น (เช่น /admin/news/new ก็นับเป็น "ข่าวสาร")
export default function AdminSidebarNav() {
  const pathname = usePathname();

  return (
    <nav className="flex-1 py-4">
      {NAV_ITEMS.map((item) => {
        const isActive =
          item.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={
              isActive
                ? "flex items-center gap-2 px-6 py-2.5 text-sm bg-white/15 border-l-4 border-on-primary font-bold"
                : "flex items-center gap-2 px-6 py-2.5 text-sm border-l-4 border-transparent hover:bg-white/10 transition-colors"
            }
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
