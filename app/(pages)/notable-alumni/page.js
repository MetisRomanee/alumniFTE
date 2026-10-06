import Image from "next/image";
import PlaceholderImage from "@/components/PlaceholderImage";
import { query } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/locale";

export const metadata = { title: "ศิษย์เก่าดีเด่น | สมาคมศิษย์เก่า คอบ. มจพ." };
export const dynamic = "force-dynamic";

export default async function NotableAlumniPage() {
  const [alumni, dict] = await Promise.all([
    query("SELECT * FROM notable_alumni ORDER BY sort_order ASC, id ASC"),
    getDictionary(),
  ]);
  const t = dict.pages.notableAlumni;

  return (
    <div className="py-section-padding px-gutter max-w-[1280px] mx-auto">
      <h1 className="font-heading text-3xl text-primary font-bold mb-12">
        {t.title}
      </h1>

      {alumni.length === 0 ? (
        <p className="text-on-surface-variant">{t.empty}</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {alumni.map((alumnus) => (
            <div key={alumnus.id} className="text-center">
              <div className="relative w-40 h-40 mx-auto mb-5 rounded-full border-4 border-white shadow-xl overflow-hidden">
                {alumnus.image_path ? (
                  <Image
                    src={alumnus.image_path}
                    alt={alumnus.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <PlaceholderImage label="รูปประจำตัว" rounded />
                )}
              </div>
              <h4 className="font-heading text-lg text-on-surface font-semibold">
                {alumnus.name}
              </h4>
              <p className="text-primary font-bold text-sm mb-3">{alumnus.role}</p>
              <p className="text-on-surface-variant text-sm px-4">
                {alumnus.description}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
