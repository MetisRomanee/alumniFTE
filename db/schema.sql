-- สคีมาฐานข้อมูลของระบบแอดมิน alumni-fte-web
-- นำเข้าผ่าน phpMyAdmin ได้โดยตรง หรือให้ scripts/seed-db.js รันให้อัตโนมัติ
-- ใช้ utf8mb4 ทุกตารางเพื่อรองรับข้อความภาษาไทย

CREATE DATABASE IF NOT EXISTS alumni_fte
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE alumni_fte;

CREATE TABLE IF NOT EXISTS admin_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ตารางเนื้อหารวม: ข่าวสาร/กิจกรรม/ทุนการศึกษา ทั้ง 3 ประเภทอยู่ตารางเดียวกัน แยกด้วยคอลัมน์ type
-- เพื่อให้แอดมินมีเมนู "เพิ่มเนื้อหา" อันเดียว เลือกประเภทแล้วฟิลด์ที่เกี่ยวข้องจะโชว์เอง (ดู AdminForm.js)
-- คอลัมน์ที่ใช้เฉพาะบางประเภทปล่อยเป็น NULL ได้สำหรับประเภทอื่น:
--   news: content, category, tag, featured, views, item_date(=วันเผยแพร่, required)
--   event: item_date(=วันจัดงาน, required), event_time, location
--   scholarship: item_date(=วันปิดรับสมัคร, optional), amount, application_url
CREATE TABLE IF NOT EXISTS contents (
  id INT AUTO_INCREMENT PRIMARY KEY,
  type ENUM('news','event','scholarship') NOT NULL,
  title VARCHAR(255) NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NULL,
  category VARCHAR(100) NULL,
  tag VARCHAR(100) NULL,
  featured TINYINT(1) NOT NULL DEFAULT 0,
  views INT NOT NULL DEFAULT 0,
  item_date DATE NULL,
  event_time VARCHAR(50) NULL,
  location VARCHAR(255) NULL,
  amount VARCHAR(255) NULL,
  application_url VARCHAR(500) NULL,
  image_path VARCHAR(500) NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS notable_alumni (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  image_path VARCHAR(500) NULL,
  graduation_year VARCHAR(20) NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS info_systems (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  url VARCHAR(500) NOT NULL,
  icon VARCHAR(100) NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS pages_content (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(100) NOT NULL UNIQUE,
  title VARCHAR(255) NOT NULL,
  body TEXT NOT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS contact_info (
  id INT PRIMARY KEY DEFAULT 1,
  address TEXT NULL,
  phone VARCHAR(100) NULL,
  email VARCHAR(255) NULL,
  facebook_url VARCHAR(500) NULL,
  line_url VARCHAR(500) NULL,
  map_embed_url VARCHAR(1000) NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ข้อมูลตัวอย่างเริ่มต้น ให้หน้าเว็บหน้าตาเหมือนก่อนย้ายระบบ (แก้ไขได้ทั้งหมดผ่านหน้าแอดมินภายหลัง)

INSERT INTO contents (type, title, excerpt, category, tag, item_date, views, featured, sort_order) VALUES
  ('news', 'หัวข้อข่าวเด่นตัวอย่าง (แก้ไขเป็นข่าว/กิจกรรมจริงของสมาคม)', 'คำโปรยสั้น ๆ อธิบายรายละเอียดข่าวหรือกิจกรรมนี้ ประมาณ 1-2 บรรทัด', NULL, 'หมวดข่าว', CURDATE(), 0, 1, 0),
  ('news', 'หัวข้อข่าวย่อยตัวอย่าง 1', 'คำโปรยสั้น ๆ ของข่าวนี้', 'หมวดข่าว', NULL, CURDATE(), 0, 0, 1),
  ('news', 'หัวข้อข่าวย่อยตัวอย่าง 2', 'คำโปรยสั้น ๆ ของข่าวนี้', 'หมวดข่าว', NULL, CURDATE(), 0, 0, 2);

INSERT INTO notable_alumni (name, role, description, sort_order) VALUES
  ('ชื่อ-นามสกุล ศิษย์เก่า', 'ตำแหน่ง / สาขาที่มีชื่อเสียง', 'คำอธิบายสั้น ๆ เกี่ยวกับผลงานหรือความสำเร็จของศิษย์เก่าท่านนี้', 0),
  ('ชื่อ-นามสกุล ศิษย์เก่า', 'ตำแหน่ง / สาขาที่มีชื่อเสียง', 'คำอธิบายสั้น ๆ เกี่ยวกับผลงานหรือความสำเร็จของศิษย์เก่าท่านนี้', 1),
  ('ชื่อ-นามสกุล ศิษย์เก่า', 'ตำแหน่ง / สาขาที่มีชื่อเสียง', 'คำอธิบายสั้น ๆ เกี่ยวกับผลงานหรือความสำเร็จของศิษย์เก่าท่านนี้', 2);

INSERT INTO pages_content (slug, title, body) VALUES
  ('about', 'เกี่ยวกับเรา', '<p>สมาคมศิษย์เก่าคณะครุศาสตร์อุตสาหกรรม มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ (มจพ.) เป็นศูนย์กลางการรวมตัวของศิษย์เก่าคณะครุศาสตร์อุตสาหกรรมทุกรุ่น เพื่อเชื่อมโยงเครือข่ายรุ่นพี่-รุ่นน้อง สนับสนุนกิจกรรมทางวิชาการและวิชาชีพ ตลอดจนส่งเสริมความก้าวหน้าของคณะและมหาวิทยาลัย</p><h3 class="font-heading text-xl font-bold text-on-surface mt-8 mb-3">คณะครุศาสตร์อุตสาหกรรม มจพ.</h3><p>คณะครุศาสตร์อุตสาหกรรมก่อตั้งขึ้นเมื่อปี พ.ศ. 2512 ในชื่อแผนกวิชาครุศาสตร์อุตสาหกรรม ภายใต้วิทยาลัยเทคนิคไทย-เยอรมัน นับเป็นคณะครุศาสตร์อุตสาหกรรมแห่งแรกของประเทศไทย ต่อมาได้รับการยกฐานะเป็นสถาบันเทคโนโลยีในปี พ.ศ. 2514 และยกฐานะเป็นคณะในปี พ.ศ. 2517 ก่อนจะปรับโครงสร้างและใช้ชื่อ &quot;คณะครุศาสตร์อุตสาหกรรม&quot; ตามปัจจุบันตั้งแต่ปี พ.ศ. 2531</p><p>ปรัชญาของคณะคือ &quot;พัฒนาคน พัฒนาวิทยาศาสตร์และเทคโนโลยี&quot; มุ่งผลิตครูช่างและบุคลากรทางการศึกษาด้านเทคโนโลยีอุตสาหกรรมที่มีทั้งความรู้ความสามารถและคุณธรรม เพื่อเป็นกำลังสำคัญในการพัฒนาประเทศ</p><h3 class="font-heading text-xl font-bold text-on-surface mt-8 mb-3">วัตถุประสงค์ของสมาคม</h3><ul class="list-disc pl-5 space-y-1 mb-4"><li>เชื่อมโยงเครือข่ายศิษย์เก่าคณะครุศาสตร์อุตสาหกรรมทุกรุ่น</li><li>สนับสนุนกิจกรรมทางวิชาการ วิชาชีพ และทุนการศึกษาแก่นักศึกษาปัจจุบัน</li><li>ส่งเสริมความร่วมมือระหว่างศิษย์เก่ากับคณะและมหาวิทยาลัย</li><li>เป็นศูนย์กลางข่าวสารและกิจกรรมของศิษย์เก่า</li></ul><h3 class="font-heading text-xl font-bold text-on-surface mt-8 mb-3">ติดต่อสมาคม</h3><p>สมาคมฯ ดำเนินงานร่วมกับคณะครุศาสตร์อุตสาหกรรม มจพ. ท่านสามารถติดต่อได้ที่อาคาร 52 และ 44 เลขที่ 1518 ถนนประชาราษฎร์ 1 แขวงวงศ์สว่าง เขตบางซื่อ กรุงเทพฯ 10800 โทร. 02-587-6079 หรือติดตามข่าวสารผ่านเพจ Facebook ของสมาคม</p>')
ON DUPLICATE KEY UPDATE slug = slug;

INSERT INTO contact_info (id, address, phone, email, facebook_url, map_embed_url) VALUES
  (1, 'อาคาร 52 และ 44 เลขที่ 1518 ถนนประชาราษฎร์ 1 แขวงวงศ์สว่าง เขตบางซื่อ กรุงเทพฯ 10800 (คณะครุศาสตร์อุตสาหกรรม มจพ.)', '02-587-6079', 'teched@fte.kmutnb.ac.th', 'https://www.facebook.com/KMITNB.TEA/?locale=th_TH', 'https://www.google.com/maps?q=%E0%B8%84%E0%B8%93%E0%B8%B0%E0%B8%84%E0%B8%A3%E0%B8%B8%E0%B8%A8%E0%B8%B2%E0%B8%AA%E0%B8%95%E0%B8%A3%E0%B9%8C%E0%B8%AD%E0%B8%B8%E0%B8%95%E0%B8%AA%E0%B8%B2%E0%B8%AB%E0%B8%81%E0%B8%A3%E0%B8%A3%E0%B8%A1%20%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%A5%E0%B8%B1%E0%B8%A2%E0%B9%80%E0%B8%97%E0%B8%84%E0%B9%82%E0%B8%99%E0%B9%82%E0%B8%A5%E0%B8%A2%E0%B8%B5%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%88%E0%B8%AD%E0%B8%A1%E0%B9%80%E0%B8%81%E0%B8%A5%E0%B9%89%E0%B8%B2%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%99%E0%B8%84%E0%B8%A3%E0%B9%80%E0%B8%AB%E0%B8%99%E0%B8%B7%E0%B8%AD&output=embed')
ON DUPLICATE KEY UPDATE id = id;

-- สมาชิกศิษย์เก่า (สมัครเอง/เข้าสู่ระบบเองจากหน้าเว็บสาธารณะ /register, /login) — แยกจาก admin_users คนละระบบ
-- เข้าสู่ระบบด้วย student_id + รหัสผ่าน; department/occupation เก็บเป็นข้อความภาษาไทยตามรายการใน lib/members.js
-- (ตรวจกับ allowlist ฝั่งเซิร์ฟเวอร์ก่อนบันทึก) เพื่อให้เปิดอ่านใน phpMyAdmin ได้ตรง ๆ
CREATE TABLE IF NOT EXISTS members (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id VARCHAR(20) NOT NULL UNIQUE,
  full_name VARCHAR(200) NOT NULL,
  department VARCHAR(100) NULL,
  phone VARCHAR(20) NULL,
  email VARCHAR(255) NULL,
  occupation VARCHAR(100) NULL,
  workplace VARCHAR(255) NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
