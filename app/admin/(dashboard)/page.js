import Link from "next/link";
import { query } from "@/lib/db";

export const metadata = { title: "แดชบอร์ดแอดมิน | สมาคมศิษย์เก่า คอบ. มจพ." };

const SECTIONS = [
  { type: "news", href: "/admin/content?type=news", label: "ข่าวสาร" },
  { type: null, table: "notable_alumni", href: "/admin/notable-alumni", label: "ศิษย์เก่าดีเด่น" },
  { type: "event", href: "/admin/content?type=event", label: "กิจกรรม" },
  { type: "scholarship", href: "/admin/content?type=scholarship", label: "ทุนการศึกษา" },
];

const CONTENT_PAGES = [
  { href: "/admin/about", label: "เกี่ยวกับเรา" },
  { href: "/admin/contact", label: "ติดต่อเรา" },
];

export default async function AdminDashboardPage() {
  const counts = await Promise.all(
    SECTIONS.map((s) =>
      s.type
        ? query("SELECT COUNT(*) AS count FROM contents WHERE type = ?", [s.type])
        : query(`SELECT COUNT(*) AS count FROM ${s.table}`)
    )
  );

  return (
    <div>
      <h1 className="font-heading text-2xl text-primary font-bold mb-6">
        แดชบอร์ด
      </h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {SECTIONS.map((section, i) => (
          <div
            key={section.type || section.table}
            className="bg-white border border-border-light rounded-2xl p-6 hover:shadow-md transition-shadow"
          >
            <Link href={section.href}>
              <p className="text-3xl font-bold text-primary">
                {counts[i][0].count}
              </p>
              <p className="text-sm text-on-surface-variant mt-1">
                {section.label}
              </p>
            </Link>
            <Link
              href={
                section.type
                  ? `/admin/content/new?type=${section.type}`
                  : `${section.href}/new`
              }
              className="inline-block mt-3 text-xs font-bold text-primary hover:underline"
            >
              + เพิ่ม{section.label}
            </Link>
          </div>
        ))}
      </div>

      <h2 className="font-heading text-lg text-on-surface font-bold mb-4">
        แก้ไขเนื้อหาหน้าเว็บ
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {CONTENT_PAGES.map((page) => (
          <Link
            key={page.href}
            href={page.href}
            className="bg-white border border-border-light rounded-2xl p-6 hover:shadow-md transition-shadow flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-primary">edit</span>
            <span className="text-sm font-bold text-on-surface">{page.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
