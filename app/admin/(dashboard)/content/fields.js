// ฟิลด์ของฟอร์มเนื้อหารวม — type เป็นตัวกำหนดว่าฟิลด์ไหนโชว์ (ดู AdminForm.js: typeFilter/requiredForTypes/labelByType)
// เรียงลำดับให้อ่านลื่นตามธรรมชาติของแต่ละประเภท: ชื่อ -> คำโปรย -> วันที่ -> ฟิลด์เฉพาะประเภท -> ฟิลด์ท้ายร่วม (ลำดับ/รูป)
export const CONTENT_FIELDS = [
  {
    name: "type",
    label: "ประเภทเนื้อหา",
    type: "select",
    required: true,
    options: [
      { value: "news", label: "ข่าวสาร" },
      { value: "event", label: "กิจกรรม" },
      { value: "scholarship", label: "ทุนการศึกษา" },
    ],
  },
  { name: "title", label: "หัวข้อ", type: "text", required: true },
  { name: "excerpt", label: "คำโปรย / รายละเอียดสั้น", type: "textarea", rows: 3, required: true },
  {
    name: "item_date",
    label: "วันที่",
    labelByType: {
      news: "วันที่เผยแพร่",
      event: "วันที่จัดกิจกรรม",
      scholarship: "วันปิดรับสมัคร (เว้นว่างได้ถ้าไม่มีกำหนด)",
    },
    type: "date",
    requiredForTypes: ["news", "event"],
  },
  { name: "content", label: "เนื้อหาข่าวแบบเต็ม (ถ้ามี)", type: "textarea", rows: 6, typeFilter: ["news"] },
  { name: "category", label: "หมวดข่าว (สำหรับข่าวย่อย)", type: "text", typeFilter: ["news"] },
  { name: "tag", label: "แท็ก (สำหรับข่าวเด่น)", type: "text", typeFilter: ["news"] },
  { name: "event_time", label: "เวลาจัดกิจกรรม", type: "text", typeFilter: ["event"] },
  { name: "location", label: "สถานที่จัดกิจกรรม", type: "text", typeFilter: ["event"] },
  { name: "amount", label: "มูลค่าทุน", type: "text", typeFilter: ["scholarship"] },
  { name: "application_url", label: "ลิงก์สมัคร/รายละเอียดทุน", type: "url", typeFilter: ["scholarship"] },
  { name: "featured", label: "ตั้งเป็นข่าวเด่น", type: "checkbox", typeFilter: ["news"] },
  { name: "views", label: "จำนวนเข้าชม", type: "number", typeFilter: ["news"] },
  { name: "sort_order", label: "ลำดับการแสดง", type: "number" },
  { name: "image", label: "รูปภาพ", type: "file" },
];
