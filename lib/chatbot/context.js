import { query } from "@/lib/db";

// รวบรวมข้อมูลล่าสุดจากทุกตารางที่แสดงบนเว็บสาธารณะ มาเป็น context ข้อความล้วน
// ให้แชทบอทใช้ตอบคำถาม — ไม่ดึงข้อมูลแอดมิน (admin_users) เด็ดขาด
export async function buildSiteContext() {
  const [news, events, scholarships, alumni, about, contact] = await Promise.all([
    query(
      "SELECT title, excerpt, item_date, category FROM contents WHERE type = 'news' ORDER BY item_date DESC, sort_order ASC LIMIT 10"
    ),
    query(
      // ดึงทั้งกิจกรรมที่จะมาถึงและที่จัดไปแล้ว เพื่อให้ตอบคำถามเรื่องกิจกรรมเก่าได้ด้วย
      "SELECT title, excerpt, item_date, event_time, location, item_date >= CURDATE() AS upcoming FROM contents WHERE type = 'event' ORDER BY item_date DESC LIMIT 10"
    ),
    query(
      // ดึงทุกทุน (รวมที่ปิดรับแล้ว) แล้วระบุสถานะให้บอท — เดิมกรองเฉพาะทุนที่ยังเปิดอยู่ ทำให้บอทตอบว่า "ไม่มีข้อมูล"
      "SELECT title, excerpt, amount, item_date, application_url, (item_date IS NULL OR item_date >= CURDATE()) AS is_open FROM contents WHERE type = 'scholarship' ORDER BY item_date DESC LIMIT 10"
    ),
    query(
      "SELECT name, role, description FROM notable_alumni ORDER BY sort_order ASC LIMIT 20"
    ),
    query("SELECT title, body FROM pages_content WHERE slug = 'about' LIMIT 1"),
    query("SELECT address, phone, email, facebook_url, line_url FROM contact_info WHERE id = 1 LIMIT 1"),
  ]);

  const thDate = (d) => (d ? new Date(d).toLocaleDateString("th-TH") : "ไม่ระบุ");
  const stripHtml = (html) => (html || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

  const sections = [];

  if (about[0]) {
    sections.push(`เกี่ยวกับสมาคม:\n${stripHtml(about[0].body)}`);
  }

  if (contact[0]) {
    const c = contact[0];
    sections.push(
      `ข้อมูลติดต่อ:\nที่อยู่: ${c.address || "ไม่ระบุ"}\nโทร: ${c.phone || "ไม่ระบุ"}\nอีเมล: ${c.email || "ไม่ระบุ"}\nFacebook: ${c.facebook_url || "https://www.facebook.com/KMITNB.TEA/?locale=th_TH"}`
    );
  }

  if (news.length) {
    sections.push(
      "ข่าวสารล่าสุด:\n" +
        news.map((n) => `- ${n.title}${n.category ? ` (${n.category})` : ""}: ${n.excerpt} [เผยแพร่ ${thDate(n.item_date)}]`).join("\n")
    );
  }

  if (events.length) {
    sections.push(
      "กิจกรรม:\n" +
        events
          .map((e) => `- [${e.upcoming ? "กำลังจะมาถึง" : "จัดไปแล้ว"}] ${e.title}: ${e.excerpt} [วันที่ ${thDate(e.item_date)}${e.event_time ? ` เวลา ${e.event_time}` : ""}${e.location ? ` ที่ ${e.location}` : ""}]`)
          .join("\n")
    );
  }

  if (scholarships.length) {
    sections.push(
      "ทุนการศึกษา:\n" +
        scholarships
          .map((s) => `- [${s.is_open ? "เปิดรับสมัคร" : "ปิดรับสมัครแล้ว"}] ${s.title}${s.amount ? ` (มูลค่า ${s.amount})` : ""}: ${s.excerpt} [ปิดรับสมัคร ${thDate(s.item_date)}]${s.application_url ? ` ลิงก์สมัคร: ${s.application_url}` : ""}`)
          .join("\n")
    );
  }

  if (alumni.length) {
    sections.push(
      "ศิษย์เก่าดีเด่น:\n" +
        alumni.map((a) => `- ${a.name} (${a.role}): ${a.description}`).join("\n")
    );
  }

  // บอกวันที่ปัจจุบันให้บอท เพื่อตอบเรื่อง "ยังเปิดรับไหม / จัดไปแล้วหรือยัง" ได้ถูก
  sections.unshift(`วันนี้คือวันที่ ${thDate(new Date())}`);
  return sections.join("\n\n");
}
