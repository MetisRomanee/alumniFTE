# โครงสร้างโปรเจกต์ฝั่งเซิร์ฟเวอร์ (Backend)

ประกอบหัวข้อความก้าวหน้า 25% ข้อ 6 "จัดตั้งโครงสร้างโปรเจกต์ฝั่งเซิร์ฟเวอร์ (Backend)"
ภาพประกอบ: `arch-01-components.png` (สถาปัตยกรรมแบบแบ่งชั้น) และ `arch-02-deployment.png` (การติดตั้ง)

## 1. แนวทางสถาปัตยกรรม

Backend ทำงานบน **Node.js** ผ่าน Next.js 16 (App Router) ซึ่งรวม HTTP server, routing และ REST API ไว้ในโปรเจกต์เดียวกับ Frontend โดยแบ่งเป็น 4 ชั้น

| ชั้น | หน้าที่ | ตำแหน่งในโปรเจกต์ |
|---|---|---|
| Presentation | เรนเดอร์หน้าเว็บฝั่งเซิร์ฟเวอร์ (Server Components) | `app/(pages)/**`, `app/admin/**` |
| API (Backend) | รับคำขอ HTTP: REST API แบบ JSON (Route Handlers) และฟอร์มของหน้าเว็บ (Server Actions) | `app/api/v1/**/route.js`, `**/actions.js` |
| Business Logic | กฎทางธุรกิจ การตรวจสิทธิ์ การคุยกับ Gemini | `lib/**` |
| Data Access | เชื่อมต่อ MySQL ผ่าน connection pool และ parameterized query ทุกคำสั่ง | `lib/db.js` |

> **หมายเหตุเทียบกับโครงร่าง (ข้อ 5.4.3):** โครงร่างระบุ "Node.js และ Express" ระบบนี้ยังคงเป็น Node.js และให้บริการ REST API ตามเดิม
> แต่ใช้ Route Handlers ของ Next.js ทำหน้าที่แทน Express router เพราะอยู่โปรเจกต์เดียวกับ Frontend, ใช้ session และ cookie ร่วมกันได้ทันที,
> ไม่ต้องตั้งค่า CORS และติดตั้งบนเซิร์ฟเวอร์ได้ด้วย process เดียว
> **ต้องปรึกษาอาจารย์ที่ปรึกษา** ว่าจะปรับข้อความในเล่มบทที่ 3 ให้ตรงกับแนวทางนี้ หรือจะแยก Express server ตามโครงร่างเดิม

## 2. โครงสร้างโฟลเดอร์

สัญลักษณ์: ✅ = มีแล้วในโปรเจกต์ · 🆕 = จะสร้างในรอบ 50%

```
alumni-fte-web/
├── app/
│   ├── (pages)/                      ✅ หน้าเว็บสาธารณะ + หน้าสมาชิก
│   │   ├── about/ contact/ news/ scholarships/ notable-alumni/      ✅
│   │   ├── login/ register/ profile/                                ✅
│   │   ├── events/  events/[id]/       🆕 ปฏิทิน + รายละเอียด + ลงทะเบียน
│   │   ├── gallery/ gallery/[id]/      🆕 คลังภาพ
│   │   ├── committee/                  🆕 รายชื่อคณะกรรมการ
│   │   ├── directory/                  🆕 ทำเนียบศิษย์เก่า (เฉพาะสมาชิกยืนยันแล้ว)
│   │   └── jobs/                       🆕 ประกาศรับสมัครงาน
│   ├── admin/(dashboard)/            ✅ ระบบหลังบ้าน
│   │   ├── page.js                     ✅ → 🆕 เพิ่มแดชบอร์ดสถิติ
│   │   ├── about/ contact/ content/ notable-alumni/ members/        ✅
│   │   ├── members/verify/             🆕 ยืนยันสถานะสมาชิก
│   │   ├── events/[id]/registrations/  🆕 รายชื่อผู้ลงทะเบียน
│   │   ├── gallery/ committee/ jobs/   🆕
│   │   ├── chatbot/ (faq, history)     🆕
│   │   └── users/                      🆕 จัดการบัญชีและสิทธิ์ (admin เท่านั้น)
│   └── api/
│       ├── chat/route.js               ✅ → ย้ายเป็น v1/chat
│       └── v1/                         🆕 REST API (ดู api-spec.md)
│           ├── chat/route.js
│           ├── events/[id]/registrations/route.js
│           ├── members/export/route.js
│           ├── registrations/export/route.js
│           └── stats/route.js
├── lib/
│   ├── db.js                         ✅ Data Access Layer (mysql2 pool)
│   ├── auth.js                       ✅ session เจ้าหน้าที่ → 🆕 เพิ่ม role + requireRole()
│   ├── memberAuth.js                 ✅ session ศิษย์เก่า
│   ├── member-actions.js, members.js ✅ → 🆕 เพิ่ม verify / privacy / directory search
│   ├── events.js                     ✅ → 🆕 เพิ่ม registerMember / cancelRegistration
│   ├── admin/crud.js                 ✅ CRUD กลางของหลังบ้าน
│   ├── uploads.js                    ✅ อัปโหลดและลบรูปภาพ
│   ├── export-excel.js               🆕 สร้างไฟล์ .xlsx (ไลบรารี exceljs)
│   ├── stats.js                      🆕 คิวรีสถิติสำหรับแดชบอร์ด
│   ├── i18n/                         ✅ ไทย/อังกฤษ
│   └── chatbot/
│       ├── gemini.js                 ✅ GeminiClient
│       ├── context.js                ✅ → 🆕 ค้น FAQ ตามคำถาม + ข้อมูลของผู้ถาม
│       ├── links.js                  🆕 แผนที่หัวข้อ → URL หน้าเว็บ
│       └── history.js                🆕 บันทึก chat_sessions / chat_messages
├── proxy.js                          ✅ ด่านตรวจ session ก่อนเข้า /admin → 🆕 ตรวจ role
├── db/schema.sql                     ✅ → แทนด้วย design/06-database/schema-v2.sql
├── scripts/seed-db.js                ✅
└── .env.local                        ✅ DB_*, SESSION_SECRET, GEMINI_API_KEY
```

## 3. การยืนยันตัวตนและการกำหนดสิทธิ์ (RBAC)

| ทรัพยากร / การกระทำ | Guest | Alumni (pending) | Alumni (verified) | Committee | Admin |
|---|:-:|:-:|:-:|:-:|:-:|
| ดูข่าว กิจกรรม ทุน คลังภาพ งาน ข้อมูลสมาคม | ✔ | ✔ | ✔ | ✔ | ✔ |
| ใช้แชตบอต | ✔ | ✔ | ✔ | ✔ | ✔ |
| ถามสถานะของตนเองผ่านแชตบอต | — | ✔ | ✔ | — | — |
| แก้ไขโปรไฟล์ / ตั้งค่าการเปิดเผยข้อมูล | — | ✔ | ✔ | — | — |
| ลงทะเบียนกิจกรรม | — | ✔ | ✔ | — | — |
| ค้นหาทำเนียบศิษย์เก่า | — | — | ✔ | ✔ | ✔ |
| จัดการเนื้อหา กิจกรรม ทุน คลังภาพ งาน FAQ | — | — | — | ✔ | ✔ |
| ยืนยันสมาชิก / จัดการทะเบียน / ส่งออก Excel | — | — | — | ✔ | ✔ |
| ดูรายงานสถิติ / ประวัติแชต | — | — | — | ✔ | ✔ |
| จัดการบัญชีผู้ใช้และสิทธิ์ | — | — | — | — | ✔ |

**กลไก:**
- เจ้าหน้าที่ใช้ cookie `admin_session` และศิษย์เก่าใช้ cookie `member_session` แยกกัน (คีย์ลงนามต่างกัน) ทั้งคู่เป็น JWT (HS256, ไลบรารี `jose`) แบบ HttpOnly, SameSite=Lax และ Secure เมื่อรันบน production
- `proxy.js` กันทุก path `/admin/**` ไว้ก่อนถึงหน้า ส่วน `requireRole('admin')` ตรวจซ้ำใน Server Action และ Route Handler (ป้องกันแบบ defense in depth)
- รหัสผ่านเก็บด้วย bcrypt (cost 10)

## 4. มาตรการความปลอดภัยและ PDPA (ขอบเขต 5.4.6)

| มาตรการ | วิธีการ |
|---|---|
| SQL Injection | ใช้ `query(sql, params)` แบบ parameterized ทุกคำสั่ง ห้ามต่อสตริง SQL |
| XSS | React escape ข้อความอัตโนมัติ · เนื้อหา HTML จากแอดมินผ่าน `lib/admin/richtext.js` ที่อนุญาตเฉพาะแท็กที่กำหนด |
| CSRF | Server Actions ของ Next.js ตรวจ Origin ให้ · cookie ใช้ SameSite=Lax |
| ความลับของ API Key | `GEMINI_API_KEY` อยู่ใน `.env.local` ฝั่งเซิร์ฟเวอร์เท่านั้น ไม่ใช้ prefix `NEXT_PUBLIC_` |
| HTTPS | ติดตั้ง Nginx + TLS certificate หน้า Node.js (ดู `arch-02-deployment.png`) |
| อัปโหลดไฟล์ | ตรวจชนิด (jpg/png/webp) และขนาดไฟล์ · ตั้งชื่อไฟล์ใหม่แบบสุ่ม |
| PDPA | ขอความยินยอมตอนสมัคร (`pdpa_consent_at`) · ศิษย์เก่าเลือกเปิดเผยข้อมูลรายฟิลด์ · ทำเนียบแสดงเฉพาะสมาชิกที่ยืนยันแล้ว · แชตบอตดึงข้อมูลเฉพาะของผู้ถาม · ไฟล์ส่งออกไม่มีรหัสผ่าน |
| จำกัดการใช้แชตบอต | ข้อความไม่เกิน 1,000 ตัวอักษร ประวัติไม่เกิน 10 รอบ (ป้องกันการใช้โควตา Gemini เกินจำเป็น) |

## 5. ตัวแปรสภาพแวดล้อม (Environment Variables)

| ตัวแปร | ตัวอย่าง | คำอธิบาย |
|---|---|---|
| `DB_HOST` / `DB_PORT` | `127.0.0.1` / `3306` | ที่อยู่ MySQL |
| `DB_USER` / `DB_PASSWORD` / `DB_NAME` | `root` / — / `alumni_fte` | บัญชีและชื่อฐานข้อมูล |
| `SESSION_SECRET` | สุ่ม 32 ไบต์ (hex) | คีย์ลงนาม JWT |
| `GEMINI_API_KEY` | — | คีย์ Gemini API (ฝั่งเซิร์ฟเวอร์เท่านั้น) |
| `GEMINI_MODEL` | `gemini-3.6-flash` (ค่าเริ่มต้นในโค้ด) | ชื่อโมเดลที่ใช้ |
