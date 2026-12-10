-- =====================================================================
-- โครงสร้างฐานข้อมูลฉบับออกแบบ (v2) — ครอบคลุมขอบเขตปริญญานิพนธ์ทั้งหมด
-- เว็บไซต์สมาคมศิษย์เก่าคณะครุศาสตร์อุตสาหกรรม มจพ. ร่วมกับระบบตอบกลับอัตโนมัติ
--
-- * ไฟล์นี้เป็นเอกสารออกแบบ (ติดตั้งใหม่ทั้งหมดได้ทันทีบน MySQL 8 / MariaDB 10.4+ ในฐานข้อมูลว่าง)
-- * ตารางที่ระบบปัจจุบันมีอยู่แล้ว (alumni-fte-web/db/schema.sql) ถูกขยายคอลัมน์
--   ตามที่ระบุ [เพิ่มใหม่] ส่วนตาราง info_systems ถูกตัดออก (เลิกใช้แล้ว)
-- * ใช้ได้กับ MariaDB ของ XAMPP (ไม่ใช้ฟีเจอร์เฉพาะ MySQL 8)
-- * ทุกตารางใช้ InnoDB + utf8mb4 เพื่อรองรับภาษาไทยและ Foreign Key
-- =====================================================================

CREATE DATABASE IF NOT EXISTS alumni_fte
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE alumni_fte;

-- ---------------------------------------------------------------------
-- 1) บัญชีเจ้าหน้าที่ (ผู้ดูแลระบบ / คณะกรรมการสมาคม)  — ขอบเขต 5.2.8
-- ---------------------------------------------------------------------
CREATE TABLE admin_users (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  username       VARCHAR(100) NOT NULL UNIQUE,
  password_hash  VARCHAR(255) NOT NULL,
  full_name      VARCHAR(200) NOT NULL,                         -- [เพิ่มใหม่]
  email          VARCHAR(255) NULL,                             -- [เพิ่มใหม่]
  role           ENUM('admin','committee') NOT NULL DEFAULT 'committee', -- [เพิ่มใหม่]
  is_active      TINYINT(1) NOT NULL DEFAULT 1,                 -- [เพิ่มใหม่]
  last_login_at  DATETIME NULL,                                 -- [เพิ่มใหม่]
  created_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 2) สมาชิกศิษย์เก่า — ขอบเขต 5.1.6–5.1.8, 5.2.2–5.2.3
-- ---------------------------------------------------------------------
CREATE TABLE members (
  id               INT AUTO_INCREMENT PRIMARY KEY,
  student_id       VARCHAR(20)  NOT NULL UNIQUE,
  member_no        VARCHAR(20)  NULL UNIQUE,                    -- [เพิ่มใหม่] เลขทะเบียนสมาชิก ออกเมื่อยืนยันแล้ว
  full_name        VARCHAR(200) NOT NULL,
  department       VARCHAR(100) NULL,
  generation       VARCHAR(20)  NULL,                           -- [เพิ่มใหม่] รุ่น
  graduation_year  SMALLINT     NULL,                           -- [เพิ่มใหม่] ปีที่สำเร็จการศึกษา (พ.ศ.)
  phone            VARCHAR(20)  NULL,
  email            VARCHAR(255) NULL,
  line_id          VARCHAR(100) NULL,                           -- [เพิ่มใหม่]
  occupation       VARCHAR(100) NULL,
  workplace        VARCHAR(255) NULL,
  profile_image    VARCHAR(500) NULL,                           -- [เพิ่มใหม่]
  password_hash    VARCHAR(255) NOT NULL,
  status           ENUM('pending','verified','rejected') NOT NULL DEFAULT 'pending', -- [เพิ่มใหม่]
  reject_reason    VARCHAR(500) NULL,                           -- [เพิ่มใหม่]
  verified_by      INT NULL,                                    -- [เพิ่มใหม่] FK → admin_users
  verified_at      DATETIME NULL,                               -- [เพิ่มใหม่]
  show_phone       TINYINT(1) NOT NULL DEFAULT 0,               -- [เพิ่มใหม่] การเปิดเผยข้อมูล (5.1.7)
  show_email       TINYINT(1) NOT NULL DEFAULT 0,               -- [เพิ่มใหม่]
  show_workplace   TINYINT(1) NOT NULL DEFAULT 1,               -- [เพิ่มใหม่]
  show_occupation  TINYINT(1) NOT NULL DEFAULT 1,               -- [เพิ่มใหม่]
  pdpa_consent_at  DATETIME NULL,                               -- [เพิ่มใหม่] วันเวลาที่ให้ความยินยอม PDPA
  created_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_members_verified_by FOREIGN KEY (verified_by)
    REFERENCES admin_users(id) ON DELETE SET NULL,
  INDEX idx_members_status (status),
  INDEX idx_members_search (generation, department, graduation_year)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 3) เนื้อหารวม: ข่าวสาร / กิจกรรม / ทุนการศึกษา — ขอบเขต 5.1.2, 5.1.4, 5.2.4–5.2.6
--    (Single Table Inheritance แยกด้วยคอลัมน์ type)
-- ---------------------------------------------------------------------
CREATE TABLE contents (
  id                     INT AUTO_INCREMENT PRIMARY KEY,
  type                   ENUM('news','event','scholarship') NOT NULL,
  title                  VARCHAR(255) NOT NULL,
  excerpt                TEXT NOT NULL,
  content                TEXT NULL,
  category               VARCHAR(100) NULL,
  tag                    VARCHAR(100) NULL,
  featured               TINYINT(1) NOT NULL DEFAULT 0,
  views                  INT NOT NULL DEFAULT 0,
  item_date              DATE NULL,          -- news: วันเผยแพร่ | event: วันจัดงาน | scholarship: วันปิดรับ
  end_date               DATE NULL,          -- [เพิ่มใหม่] event: วันสิ้นสุด (กิจกรรมหลายวัน)
  event_time             VARCHAR(50) NULL,
  location               VARCHAR(255) NULL,
  registration_open      TINYINT(1) NOT NULL DEFAULT 0, -- [เพิ่มใหม่] event: เปิดให้ลงทะเบียนผ่านเว็บ
  capacity               INT NULL,                      -- [เพิ่มใหม่] event: จำนวนรับ (NULL = ไม่จำกัด)
  registration_deadline  DATE NULL,                     -- [เพิ่มใหม่] event: วันปิดลงทะเบียน
  amount                 VARCHAR(255) NULL,
  eligibility            TEXT NULL,                     -- [เพิ่มใหม่] scholarship: คุณสมบัติผู้รับทุน
  application_url        VARCHAR(500) NULL,
  image_path             VARCHAR(500) NULL,
  sort_order             INT NOT NULL DEFAULT 0,
  created_by             INT NULL,                      -- [เพิ่มใหม่] FK → admin_users
  created_at             TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at             TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_contents_created_by FOREIGN KEY (created_by)
    REFERENCES admin_users(id) ON DELETE SET NULL,
  INDEX idx_contents_type_date (type, item_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 4) การลงทะเบียนเข้าร่วมกิจกรรม — ขอบเขต 5.1.9, 5.2.5   [ตารางใหม่]
-- ---------------------------------------------------------------------
CREATE TABLE event_registrations (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  content_id     INT NOT NULL,                 -- FK → contents (type = 'event')
  member_id      INT NOT NULL,                 -- FK → members
  status         ENUM('registered','cancelled','attended') NOT NULL DEFAULT 'registered',
  note           VARCHAR(500) NULL,
  registered_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_reg_content FOREIGN KEY (content_id) REFERENCES contents(id) ON DELETE CASCADE,
  CONSTRAINT fk_reg_member  FOREIGN KEY (member_id)  REFERENCES members(id)  ON DELETE CASCADE,
  UNIQUE KEY uq_reg_event_member (content_id, member_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 5) คลังภาพกิจกรรม — ขอบเขต 5.1.3, 5.2.7   [ตารางใหม่]
-- ---------------------------------------------------------------------
CREATE TABLE gallery_albums (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  title        VARCHAR(255) NOT NULL,
  description  TEXT NULL,
  album_date   DATE NULL,
  content_id   INT NULL,                       -- FK → contents (อัลบั้มของกิจกรรมใด) ไม่บังคับ
  cover_image  VARCHAR(500) NULL,
  sort_order   INT NOT NULL DEFAULT 0,
  created_by   INT NULL,
  created_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_album_content FOREIGN KEY (content_id) REFERENCES contents(id) ON DELETE SET NULL,
  CONSTRAINT fk_album_created_by FOREIGN KEY (created_by) REFERENCES admin_users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE gallery_photos (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  album_id    INT NOT NULL,
  image_path  VARCHAR(500) NOT NULL,
  caption     VARCHAR(255) NULL,
  sort_order  INT NOT NULL DEFAULT 0,
  created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_photo_album FOREIGN KEY (album_id) REFERENCES gallery_albums(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 6) ทำเนียบศิษย์เก่าดีเด่น / คณะกรรมการสมาคม — ขอบเขต 5.1.5
-- ---------------------------------------------------------------------
CREATE TABLE notable_alumni (
  id               INT AUTO_INCREMENT PRIMARY KEY,
  name             VARCHAR(255) NOT NULL,
  role             VARCHAR(255) NOT NULL,
  description      TEXT NOT NULL,
  image_path       VARCHAR(500) NULL,
  graduation_year  VARCHAR(20) NULL,
  award_year       SMALLINT NULL,                -- [เพิ่มใหม่] ปีที่ได้รับรางวัลศิษย์เก่าดีเด่น
  member_id        INT NULL,                     -- [เพิ่มใหม่] FK → members (ถ้าเป็นสมาชิกในระบบ)
  sort_order       INT NOT NULL DEFAULT 0,
  created_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_notable_member FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE committee_members (                -- [ตารางใหม่]
  id          INT AUTO_INCREMENT PRIMARY KEY,
  full_name   VARCHAR(200) NOT NULL,
  position    VARCHAR(150) NOT NULL,            -- เช่น นายกสมาคม อุปนายก เลขานุการ เหรัญญิก
  term        VARCHAR(50)  NOT NULL,            -- วาระ เช่น 2568–2570
  image_path  VARCHAR(500) NULL,
  phone       VARCHAR(20)  NULL,
  email       VARCHAR(255) NULL,
  member_id   INT NULL,                         -- FK → members
  sort_order  INT NOT NULL DEFAULT 0,
  is_current  TINYINT(1) NOT NULL DEFAULT 1,
  created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_committee_member FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 7) ประกาศรับสมัครงาน — ขอบเขต 5.1.10   [ตารางใหม่]
-- ---------------------------------------------------------------------
CREATE TABLE job_posts (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  title          VARCHAR(255) NOT NULL,
  company        VARCHAR(255) NOT NULL,
  location       VARCHAR(255) NULL,
  job_type       ENUM('full_time','part_time','contract','internship','teaching') NOT NULL DEFAULT 'full_time',
  description    TEXT NOT NULL,
  qualification  TEXT NULL,
  salary         VARCHAR(100) NULL,
  apply_url      VARCHAR(500) NULL,
  contact        VARCHAR(255) NULL,
  deadline       DATE NULL,
  is_published   TINYINT(1) NOT NULL DEFAULT 1,
  created_by     INT NULL,
  created_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_job_created_by FOREIGN KEY (created_by) REFERENCES admin_users(id) ON DELETE SET NULL,
  INDEX idx_job_deadline (is_published, deadline)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 8) ข้อมูลทั่วไปของสมาคม — ขอบเขต 5.1.1, 5.2.1
-- ---------------------------------------------------------------------
CREATE TABLE pages_content (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  slug        VARCHAR(100) NOT NULL UNIQUE,     -- about, history, objectives, membership ฯลฯ
  title       VARCHAR(255) NOT NULL,
  body        TEXT NOT NULL,
  updated_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE contact_info (
  id             INT PRIMARY KEY DEFAULT 1,     -- มีแถวเดียวเสมอ
  address        TEXT NULL,
  phone          VARCHAR(100) NULL,
  email          VARCHAR(255) NULL,
  facebook_url   VARCHAR(500) NULL,
  line_url       VARCHAR(500) NULL,
  map_embed_url  VARCHAR(1000) NULL,
  updated_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 9) ฐานความรู้และประวัติการสนทนาของแชตบอต — ขอบเขต 5.3.3, 5.4.4   [ตารางใหม่]
-- ---------------------------------------------------------------------
CREATE TABLE chatbot_faqs (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  question    VARCHAR(500) NOT NULL,
  answer      TEXT NOT NULL,
  category    VARCHAR(100) NULL,                -- สมัครสมาชิก / กิจกรรม / ทุน / ติดต่อ / อื่น ๆ
  keywords    VARCHAR(500) NULL,                -- คำค้นคั่นด้วยจุลภาค ใช้ช่วยค้นหา
  link_url    VARCHAR(500) NULL,                -- ลิงก์หน้าเว็บที่เกี่ยวข้อง (5.3.5)
  is_active   TINYINT(1) NOT NULL DEFAULT 1,
  sort_order  INT NOT NULL DEFAULT 0,
  updated_by  INT NULL,
  created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_faq_updated_by FOREIGN KEY (updated_by) REFERENCES admin_users(id) ON DELETE SET NULL,
  INDEX idx_faq_active (is_active, category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE chat_sessions (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  session_key  CHAR(36) NOT NULL UNIQUE,        -- UUID ที่ ChatWidget สร้างเก็บใน localStorage
  member_id    INT NULL,                        -- FK → members (NULL = บุคคลทั่วไป)
  started_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  last_active  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_chat_session_member FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE chat_messages (
  id            BIGINT AUTO_INCREMENT PRIMARY KEY,
  session_id    INT NOT NULL,
  role          ENUM('user','assistant') NOT NULL,
  message       TEXT NOT NULL,
  is_fallback   TINYINT(1) NOT NULL DEFAULT 0,  -- 1 = ตอบด้วยข้อความสำรองเพราะเรียก Gemini ไม่สำเร็จ
  out_of_scope  TINYINT(1) NOT NULL DEFAULT 0,  -- 1 = คำถามนอกขอบเขต (ใช้ทำสถิติ)
  latency_ms    INT NULL,                       -- เวลาตอบ (ใช้ประเมินประสิทธิภาพ)
  created_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_chat_msg_session FOREIGN KEY (session_id) REFERENCES chat_sessions(id) ON DELETE CASCADE,
  INDEX idx_chat_msg_session (session_id, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
