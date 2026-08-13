"use client";

import { useRef, useState } from "react";

// ช่องอัปโหลดรูปพร้อมพรีวิวทันทีที่เลือกไฟล์ + ปุ่ม "ลบรูปนี้" ไว้ล้างรูปเดิมออกเวลาใส่ผิด
// ถ้าใส่รูปผิด: กด "ลบรูปนี้" แล้วเลือกไฟล์ใหม่ได้เลย หรือจะลบทิ้งเฉย ๆ แล้วบันทึกก็ได้ (ไม่มีรูป)
export default function ImageField({ name, existingImage }) {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState(existingImage || null);
  const [removed, setRemoved] = useState(false);

  function handleChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setRemoved(false);
    setPreview(URL.createObjectURL(file));
  }

  function handleRemove() {
    if (inputRef.current) inputRef.current.value = "";
    setPreview(null);
    setRemoved(true);
  }

  return (
    <div>
      {preview ? (
        <div className="flex items-center gap-3 mb-2">
          <img
            src={preview}
            alt=""
            className="w-24 h-24 object-cover rounded-lg border border-border-light"
          />
          <button
            type="button"
            onClick={handleRemove}
            className="text-xs text-error hover:underline font-bold"
          >
            ลบรูปนี้
          </button>
        </div>
      ) : (
        removed && (
          <p className="text-xs text-outline mb-2">ไม่มีรูปภาพแล้ว — เลือกไฟล์ใหม่ได้ด้านล่าง</p>
        )
      )}
      {removed && <input type="hidden" name={`remove_${name}`} value="1" />}
      <input
        ref={inputRef}
        id={name}
        name={name}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={handleChange}
        className="w-full text-sm"
      />
    </div>
  );
}
