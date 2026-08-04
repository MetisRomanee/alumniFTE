// กล่องแทนที่ตำแหน่งรูปภาพ (placeholder) สำหรับใช้ตอนยังไม่มีรูปจริง
// ใช้แทน <Image> ชั่วคราวในทุกจุดของเว็บไซต์ที่เดิมมีรูปตัวอย่างจากเทมเพลต
// เมื่อมีรูปจริงแล้ว ให้แทนที่ component นี้ด้วย next/image พร้อม src จริง
//
// props:
//   label  - ข้อความสั้น ๆ บอกว่าจุดนี้ควรใส่รูปอะไร เช่น "รูปข่าว", "รูปประจำตัว"
//   rounded - true = ขอบมนเต็ม (ใช้กับรูปวงกลม เช่น การ์ดศิษย์เก่า)
//   className - ใช้กำหนดขนาด/ตำแหน่งจากภายนอก (ต้องมี position: relative ที่ parent)
export default function PlaceholderImage({ label = "รูปภาพ", rounded = false, className = "" }) {
  return (
    <div
      role="img"
      aria-label={`ตำแหน่งสำหรับใส่${label}`}
      className={`absolute inset-0 flex flex-col items-center justify-center gap-2 bg-surface-container-high border-2 border-dashed border-outline-variant text-outline ${
        rounded ? "rounded-full" : ""
      } ${className}`}
    >
      <span className="material-symbols-outlined text-3xl">image</span>
      <span className="text-xs font-label-md px-4 text-center">{label}</span>
    </div>
  );
}
