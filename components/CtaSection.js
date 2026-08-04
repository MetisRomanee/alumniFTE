import PlaceholderImage from "@/components/PlaceholderImage";

// ส่วนชักชวนสมัครสมาชิก (Call To Action) ก่อนถึง footer
// รูปพื้นหลังงานรวมรุ่นศิษย์เก่า + overlay สีเขียวโปร่งแสง เพื่อให้ตัวหนังสือสีขาวอ่านง่าย
export default function CtaSection() {
  return (
    <section className="py-section-padding px-gutter">
      <div className="max-w-[1280px] mx-auto rounded-3xl overflow-hidden relative min-h-[400px] flex items-center">
        <div className="absolute inset-0 z-0">
          {/* TODO: แทนที่ด้วยรูปบรรยากาศงานรวมรุ่นศิษย์เก่าจริง */}
          <PlaceholderImage label="ภาพพื้นหลัง CTA" />
          <div className="absolute inset-0 bg-primary/80" />
        </div>

        <div className="relative z-10 p-12 md:p-24 text-on-primary text-center md:text-left w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">เชื่อมต่อกับเราวันนี้</h2>
          <p className="text-xl mb-10 opacity-90 max-w-xl">
            มาร่วมเป็นส่วนหนึ่งของเครือข่ายศิษย์เก่า คอบ. มจพ.
            เพื่อสิทธิประโยชน์ ข่าวสาร และโอกาสในการพัฒนาสายอาชีพร่วมกัน
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="button"
              className="bg-secondary-container text-on-secondary-container px-10 py-4 rounded-xl font-bold hover:scale-105 transition-transform shadow-xl"
            >
              ลงทะเบียนสมาชิก
            </button>
            <button
              type="button"
              className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-xl font-bold hover:bg-white/20 transition-all"
            >
              สอบถามรายละเอียด
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
