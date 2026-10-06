import Image from "next/image";
import PlaceholderImage from "@/components/PlaceholderImage";
import { query } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/locale";

export const metadata = { title: "ทุนการศึกษา | สมาคมศิษย์เก่า คอบ. มจพ." };
export const dynamic = "force-dynamic";

export default async function ScholarshipsPage() {
  const [scholarships, dict] = await Promise.all([
    query(
      "SELECT * FROM contents WHERE type = 'scholarship' ORDER BY item_date ASC, sort_order ASC"
    ),
    getDictionary(),
  ]);
  const t = dict.pages.scholarships;

  return (
    <div className="py-section-padding px-gutter max-w-[1280px] mx-auto">
      <h1 className="font-heading text-3xl text-primary font-bold mb-12">
        {t.title}
      </h1>

      {scholarships.length === 0 ? (
        <p className="text-on-surface-variant">{t.empty}</p>
      ) : (
        <div className="space-y-6">
          {scholarships.map((scholarship) => (
            <div
              key={scholarship.id}
              className="flex flex-col sm:flex-row gap-6 bg-white rounded-2xl border border-border-light overflow-hidden"
            >
              <div className="relative w-full sm:w-64 h-48 sm:h-auto shrink-0 overflow-hidden">
                {scholarship.image_path ? (
                  <Image
                    src={scholarship.image_path}
                    alt={scholarship.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <PlaceholderImage label="รูปทุนการศึกษา" />
                )}
              </div>
              <div className="p-6 flex-1">
                <h4 className="font-heading text-xl font-bold text-on-surface mb-2">
                  {scholarship.title}
                </h4>
                <div className="flex flex-wrap gap-4 text-xs text-outline mb-3">
                  {scholarship.amount && (
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">payments</span>
                      {scholarship.amount}
                    </span>
                  )}
                  {scholarship.item_date && (
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">calendar_today</span>
                      {t.deadlinePrefix} {new Date(scholarship.item_date).toLocaleDateString(t.dateLocale)}
                    </span>
                  )}
                </div>
                <p className="text-on-surface-variant text-sm mb-4">
                  {scholarship.excerpt}
                </p>
                {scholarship.application_url && (
                  <a
                    href={scholarship.application_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block bg-primary text-on-primary px-5 py-2 rounded-full text-sm font-bold hover:opacity-90"
                  >
                    {t.apply}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
