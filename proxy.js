import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

const COOKIE_NAME = "admin_session";

async function hasValidSession(request) {
  const token = request.cookies.get(COOKIE_NAME)?.value;
  if (!token) return false;
  try {
    await jwtVerify(token, new TextEncoder().encode(process.env.SESSION_SECRET));
    return true;
  } catch {
    return false;
  }
}

// แอดมินเข้าสู่ระบบผ่านหน้า /login เดียวกับสมาชิกศิษย์เก่า (ดู memberLoginAction ใน lib/member-actions.js)
// /admin/login เดิมจึงเหลือแค่ redirect ต่อ เผื่อมีคนบุ๊กมาร์กไว้
export default async function proxy(request) {
  const { pathname } = request.nextUrl;
  const authed = await hasValidSession(request);

  if (pathname === "/admin/login") {
    return NextResponse.redirect(new URL(authed ? "/admin" : "/login", request.url));
  }

  if (!authed) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/admin/:path*",
};
