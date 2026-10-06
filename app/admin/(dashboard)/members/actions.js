"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { deleteRecord } from "@/lib/admin/crud";

// ลบบัญชีสมาชิกศิษย์เก่า — ถ้าสมาชิกคนนั้นล็อกอินค้างอยู่ getMemberSession() จะหา id ใน DB ไม่เจอ
// แล้วถือว่าออกจากระบบไปเองในการโหลดหน้าครั้งถัดไป (ดู lib/memberAuth.js)
export async function deleteMemberAction(id) {
  await requireAdmin();
  await deleteRecord("members", id);
  redirect("/admin/members?saved=deleted");
}
