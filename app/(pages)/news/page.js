import Image from "next/image";
import PlaceholderImage from "@/components/PlaceholderImage";
import { query } from "@/lib/db";
import { getUpcomingEvents, getAllEvents } from "@/lib/events";
import { getDictionary } from "@/lib/i18n/locale";

export const metadata = { title: "ข่าวสารและปฏิทินกิจกรรม | สมาคมศิษย์เก่า คอบ. มจพ." };
export const dynamic = "force-dynamic";

// หน้ารวมข่าวสาร + ปฏิทินกิจกรรม (เดิมแยก /news กับ /events สองหน้า ยุบมาเป็นหน้าเดียวตามคำขอผู้ใช้)
// โครงหน้า: กล่องกิจกรรมใกล้ถึงสรุปย่อด้านบน -> กริดข่าวสาร -> ปฏิทินกิจกรรมแบบเต็มด้านล่างสุด (id="calendar")
export default async function NewsPage() {
  const [items, upcomingEvents, allEvents, dict] = await Promise.all([
    query(
      "SELECT * FROM contents WHERE type = 'news' ORDER BY featured DESC, item_date DESC, sort_order ASC"
    ),
    getUpcomingEvents(5),
    getAllEvents(),
    getDictionary(),
  ]);
  const t = dict.pages.news;

  return (
    <div className="py-section-padding px-gutter max-w-[1280px] mx-auto">
      <h1 className="font-heading text-3xl text-primary font-bold mb-8">
        {t.title}
      </h1>

      {/* แถบกิจกรรมที่กำลังจะมาถึง สรุปย่อด้านบน — ใกล้ถึงภายใน 3 วันไฮไลต์สีแดง ลิงก์ไปปฏิทินเต็มด้านล่าง */}
      <div className="bg-white rounded-2xl border border-border-light p-6 mb-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading text-lg font-bold text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">event</span>
            {t.upcomingHeading}
          </h2>
          <a href="#calendar" className="text-primary text-sm font-bold hover:underline whitespace-nowrap">
            {t.viewFullCalendar}
          </a>
        </div>
        {upcomingEvents.length === 0 ? (
          <p className="text-on-surface-variant text-sm">{t.noUpcomingEvents}</p>
        ) : (
          <ul className="divide-y divide-border-light">
            {upcomingEvents.map((event) => (
              <li key={event.id} className="flex items-center justify-between gap-4 py-3">
                <div className="min-w-0">
                  <p className={`font-bold truncate ${event.isSoon ? "text-error" : "text-on-surface"}`}>
                    {event.title}
                  </p>
                  {event.location && (
                    <p className="text-xs text-on-surface-variant truncate">{event.location}</p>
                  )}
                </div>
                <span
                  className={`text-sm font-bold whitespace-nowrap shrink-0 ${
                    event.isSoon ? "text-error" : "text-on-surface-variant"
                  }`}
                >
                  {event.daysUntil === 0
                    ? t.today
                    : event.isSoon
                    ? t.daysLeft(event.daysUntil)
                    : new Date(event.item_date).toLocaleDateString(t.dateLocale)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <h2 className="font-heading text-2xl text-on-surface font-bold mb-6">{t.newsHeading}</h2>
      {items.length === 0 ? (
        <p className="text-on-surface-variant mb-16">{t.noNews}</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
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
                  {item.item_date ? new Date(item.item_date).toLocaleDateString(t.dateLocale) : ""}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ปฏิทินกิจกรรมแบบเต็ม — ใกล้วันนี้สุดขึ้นก่อน (ภายใน 3 วัน = ไฮไลต์สีแดง) ตามด้วยอดีต */}
      <div id="calendar" className="scroll-mt-32">
        <h2 className="font-heading text-2xl text-on-surface font-bold mb-6">{t.fullCalendarHeading}</h2>
        {allEvents.length === 0 ? (
          <p className="text-on-surface-variant">{t.noEvents}</p>
        ) : (
          <div className="space-y-6">
            {allEvents.map((event) => (
              <div
                key={event.id}
                className="flex flex-col sm:flex-row gap-6 bg-white rounded-2xl border border-border-light overflow-hidden"
              >
                <div className="relative w-full sm:w-64 h-48 sm:h-auto shrink-0 overflow-hidden">
                  {event.image_path ? (
                    <Image
                      src={event.image_path}
                      alt={event.title}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <PlaceholderImage label="รูปกิจกรรม" />
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-heading text-xl font-bold text-on-surface">
                      {event.title}
                    </h4>
                    {event.isSoon && (
                      <span className="text-error text-xs font-bold bg-error-container px-2 py-0.5 rounded-full whitespace-nowrap">
                        {event.daysUntil === 0 ? t.today : t.daysLeft(event.daysUntil)}
                      </span>
                    )}
                  </div>
                  <div
                    className={`flex flex-wrap gap-4 text-xs mb-3 ${
                      event.isSoon ? "text-error font-bold" : "text-outline"
                    }`}
                  >
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">calendar_today</span>
                      {new Date(event.item_date).toLocaleDateString(t.dateLocale)}
                      {event.event_time ? ` · ${event.event_time}` : ""}
                    </span>
                    {event.location && (
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">location_on</span>
                        {event.location}
                      </span>
                    )}
                  </div>
                  <p className="text-on-surface-variant text-sm">{event.excerpt}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
