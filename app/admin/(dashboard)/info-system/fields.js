export const INFO_SYSTEM_FIELDS = [
  { name: "name", label: "ชื่อระบบ", type: "text", required: true },
  { name: "description", label: "คำอธิบาย", type: "textarea", rows: 3, required: true },
  { name: "url", label: "ลิงก์ไปยังระบบ", type: "url", required: true },
  { name: "icon", label: "ชื่อไอคอน (Material Symbols, ถ้ามี)", type: "text" },
  { name: "sort_order", label: "ลำดับการแสดง", type: "number" },
];
