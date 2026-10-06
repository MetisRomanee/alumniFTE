// ตัวเลือก dropdown ของฟอร์มสมัครสมาชิกศิษย์เก่า — ใช้ร่วมกันทั้งฝั่งฟอร์ม (client) และฝั่ง Server Action (ตรวจ allowlist)
// value คือข้อความภาษาไทยที่บันทึกลงตาราง members จริง ส่วน en ใช้แสดงผลตอนผู้ใช้สลับเป็นภาษาอังกฤษเท่านั้น
export const DEPARTMENTS = [
  { value: "ภาควิชาครุศาสตร์เครื่องกล", en: "Department of Mechanical Engineering Education" },
  { value: "ภาควิชาครุศาสตร์ไฟฟ้า", en: "Department of Electrical Engineering Education" },
  { value: "ภาควิชาครุศาสตร์โยธา", en: "Department of Civil Engineering Education" },
  { value: "ภาควิชาคอมพิวเตอร์ศึกษา", en: "Department of Computer Education" },
];

export const OCCUPATIONS = [
  { value: "ครู/อาจารย์", en: "Teacher / Lecturer" },
  { value: "วิศวกร", en: "Engineer" },
  { value: "ข้าราชการ", en: "Government officer" },
  { value: "พนักงานรัฐวิสาหกิจ", en: "State enterprise employee" },
  { value: "พนักงานบริษัทเอกชน", en: "Private company employee" },
  { value: "ธุรกิจส่วนตัว/ผู้ประกอบการ", en: "Business owner / Entrepreneur" },
  { value: "ศึกษาต่อ", en: "Further study" },
  { value: "อื่น ๆ", en: "Other" },
];

export function optionLabel(option, locale) {
  return locale === "en" ? option.en : option.value;
}
