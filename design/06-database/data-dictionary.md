# พจนานุกรมข้อมูล (Data Dictionary) — ฐานข้อมูล alumni_fte v2

สร้างจากโครงสร้างจริงใน `schema-v2.sql` (ทดสอบติดตั้งบน MariaDB 10.4 ของ XAMPP แล้ว)
ดูความสัมพันธ์ระหว่างตารางได้ที่ `er-diagram.png`

**สัญลักษณ์:** PK = Primary Key, FK = Foreign Key, UQ = Unique, Null = ยอมให้ว่างได้

| ลำดับ | ตาราง | คำอธิบาย |
|---|---|---|
| 1 | `admin_users` | บัญชีเจ้าหน้าที่ (ผู้ดูแลระบบ / คณะกรรมการสมาคม) — ขอบเขต 5.2.8 |
| 2 | `members` | สมาชิกศิษย์เก่า ข้อมูลส่วนตัว สถานะการยืนยัน และการตั้งค่าการเปิดเผยข้อมูล — ขอบเขต 5.1.6–5.1.8, 5.2.2–5.2.3 |
| 3 | `contents` | เนื้อหารวม ข่าวสาร / กิจกรรม / ทุนการศึกษา แยกด้วย type — ขอบเขต 5.1.2, 5.1.4, 5.2.4–5.2.6 |
| 4 | `event_registrations` | การลงทะเบียนเข้าร่วมกิจกรรมของสมาชิก — ขอบเขต 5.1.9, 5.2.5 |
| 5 | `gallery_albums` | อัลบั้มคลังภาพกิจกรรม — ขอบเขต 5.1.3, 5.2.7 |
| 6 | `gallery_photos` | ภาพแต่ละภาพในอัลบั้ม — ขอบเขต 5.1.3, 5.2.7 |
| 7 | `notable_alumni` | ทำเนียบศิษย์เก่าดีเด่น — ขอบเขต 5.1.5 |
| 8 | `committee_members` | รายชื่อคณะกรรมการสมาคมตามวาระ — ขอบเขต 5.1.5 |
| 9 | `job_posts` | ประกาศรับสมัครงานและโอกาสทางวิชาชีพ — ขอบเขต 5.1.10 |
| 10 | `pages_content` | เนื้อหาหน้าข้อมูลทั่วไปของสมาคม (ประวัติ วัตถุประสงค์) — ขอบเขต 5.1.1, 5.2.1 |
| 11 | `contact_info` | ช่องทางติดต่อสมาคม (มีแถวเดียว) — ขอบเขต 5.2.1 |
| 12 | `chatbot_faqs` | ฐานความรู้ / คำถามที่พบบ่อยของแชตบอต — ขอบเขต 5.3.3 |
| 13 | `chat_sessions` | ห้องสนทนาของผู้ใช้แต่ละคน — ขอบเขต 5.4.4 |
| 14 | `chat_messages` | ข้อความในประวัติการสนทนา — ขอบเขต 5.4.4 |

## 1. ตาราง `admin_users`

บัญชีเจ้าหน้าที่ (ผู้ดูแลระบบ / คณะกรรมการสมาคม) — ขอบเขต 5.2.8

| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | Null | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|---|---|---|---|---|
| 1 | id | int(11) | N |  | PK | รหัสอ้างอิงภายใน (เพิ่มอัตโนมัติ) |
| 2 | username | varchar(100) | N |  | UQ | ชื่อผู้ใช้สำหรับเข้าสู่ระบบหลังบ้าน |
| 3 | password_hash | varchar(255) | N |  |  | รหัสผ่านที่เข้ารหัสด้วย bcrypt |
| 4 | full_name | varchar(200) | N |  |  | ชื่อ-นามสกุลเจ้าหน้าที่ |
| 5 | email | varchar(255) | Y | NULL |  | อีเมล |
| 6 | role | enum('admin','committee') | N | committee |  | บทบาท: admin = ผู้ดูแลระบบ, committee = คณะกรรมการ |
| 7 | is_active | tinyint(1) | N | 1 |  | 1 = ใช้งานได้, 0 = ระงับบัญชี |
| 8 | last_login_at | datetime | Y | NULL |  | วันเวลาเข้าสู่ระบบล่าสุด |
| 9 | created_at | timestamp | N | CURRENT_TIMESTAMP |  | วันเวลาที่สร้างรายการ |
| 10 | updated_at | timestamp | N | CURRENT_TIMESTAMP |  | วันเวลาที่แก้ไขล่าสุด |

## 2. ตาราง `members`

สมาชิกศิษย์เก่า ข้อมูลส่วนตัว สถานะการยืนยัน และการตั้งค่าการเปิดเผยข้อมูล — ขอบเขต 5.1.6–5.1.8, 5.2.2–5.2.3

| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | Null | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|---|---|---|---|---|
| 1 | id | int(11) | N |  | PK | รหัสอ้างอิงภายใน (เพิ่มอัตโนมัติ) |
| 2 | student_id | varchar(20) | N |  | UQ | รหัสนักศึกษา (ใช้เป็นชื่อผู้ใช้) |
| 3 | member_no | varchar(20) | Y | NULL | UQ | เลขทะเบียนสมาชิกสมาคม ออกให้เมื่อยืนยันแล้ว |
| 4 | full_name | varchar(200) | N |  |  | ชื่อ-นามสกุล |
| 5 | department | varchar(100) | Y | NULL |  | ภาควิชาที่สำเร็จการศึกษา |
| 6 | generation | varchar(20) | Y | NULL |  | รุ่น |
| 7 | graduation_year | smallint(6) | Y | NULL |  | ปีที่สำเร็จการศึกษา (พ.ศ.) |
| 8 | phone | varchar(20) | Y | NULL |  | เบอร์โทรศัพท์ |
| 9 | email | varchar(255) | Y | NULL |  | อีเมล |
| 10 | line_id | varchar(100) | Y | NULL |  | LINE ID |
| 11 | occupation | varchar(100) | Y | NULL |  | อาชีพ |
| 12 | workplace | varchar(255) | Y | NULL |  | สถานที่ทำงาน |
| 13 | profile_image | varchar(500) | Y | NULL |  | รูปโปรไฟล์ |
| 14 | password_hash | varchar(255) | N |  |  | รหัสผ่านที่เข้ารหัสด้วย bcrypt |
| 15 | status | enum('pending','verified','rejected') | N | pending |  | สถานะ: pending = รอยืนยัน, verified = ยืนยันแล้ว, rejected = ไม่ผ่าน |
| 16 | reject_reason | varchar(500) | Y | NULL |  | เหตุผลที่ไม่ผ่านการยืนยัน |
| 17 | verified_by | int(11) | Y | NULL | FK → admin_users.id | เจ้าหน้าที่ผู้ยืนยัน / ปฏิเสธ |
| 18 | verified_at | datetime | Y | NULL |  | วันเวลาที่ยืนยัน / ปฏิเสธ |
| 19 | show_phone | tinyint(1) | N | 0 |  | เปิดเผยเบอร์โทรในทำเนียบ (1 = เปิด) |
| 20 | show_email | tinyint(1) | N | 0 |  | เปิดเผยอีเมลในทำเนียบ (1 = เปิด) |
| 21 | show_workplace | tinyint(1) | N | 1 |  | เปิดเผยสถานที่ทำงานในทำเนียบ (1 = เปิด) |
| 22 | show_occupation | tinyint(1) | N | 1 |  | เปิดเผยอาชีพในทำเนียบ (1 = เปิด) |
| 23 | pdpa_consent_at | datetime | Y | NULL |  | วันเวลาที่ให้ความยินยอมตาม PDPA |
| 24 | created_at | timestamp | N | CURRENT_TIMESTAMP |  | วันเวลาที่สร้างรายการ |
| 25 | updated_at | timestamp | N | CURRENT_TIMESTAMP |  | วันเวลาที่แก้ไขล่าสุด |

## 3. ตาราง `contents`

เนื้อหารวม ข่าวสาร / กิจกรรม / ทุนการศึกษา แยกด้วย type — ขอบเขต 5.1.2, 5.1.4, 5.2.4–5.2.6

| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | Null | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|---|---|---|---|---|
| 1 | id | int(11) | N |  | PK | รหัสอ้างอิงภายใน (เพิ่มอัตโนมัติ) |
| 2 | type | enum('news','event','scholarship') | N |  |  | ประเภท: news = ข่าว, event = กิจกรรม, scholarship = ทุน |
| 3 | title | varchar(255) | N |  |  | หัวข้อ / ชื่อเรื่อง |
| 4 | excerpt | text | N |  |  | คำโปรยสั้น |
| 5 | content | text | Y | NULL |  | เนื้อหาฉบับเต็ม (HTML ที่ผ่านการกรอง) |
| 6 | category | varchar(100) | Y | NULL |  | หมวดหมู่ |
| 7 | tag | varchar(100) | Y | NULL |  | ป้ายกำกับ |
| 8 | featured | tinyint(1) | N | 0 |  | 1 = ข่าวเด่น |
| 9 | views | int(11) | N | 0 |  | จำนวนการเข้าชม |
| 10 | item_date | date | Y | NULL |  | news: วันเผยแพร่ / event: วันจัดงาน / scholarship: วันปิดรับสมัคร |
| 11 | end_date | date | Y | NULL |  | event: วันสิ้นสุดกิจกรรม |
| 12 | event_time | varchar(50) | Y | NULL |  | event: ช่วงเวลา |
| 13 | location | varchar(255) | Y | NULL |  | event: สถานที่จัด |
| 14 | registration_open | tinyint(1) | N | 0 |  | event: 1 = เปิดให้ลงทะเบียนผ่านเว็บ |
| 15 | capacity | int(11) | Y | NULL |  | event: จำนวนที่รับ (NULL = ไม่จำกัด) |
| 16 | registration_deadline | date | Y | NULL |  | event: วันปิดลงทะเบียน |
| 17 | amount | varchar(255) | Y | NULL |  | scholarship: จำนวนเงินทุน |
| 18 | eligibility | text | Y | NULL |  | scholarship: คุณสมบัติผู้รับทุน |
| 19 | application_url | varchar(500) | Y | NULL |  | scholarship: ลิงก์สมัครทุน |
| 20 | image_path | varchar(500) | Y | NULL |  | พาธไฟล์รูปภาพที่อัปโหลด |
| 21 | sort_order | int(11) | N | 0 |  | ลำดับการแสดงผล (น้อยแสดงก่อน) |
| 22 | created_by | int(11) | Y | NULL | FK → admin_users.id | เจ้าหน้าที่ผู้สร้างรายการ |
| 23 | created_at | timestamp | N | CURRENT_TIMESTAMP |  | วันเวลาที่สร้างรายการ |
| 24 | updated_at | timestamp | N | CURRENT_TIMESTAMP |  | วันเวลาที่แก้ไขล่าสุด |

## 4. ตาราง `event_registrations`

การลงทะเบียนเข้าร่วมกิจกรรมของสมาชิก — ขอบเขต 5.1.9, 5.2.5

| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | Null | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|---|---|---|---|---|
| 1 | id | int(11) | N |  | PK | รหัสอ้างอิงภายใน (เพิ่มอัตโนมัติ) |
| 2 | content_id | int(11) | N |  | FK → contents.id | กิจกรรม / เนื้อหาที่เกี่ยวข้อง |
| 3 | member_id | int(11) | N |  | FK → members.id | สมาชิกที่เกี่ยวข้อง |
| 4 | status | enum('registered','cancelled','attended') | N | registered |  | registered = ลงทะเบียน, cancelled = ยกเลิก, attended = เข้าร่วมแล้ว |
| 5 | note | varchar(500) | Y | NULL |  | หมายเหตุจากผู้ลงทะเบียน |
| 6 | registered_at | timestamp | N | CURRENT_TIMESTAMP |  | วันเวลาที่ลงทะเบียน |
| 7 | updated_at | timestamp | N | CURRENT_TIMESTAMP |  | วันเวลาที่แก้ไขล่าสุด |

## 5. ตาราง `gallery_albums`

อัลบั้มคลังภาพกิจกรรม — ขอบเขต 5.1.3, 5.2.7

| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | Null | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|---|---|---|---|---|
| 1 | id | int(11) | N |  | PK | รหัสอ้างอิงภายใน (เพิ่มอัตโนมัติ) |
| 2 | title | varchar(255) | N |  |  | หัวข้อ / ชื่อเรื่อง |
| 3 | description | text | Y | NULL |  | รายละเอียด |
| 4 | album_date | date | Y | NULL |  | วันที่ของกิจกรรมในอัลบั้ม |
| 5 | content_id | int(11) | Y | NULL | FK → contents.id | กิจกรรม / เนื้อหาที่เกี่ยวข้อง |
| 6 | cover_image | varchar(500) | Y | NULL |  | ภาพปกอัลบั้ม |
| 7 | sort_order | int(11) | N | 0 |  | ลำดับการแสดงผล (น้อยแสดงก่อน) |
| 8 | created_by | int(11) | Y | NULL | FK → admin_users.id | เจ้าหน้าที่ผู้สร้างรายการ |
| 9 | created_at | timestamp | N | CURRENT_TIMESTAMP |  | วันเวลาที่สร้างรายการ |
| 10 | updated_at | timestamp | N | CURRENT_TIMESTAMP |  | วันเวลาที่แก้ไขล่าสุด |

## 6. ตาราง `gallery_photos`

ภาพแต่ละภาพในอัลบั้ม — ขอบเขต 5.1.3, 5.2.7

| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | Null | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|---|---|---|---|---|
| 1 | id | int(11) | N |  | PK | รหัสอ้างอิงภายใน (เพิ่มอัตโนมัติ) |
| 2 | album_id | int(11) | N |  | FK → gallery_albums.id | อัลบั้มที่ภาพนี้สังกัด |
| 3 | image_path | varchar(500) | N |  |  | พาธไฟล์รูปภาพที่อัปโหลด |
| 4 | caption | varchar(255) | Y | NULL |  | คำบรรยายภาพ |
| 5 | sort_order | int(11) | N | 0 |  | ลำดับการแสดงผล (น้อยแสดงก่อน) |
| 6 | created_at | timestamp | N | CURRENT_TIMESTAMP |  | วันเวลาที่สร้างรายการ |

## 7. ตาราง `notable_alumni`

ทำเนียบศิษย์เก่าดีเด่น — ขอบเขต 5.1.5

| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | Null | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|---|---|---|---|---|
| 1 | id | int(11) | N |  | PK | รหัสอ้างอิงภายใน (เพิ่มอัตโนมัติ) |
| 2 | name | varchar(255) | N |  |  | ชื่อ-นามสกุล |
| 3 | role | varchar(255) | N |  |  | ตำแหน่ง / ผลงานที่โดดเด่น |
| 4 | description | text | N |  |  | รายละเอียด |
| 5 | image_path | varchar(500) | Y | NULL |  | พาธไฟล์รูปภาพที่อัปโหลด |
| 6 | graduation_year | varchar(20) | Y | NULL |  | ปีที่สำเร็จการศึกษา |
| 7 | award_year | smallint(6) | Y | NULL |  | ปีที่ได้รับการยกย่อง |
| 8 | member_id | int(11) | Y | NULL | FK → members.id | สมาชิกที่เกี่ยวข้อง |
| 9 | sort_order | int(11) | N | 0 |  | ลำดับการแสดงผล (น้อยแสดงก่อน) |
| 10 | created_at | timestamp | N | CURRENT_TIMESTAMP |  | วันเวลาที่สร้างรายการ |
| 11 | updated_at | timestamp | N | CURRENT_TIMESTAMP |  | วันเวลาที่แก้ไขล่าสุด |

## 8. ตาราง `committee_members`

รายชื่อคณะกรรมการสมาคมตามวาระ — ขอบเขต 5.1.5

| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | Null | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|---|---|---|---|---|
| 1 | id | int(11) | N |  | PK | รหัสอ้างอิงภายใน (เพิ่มอัตโนมัติ) |
| 2 | full_name | varchar(200) | N |  |  | ชื่อ-นามสกุลกรรมการ |
| 3 | position | varchar(150) | N |  |  | ตำแหน่งในสมาคม |
| 4 | term | varchar(50) | N |  |  | วาระการดำรงตำแหน่ง |
| 5 | image_path | varchar(500) | Y | NULL |  | พาธไฟล์รูปภาพที่อัปโหลด |
| 6 | phone | varchar(20) | Y | NULL |  | เบอร์โทรศัพท์ |
| 7 | email | varchar(255) | Y | NULL |  | อีเมล |
| 8 | member_id | int(11) | Y | NULL | FK → members.id | สมาชิกที่เกี่ยวข้อง |
| 9 | sort_order | int(11) | N | 0 |  | ลำดับการแสดงผล (น้อยแสดงก่อน) |
| 10 | is_current | tinyint(1) | N | 1 |  | 1 = กรรมการชุดปัจจุบัน |
| 11 | created_at | timestamp | N | CURRENT_TIMESTAMP |  | วันเวลาที่สร้างรายการ |
| 12 | updated_at | timestamp | N | CURRENT_TIMESTAMP |  | วันเวลาที่แก้ไขล่าสุด |

## 9. ตาราง `job_posts`

ประกาศรับสมัครงานและโอกาสทางวิชาชีพ — ขอบเขต 5.1.10

| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | Null | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|---|---|---|---|---|
| 1 | id | int(11) | N |  | PK | รหัสอ้างอิงภายใน (เพิ่มอัตโนมัติ) |
| 2 | title | varchar(255) | N |  |  | หัวข้อ / ชื่อเรื่อง |
| 3 | company | varchar(255) | N |  |  | หน่วยงาน / บริษัท |
| 4 | location | varchar(255) | Y | NULL |  | สถานที่ปฏิบัติงาน |
| 5 | job_type | enum('full_time','part_time','contract','internship','teaching') | N | full_time |  | ประเภทงาน: full_time, part_time, contract, internship, teaching |
| 6 | description | text | N |  |  | รายละเอียด |
| 7 | qualification | text | Y | NULL |  | คุณสมบัติผู้สมัคร |
| 8 | salary | varchar(100) | Y | NULL |  | ค่าตอบแทน |
| 9 | apply_url | varchar(500) | Y | NULL |  | ลิงก์สมัครงาน |
| 10 | contact | varchar(255) | Y | NULL |  | ช่องทางติดต่อ |
| 11 | deadline | date | Y | NULL |  | วันปิดรับสมัคร |
| 12 | is_published | tinyint(1) | N | 1 |  | 1 = แสดงบนเว็บไซต์ |
| 13 | created_by | int(11) | Y | NULL | FK → admin_users.id | เจ้าหน้าที่ผู้สร้างรายการ |
| 14 | created_at | timestamp | N | CURRENT_TIMESTAMP |  | วันเวลาที่สร้างรายการ |
| 15 | updated_at | timestamp | N | CURRENT_TIMESTAMP |  | วันเวลาที่แก้ไขล่าสุด |

## 10. ตาราง `pages_content`

เนื้อหาหน้าข้อมูลทั่วไปของสมาคม (ประวัติ วัตถุประสงค์) — ขอบเขต 5.1.1, 5.2.1

| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | Null | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|---|---|---|---|---|
| 1 | id | int(11) | N |  | PK | รหัสอ้างอิงภายใน (เพิ่มอัตโนมัติ) |
| 2 | slug | varchar(100) | N |  | UQ | รหัสหน้า เช่น about |
| 3 | title | varchar(255) | N |  |  | หัวข้อ / ชื่อเรื่อง |
| 4 | body | text | N |  |  | เนื้อหา (HTML) |
| 5 | updated_at | timestamp | N | CURRENT_TIMESTAMP |  | วันเวลาที่แก้ไขล่าสุด |

## 11. ตาราง `contact_info`

ช่องทางติดต่อสมาคม (มีแถวเดียว) — ขอบเขต 5.2.1

| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | Null | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|---|---|---|---|---|
| 1 | id | int(11) | N | 1 | PK | รหัสอ้างอิงภายใน (เพิ่มอัตโนมัติ) |
| 2 | address | text | Y | NULL |  | ที่อยู่ |
| 3 | phone | varchar(100) | Y | NULL |  | เบอร์โทรศัพท์ |
| 4 | email | varchar(255) | Y | NULL |  | อีเมล |
| 5 | facebook_url | varchar(500) | Y | NULL |  | ลิงก์ Facebook |
| 6 | line_url | varchar(500) | Y | NULL |  | ลิงก์ LINE |
| 7 | map_embed_url | varchar(1000) | Y | NULL |  | ลิงก์ฝังแผนที่ Google Maps |
| 8 | updated_at | timestamp | N | CURRENT_TIMESTAMP |  | วันเวลาที่แก้ไขล่าสุด |

## 12. ตาราง `chatbot_faqs`

ฐานความรู้ / คำถามที่พบบ่อยของแชตบอต — ขอบเขต 5.3.3

| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | Null | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|---|---|---|---|---|
| 1 | id | int(11) | N |  | PK | รหัสอ้างอิงภายใน (เพิ่มอัตโนมัติ) |
| 2 | question | varchar(500) | N |  |  | คำถาม |
| 3 | answer | text | N |  |  | คำตอบอ้างอิง |
| 4 | category | varchar(100) | Y | NULL |  | หมวดหมู่คำถาม |
| 5 | keywords | varchar(500) | Y | NULL |  | คำค้นที่เกี่ยวข้อง คั่นด้วยจุลภาค |
| 6 | link_url | varchar(500) | Y | NULL |  | ลิงก์หน้าเว็บที่แนบในคำตอบ |
| 7 | is_active | tinyint(1) | N | 1 |  | 1 = ใช้งาน |
| 8 | sort_order | int(11) | N | 0 |  | ลำดับการแสดงผล (น้อยแสดงก่อน) |
| 9 | updated_by | int(11) | Y | NULL | FK → admin_users.id | เจ้าหน้าที่ผู้แก้ไขล่าสุด |
| 10 | created_at | timestamp | N | CURRENT_TIMESTAMP |  | วันเวลาที่สร้างรายการ |
| 11 | updated_at | timestamp | N | CURRENT_TIMESTAMP |  | วันเวลาที่แก้ไขล่าสุด |

## 13. ตาราง `chat_sessions`

ห้องสนทนาของผู้ใช้แต่ละคน — ขอบเขต 5.4.4

| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | Null | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|---|---|---|---|---|
| 1 | id | int(11) | N |  | PK | รหัสอ้างอิงภายใน (เพิ่มอัตโนมัติ) |
| 2 | session_key | char(36) | N |  | UQ | UUID ของห้องสนทนา (สร้างฝั่งเบราว์เซอร์) |
| 3 | member_id | int(11) | Y | NULL | FK → members.id | สมาชิกที่สนทนา (NULL = บุคคลทั่วไป) |
| 4 | started_at | timestamp | N | CURRENT_TIMESTAMP |  | วันเวลาเริ่มสนทนา |
| 5 | last_active | timestamp | N | CURRENT_TIMESTAMP |  | วันเวลาสนทนาล่าสุด |

## 14. ตาราง `chat_messages`

ข้อความในประวัติการสนทนา — ขอบเขต 5.4.4

| ลำดับ | ชื่อฟิลด์ | ชนิดข้อมูล | Null | ค่าเริ่มต้น | คีย์ | คำอธิบาย |
|---|---|---|---|---|---|---|
| 1 | id | bigint(20) | N |  | PK | รหัสอ้างอิงภายใน (เพิ่มอัตโนมัติ) |
| 2 | session_id | int(11) | N |  | FK → chat_sessions.id | ห้องสนทนา |
| 3 | role | enum('user','assistant') | N |  |  | ผู้ส่ง: user = ผู้ใช้, assistant = แชตบอต |
| 4 | message | text | N |  |  | ข้อความ |
| 5 | is_fallback | tinyint(1) | N | 0 |  | 1 = ตอบด้วยข้อความสำรอง (เรียก Gemini ไม่สำเร็จ) |
| 6 | out_of_scope | tinyint(1) | N | 0 |  | 1 = คำถามนอกขอบเขต |
| 7 | latency_ms | int(11) | Y | NULL |  | เวลาในการตอบ (มิลลิวินาที) |
| 8 | created_at | timestamp | N | CURRENT_TIMESTAMP |  | วันเวลาที่สร้างรายการ |
