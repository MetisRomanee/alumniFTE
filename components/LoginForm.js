"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { memberLoginAction } from "@/lib/member-actions";

const initialState = { error: null, values: {} };

// ฟอร์มหน้าเข้าสู่ระบบ (/login) — แยกจาก MemberForm เพราะหน้าตาเฉพาะ:
// ช่องกรอกมีไอคอนนำหน้า, ปุ่มแสดง/ซ่อนรหัสผ่าน, ลิงก์ลืมรหัสผ่าน และ checkbox จดจำการเข้าสู่ระบบ
// ส่งไป memberLoginAction ตัวเดิม (รองรับทั้งสมาชิกและแอดมินในช่องเดียวกัน)
// t = dict.auth จาก Server Component ฝั่ง page
export default function LoginForm({ t }) {
  const [state, formAction, pending] = useActionState(memberLoginAction, initialState);
  const [showPassword, setShowPassword] = useState(false);
  const values = state?.values ?? {};

  const boxClass =
    "flex items-center gap-2.5 h-[50px] px-3.5 border border-outline-variant rounded-xl bg-white text-on-surface-variant focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-colors";
  const inputClass = "flex-1 min-w-0 bg-transparent outline-none text-base text-on-surface";

  return (
    <form action={formAction} className="flex flex-col gap-[18px]">
      {state?.error && (
        <div role="alert" className="bg-error-container text-on-error-container text-sm px-4 py-3 rounded-lg">
          {state.error}
        </div>
      )}

      {/* รหัสนักศึกษา (หรือชื่อผู้ใช้แอดมิน) — ไม่ใส่ inputMode numeric เพราะแอดมินต้องพิมพ์ตัวอักษรได้ */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="student_id" className="text-sm font-bold text-on-surface">
          {t.loginId}
        </label>
        <div className={boxClass}>
          <span className="material-symbols-outlined text-xl" aria-hidden="true">person</span>
          <input
            id="student_id"
            name="student_id"
            type="text"
            required
            autoComplete="username"
            placeholder={t.studentIdPlaceholder}
            defaultValue={values.student_id ?? ""}
            className={inputClass}
          />
        </div>
      </div>

      {/* รหัสผ่าน + ปุ่มรูปตาสลับแสดง/ซ่อน */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-baseline justify-between">
          <label htmlFor="password" className="text-sm font-bold text-on-surface">
            {t.password}
          </label>
          {/* ยังไม่มีระบบรีเซ็ตรหัสผ่านเอง — ส่งไปหน้าติดต่อสมาคมให้แอดมินช่วยตั้งใหม่ */}
          <Link href="/contact" className="text-[13px] font-semibold text-primary hover:underline">
            {t.forgotPassword}
          </Link>
        </div>
        <div className={`${boxClass} pr-1`}>
          <span className="material-symbols-outlined text-xl" aria-hidden="true">lock</span>
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            required
            autoComplete="current-password"
            className={inputClass}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? t.hidePassword : t.showPassword}
            aria-pressed={showPassword}
            className="w-11 h-11 flex items-center justify-center rounded-lg text-on-surface-variant hover:text-primary"
          >
            <span className="material-symbols-outlined text-xl">
              {showPassword ? "visibility_off" : "visibility"}
            </span>
          </button>
        </div>
      </div>

      <label className="flex items-center gap-2.5 min-h-8 text-sm text-on-surface-variant cursor-pointer">
        <input type="checkbox" name="remember" defaultChecked className="w-[18px] h-[18px] accent-primary" />
        {t.rememberMe}
      </label>

      <button
        type="submit"
        disabled={pending}
        className="min-h-[52px] rounded-xl bg-primary text-on-primary text-base font-bold hover:bg-primary-container transition-colors disabled:opacity-60"
      >
        {pending ? t.pending : t.submitLogin}
      </button>
    </form>
  );
}
