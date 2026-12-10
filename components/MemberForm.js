"use client";

import { useActionState } from "react";

// ฟอร์มของระบบสมาชิกศิษย์เก่า (สมัครสมาชิก / เข้าสู่ระบบ) — render ฟิลด์จาก config เหมือน AdminForm
// แต่หน้าตาเข้ากับหน้าเว็บสาธารณะ และรองรับ 2 คอลัมน์บนจอกว้าง (field.full = กินเต็มแถว)
// ฟิลด์ที่ required จะมีดอกจันสีแดงต่อท้าย label
// ค่าเริ่มต้นของแต่ละช่องมาจาก state.values ที่ Server Action คืนกลับมาตอน error
// เพราะ React 19 รีเซ็ตฟอร์มทุกครั้งหลัง action จบ — ถ้าไม่ทำแบบนี้ผู้ใช้ต้องกรอกใหม่หมด
// initialValues = ค่าเริ่มต้นก่อนกดส่งครั้งแรก (หน้าแก้ไขข้อมูลส่วนตัวใช้เติมข้อมูลเดิมของสมาชิก)
// field.type === "heading" = หัวข้อคั่นกลางฟอร์ม (ไม่ใช่ช่องกรอก), state.success = ข้อความบันทึกสำเร็จ
export default function MemberForm({ fields, action, submitLabel, pendingLabel, selectPlaceholder, initialValues = {} }) {
  const [state, formAction, pending] = useActionState(action, { error: null, values: initialValues });
  const values = state?.values ?? {};

  const inputClass =
    "w-full border border-outline-variant rounded-lg px-3 py-2.5 text-sm text-on-surface bg-white focus:outline-none focus:ring-2 focus:ring-primary";

  return (
    <form action={formAction} className="space-y-5">
      {state?.error && (
        <div role="alert" className="bg-error-container text-on-error-container text-sm px-4 py-3 rounded-lg">
          {state.error}
        </div>
      )}
      {state?.success && (
        <div role="status" className="bg-primary-container/40 text-primary text-sm px-4 py-3 rounded-lg">
          {state.success}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-5">
        {fields.map((field) =>
          field.type === "heading" ? (
            <div key={field.name} className="md:col-span-2 border-t border-border-light pt-5">
              <h2 className="font-heading text-lg font-bold text-primary">{field.label}</h2>
              {field.hint && <p className="text-xs text-on-surface-variant mt-1">{field.hint}</p>}
            </div>
          ) : (
          <div key={field.name} className={field.full ? "md:col-span-2" : undefined}>
            <label htmlFor={field.name} className="block text-sm font-bold text-on-surface mb-1.5">
              {field.label}
              {field.required && <span className="text-error"> *</span>}
            </label>

            {field.type === "select" ? (
              <select
                id={field.name}
                name={field.name}
                required={field.required}
                defaultValue={values[field.name] ?? ""}
                className={inputClass}
              >
                <option value="">{selectPlaceholder}</option>
                {field.options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id={field.name}
                name={field.name}
                type={field.type || "text"}
                required={field.required}
                minLength={field.minLength}
                inputMode={field.inputMode}
                autoComplete={field.autoComplete}
                placeholder={field.placeholder}
                // ไม่เติมรหัสผ่านคืนให้ — Server Action ไม่ส่งกลับมาอยู่แล้ว
                defaultValue={field.type === "password" ? undefined : values[field.name] ?? ""}
                className={inputClass}
              />
            )}
            {field.hint && <p className="text-xs text-on-surface-variant mt-1">{field.hint}</p>}
          </div>
          )
        )}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full bg-primary text-on-primary px-6 py-3 rounded-lg text-sm font-bold hover:bg-primary-container transition-colors disabled:opacity-60"
      >
        {pending ? pendingLabel : submitLabel}
      </button>
    </form>
  );
}
