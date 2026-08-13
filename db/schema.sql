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

CREATE TABLE IF NOT EXISTS news (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NULL,
  category VARCHAR(100) NULL,
  tag VARCHAR(100) NULL,
  image_path VARCHAR(500) NULL,
  published_date DATE NOT NULL,
  views INT NOT NULL DEFAULT 0,
  featured TINYINT(1) NOT NULL DEFAULT 0,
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

CREATE TABLE IF NOT EXISTS events (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  event_date DATE NOT NULL,
  event_time VARCHAR(50) NULL,
  location VARCHAR(255) NULL,
  image_path VARCHAR(500) NULL,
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

INSERT INTO news (title, excerpt, category, tag, published_date, views, featured, sort_order) VALUES
  ('หัวข้อข่าวเด่นตัวอย่าง (แก้ไขเป็นข่าว/กิจกรรมจริงของสมาคม)', 'คำโปรยสั้น ๆ อธิบายรายละเอียดข่าวหรือกิจกรรมนี้ ประมาณ 1-2 บรรทัด', NULL, 'หมวดข่าว', CURDATE(), 0, 1, 0),
  ('หัวข้อข่าวย่อยตัวอย่าง 1', 'คำโปรยสั้น ๆ ของข่าวนี้', 'หมวดข่าว', NULL, CURDATE(), 0, 0, 1),
  ('หัวข้อข่าวย่อยตัวอย่าง 2', 'คำโปรยสั้น ๆ ของข่าวนี้', 'หมวดข่าว', NULL, CURDATE(), 0, 0, 2);

INSERT INTO notable_alumni (name, role, description, sort_order) VALUES
  ('ชื่อ-นามสกุล ศิษย์เก่า', 'ตำแหน่ง / สาขาที่มีชื่อเสียง', 'คำอธิบายสั้น ๆ เกี่ยวกับผลงานหรือความสำเร็จของศิษย์เก่าท่านนี้', 0),
  ('ชื่อ-นามสกุล ศิษย์เก่า', 'ตำแหน่ง / สาขาที่มีชื่อเสียง', 'คำอธิบายสั้น ๆ เกี่ยวกับผลงานหรือความสำเร็จของศิษย์เก่าท่านนี้', 1),
  ('ชื่อ-นามสกุล ศิษย์เก่า', 'ตำแหน่ง / สาขาที่มีชื่อเสียง', 'คำอธิบายสั้น ๆ เกี่ยวกับผลงานหรือความสำเร็จของศิษย์เก่าท่านนี้', 2);

INSERT INTO pages_content (slug, title, body) VALUES
  ('about', 'เกี่ยวกับเรา', '<p>เนื้อหาเกี่ยวกับสมาคมศิษย์เก่าคณะครุศาสตร์อุตสาหกรรม มจพ. — แก้ไขได้จากหน้าแอดมิน</p>')
ON DUPLICATE KEY UPDATE slug = slug;

INSERT INTO contact_info (id, address, phone, email) VALUES
  (1, 'มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ', '02-xxx-xxxx', 'contact@example.com')
ON DUPLICATE KEY UPDATE id = id;
