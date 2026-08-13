import { query } from "@/lib/db";

export const metadata = { title: "ระบบสารสนเทศ | สมาคมศิษย์เก่า คอบ. มจพ." };
export const dynamic = "force-dynamic";

export default async function InfoSystemPage() {
  const systems = await query(
    "SELECT * FROM info_systems ORDER BY sort_order ASC, id ASC"
  );

  return (
    <div className="py-section-padding px-gutter max-w-[1280px] mx-auto">
      <h1 className="font-heading text-3xl text-primary font-bold mb-12">
        ระบบสารสนเทศ
      </h1>

      {systems.length === 0 ? (
        <p className="text-on-surface-variant">ยังไม่มีระบบสารสนเทศ</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {systems.map((system) => (
            <a
              key={system.id}
              href={system.url}
              target="_blank"
              rel="noreferrer"
              className="bg-white rounded-2xl border border-border-light p-6 hover:shadow-lg hover:border-primary/40 transition-all"
            >
              <span className="material-symbols-outlined text-3xl text-primary mb-3 block">
                {system.icon || "language"}
              </span>
              <h4 className="font-bold text-lg text-on-surface mb-2">
                {system.name}
              </h4>
              <p className="text-on-surface-variant text-sm">
                {system.description}
              </p>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
