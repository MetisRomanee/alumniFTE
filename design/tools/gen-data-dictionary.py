"""สร้างพจนานุกรมข้อมูล (Data Dictionary) จากเมทาดาทาคอลัมน์ที่ export จาก information_schema

ใช้: python gen-data-dictionary.py <cols.tsv> <output.md>
cols.tsv = TABLE, COLUMN, TYPE, NULLABLE, DEFAULT, KEY, REFERENCES (คั่นด้วย tab)
"""
import sys
from collections import OrderedDict

TABLES = OrderedDict([
    ("admin_users", "บัญชีเจ้าหน้าที่ (ผู้ดูแลระบบ / คณะกรรมการสมาคม) — ขอบเขต 5.2.8"),
    ("members", "สมาชิกศิษย์เก่า ข้อมูลส่วนตัว สถานะการยืนยัน และการตั้งค่าการเปิดเผยข้อมูล — ขอบเขต 5.1.6–5.1.8, 5.2.2–5.2.3"),
    ("contents", "เนื้อหารวม ข่าวสาร / กิจกรรม / ทุนการศึกษา แยกด้วย type — ขอบเขต 5.1.2, 5.1.4, 5.2.4–5.2.6"),
    ("event_registrations", "การลงทะเบียนเข้าร่วมกิจกรรมของสมาชิก — ขอบเขต 5.1.9, 5.2.5"),
    ("gallery_albums", "อัลบั้มคลังภาพกิจกรรม — ขอบเขต 5.1.3, 5.2.7"),
    ("gallery_photos", "ภาพแต่ละภาพในอัลบั้ม — ขอบเขต 5.1.3, 5.2.7"),
    ("notable_alumni", "ทำเนียบศิษย์เก่าดีเด่น — ขอบเขต 5.1.5"),
    ("committee_members", "รายชื่อคณะกรรมการสมาคมตามวาระ — ขอบเขต 5.1.5"),
    ("job_posts", "ประกาศรับสมัครงานและโอกาสทางวิชาชีพ — ขอบเขต 5.1.10"),
    ("pages_content", "เนื้อหาหน้าข้อมูลทั่วไปของสมาคม (ประวัติ วัตถุประสงค์) — ขอบเขต 5.1.1, 5.2.1"),
    ("contact_info", "ช่องทางติดต่อสมาคม (มีแถวเดียว) — ขอบเขต 5.2.1"),
    ("chatbot_faqs", "ฐานความรู้ / คำถามที่พบบ่อยของแชตบอต — ขอบเขต 5.3.3"),
    ("chat_sessions", "ห้องสนทนาของผู้ใช้แต่ละคน — ขอบเขต 5.4.4"),
    ("chat_messages", "ข้อความในประวัติการสนทนา — ขอบเขต 5.4.4"),
])

COMMON = {
    "id": "รหัสอ้างอิงภายใน (เพิ่มอัตโนมัติ)",
    "created_at": "วันเวลาที่สร้างรายการ",
    "updated_at": "วันเวลาที่แก้ไขล่าสุด",
    "sort_order": "ลำดับการแสดงผล (น้อยแสดงก่อน)",
    "image_path": "พาธไฟล์รูปภาพที่อัปโหลด",
    "created_by": "เจ้าหน้าที่ผู้สร้างรายการ",
    "phone": "เบอร์โทรศัพท์",
    "email": "อีเมล",
    "title": "หัวข้อ / ชื่อเรื่อง",
    "description": "รายละเอียด",
    "member_id": "สมาชิกที่เกี่ยวข้อง",
    "content_id": "กิจกรรม / เนื้อหาที่เกี่ยวข้อง",
}

DESC = {
    "admin_users.username": "ชื่อผู้ใช้สำหรับเข้าสู่ระบบหลังบ้าน",
    "admin_users.password_hash": "รหัสผ่านที่เข้ารหัสด้วย bcrypt",
    "admin_users.full_name": "ชื่อ-นามสกุลเจ้าหน้าที่",
    "admin_users.role": "บทบาท: admin = ผู้ดูแลระบบ, committee = คณะกรรมการ",
    "admin_users.is_active": "1 = ใช้งานได้, 0 = ระงับบัญชี",
    "admin_users.last_login_at": "วันเวลาเข้าสู่ระบบล่าสุด",
    "members.student_id": "รหัสนักศึกษา (ใช้เป็นชื่อผู้ใช้)",
    "members.member_no": "เลขทะเบียนสมาชิกสมาคม ออกให้เมื่อยืนยันแล้ว",
    "members.full_name": "ชื่อ-นามสกุล",
    "members.department": "ภาควิชาที่สำเร็จการศึกษา",
    "members.generation": "รุ่น",
    "members.graduation_year": "ปีที่สำเร็จการศึกษา (พ.ศ.)",
    "members.line_id": "LINE ID",
    "members.occupation": "อาชีพ",
    "members.workplace": "สถานที่ทำงาน",
    "members.profile_image": "รูปโปรไฟล์",
    "members.password_hash": "รหัสผ่านที่เข้ารหัสด้วย bcrypt",
    "members.status": "สถานะ: pending = รอยืนยัน, verified = ยืนยันแล้ว, rejected = ไม่ผ่าน",
    "members.reject_reason": "เหตุผลที่ไม่ผ่านการยืนยัน",
    "members.verified_by": "เจ้าหน้าที่ผู้ยืนยัน / ปฏิเสธ",
    "members.verified_at": "วันเวลาที่ยืนยัน / ปฏิเสธ",
    "members.show_phone": "เปิดเผยเบอร์โทรในทำเนียบ (1 = เปิด)",
    "members.show_email": "เปิดเผยอีเมลในทำเนียบ (1 = เปิด)",
    "members.show_workplace": "เปิดเผยสถานที่ทำงานในทำเนียบ (1 = เปิด)",
    "members.show_occupation": "เปิดเผยอาชีพในทำเนียบ (1 = เปิด)",
    "members.pdpa_consent_at": "วันเวลาที่ให้ความยินยอมตาม PDPA",
    "contents.type": "ประเภท: news = ข่าว, event = กิจกรรม, scholarship = ทุน",
    "contents.excerpt": "คำโปรยสั้น",
    "contents.content": "เนื้อหาฉบับเต็ม (HTML ที่ผ่านการกรอง)",
    "contents.category": "หมวดหมู่",
    "contents.tag": "ป้ายกำกับ",
    "contents.featured": "1 = ข่าวเด่น",
    "contents.views": "จำนวนการเข้าชม",
    "contents.item_date": "news: วันเผยแพร่ / event: วันจัดงาน / scholarship: วันปิดรับสมัคร",
    "contents.end_date": "event: วันสิ้นสุดกิจกรรม",
    "contents.event_time": "event: ช่วงเวลา",
    "contents.location": "event: สถานที่จัด",
    "contents.registration_open": "event: 1 = เปิดให้ลงทะเบียนผ่านเว็บ",
    "contents.capacity": "event: จำนวนที่รับ (NULL = ไม่จำกัด)",
    "contents.registration_deadline": "event: วันปิดลงทะเบียน",
    "contents.amount": "scholarship: จำนวนเงินทุน",
    "contents.eligibility": "scholarship: คุณสมบัติผู้รับทุน",
    "contents.application_url": "scholarship: ลิงก์สมัครทุน",
    "event_registrations.status": "registered = ลงทะเบียน, cancelled = ยกเลิก, attended = เข้าร่วมแล้ว",
    "event_registrations.note": "หมายเหตุจากผู้ลงทะเบียน",
    "event_registrations.registered_at": "วันเวลาที่ลงทะเบียน",
    "gallery_albums.album_date": "วันที่ของกิจกรรมในอัลบั้ม",
    "gallery_albums.cover_image": "ภาพปกอัลบั้ม",
    "gallery_photos.album_id": "อัลบั้มที่ภาพนี้สังกัด",
    "gallery_photos.caption": "คำบรรยายภาพ",
    "notable_alumni.name": "ชื่อ-นามสกุล",
    "notable_alumni.role": "ตำแหน่ง / ผลงานที่โดดเด่น",
    "notable_alumni.graduation_year": "ปีที่สำเร็จการศึกษา",
    "notable_alumni.award_year": "ปีที่ได้รับการยกย่อง",
    "committee_members.full_name": "ชื่อ-นามสกุลกรรมการ",
    "committee_members.position": "ตำแหน่งในสมาคม",
    "committee_members.term": "วาระการดำรงตำแหน่ง",
    "committee_members.is_current": "1 = กรรมการชุดปัจจุบัน",
    "job_posts.company": "หน่วยงาน / บริษัท",
    "job_posts.location": "สถานที่ปฏิบัติงาน",
    "job_posts.job_type": "ประเภทงาน: full_time, part_time, contract, internship, teaching",
    "job_posts.qualification": "คุณสมบัติผู้สมัคร",
    "job_posts.salary": "ค่าตอบแทน",
    "job_posts.apply_url": "ลิงก์สมัครงาน",
    "job_posts.contact": "ช่องทางติดต่อ",
    "job_posts.deadline": "วันปิดรับสมัคร",
    "job_posts.is_published": "1 = แสดงบนเว็บไซต์",
    "pages_content.slug": "รหัสหน้า เช่น about",
    "pages_content.body": "เนื้อหา (HTML)",
    "contact_info.address": "ที่อยู่",
    "contact_info.facebook_url": "ลิงก์ Facebook",
    "contact_info.line_url": "ลิงก์ LINE",
    "contact_info.map_embed_url": "ลิงก์ฝังแผนที่ Google Maps",
    "chatbot_faqs.question": "คำถาม",
    "chatbot_faqs.answer": "คำตอบอ้างอิง",
    "chatbot_faqs.category": "หมวดหมู่คำถาม",
    "chatbot_faqs.keywords": "คำค้นที่เกี่ยวข้อง คั่นด้วยจุลภาค",
    "chatbot_faqs.link_url": "ลิงก์หน้าเว็บที่แนบในคำตอบ",
    "chatbot_faqs.is_active": "1 = ใช้งาน",
    "chatbot_faqs.updated_by": "เจ้าหน้าที่ผู้แก้ไขล่าสุด",
    "chat_sessions.session_key": "UUID ของห้องสนทนา (สร้างฝั่งเบราว์เซอร์)",
    "chat_sessions.member_id": "สมาชิกที่สนทนา (NULL = บุคคลทั่วไป)",
    "chat_sessions.started_at": "วันเวลาเริ่มสนทนา",
    "chat_sessions.last_active": "วันเวลาสนทนาล่าสุด",
    "chat_messages.session_id": "ห้องสนทนา",
    "chat_messages.role": "ผู้ส่ง: user = ผู้ใช้, assistant = แชตบอต",
    "chat_messages.message": "ข้อความ",
    "chat_messages.is_fallback": "1 = ตอบด้วยข้อความสำรอง (เรียก Gemini ไม่สำเร็จ)",
    "chat_messages.out_of_scope": "1 = คำถามนอกขอบเขต",
    "chat_messages.latency_ms": "เวลาในการตอบ (มิลลิวินาที)",
}


def key_label(key, ref):
    parts = []
    if key == "PRI":
        parts.append("PK")
    elif key == "UNI":
        parts.append("UQ")
    if ref:
        parts.append(f"FK → {ref}")
    return ", ".join(parts)


def main(src, out):
    rows = OrderedDict()
    with open(src, encoding="utf-8") as f:
        for line in f:
            t, col, typ, nullable, default, key, ref = line.rstrip("\n").split("\t")
            rows.setdefault(t, []).append((col, typ, nullable, default, key, ref))

    lines = [
        "# พจนานุกรมข้อมูล (Data Dictionary) — ฐานข้อมูล alumni_fte v2",
        "",
        "สร้างจากโครงสร้างจริงใน `schema-v2.sql` (ทดสอบติดตั้งบน MariaDB 10.4 ของ XAMPP แล้ว)",
        "ดูความสัมพันธ์ระหว่างตารางได้ที่ `er-diagram.png`",
        "",
        "**สัญลักษณ์:** PK = Primary Key, FK = Foreign Key, UQ = Unique, Null = ยอมให้ว่างได้",
        "",
        "| ลำดับ | ตาราง | คำอธิบาย |",
        "|---|---|---|",
    ]
    for i, (t, d) in enumerate(TABLES.items(), 1):
        lines.append(f"| {i} | `{t}` | {d} |")
    lines.append("")

    for i, (t, d) in enumerate(TABLES.items(), 1):
        lines += [f"## {i}. ตาราง `{t}`", "", d, "",
                  "| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | Null | ค่าเริ่มต้น | คีย์ | คำอธิบาย |",
                  "|---|---|---|---|---|---|---|"]
        for j, (col, typ, nullable, default, key, ref) in enumerate(rows[t], 1):
            desc = DESC.get(f"{t}.{col}") or COMMON.get(col, "")
            default = default.replace("current_timestamp()", "CURRENT_TIMESTAMP").strip("'")
            lines.append(
                f"| {j} | {col} | {typ} | {'Y' if nullable == 'YES' else 'N'} | {default} | {key_label(key, ref)} | {desc} |"
            )
        lines.append("")

    with open(out, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
