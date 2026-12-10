import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { query } from "@/lib/db";

// session ของสมาชิกศิษย์เก่า — แยกคุกกี้ (member_session) จากแอดมิน (admin_session ใน lib/auth.js)
// ใช้ key ที่ต่อท้าย ":member" จาก SESSION_SECRET เดิม ไม่ใช้ key เดียวกับแอดมินตรง ๆ
// เพราะถ้า key เดียวกัน สมาชิกเอา token ของตัวเองไปใส่ในคุกกี้ admin_session เองแล้วจะผ่าน jwtVerify เข้า /admin ได้
const COOKIE_NAME = "member_session";
const SESSION_DURATION_MS = 30 * 24 * 60 * 60 * 1000; // 30 วัน
const SHORT_SESSION_MS = 24 * 60 * 60 * 1000; // ไม่ติ๊ก "จดจำ" — token อยู่ได้ไม่เกิน 1 วัน

function getSecretKey() {
  return new TextEncoder().encode(`${process.env.SESSION_SECRET}:member`);
}

// remember = true (ค่าเริ่มต้น): คุกกี้อยู่ 30 วัน
// remember = false: เป็น session cookie (ปิดเบราว์เซอร์แล้วหลุด) และ token หมดอายุใน 1 วันอยู่ดี
export async function createMemberSession(member, { remember = true } = {}) {
  const expiresAt = new Date(Date.now() + (remember ? SESSION_DURATION_MS : SHORT_SESSION_MS));
  const token = await new SignJWT({ id: member.id, name: member.full_name })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(expiresAt)
    .sign(getSecretKey());

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    ...(remember ? { expires: expiresAt } : {}),
    path: "/",
  });
}

export async function destroyMemberSession() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

// คืน { id, name } ของสมาชิกที่ล็อกอินอยู่ หรือ null — ใช้ใน layout เพื่อโชว์ชื่อบน Navbar
// เช็คกับตาราง members ทุกครั้ง (ไม่เชื่อ token อย่างเดียว) เพื่อให้สมาชิกที่แอดมินลบไปแล้ว
// หลุดออกจากระบบทันทีในการโหลดหน้าครั้งถัดไป แทนที่จะค้างอยู่จน token หมดอายุ (30 วัน)
export async function getMemberSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    const rows = await query("SELECT id, full_name FROM members WHERE id = ?", [payload.id]);
    return rows[0] ? { id: rows[0].id, name: rows[0].full_name } : null;
  } catch {
    return null;
  }
}
