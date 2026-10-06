"use client";

// <select> ที่ส่งฟอร์มตัวเองทันทีเมื่อเปลี่ยนค่า — ใช้กับฟอร์มกรองแบบ GET (เช่น กรองภาควิชาในหน้าสมาชิก)
// ผู้ใช้เลือกแล้วเห็นผลเลยโดยไม่ต้องกดปุ่ม "ค้นหา" อีกที (ค่าช่องค้นหาอื่นในฟอร์มเดียวกันถูกส่งไปด้วย)
export default function AutoSubmitSelect({ children, ...props }) {
  return (
    <select {...props} onChange={(e) => e.currentTarget.form?.requestSubmit()}>
      {children}
    </select>
  );
}
