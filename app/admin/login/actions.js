"use server";

import { redirect } from "next/navigation";
import { query } from "@/lib/db";
import { verifyPassword, createSession } from "@/lib/auth";

const GENERIC_ERROR = "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง";

export async function loginAction(prevState, formData) {
  const username = formData.get("username")?.toString().trim();
  const password = formData.get("password")?.toString() || "";

  if (!username || !password) {
    return { error: GENERIC_ERROR };
  }

  const rows = await query("SELECT * FROM admin_users WHERE username = ?", [
    username,
  ]);
  const user = rows[0];

  if (!user || !(await verifyPassword(password, user.password_hash))) {
    return { error: GENERIC_ERROR };
  }

  await createSession({ username: user.username });
  redirect("/admin");
}
