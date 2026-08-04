import Image from "next/image";

// ส่วนหัวเรื่อง (Hero Section) ของหน้าแรก
// ประกอบด้วย: รูปพื้นหลังแคมปัส + gradient สีเขียวทับ, หัวข้อใหญ่, ปุ่ม CTA สองปุ่ม
export default function Hero() {
  return (
    <section className="relative h-[85vh] flex items-center overflow-hidden">
      {/* รูปพื้นหลัง + gradient overlay สีเขียวแบรนด์ */}
      <div className="absolute inset-0 z-0">
        {/* รูปอาคารคณะครุศาสตร์อุตสาหกรรม มจพ. — ไฟล์เก็บไว้ที่ public/images/hero-fte-building.png */}
        <Image
          src="/images/hero-fte-building.png"
          alt="อาคารคณะครุศาสตร์อุตสาหกรรม มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ"
          fill
          priority
          className="object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/40 to-transparent" />
      </div>

      {/* เนื้อหาหลัก: badge, หัวข้อ, คำโปรย, ปุ่ม */}
      <div className="relative z-10 px-gutter max-w-[1280px] mx-auto w-full">
        <div className="max-w-2xl text-on-primary">
          <span className="inline-block px-4 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-xs mb-6">
            FTE ALUMNI KMUTNB
          </span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-6 leading-tight">
            ยินดีต้อนรับสู่สมาคมศิษย์เก่าคณะครุศาสตร์อุตสาหกรรม มจพ.
          </h1>
          <p className="font-body text-lg mb-10 opacity-90">
            เชื่อมต่อสัมพันธ์ สร้างสรรค์ปัญญา พัฒนาเทคโนโลยี
            เพื่อความก้าวหน้าของวิชาชีพครูช่างและสถาบันอันเป็นที่รัก
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              className="bg-white text-primary px-8 py-4 rounded-xl font-label-md text-sm font-bold hover:bg-surface-container-high transition-all shadow-lg active:scale-95"
            >
              สมัครสมาชิก
            </button>
            <button
              type="button"
              className="border-2 border-white/40 text-white px-8 py-4 rounded-xl font-label-md text-sm font-bold hover:bg-white/10 backdrop-blur-md transition-all active:scale-95"
            >
              สำรวจกิจกรรม
            </button>
          </div>
        </div>
      </div>

      {/* ไล่สีจางด้านล่างสุดให้กลืนกับพื้นหลังของ section ถัดไป */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
