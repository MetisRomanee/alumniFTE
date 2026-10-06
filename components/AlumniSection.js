import Image from "next/image";
import PlaceholderImage from "@/components/PlaceholderImage";
import { query } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/locale";

// การ์ดแสดงศิษย์เก่าดีเด่นแต่ละคน: รูปวงกลม + วงแหวนสีเขียวที่โผล่ตอน hover
function AlumniCard({ alumnus }) {
  return (
    <div className="group text-center">
      <div className="relative w-48 h-48 mx-auto mb-6">
        {/* วงแหวนสีเขียวด้านหลังรูป แสดงเฉพาะตอน hover */}
        <div className="absolute inset-0 bg-primary rounded-full scale-105 opacity-0 group-hover:opacity-100 transition-all duration-500" />
        <div className="relative w-full h-full rounded-full border-4 border-white shadow-xl overflow-hidden z-10">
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
      </div>
      <h4 className="font-heading text-xl text-on-surface group-hover:text-primary transition-colors font-semibold">
        {alumnus.name}
      </h4>
      <p className="text-primary font-bold text-sm mb-4">{alumnus.role}</p>
      <p className="text-on-surface-variant text-sm px-4">{alumnus.description}</p>
    </div>
  );
}

// ส่วน "ศิษย์เก่าดีเด่น" — แสดงการ์ดศิษย์เก่า 3 คนเรียงเป็นกริด
// พื้นหลังใช้สี surface-subtle เพื่อแบ่งขอบเขตกับ section ข่าวด้านบน
export default async function AlumniSection() {
  const [alumni, dict] = await Promise.all([
    query("SELECT * FROM notable_alumni ORDER BY sort_order ASC, id DESC LIMIT 3"),
    getDictionary(),
  ]);
  const t = dict.alumni;

  if (alumni.length === 0) return null;

  return (
    <section className="bg-surface-subtle py-section-padding">
      <div className="px-gutter max-w-[1280px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl text-primary mb-4 font-bold">
            {t.heading}
          </h2>
          <p className="text-on-surface-variant max-w-xl mx-auto">{t.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {alumni.map((alumnus) => (
            <AlumniCard key={alumnus.id} alumnus={alumnus} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="/notable-alumni"
            className="inline-block bg-primary/5 text-primary border border-primary/20 px-8 py-3 rounded-full font-label-md text-sm hover:bg-primary/10 transition-all"
          >
            {t.viewAll}
          </a>
        </div>
      </div>
    </section>
  );
}
