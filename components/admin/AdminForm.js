"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import ImageField from "@/components/admin/ImageField";

const initialState = { error: null };

// ฟอร์มแอดมินแบบ generic — รับ config ของฟิลด์มาแล้ว render อัตโนมัติ
// ใช้กับทั้งฟอร์ม create/edit ของ entity ทั่วไป และฟอร์มแก้ไข record เดี่ยว (about/contact)
//
// ใช้ useActionState แทน action ตรงๆ เพื่อไม่ให้ redirect เวลา error — ถ้า Server Action
// คืน { error } (ไม่ redirect) ฟอร์มจะ re-render อยู่หน้าเดิมโดยไม่โหลดหน้าใหม่ ข้อมูลที่แอดมินพิมพ์ไว้
// ในช่อง input ที่เป็น uncontrolled (defaultValue) จึงไม่หายไปไหน
//
// field.typeFilter (array ของค่า) — ถ้ามี ฟิลด์นั้นจะโชว์เฉพาะตอนค่าของฟิลด์ name="type" (ถ้ามี)
// ตรงกับรายการนี้เท่านั้น ใช้กับฟอร์มเนื้อหารวม (ข่าว/กิจกรรม/ทุน) ที่ผู้ใช้เลือกประเภทแล้วเห็นเฉพาะฟิลด์ที่เกี่ยวข้อง
// field.requiredForTypes — ถ้ามี ฟิลด์นั้นจะเป็น required (บังคับกรอกฝั่ง browser) เฉพาะตอน type ตรงกับรายการนี้
// field.labelByType — ถ้ามี ใช้ label ที่ตรงกับ type ปัจจุบันแทน field.label เฉย ๆ (เช่น "วันที่" ที่ความหมายต่างกันตามประเภท)
export default function AdminForm({
  fields,
  action,
  values = {},
  submitLabel = "บันทึก",
  cancelHref = "/admin",
}) {
  const [state, formAction, pending] = useActionState(action, initialState);
  const typeField = fields.find((f) => f.name === "type");
  const [selectedType, setSelectedType] = useState(
    values.type ?? typeField?.options?.[0]?.value
  );
  const visibleFields = fields.filter(
    (f) => !f.typeFilter || f.typeFilter.includes(selectedType)
  );

  return (
    <form
      action={formAction}
      encType="multipart/form-data"
      className="max-w-2xl bg-white border border-border-light rounded-2xl p-6 space-y-5"
    >
      {state?.error && (
        <div className="bg-error-container text-on-error-container text-sm px-4 py-3 rounded-lg">
          {state.error}
        </div>
      )}

      {visibleFields.map((field) => {
        const label = field.labelByType?.[selectedType] ?? field.label;
        const required = field.requiredForTypes
          ? field.requiredForTypes.includes(selectedType)
          : field.required;

        return (
        <div key={field.name}>
          <label
            htmlFor={field.name}
            className="block text-sm font-bold text-on-surface mb-1.5"
          >
            {label}
            {required && <span className="text-error"> *</span>}
          </label>

          {field.type === "select" ? (
            <select
              id={field.name}
              name={field.name}
              required={required}
              defaultValue={values[field.name] ?? field.options?.[0]?.value}
              onChange={field.name === "type" ? (e) => setSelectedType(e.target.value) : undefined}
              className="w-full border border-outline-variant rounded-lg px-3 py-2 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary bg-white"
            >
              {field.options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          ) : field.type === "textarea" ? (
            <textarea
              id={field.name}
              name={field.name}
              required={required}
              rows={field.rows || 4}
              defaultValue={values[field.name] ?? ""}
              className="w-full border border-outline-variant rounded-lg px-3 py-2 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
            />
          ) : field.type === "checkbox" ? (
            <input
              id={field.name}
              name={field.name}
              type="checkbox"
              defaultChecked={Boolean(values[field.name])}
              className="w-5 h-5 accent-primary"
            />
          ) : field.type === "file" ? (
            <ImageField name={field.name} existingImage={values[field.name]} />
          ) : (
            <input
              id={field.name}
              name={field.name}
              type={field.type || "text"}
              required={required}
              defaultValue={values[field.name] ?? ""}
              className="w-full border border-outline-variant rounded-lg px-3 py-2 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
            />
          )}
        </div>
        );
      })}

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={pending}
          className="bg-primary text-on-primary px-6 py-2.5 rounded-full text-sm font-bold hover:opacity-90 transition-opacity disabled:opacity-60"
        >
          {pending ? "กำลังบันทึก..." : submitLabel}
        </button>
        <Link
          href={cancelHref}
          className="text-sm text-on-surface-variant hover:underline"
        >
          ยกเลิก
        </Link>
      </div>
    </form>
  );
}
