import Link from "next/link";
import Image from "next/image";
import { getDictionary } from "@/lib/i18n/locale";

// ส่วนชักชวนสมัครสมาชิก (Call To Action) ก่อนถึง footer
// รูปพื้นหลังงานอบรม/สัมมนาศิษย์เก่า + overlay ไล่เฉดดำโปร่งแสง (ไม่ทับสีเขียว) เพื่อให้เห็นภาพจริงชัด แต่ตัวหนังสือสีขาวยังอ่านง่าย
export default async function CtaSection() {
  const { cta: t } = await getDictionary();

  return (
    <section className="py-section-padding px-gutter">
      <div className="max-w-[1280px] mx-auto rounded-3xl overflow-hidden relative min-h-[400px] flex items-center">
        <div className="absolute inset-0 z-0">
          {/* บรรยากาศงานอบรม/สัมมนาของสมาคมศิษย์เก่า — ไฟล์เก็บไว้ที่ public/images/cta-background.jpg */}
          <Image
            src="/images/cta-background.jpg"
            alt="บรรยากาศงานอบรมและสัมมนาของสมาคมศิษย์เก่า คอบ. มจพ."
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/25" />
        </div>

        <div className="relative z-10 p-12 md:p-24 text-on-primary text-center md:text-left w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">{t.heading}</h2>
          <p className="text-xl mb-10 opacity-90 max-w-xl">{t.body}</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/register"
              className="inline-block bg-secondary-container text-on-secondary-container px-10 py-4 rounded-xl font-bold hover:scale-105 transition-transform shadow-xl"
            >
              {t.ctaPrimary}
            </Link>
            <button
              type="button"
              className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-xl font-bold hover:bg-white/20 transition-all"
            >
              {t.ctaSecondary}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
