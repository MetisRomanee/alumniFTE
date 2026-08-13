import Image from "next/image";
import PlaceholderImage from "@/components/PlaceholderImage";
import { query } from "@/lib/db";

export const metadata = { title: "ข่าวสาร | สมาคมศิษย์เก่า คอบ. มจพ." };
export const dynamic = "force-dynamic";

export default async function NewsPage() {
  const items = await query(
    "SELECT * FROM news ORDER BY featured DESC, published_date DESC, sort_order ASC"
  );

  return (
    <div className="py-section-padding px-gutter max-w-[1280px] mx-auto">
      <h1 className="font-heading text-3xl text-primary font-bold mb-12">
        ข่าวสารและกิจกรรม
      </h1>

      {items.length === 0 ? (
        <p className="text-on-surface-variant">ยังไม่มีข่าวสาร</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-border-light overflow-hidden hover:shadow-lg transition-all duration-300"
            >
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
                <h4 className="font-bold text-lg mb-3">{item.title}</h4>
                <p className="text-on-surface-variant text-sm mb-4 line-clamp-3">
                  {item.excerpt}
                </p>
                <span className="text-xs text-outline">
                  {new Date(item.published_date).toLocaleDateString("th-TH")}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
