"use server";

import { redirect } from "next/navigation";
import { query } from "@/lib/db";
import { hashPassword, verifyPassword, createSession } from "@/lib/auth";
import { createMemberSession, destroyMemberSession } from "@/lib/memberAuth";
import { getDictionary } from "@/lib/i18n/locale";
import { DEPARTMENTS, OCCUPATIONS } from "@/lib/members";

// Server Actions ของระบบสมาชิกศิษย์เก่า (สมัคร / เข้าสู่ระบบ / ออกจากระบบ)
// ใช้กับ useActionState — ถ้า error จะคืน { error, values } กลับไปให้ฟอร์มเติมค่าที่ผู้ใช้กรอกไว้คืน
// (React 19 รีเซ็ตฟอร์มหลัง action จบ) โดยไม่ส่งรหัสผ่านกลับไปด้วย

function text(formData, name) {
  return formData.get(name)?.toString().trim() || "";
}

// รหัสนักศึกษา: ยอมให้พิมพ์มีขีด/ช่องว่างคั่น แต่เก็บเฉพาะตัวเลข
function normalizeStudentId(raw) {
  return raw.replace(/[\s-]/g, "");
}

export async function registerAction(prevState, formData) {
  const t = (await getDictionary()).auth.errors;
  const values = {
    student_id: normalizeStudentId(text(formData, "student_id")),
    full_name: text(formData, "full_name"),
    department: text(formData, "department"),
    phone: text(formData, "phone"),
    email: text(formData, "email"),
    occupation: text(formData, "occupation"),
    workplace: text(formData, "workplace"),
  };
  const password = formData.get("password")?.toString() || "";
  const confirmPassword = formData.get("confirm_password")?.toString() || "";
  const fail = (error) => ({ error, values });

  if (!values.student_id || !values.full_name || !password) return fail(t.required);
  if (!/^\d{5,20}$/.test(values.student_id)) return fail(t.studentIdFormat);
  if (values.full_name.length > 200 || values.workplace.length > 255) return fail(t.tooLong);
  if (values.department && !DEPARTMENTS.some((d) => d.value === values.department)) {
    return fail(t.invalidOption);
  }
  if (values.occupation && !OCCUPATIONS.some((o) => o.value === values.occupation)) {
    return fail(t.invalidOption);
  }
  if (values.phone && !/^[0-9+\-\s]{9,20}$/.test(values.phone)) return fail(t.phoneFormat);
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) return fail(t.emailFormat);
  if (password.length < 8) return fail(t.passwordLength);
  if (password !== confirmPassword) return fail(t.passwordMismatch);

  const existing = await query("SELECT id FROM members WHERE student_id = ?", [values.student_id]);
  if (existing.length > 0) return fail(t.duplicate);

  const result = await query(
    `INSERT INTO members
       (student_id, full_name, department, phone, email, occupation, workplace, password_hash)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      values.student_id,
      values.full_name,
      values.department || null,
      values.phone || null,
      values.email || null,
      values.occupation || null,
      values.workplace || null,
      await hashPassword(password),
    ]
  );

  // สมัครเสร็จเข้าสู่ระบบให้ทันที ไม่ต้องไปกรอกซ้ำที่หน้า login
  await createMemberSession({ id: result.insertId, full_name: values.full_name });
  redirect("/");
}

// หน้า /login ใช้ร่วมกันทั้งสมาชิกและแอดมิน: ช่องเดียวกันรับได้ทั้งรหัสนักศึกษาและชื่อผู้ใช้แอดมิน
// เช็ค admin_users ก่อน — ถ้าชื่อผู้ใช้+รหัสผ่านตรงกับแอดมิน สร้าง admin_session แล้วไป /admin
// ไม่งั้นค่อยเช็คเป็นสมาชิกศิษย์เก่า; ข้อความ error เหมือนกันทุกกรณีเพื่อไม่บอกใบ้ว่าบัญชีไหนมีอยู่จริง
export async function memberLoginAction(prevState, formData) {
  const t = (await getDictionary()).auth.errors;
  const identifier = text(formData, "student_id");
  const studentId = normalizeStudentId(identifier);
  const password = formData.get("password")?.toString() || "";
  const values = { student_id: identifier };

  if (!identifier || !password) return { error: t.invalidLogin, values };

  const admins = await query("SELECT * FROM admin_users WHERE username = ?", [identifier]);
  if (admins[0] && (await verifyPassword(password, admins[0].password_hash))) {
    await createSession({ username: admins[0].username });
    redirect("/admin");
  }

  const rows = await query("SELECT * FROM members WHERE student_id = ?", [studentId]);
  const member = rows[0];
  if (!member || !(await verifyPassword(password, member.password_hash))) {
    return { error: t.invalidLogin, values };
  }

  await createMemberSession(member);
  redirect("/");
}

export async function memberLogoutAction() {
  await destroyMemberSession();
  redirect("/");
}
