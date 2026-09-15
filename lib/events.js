import { query } from "@/lib/db";

// กิจกรรมที่จะจัดขึ้นภายในกี่วันนับจากวันนี้ ถือว่า "ใกล้ถึง" ต้องเน้นสีแดงเตือน
const SOON_THRESHOLD_DAYS = 3;

// จำนวนวันจากวันนี้ถึง item_date (ลบเวลาออกก่อนเทียบ กัน timezone/เวลาในวันเพี้ยน)
// ผลลัพธ์เป็นบวก = ยังไม่ถึง, ลบ = ผ่านไปแล้ว
function daysUntil(dateValue) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateValue);
  target.setHours(0, 0, 0, 0);
  return Math.round((target - today) / 86400000);
}

function withProximityMeta(event) {
  const diff = daysUntil(event.item_date);
  return { ...event, daysUntil: diff, isSoon: diff >= 0 && diff <= SOON_THRESHOLD_DAYS };
}

// เรียงกิจกรรมทั้งหมด: อนาคต/วันนี้ก่อนเสมอ (ใกล้วันนี้สุดขึ้นอันดับแรก)
// ตามด้วยอดีต (เพิ่งผ่านไปหยก ๆ ขึ้นก่อน) ใช้กับหน้า /events ที่โชว์ทุกกิจกรรม
export function sortEventsByProximity(events) {
  const withMeta = events.map(withProximityMeta);
  const upcoming = withMeta.filter((e) => e.daysUntil >= 0).sort((a, b) => a.daysUntil - b.daysUntil);
  const past = withMeta.filter((e) => e.daysUntil < 0).sort((a, b) => b.daysUntil - a.daysUntil);
  return [...upcoming, ...past];
}

// กิจกรรมที่กำลังจะมาถึงจำนวนจำกัด ใช้กับกล่องแถบกิจกรรมด้านบนหน้า /news
export async function getUpcomingEvents(limit = 5) {
  const events = await query(
    `SELECT * FROM contents WHERE type = 'event' AND item_date >= CURDATE() ORDER BY item_date ASC LIMIT ${Number(limit) || 5}`
  );
  return events.map(withProximityMeta);
}

// กิจกรรมทั้งหมด (ไม่จำกัดจำนวน) ใช้กับปฏิทินกิจกรรมแบบเต็มด้านล่างหน้า /news
export async function getAllEvents() {
  const events = await query("SELECT * FROM contents WHERE type = 'event' ORDER BY item_date ASC");
  return sortEventsByProximity(events);
}
