import { query } from "@/lib/db";

export const metadata = { title: "เกี่ยวกับเรา | สมาคมศิษย์เก่า คอบ. มจพ." };
export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const rows = await query("SELECT * FROM pages_content WHERE slug = 'about'");
  const page = rows[0];

  if (!page) return null;

  return (
    <div className="py-section-padding px-gutter max-w-[900px] mx-auto">
      <h1 className="font-heading text-3xl text-primary font-bold mb-8">
        {page.title}
      </h1>
      {/* body มาจากแอดมินที่ล็อกอินแล้วเท่านั้น (ผ่าน requireAdmin ทุก Server Action) จึงไว้ใจให้เป็น HTML ได้ */}
      <div
        className="max-w-none text-on-surface-variant leading-relaxed [&_p]:mb-4"
        dangerouslySetInnerHTML={{ __html: page.body }}
      />
    </div>
  );
}
