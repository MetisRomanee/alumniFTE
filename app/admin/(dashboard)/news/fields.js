export const NEWS_FIELDS = [
  { name: "title", label: "หัวข้อข่าว", type: "text", required: true },
  { name: "excerpt", label: "คำโปรยสั้น ๆ", type: "textarea", rows: 2, required: true },
  { name: "content", label: "เนื้อหาเต็ม (ถ้ามี)", type: "textarea", rows: 6 },
  { name: "category", label: "หมวดข่าว (สำหรับข่าวย่อย)", type: "text" },
  { name: "tag", label: "แท็ก (สำหรับข่าวเด่น)", type: "text" },
  { name: "published_date", label: "วันที่เผยแพร่", type: "date", required: true },
  { name: "views", label: "จำนวนเข้าชม", type: "number" },
  { name: "sort_order", label: "ลำดับการแสดง", type: "number" },
  { name: "featured", label: "ตั้งเป็นข่าวเด่น", type: "checkbox" },
  { name: "image", label: "รูปข่าว", type: "file" },
];
