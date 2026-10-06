import Image from "next/image";
import PlaceholderImage from "@/components/PlaceholderImage";
import { query } from "@/lib/db";
import { getDictionary, getLocale } from "@/lib/i18n/locale";

// การ์ดข่าวเด่น (ใบใหญ่ ครอบ 2 คอลัมน์ x 2 แถวใน bento grid)
// แสดงรูปเต็มการ์ด พร้อมข้อความไล่เฉดมืดทับด้านล่างเพื่อให้อ่านตัวหนังสือสีขาวได้ชัดเจน
function FeaturedNewsCard({ item, dateLocale, viewsLabel }) {
  return (
    <div className="md:col-span-2 md:row-span-2 group relative overflow-hidden rounded-2xl bg-white border border-border-light shadow-sm hover:shadow-xl transition-all duration-500">
      {item.image_path ? (
        <Image
          src={item.image_path}
          alt={item.title}
          fill
          className="object-cover"
        />
      ) : (
        <PlaceholderImage label="รูปข่าวเด่น" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute bottom-0 p-8 text-white">
        <span className="bg-kmuntb-red px-3 py-1 rounded text-[10px] font-bold tracking-widest uppercase mb-4 inline-block">
          {item.tag || item.category}
        </span>
        <h3 className="text-2xl font-bold mb-3 leading-snug">{item.title}</h3>
        <p className="opacity-80 text-sm mb-6 line-clamp-2">{item.excerpt}</p>
        <div className="flex items-center gap-4 text-xs opacity-70">
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">calendar_today</span>
            {new Date(item.item_date).toLocaleDateString(dateLocale)}
          </span>
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">visibility</span>
            {item.views} {viewsLabel}
          </span>
        </div>
      </div>
    </div>
  );
}

// การ์ดข่าวย่อย: รูปด้านบน + เนื้อหาด้านล่าง
function NewsCard({ item, dateLocale }) {
  return (
    <div className="group bg-white rounded-2xl border border-border-light overflow-hidden hover:shadow-lg transition-all duration-300">
      <div className="relative h-48 overflow-hidden">
        {item.image_path ? (
          <Image
            src={item.image_path}
            alt={item.title}
            fill
            className="object-cover"
          />
        ) : (
          <PlaceholderImage label="รูปข่าว" />
        )}
      </div>
      <div className="p-6">
        <span className="text-primary font-bold text-xs mb-2 block">
          {item.category || item.tag}
        </span>
        <h4 className="font-bold text-lg mb-3 line-clamp-2 group-hover:text-primary transition-colors">
          {item.title}
        </h4>
        <p className="text-on-surface-variant text-sm mb-4 line-clamp-2">
          {item.excerpt}
        </p>
        <span className="text-xs text-outline">
          {item.item_date ? new Date(item.item_date).toLocaleDateString(dateLocale) : ""}
        </span>
      </div>
    </div>
  );
}

// ส่วนแสดง "ข่าวประชาสัมพันธ์และกิจกรรม" บนหน้าแรก จัดวางแบบ bento grid
// ข่าวที่ featured=1 (หรือข่าวล่าสุดถ้าไม่มีข่าวไหนตั้งค่า featured) = การ์ดใหญ่เด่น, ที่เหลือ = การ์ดย่อย
export default async function NewsSection() {
  const [items, dict, locale] = await Promise.all([
    query(
      "SELECT * FROM contents WHERE type = 'news' ORDER BY featured DESC, sort_order ASC, id DESC LIMIT 4"
    ),
    getDictionary(),
    getLocale(),
  ]);
  const t = dict.news;
  const dateLocale = locale === "en" ? "en-GB" : "th-TH";

  if (items.length === 0) return null;

  const [featured, ...rest] = items;

  return (
    <section className="py-section-padding px-gutter max-w-[1280px] mx-auto">
      {/* หัวข้อ section + ลิงก์ "ดูข่าวทั้งหมด" */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h2 className="font-heading text-3xl text-primary mb-2 font-bold">
            {t.heading}
          </h2>
          <div className="h-1.5 w-24 bg-secondary-container rounded-full" />
        </div>
        <a
          href="/news"
          className="flex items-center gap-2 font-label-md text-sm text-primary hover:underline group"
        >
          {t.viewAll}
          <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">
            arrow_forward
          </span>
        </a>
      </div>

      <div className="bento-grid">
        <FeaturedNewsCard item={featured} dateLocale={dateLocale} viewsLabel={t.views} />
        {rest.map((item) => (
          <NewsCard key={item.id} item={item} dateLocale={dateLocale} />
        ))}
      </div>
    </section>
  );
}
