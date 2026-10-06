import Link from "next/link";
import { redirect } from "next/navigation";
import MemberForm from "@/components/MemberForm";
import { registerAction } from "@/lib/member-actions";
import { getMemberSession } from "@/lib/memberAuth";
import { DEPARTMENTS, OCCUPATIONS, optionLabel } from "@/lib/members";
import { getDictionary, getLocale } from "@/lib/i18n/locale";

export const metadata = { title: "สมัครสมาชิก | สมาคมศิษย์เก่า คอบ. มจพ." };

// หน้าสมัครสมาชิกศิษย์เก่า — จำเป็น: รหัสนักศึกษา, ชื่อ-นามสกุล, รหัสผ่าน (ดอกจันแดง)
// ภาควิชา/อาชีพเป็น dropdown จากรายการใน lib/members.js
export default async function RegisterPage() {
  if (await getMemberSession()) redirect("/");

  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  const t = dict.auth;
  const toOptions = (list) => list.map((o) => ({ value: o.value, label: optionLabel(o, locale) }));

  const fields = [
    { name: "student_id", label: t.studentId, required: true, inputMode: "numeric", hint: t.studentIdHint, autoComplete: "username" },
    { name: "full_name", label: t.fullName, required: true, autoComplete: "name" },
    { name: "department", label: t.department, type: "select", options: toOptions(DEPARTMENTS), full: true },
    { name: "phone", label: t.phone, type: "tel", autoComplete: "tel" },
    { name: "email", label: t.email, type: "email", autoComplete: "email" },
    { name: "occupation", label: t.occupation, type: "select", options: toOptions(OCCUPATIONS) },
    { name: "workplace", label: t.workplace, autoComplete: "organization" },
    { name: "password", label: t.password, type: "password", required: true, minLength: 8, hint: t.passwordHint, autoComplete: "new-password" },
    { name: "confirm_password", label: t.confirmPassword, type: "password", required: true, minLength: 8, autoComplete: "new-password" },
  ];

  return (
    <div className="py-section-padding px-gutter max-w-[760px] mx-auto">
      <div className="bg-white rounded-2xl border border-border-light p-6 md:p-10">
        <h1 className="font-heading text-3xl text-primary font-bold mb-2">{t.registerTitle}</h1>
        <p className="text-on-surface-variant mb-1">{t.registerSubtitle}</p>
        <p className="text-xs text-on-surface-variant mb-8">
          <span className="text-error">*</span> {t.requiredNote}
        </p>

        <MemberForm
          fields={fields}
          action={registerAction}
          submitLabel={t.submitRegister}
          pendingLabel={t.pending}
          selectPlaceholder={t.selectPlaceholder}
        />

        <p className="text-sm text-on-surface-variant text-center mt-6">
          {t.haveAccount}{" "}
          <Link href="/login" className="text-primary font-bold hover:underline">
            {t.goLogin}
          </Link>
        </p>
      </div>
    </div>
  );
}
