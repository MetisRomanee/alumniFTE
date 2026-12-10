# ข้อกำหนด REST API (API Specification) — v1

- **Base URL:** `https://<โดเมน>/api/v1`
- **รูปแบบข้อมูล:** JSON (UTF-8) ยกเว้น endpoint ส่งออกไฟล์ซึ่งตอบเป็น `.xlsx`
- **การยืนยันตัวตน:** cookie `member_session` (ศิษย์เก่า) หรือ `admin_session` (เจ้าหน้าที่) ที่ได้หลังเข้าสู่ระบบ
- **รูปแบบข้อผิดพลาด:** `{ "error": "ข้อความภาษาไทย" }` พร้อม HTTP status ตามตาราง

| Status | ความหมาย |
|---|---|
| 200 / 201 | สำเร็จ / สร้างข้อมูลสำเร็จ |
| 400 | ข้อมูลที่ส่งมาไม่ถูกต้อง |
| 401 | ยังไม่เข้าสู่ระบบ |
| 403 | ไม่มีสิทธิ์ (บทบาทไม่พอ หรือยังไม่ได้รับการยืนยัน) |
| 404 | ไม่พบข้อมูล |
| 409 | ข้อมูลขัดแย้ง เช่น ลงทะเบียนซ้ำ หรือที่นั่งเต็ม |
| 429 | เรียกใช้ถี่เกินกำหนด |
| 502 | บริการภายนอก (Gemini) ขัดข้อง |

> งาน CRUD ของหน้าเว็บ (ฟอร์มในหลังบ้าน สมัครสมาชิก แก้ไขโปรไฟล์) ใช้ **Server Actions** ซึ่งเป็น HTTP POST ที่ Next.js จัดการให้
> ส่วน REST API ด้านล่างใช้กับงานที่ต้องเรียกจาก JavaScript ฝั่งเบราว์เซอร์ หรือได้ผลเป็นไฟล์

---

## สรุป Endpoint

| # | Method | Path | สิทธิ์ | Use Case |
|---|---|---|---|---|
| 1 | POST | `/chat` | ทุกคน | UC-41 – UC-47 |
| 2 | GET | `/events?month=YYYY-MM` | ทุกคน | UC-03 |
| 3 | GET | `/events/{id}` | ทุกคน | UC-03 |
| 4 | POST | `/events/{id}/registrations` | Alumni | UC-13 |
| 5 | DELETE | `/events/{id}/registrations/me` | Alumni | UC-13.1 |
| 6 | GET | `/me/registrations` | Alumni | UC-13, UC-46 |
| 7 | GET | `/directory?generation=&department=&workplace=&q=&page=` | Alumni (verified) | UC-12 |
| 8 | GET | `/admin/events/{id}/registrations` | Committee | UC-26.1 |
| 9 | GET | `/admin/events/{id}/registrations/export` | Committee | UC-26.1 |
| 10 | GET | `/admin/members/export?status=&generation=&department=` | Committee | UC-24 |
| 11 | PATCH | `/admin/members/{id}/status` | Committee | UC-22 |
| 12 | GET | `/admin/stats` | Committee | UC-30 |
| 13 | GET | `/admin/chat/sessions?page=` | Committee | UC-33 |

---

## 1. POST `/chat` — ถามแชตบอต

**Request**
```json
{
  "sessionKey": "0b6f2c1e-5a7d-4c1e-9d0f-2b8a1e3c4d5f",
  "message": "สมัครสมาชิกสมาคมต้องทำอย่างไร",
  "history": [
    { "role": "user", "text": "สวัสดี" },
    { "role": "assistant", "text": "สวัสดีครับ มีอะไรให้ช่วยไหมครับ" }
  ]
}
```
| ฟิลด์ | ชนิด | บังคับ | เงื่อนไข |
|---|---|---|---|
| sessionKey | string (UUID) | ✔ | สร้างโดย ChatWidget เก็บใน localStorage |
| message | string | ✔ | 1–1,000 ตัวอักษร |
| history | array | — | ไม่เกิน 10 รอบล่าสุด, role ∈ {user, assistant} |

**Response 200**
```json
{
  "reply": "ท่านสามารถสมัครสมาชิกได้ที่หน้า สมัครสมาชิก โดยกรอกรหัสนักศึกษา ...",
  "links": [ { "title": "สมัครสมาชิก", "url": "/register" } ],
  "outOfScope": false,
  "disclaimer": "คำตอบจากระบบอัตโนมัติอาจคลาดเคลื่อน โปรดตรวจสอบข้อมูลสำคัญกับคณะกรรมการสมาคม"
}
```
**ข้อผิดพลาด:** 400 (ข้อความว่างหรือยาวเกิน), 429 (ถามถี่เกิน 10 ครั้งต่อนาที), 502 (Gemini ขัดข้อง: ยังคงตอบ `reply` เป็นข้อความสำรอง)

---

## 2. GET `/events?month=2027-01` — รายการกิจกรรมในเดือน (ปฏิทิน)
**Response 200**
```json
{
  "month": "2027-01",
  "events": [
    { "id": 12, "title": "งานคืนสู่เหย้า ครุศาสตร์อุตสาหกรรม 2570", "date": "2027-01-23",
      "endDate": null, "time": "17:00–21:00", "location": "อาคาร 52",
      "registrationOpen": true, "capacity": 300, "seatsLeft": 128 }
  ]
}
```

## 3. GET `/events/{id}` — รายละเอียดกิจกรรม
ได้ข้อมูลเหมือนข้อ 2 และเพิ่ม `content`, `imagePath`, `registrationDeadline` และ `myStatus` (เฉพาะเมื่อเข้าสู่ระบบแล้ว: `null` | `registered` | `cancelled` | `attended`)

## 4. POST `/events/{id}/registrations` — ลงทะเบียนกิจกรรม
**Request** `{ "note": "มา 2 ท่าน" }` (ไม่บังคับ ไม่เกิน 500 ตัวอักษร)
**Response 201** `{ "registrationId": 845, "status": "registered" }`
**ข้อผิดพลาด:** 401 (ยังไม่เข้าสู่ระบบ), 404 (ไม่พบกิจกรรม), 409 พร้อม `code` = `CLOSED` | `FULL` | `DUPLICATE`

## 5. DELETE `/events/{id}/registrations/me` — ยกเลิกการลงทะเบียน
**Response 200** `{ "status": "cancelled" }` · 404 ถ้ายังไม่ได้ลงทะเบียน

## 6. GET `/me/registrations` — ประวัติการลงทะเบียนของฉัน
**Response 200**
```json
{ "member": { "status": "verified", "memberNo": "FTE-2570-0042" },
  "registrations": [ { "eventId": 12, "title": "งานคืนสู่เหย้า ...", "date": "2027-01-23", "status": "registered" } ] }
```

## 7. GET `/directory` — ค้นหาทำเนียบศิษย์เก่า
| Query | ชนิด | คำอธิบาย |
|---|---|---|
| generation | string | รุ่น |
| department | string | ภาควิชา (ค่าจากรายการที่กำหนด) |
| workplace | string | ค้นแบบบางส่วนของคำ |
| q | string | ค้นจากชื่อ-สกุล |
| page | int | หน้าที่ (เริ่ม 1, หน้าละ 20 รายการ) |

**Response 200**
```json
{ "page": 1, "total": 57,
  "items": [ { "fullName": "ตัวอย่าง นามสมมติ", "generation": "45", "department": "ภาควิชาคอมพิวเตอร์ศึกษา",
               "graduationYear": 2565, "occupation": "ครู/อาจารย์", "workplace": "วิทยาลัยเทคนิค ...",
               "email": null, "phone": null } ] }
```
ฟิลด์ที่เจ้าของข้อมูลไม่อนุญาตให้เปิดเผยจะเป็น `null` เสมอ · 403 ถ้าผู้ค้นยังไม่ได้รับการยืนยันสถานะ

## 8–9. GET `/admin/events/{id}/registrations[/export]`
ข้อ 8 ตอบรายชื่อเป็น JSON ส่วนข้อ 9 ตอบไฟล์ `registrations-{id}.xlsx`
(`Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`)

## 10. GET `/admin/members/export` — ส่งออกทะเบียนศิษย์เก่าเป็น Excel
กรองด้วย query เดียวกับหน้าทะเบียน ได้ไฟล์ `alumni-YYYYMMDD.xlsx`
คอลัมน์: เลขทะเบียน, รหัสนักศึกษา, ชื่อ-สกุล, ภาควิชา, รุ่น, ปีที่จบ, อาชีพ, สถานที่ทำงาน, โทร, อีเมล, สถานะ, วันที่สมัคร (ไม่มีรหัสผ่าน)

## 11. PATCH `/admin/members/{id}/status` — ยืนยันหรือปฏิเสธสมาชิก
**Request** `{ "status": "verified" }` หรือ `{ "status": "rejected", "reason": "ไม่พบรายชื่อในทะเบียนผู้สำเร็จการศึกษา" }`
**Response 200** `{ "id": 31, "status": "verified", "memberNo": "FTE-2570-0042" }`
**ข้อผิดพลาด:** 400 (ปฏิเสธโดยไม่ระบุเหตุผล), 403 (ไม่ใช่ committee/admin)

## 12. GET `/admin/stats` — สถิติสำหรับแดชบอร์ด
```json
{ "members": { "total": 412, "verified": 365, "pending": 41, "rejected": 6 },
  "byDepartment": [ { "department": "ภาควิชาคอมพิวเตอร์ศึกษา", "count": 120 } ],
  "byGeneration": [ { "generation": "45", "count": 38 } ],
  "upcomingEvents": [ { "id": 12, "title": "งานคืนสู่เหย้า ...", "registered": 172, "capacity": 300 } ],
  "chatbot": { "messages30d": 980, "outOfScopeRate": 0.07, "avgLatencyMs": 2400 } }
```
(ตัวเลขในตัวอย่างใช้แสดงรูปแบบข้อมูลเท่านั้น)

## 13. GET `/admin/chat/sessions` — ประวัติการสนทนา
ตอบรายการห้องสนทนาแบบแบ่งหน้า พร้อมจำนวนข้อความและเวลาล่าสุด · `GET /admin/chat/sessions/{id}` ตอบข้อความทั้งหมดของห้องนั้น
