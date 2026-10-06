import Link from "next/link";
import AdminTable from "@/components/admin/AdminTable";
import AutoSubmitSelect from "@/components/admin/AutoSubmitSelect";
import SavedBanner from "@/components/admin/SavedBanner";
import { query } from "@/lib/db";
import { DEPARTMENTS } from "@/lib/members";
import { deleteMemberAction } from "./actions";

export const metadata = { title: "สมาชิกศิษย์เก่า | แอดมิน" };

const dash = <span className="text-outline">—</span>;

const COLUMNS = [
  { key: "student_id", label: "รหัสนักศึกษา" },
  { key: "full_name", label: "ชื่อ-นามสกุล", render: (row) => <span className="font-bold">{row.full_name}</span> },
  { key: "department", label: "ภาควิชา", render: (row) => row.department || dash },
  {
    key: "contact",
    label: "ติดต่อ",
    render: (row) =>
      row.phone || row.email ? (
        <div className="space-y-0.5">
          {row.phone && <p>{row.phone}</p>}
          {row.email && <p className="text-on-surface-variant">{row.email}</p>}
        </div>
      ) : (
        dash
      ),
  },
  { key: "occupation", label: "อาชีพ", render: (row) => row.occupation || dash },
  { key: "workplace", label: "สถานที่ทำงาน", render: (row) => row.workplace || dash },
  {
    key: "created_at",
    label: "วันที่สมัคร",
    render: (row) =>
      new Date(row.created_at).toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "numeric" }),
  },
];

// หน้ารายชื่อสมาชิกศิษย์เก่าที่สมัครผ่าน /register — แอดมินดู/ค้นหา/กรองภาควิชา/ลบได้ (ไม่มีแก้ไข)
// ค้นหาด้วย ?q= (รหัสนักศึกษา/ชื่อ/สถานที่ทำงาน) และ ?department= ผ่านฟอร์ม GET ธรรมดา
// dropdown ภาควิชาส่งฟอร์มเองทันทีที่เลือก (AutoSubmitSelect) ส่วนช่องค้นหากด Enter หรือปุ่ม "ค้นหา"
export default async function AdminMembersPage({ searchParams }) {
  const { saved, q = "", department = "" } = await searchParams;
  const search = q.trim();

  const where = [];
  const params = [];
  if (search) {
    where.push("(student_id LIKE ? OR full_name LIKE ? OR workplace LIKE ?)");
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  if (department) {
    where.push("department = ?");
    params.push(department);
  }

  const [rows, [{ total }]] = await Promise.all([
    query(
      `SELECT id, student_id, full_name, department, phone, email, occupation, workplace, created_at
       FROM members ${where.length ? `WHERE ${where.join(" AND ")}` : ""}
       ORDER BY created_at DESC, id DESC`,
      params
    ),
    query("SELECT COUNT(*) AS total FROM members"),
  ]);
  const filtered = Boolean(search || department);

  return (
    <div>
      <SavedBanner status={saved} />
      <div className="flex justify-between items-end mb-6">
        <h1 className="font-heading text-2xl text-primary font-bold">สมาชิกศิษย์เก่า</h1>
        <p className="text-sm text-on-surface-variant">
          {filtered ? `พบ ${rows.length} จากทั้งหมด ${total} คน` : `ทั้งหมด ${total} คน`}
        </p>
      </div>

      <form method="GET" className="flex flex-wrap gap-3 mb-6">
        <input
          type="search"
          name="q"
          defaultValue={search}
          placeholder="ค้นหารหัสนักศึกษา / ชื่อ / สถานที่ทำงาน"
          className="flex-1 min-w-[16rem] border border-outline-variant rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {/* key ผูกกับค่าปัจจุบัน ให้ select รีเซ็ตตาม URL ทุกครั้งที่หน้าโหลดใหม่ (เช่น กด "ล้างตัวกรอง") */}
        <AutoSubmitSelect
          key={department}
          name="department"
          defaultValue={department}
          className="border border-outline-variant rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="">ทุกภาควิชา</option>
          {DEPARTMENTS.map((d) => (
            <option key={d.value} value={d.value}>
              {d.value}
            </option>
          ))}
        </AutoSubmitSelect>
        <button
          type="submit"
          className="bg-primary text-on-primary px-5 py-2 rounded-full text-sm font-bold hover:opacity-90"
        >
          ค้นหา
        </button>
        {filtered && (
          <Link href="/admin/members" className="self-center text-sm text-on-surface-variant hover:underline">
            ล้างตัวกรอง
          </Link>
        )}
      </form>

      <AdminTable
        columns={COLUMNS}
        rows={rows}
        entity="members"
        deleteAction={deleteMemberAction}
        editable={false}
        deleteConfirm="ยืนยันการลบบัญชีสมาชิกนี้? สมาชิกจะเข้าสู่ระบบไม่ได้อีก (ลบแล้วกู้คืนไม่ได้)"
        emptyText={filtered ? "ไม่พบสมาชิกที่ตรงกับการค้นหา" : "ยังไม่มีสมาชิกสมัครเข้ามา"}
      />
    </div>
  );
}
