import { query } from "@/lib/db";
import { getDictionary } from "@/lib/i18n/locale";

export const metadata = { title: "ติดต่อเรา | สมาคมศิษย์เก่า คอบ. มจพ." };
export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const [rows, dict] = await Promise.all([
    query("SELECT * FROM contact_info WHERE id = 1"),
    getDictionary(),
  ]);
  const contact = rows[0];
  const t = dict.pages.contact;

  if (!contact) return null;

  return (
    <div className="py-section-padding px-gutter max-w-[900px] mx-auto">
      <h1 className="font-heading text-3xl text-primary font-bold mb-10">
        {t.title}
      </h1>

      <div className="bg-white rounded-2xl border border-border-light p-8 space-y-4 mb-8">
        {contact.address && (
          <p className="flex items-start gap-3 text-on-surface-variant">
            <span className="material-symbols-outlined text-primary">location_on</span>
            {contact.address}
          </p>
        )}
        {contact.phone && (
          <p className="flex items-center gap-3 text-on-surface-variant">
            <span className="material-symbols-outlined text-primary">call</span>
            {contact.phone}
          </p>
        )}
        {contact.email && (
          <p className="flex items-center gap-3 text-on-surface-variant">
            <span className="material-symbols-outlined text-primary">mail</span>
            {contact.email}
          </p>
        )}
        <div className="flex gap-4 pt-2">
          {contact.facebook_url && (
            <a
              href={contact.facebook_url}
              target="_blank"
              rel="noreferrer"
              className="text-primary hover:underline text-sm font-bold"
            >
              Facebook
            </a>
          )}
          {contact.line_url && (
            <a
              href={contact.line_url}
              target="_blank"
              rel="noreferrer"
              className="text-primary hover:underline text-sm font-bold"
            >
              LINE
            </a>
          )}
        </div>
      </div>

      {contact.map_embed_url && (
        <div className="rounded-2xl overflow-hidden border border-border-light aspect-video">
          <iframe
            src={contact.map_embed_url}
            className="w-full h-full"
            loading="lazy"
            title={t.mapTitle}
          />
        </div>
      )}
    </div>
  );
}
