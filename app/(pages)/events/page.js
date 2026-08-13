import Image from "next/image";
import PlaceholderImage from "@/components/PlaceholderImage";
import { query } from "@/lib/db";

export const metadata = { title: "ปฏิทินกิจกรรม | สมาคมศิษย์เก่า คอบ. มจพ." };
export const dynamic = "force-dynamic";

export default async function EventsPage() {
  const events = await query(
    "SELECT * FROM events ORDER BY event_date DESC, sort_order ASC"
  );

  return (
    <div className="py-section-padding px-gutter max-w-[1280px] mx-auto">
      <h1 className="font-heading text-3xl text-primary font-bold mb-12">
        ปฏิทินกิจกรรม
      </h1>

      {events.length === 0 ? (
        <p className="text-on-surface-variant">ยังไม่มีกิจกรรม</p>
      ) : (
        <div className="space-y-6">
          {events.map((event) => (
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
                <h4 className="font-heading text-xl font-bold text-on-surface mb-2">
                  {event.title}
                </h4>
                <div className="flex flex-wrap gap-4 text-xs text-outline mb-3">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">calendar_today</span>
                    {new Date(event.event_date).toLocaleDateString("th-TH")}
                    {event.event_time ? ` · ${event.event_time}` : ""}
                  </span>
                  {event.location && (
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">location_on</span>
                      {event.location}
                    </span>
                  )}
                </div>
                <p className="text-on-surface-variant text-sm">{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
