// mysql2 คืนค่าคอลัมน์ DATE เป็น JS Date object — แปลงเป็น "YYYY-MM-DD" สำหรับ <input type="date">
export function toDateInputValue(value) {
  if (!value) return "";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 10);
}
