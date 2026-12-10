-- =====================================================================
-- Migration: ฐานข้อมูลปัจจุบัน (alumni-fte-web/db/schema.sql) → v2 (schema-v2.sql)
-- ใช้กับ MariaDB ของ XAMPP — รันซ้ำได้ (ใช้ IF NOT EXISTS ทุกคำสั่ง)
-- สำรองฐานข้อมูลก่อนรันทุกครั้ง: mysqldump -uroot alumni_fte > backup.sql
-- =====================================================================
USE alumni_fte;

-- 1) admin_users: เพิ่มบทบาทและข้อมูลเจ้าหน้าที่
ALTER TABLE admin_users
  ADD COLUMN IF NOT EXISTS full_name VARCHAR(200) NOT NULL DEFAULT '' AFTER password_hash,
  ADD COLUMN IF NOT EXISTS email VARCHAR(255) NULL AFTER full_name,
  ADD COLUMN IF NOT EXISTS role ENUM('admin','committee') NOT NULL DEFAULT 'committee' AFTER email,
  ADD COLUMN IF NOT EXISTS is_active TINYINT(1) NOT NULL DEFAULT 1 AFTER role,
  ADD COLUMN IF NOT EXISTS last_login_at DATETIME NULL AFTER is_active,
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;
-- บัญชีแอดมินที่มีอยู่เดิมทั้งหมดเป็นผู้ดูแลระบบ
UPDATE admin_users SET role = 'admin' WHERE full_name = '';
UPDATE admin_users SET full_name = username WHERE full_name = '';
ALTER TABLE admin_users ALTER COLUMN full_name DROP DEFAULT;

-- 2) members: รุ่น ปีจบ สถานะยืนยัน การเปิดเผยข้อมูล PDPA
ALTER TABLE members
  ADD COLUMN IF NOT EXISTS member_no VARCHAR(20) NULL UNIQUE AFTER student_id,
  ADD COLUMN IF NOT EXISTS generation VARCHAR(20) NULL AFTER department,
  ADD COLUMN IF NOT EXISTS graduation_year SMALLINT NULL AFTER generation,
  ADD COLUMN IF NOT EXISTS line_id VARCHAR(100) NULL AFTER email,
  ADD COLUMN IF NOT EXISTS profile_image VARCHAR(500) NULL AFTER workplace,
  ADD COLUMN IF NOT EXISTS status ENUM('pending','verified','rejected') NOT NULL DEFAULT 'pending' AFTER password_hash,
  ADD COLUMN IF NOT EXISTS reject_reason VARCHAR(500) NULL AFTER status,
  ADD COLUMN IF NOT EXISTS verified_by INT NULL AFTER reject_reason,
  ADD COLUMN IF NOT EXISTS verified_at DATETIME NULL AFTER verified_by,
  ADD COLUMN IF NOT EXISTS show_phone TINYINT(1) NOT NULL DEFAULT 0 AFTER verified_at,
  ADD COLUMN IF NOT EXISTS show_email TINYINT(1) NOT NULL DEFAULT 0 AFTER show_phone,
  ADD COLUMN IF NOT EXISTS show_workplace TINYINT(1) NOT NULL DEFAULT 1 AFTER show_email,
  ADD COLUMN IF NOT EXISTS show_occupation TINYINT(1) NOT NULL DEFAULT 1 AFTER show_workplace,
  ADD COLUMN IF NOT EXISTS pdpa_consent_at DATETIME NULL AFTER show_occupation,
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  ADD CONSTRAINT fk_members_verified_by FOREIGN KEY IF NOT EXISTS (verified_by) REFERENCES admin_users(id) ON DELETE SET NULL,
  ADD INDEX IF NOT EXISTS idx_members_status (status),
  ADD INDEX IF NOT EXISTS idx_members_search (generation, department, graduation_year);

-- 3) contents: ฟิลด์ลงทะเบียนกิจกรรมและคุณสมบัติผู้รับทุน
ALTER TABLE contents
  ADD COLUMN IF NOT EXISTS end_date DATE NULL AFTER item_date,
  ADD COLUMN IF NOT EXISTS registration_open TINYINT(1) NOT NULL DEFAULT 0 AFTER location,
  ADD COLUMN IF NOT EXISTS capacity INT NULL AFTER registration_open,
  ADD COLUMN IF NOT EXISTS registration_deadline DATE NULL AFTER capacity,
  ADD COLUMN IF NOT EXISTS eligibility TEXT NULL AFTER amount,
  ADD COLUMN IF NOT EXISTS created_by INT NULL AFTER sort_order,
  ADD CONSTRAINT fk_contents_created_by FOREIGN KEY IF NOT EXISTS (created_by) REFERENCES admin_users(id) ON DELETE SET NULL,
  ADD INDEX IF NOT EXISTS idx_contents_type_date (type, item_date);

-- 4) notable_alumni: ปีที่ได้รับรางวัล และเชื่อมกับสมาชิก
ALTER TABLE notable_alumni
  ADD COLUMN IF NOT EXISTS award_year SMALLINT NULL AFTER graduation_year,
  ADD COLUMN IF NOT EXISTS member_id INT NULL AFTER award_year,
  ADD CONSTRAINT fk_notable_member FOREIGN KEY IF NOT EXISTS (member_id) REFERENCES members(id) ON DELETE SET NULL;

-- 5) ตารางใหม่ (นิยามเดียวกับ schema-v2.sql)
CREATE TABLE IF NOT EXISTS event_registrations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  content_id INT NOT NULL,
  member_id INT NOT NULL,
  status ENUM('registered','cancelled','attended') NOT NULL DEFAULT 'registered',
  note VARCHAR(500) NULL,
  registered_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_reg_content FOREIGN KEY (content_id) REFERENCES contents(id) ON DELETE CASCADE,
  CONSTRAINT fk_reg_member FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE CASCADE,
  UNIQUE KEY uq_reg_event_member (content_id, member_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS gallery_albums (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NULL,
  album_date DATE NULL,
  content_id INT NULL,
  cover_image VARCHAR(500) NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_by INT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_album_content FOREIGN KEY (content_id) REFERENCES contents(id) ON DELETE SET NULL,
  CONSTRAINT fk_album_created_by FOREIGN KEY (created_by) REFERENCES admin_users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS gallery_photos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  album_id INT NOT NULL,
  image_path VARCHAR(500) NOT NULL,
  caption VARCHAR(255) NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_photo_album FOREIGN KEY (album_id) REFERENCES gallery_albums(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS committee_members (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(200) NOT NULL,
  position VARCHAR(150) NOT NULL,
  term VARCHAR(50) NOT NULL,
  image_path VARCHAR(500) NULL,
  phone VARCHAR(20) NULL,
  email VARCHAR(255) NULL,
  member_id INT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  is_current TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_committee_member FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS job_posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  company VARCHAR(255) NOT NULL,
  location VARCHAR(255) NULL,
  job_type ENUM('full_time','part_time','contract','internship','teaching') NOT NULL DEFAULT 'full_time',
  description TEXT NOT NULL,
  qualification TEXT NULL,
  salary VARCHAR(100) NULL,
  apply_url VARCHAR(500) NULL,
  contact VARCHAR(255) NULL,
  deadline DATE NULL,
  is_published TINYINT(1) NOT NULL DEFAULT 1,
  created_by INT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_job_created_by FOREIGN KEY (created_by) REFERENCES admin_users(id) ON DELETE SET NULL,
  INDEX idx_job_deadline (is_published, deadline)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS chatbot_faqs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  question VARCHAR(500) NOT NULL,
  answer TEXT NOT NULL,
  category VARCHAR(100) NULL,
  keywords VARCHAR(500) NULL,
  link_url VARCHAR(500) NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  sort_order INT NOT NULL DEFAULT 0,
  updated_by INT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_faq_updated_by FOREIGN KEY (updated_by) REFERENCES admin_users(id) ON DELETE SET NULL,
  INDEX idx_faq_active (is_active, category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS chat_sessions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  session_key CHAR(36) NOT NULL UNIQUE,
  member_id INT NULL,
  started_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  last_active TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_chat_session_member FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS chat_messages (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  session_id INT NOT NULL,
  role ENUM('user','assistant') NOT NULL,
  message TEXT NOT NULL,
  is_fallback TINYINT(1) NOT NULL DEFAULT 0,
  out_of_scope TINYINT(1) NOT NULL DEFAULT 0,
  latency_ms INT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_chat_msg_session FOREIGN KEY (session_id) REFERENCES chat_sessions(id) ON DELETE CASCADE,
  INDEX idx_chat_msg_session (session_id, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6) ตารางที่เลิกใช้แล้ว
DROP TABLE IF EXISTS info_systems;
