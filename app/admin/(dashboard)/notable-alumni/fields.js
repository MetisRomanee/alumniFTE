export const ALUMNI_FIELDS = [
  { name: "name", label: "ชื่อ-นามสกุล", type: "text", required: true },
  { name: "role", label: "ตำแหน่ง / สาขาที่มีชื่อเสียง", type: "text", required: true },
  { name: "description", label: "คำอธิบายผลงาน/ความสำเร็จ", type: "textarea", rows: 3, required: true },
  { name: "graduation_year", label: "ปีที่จบการศึกษา (ถ้ามี)", type: "text" },
  { name: "sort_order", label: "ลำดับการแสดง", type: "number" },
  { name: "image", label: "รูปประจำตัว", type: "file" },
];
