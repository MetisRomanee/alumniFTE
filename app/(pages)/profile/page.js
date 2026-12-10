import { redirect } from "next/navigation";
import MemberForm from "@/components/MemberForm";
import { updateProfileAction } from "@/lib/member-actions";
import { getMemberSession } from "@/lib/memberAuth";
import { query } from "@/lib/db";
import { DEPARTMENTS, OCCUPATIONS, optionLabel } from "@/lib/members";
import { getDictionary, getLocale } from "@/lib/i18n/locale";

export const metadata = { title: "แก้ไขข้อมูลส่วนตัว | สมาคมศิษย์เก่า คอบ. มจพ." };

// หน้าแก้ไขข้อมูลส่วนตัวของสมาชิก — เข้าจากเมนูแฮมเบอร์เกอร์ (หรือกดชื่อบน Navbar ที่จอกว้าง)
// ต้องล็อกอินเป็นสมาชิกก่อน ไม่งั้นส่งไปหน้า /login; ฟอร์มเติมข้อมูลเดิมจากตาราง members ไว้ให้
// รหัสนักศึกษาโชว์อย่างเดียว (แก้ไม่ได้) ส่วนเปลี่ยนรหัสผ่านเป็นส่วนเสริม เว้นว่างได้
export default async function ProfilePage() {
  const session = await getMemberSession();
  if (!session) redirect("/login");

  const [dict, locale, rows] = await Promise.all([
    getDictionary(),
    getLocale(),
    query(
      "SELECT student_id, full_name, department, phone, email, occupation, workplace FROM members WHERE id = ?",
      [session.id]
    ),
  ]);
  const member = rows[0];
  if (!member) redirect("/login");

  const t = dict.auth;
  const toOptions = (list) => list.map((o) => ({ value: o.value, label: optionLabel(o, locale) }));

  const fields = [
    { name: "full_name", label: t.fullName, required: true, autoComplete: "name" },
    { name: "department", label: t.department, type: "select", options: toOptions(DEPARTMENTS) },
    { name: "phone", label: t.phone, type: "tel", autoComplete: "tel" },
    { name: "email", label: t.email, type: "email", autoComplete: "email" },
    { name: "occupation", label: t.occupation, type: "select", options: toOptions(OCCUPATIONS) },
    { name: "workplace", label: t.workplace, autoComplete: "organization" },
    { name: "password_heading", label: t.changePasswordTitle, type: "heading", hint: t.changePasswordHint },
    { name: "current_password", label: t.currentPassword, type: "password", autoComplete: "current-password", full: true },
    { name: "new_password", label: t.newPassword, type: "password", minLength: 8, hint: t.passwordHint, autoComplete: "new-password" },
    { name: "confirm_password", label: t.confirmNewPassword, type: "password", minLength: 8, autoComplete: "new-password" },
  ];

  // ค่า NULL จาก DB ต้องเป็นสตริงว่าง ไม่งั้น input จะเตือนเรื่อง controlled/uncontrolled
  const initialValues = Object.fromEntries(Object.entries(member).map(([k, v]) => [k, v ?? ""]));

  return (
    <div className="py-section-padding px-gutter max-w-[760px] mx-auto">
      <div className="bg-white rounded-2xl border border-border-light p-6 md:p-10">
        <h1 className="font-heading text-3xl text-primary font-bold mb-2">{t.profileTitle}</h1>
        <p className="text-on-surface-variant mb-1">{t.profileSubtitle}</p>
        <p className="text-xs text-on-surface-variant mb-6">
          <span className="text-error">*</span> {t.requiredNote}
        </p>

        {/* รหัสนักศึกษา — โชว์อย่างเดียว */}
        <div className="mb-6 bg-surface-subtle rounded-lg px-4 py-3">
          <p className="text-xs text-on-surface-variant">{t.studentId}</p>
          <p className="font-bold text-on-surface">{member.student_id}</p>
        </div>

        <MemberForm
          fields={fields}
          action={updateProfileAction}
          initialValues={initialValues}
          submitLabel={t.submitProfile}
          pendingLabel={t.pending}
          selectPlaceholder={t.selectPlaceholder}
        />
      </div>
    </div>
  );
}
