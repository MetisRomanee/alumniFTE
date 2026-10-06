"use client";

// ปุ่มลบพร้อม confirm ก่อนส่งฟอร์มจริง กันคลิกพลาด
export default function DeleteButton({ label }) {
  return (
    <button
      type="submit"
      onClick={(e) => {
        if (!confirm(label || "ยืนยันการลบรายการนี้?")) e.preventDefault();
      }}
      className="text-error hover:underline text-xs font-bold"
    >
      ลบ
    </button>
  );
}
