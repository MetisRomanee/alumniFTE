import PlaceholderImage from "@/components/PlaceholderImage";
import { NEWS_ITEMS } from "@/data/news";

// การ์ดข่าวเด่น (ใบใหญ่ ครอบ 2 คอลัมน์ x 2 แถวใน bento grid)
// แสดงรูปเต็มการ์ด พร้อมข้อความไล่เฉดมืดทับด้านล่างเพื่อให้อ่านตัวหนังสือสีขาวได้ชัดเจน
function FeaturedNewsCard({ item }) {
  return (
    <div className="md:col-span-2 md:row-span-2 group relative overflow-hidden rounded-2xl bg-white border border-border-light shadow-sm hover:shadow-xl transition-all duration-500">
      {/* TODO: แทนที่ด้วย <Image src="..." alt="..." fill /> เมื่อมีรูปข่าวจริง */}
      <PlaceholderImage label="รูปข่าวเด่น" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute bottom-0 p-8 text-white">
        <span className="bg-kmuntb-red px-3 py-1 rounded text-[10px] font-bold tracking-widest uppercase mb-4 inline-block">
          {item.tag}
        </span>
        <h3 className="text-2xl font-bold mb-3 leading-snug">{item.title}</h3>
        <p className="opacity-80 text-sm mb-6 line-clamp-2">{item.excerpt}</p>
        <div className="flex items-center gap-4 text-xs opacity-70">
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">calendar_today</span>
            {item.date}
          </span>
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">visibility</span>
            {item.views}
          </span>
        </div>
      </div>
    </div>
  );
}

// การ์ดข่าวย่อย: รูปด้านบน + เนื้อหาด้านล่าง
function NewsCard({ item }) {
  return (
    <div className="group bg-white rounded-2xl border border-border-light overflow-hidden hover:shadow-lg transition-all duration-300">
      <div className="relative h-48 overflow-hidden">
        {/* TODO: แทนที่ด้วย <Image src="..." alt="..." fill /> เมื่อมีรูปข่าวจริง */}
        <PlaceholderImage label="รูปข่าว" />
      </div>
      <div className="p-6">
        <span className="text-primary font-bold text-xs mb-2 block">
          {item.category}
        </span>
        <h4 className="font-bold text-lg mb-3 line-clamp-2 group-hover:text-primary transition-colors">
          {item.title}
        </h4>
        <p className="text-on-surface-variant text-sm mb-4 line-clamp-2">
          {item.excerpt}
        </p>
        <span className="text-xs text-outline">{item.date}</span>
      </div>
    </div>
  );
}

// ส่วนแสดง "ข่าวประชาสัมพันธ์และกิจกรรม" บนหน้าแรก จัดวางแบบ bento grid
// (ข่าวแรกในข้อมูล = การ์ดใหญ่เด่น, ข่าวที่เหลือ = การ์ดย่อย)
export default function NewsSection() {
  const [featured, ...rest] = NEWS_ITEMS;

  return (
    <section className="py-section-padding px-gutter max-w-[1280px] mx-auto">
      {/* หัวข้อ section + ลิงก์ "ดูข่าวทั้งหมด" */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h2 className="font-heading text-3xl text-primary mb-2 font-bold">
            ข่าวประชาสัมพันธ์และกิจกรรม
          </h2>
          <div className="h-1.5 w-24 bg-secondary-container rounded-full" />
        </div>
        <a
          href="#"
          className="flex items-center gap-2 font-label-md text-sm text-primary hover:underline group"
        >
          ดูข่าวทั้งหมด
          <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">
            arrow_forward
          </span>
        </a>
      </div>

      <div className="bento-grid">
        <FeaturedNewsCard item={featured} />
        {rest.map((item) => (
          <NewsCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
