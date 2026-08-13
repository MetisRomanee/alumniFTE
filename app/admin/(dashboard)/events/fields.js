export const EVENT_FIELDS = [
  { name: "title", label: "ชื่อกิจกรรม", type: "text", required: true },
  { name: "description", label: "รายละเอียดกิจกรรม", type: "textarea", rows: 4, required: true },
  { name: "event_date", label: "วันที่จัดกิจกรรม", type: "date", required: true },
  { name: "event_time", label: "เวลา (ถ้ามี)", type: "text" },
  { name: "location", label: "สถานที่", type: "text" },
  { name: "sort_order", label: "ลำดับการแสดง", type: "number" },
  { name: "image", label: "รูปกิจกรรม", type: "file" },
];
