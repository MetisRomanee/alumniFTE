# เอกสารออกแบบระบบ — รายงานความก้าวหน้า 25%

**โครงงาน:** การพัฒนาเว็บไซต์สมาคมศิษย์เก่าคณะครุศาสตร์อุตสาหกรรม มจพ. ร่วมกับระบบตอบกลับอัตโนมัติ

โฟลเดอร์นี้รวมงานทุกหัวข้อในแบบประเมินความก้าวหน้า 25% **ยกเว้นเล่มบทที่ 1–2**
ภาพทุกภาพสร้างจากไฟล์ต้นฉบับใน `src/` จึงแก้ไขแล้วสร้างภาพใหม่ได้เสมอ (ดูหัวข้อ "การแก้ไขและสร้างภาพใหม่")

> **ใส่ในเล่ม ให้ใช้ไดอะแกรมชุด [`v2/`](v2/README.md)** — ทำใหม่ให้พอดีหน้า A4 แนวตั้ง ตัวอักษรเมื่อพิมพ์ 9–10.5 pt
> (ภาพ UML / ER / สถาปัตยกรรมในโฟลเดอร์ 02, 05, 06 ด้านล่างเป็นชุดแรก ตัวอักษรเล็กเกินเมื่อพิมพ์ เก็บไว้อ้างอิงเท่านั้น)

## ตารางเทียบหัวข้อการประเมิน 25%

| # | หัวข้อในแบบประเมิน | สถานะ | ไฟล์ |
|---|---|---|---|
| 1 | ศึกษาปัญหา และเก็บรวบรวมความต้องการ | ✅ เอกสารพร้อม · ⚠️ ต้องเก็บข้อมูลจริง | `01-requirements/requirements.md` (ปัญหา Actor FR/NFR ตาราง Traceability) · `01-requirements/interview-guide.md` (แนวสัมภาษณ์ + แบบสอบถาม) |
| 2 | วิเคราะห์ออกแบบ UML / Use Case | ✅ | `02-uml/` — Use Case 3 ภาพ, Activity 4, Sequence 4, Class 1 + `use-case-descriptions.md` |
| 3 | UI/UX ฝั่งผู้ใช้ทั่วไป (Responsive) | ✅ | `03-ui-user/` — mockup หน้าใหม่ 8 หน้า (เดสก์ท็อป + มือถือ) · `03-ui-user/existing/` ภาพหน้าที่พัฒนาแล้ว 8 หน้า |
| 4 | UI/UX ฝั่งผู้ดูแลระบบและคณะกรรมการ | ✅ | `04-ui-admin/` — 8 หน้า |
| 5 | โครงสร้างโปรเจกต์ Frontend | ✅ (มีอยู่แล้ว) | โฟลเดอร์แม่ `../` (repo นี้) (Next.js 16 + Tailwind CSS v4) · แผนโฟลเดอร์ใน `05-backend/backend-structure.md` หัวข้อ 2 |
| 6 | โครงสร้างโปรเจกต์ Backend | ✅ · ⚠️ ต้องตัดสินใจเรื่อง Express | `05-backend/` — Component + Deployment diagram, `backend-structure.md`, `api-spec.md` |
| 7 | ออกแบบโครงสร้างฐานข้อมูล | ✅ | `06-database/` — `er-diagram.png`, `data-dictionary.md`, `schema-v2.sql` (14 ตาราง), `migration-v1-to-v2.sql` |
| 8 | UI/UX หน้าต่างสนทนา (Chat Widget) | ✅ | `07-chat-widget/` — สถานะการใช้งาน 6 แบบ + บนหน้าเว็บจริง (เดสก์ท็อป / มือถือ) |
| 9–10 | เล่มบทที่ 1–2 | — | ไม่อยู่ในขอบเขตงานชุดนี้ |

## รายการภาพ

> ไดอะแกรมทุกภาพ (UML, ER, สถาปัตยกรรม) มี 2 แบบ
> - **PNG 300 dpi** อยู่ในโฟลเดอร์หลัก
> - **SVG** (ภาพเวกเตอร์ ขยายเท่าไรตัวหนังสือก็ไม่แตก) อยู่ในโฟลเดอร์ `svg/`
>
> ถ้าใส่ในเล่มด้วย Word แนะนำให้ใช้ SVG (Insert → Pictures) เพื่อให้ตัวหนังสือคมที่สุดตอนพิมพ์

### 02-uml
| ไฟล์ | เนื้อหา |
|---|---|
| `uc-01-alumni.png` | Use Case ฝั่งบุคคลทั่วไปและศิษย์เก่า (ขอบเขต 5.1) |
| `uc-02-admin.png` | Use Case ฝั่งคณะกรรมการและผู้ดูแลระบบ (ขอบเขต 5.2) |
| `uc-03-chatbot.png` | Use Case ระบบตอบกลับอัตโนมัติ (ขอบเขต 5.3) |
| `ad-01-register-verify.png` | Activity: สมัครสมาชิก → กรรมการยืนยันสถานะ |
| `ad-02-event-registration.png` | Activity: ลงทะเบียนกิจกรรม |
| `ad-03-chatbot.png` | Activity: แชตบอตตอบคำถาม (RAG + จำกัดขอบเขต) |
| `ad-04-directory-search.png` | Activity: ค้นหาทำเนียบศิษย์เก่า (ตรวจสิทธิ์ + ความเป็นส่วนตัว) |
| `sd-01-login.png` … `sd-04-verify-member.png` | Sequence: เข้าสู่ระบบ, แชตบอต, ลงทะเบียนกิจกรรม, ยืนยันสมาชิก |
| `cd-01-domain.png` | Class Diagram (Domain Model) |

### 03-ui-user (mockup หน้าใหม่ ทุกหน้ามี `-desktop.png` และ `-mobile.png`)
`user-02-register` สมัครสมาชิก (เพิ่มรุ่น ปีจบ PDPA) · `user-03-calendar` ปฏิทินกิจกรรม · `user-04-event-detail` รายละเอียดและลงทะเบียน ·
`user-05-gallery` คลังภาพ · `user-06-committee` คณะกรรมการ · `user-07-profile-privacy` โปรไฟล์และการเปิดเผยข้อมูล ·
`user-08-directory` ทำเนียบศิษย์เก่า · `user-09-jobs` ประกาศงาน

### 04-ui-admin
`admin-01-dashboard` สถิติ · `admin-02-verify-members` ยืนยันสมาชิก · `admin-03-members-registry` ทะเบียนและส่งออก Excel ·
`admin-04-event-registrations` รายชื่อผู้ลงทะเบียน · `admin-05-gallery` จัดการคลังภาพ · `admin-06-users-roles` ผู้ใช้และสิทธิ์ ·
`admin-07-chatbot-faq` ฐานความรู้และประวัติแชต · `admin-08-jobs` เพิ่มประกาศงาน

## ⚠️ สิ่งที่ต้องทำต่อเอง

1. **เก็บข้อมูลความต้องการจริง:** สัมภาษณ์กรรมการสมาคมและแจกแบบสอบถามตาม `interview-guide.md` แล้วกรอกผลในหัวข้อ 7 ของ `requirements.md`
2. **ตัดสินใจเรื่อง Backend:** โครงร่างข้อ 5.4.3 เขียนว่า "Node.js และ Express" แต่ระบบใช้ Route Handlers ของ Next.js (ยังเป็น Node.js และให้บริการ REST API ตามเดิม) ควรปรึกษาอาจารย์ที่ปรึกษาว่าจะแก้ข้อความในเล่ม หรือจะแยก Express ออกมา
3. **ภาพหน้าจริงใน `03-ui-user/existing/`:** ข้อมูลทดสอบในฐานข้อมูลตอนนี้มี **ชื่อและรูปนักฟุตบอลที่เป็นบุคคลจริง** อยู่ในส่วนศิษย์เก่าดีเด่น (ปรากฏใน `user-00-home-*` และ `user-13-notable-alumni-*`) **ห้ามใช้ภาพสองชุดนี้ในเล่ม** ให้ลบหรือแก้ข้อมูลในหน้าแอดมินก่อน แล้วถ่ายใหม่ด้วยคำสั่งในหัวข้อด้านล่าง
4. **ข้อมูลใน mockup เป็นข้อมูลสมมติ:** ชื่อคน ตัวเลขสถิติ และหน่วยงานทั้งหมด (มีคำว่า "ตัวอย่าง" หรือ "นามสมมติ" กำกับ) ใช้แสดงรูปแบบหน้าจอเท่านั้น

## การแก้ไขและสร้างภาพใหม่

ต้องมี Java (มีแล้ว), Node.js (มีแล้ว), Google Chrome (มีแล้ว) — เครื่องมืออื่นอยู่ใน `tools/` แล้ว

```bash
# UML / ER / สถาปัตยกรรม: แก้ไฟล์ .puml ใน */src แล้วรัน
bash design/tools/render-diagrams.sh

# Mockup: แก้ไฟล์ .html ใน 03-ui-user/src, 04-ui-admin/src, 07-chat-widget/src แล้วรัน
node design/tools/shoot.js                          # ทุกไฟล์
node design/tools/shoot.js design/04-ui-admin/src/admin-01-dashboard.html   # เฉพาะไฟล์

# ภาพหน้าจริง: เปิด XAMPP MySQL + npm run dev ก่อน แล้วรัน
node design/tools/shoot-live.js http://localhost:3000

# พจนานุกรมข้อมูล: export คอลัมน์จาก information_schema เป็น TSV แล้วรัน
python design/tools/gen-data-dictionary.py cols.tsv design/06-database/data-dictionary.md
```

**เครื่องมือ:** PlantUML 1.2025.4 + Graphviz 12.2.1 (portable) · playwright-core + Chrome · Tailwind CSS (CDN) · ฟอนต์ Sarabun / Leelawadee UI

## เครื่องมือที่ไม่ได้เก็บใน git
`tools/plantuml.jar`, `tools/graphviz/` (Graphviz 12.2.1 win64 แบบ portable แตกไว้ที่ `tools/graphviz/Graphviz-12.2.1-win64/`) และ `tools/node_modules/` ไม่ได้ commit เพราะไฟล์ใหญ่ — ถ้า clone ใหม่ให้ดาวน์โหลด plantuml.jar จาก https://plantuml.com/download, Graphviz จาก https://graphviz.org/download/ แล้วรัน `npm install` ในโฟลเดอร์ `tools/`
