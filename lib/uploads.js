import fs from "fs/promises";
import path from "path";
import crypto from "crypto";

const ALLOWED_EXTENSIONS = new Set(["png", "jpg", "jpeg", "webp"]);
const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

// บันทึกไฟล์รูปที่อัปโหลดจากฟอร์มแอดมิน คืนค่า path สาธารณะไว้เก็บลง image_path
// ไม่เชื่อชื่อไฟล์จาก client เลย ใช้แค่ต่อท้ายนามสกุลหลังตรวจสอบ allowlist แล้วเท่านั้น เพื่อกัน path traversal
export async function saveUploadedImage(file, category) {
  if (!file || typeof file !== "object" || file.size === 0) {
    return null;
  }

  if (file.size > MAX_SIZE_BYTES) {
    throw new Error("ไฟล์รูปมีขนาดใหญ่เกิน 5MB");
  }

  const originalExt = path.extname(file.name || "").slice(1).toLowerCase();
  if (!ALLOWED_EXTENSIONS.has(originalExt)) {
    throw new Error("รองรับเฉพาะไฟล์ .png, .jpg, .jpeg, .webp เท่านั้น");
  }

  const fileName = `${crypto.randomUUID()}.${originalExt}`;
  const uploadDir = path.join(process.cwd(), "public", "uploads", category);
  await fs.mkdir(uploadDir, { recursive: true });

  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(uploadDir, fileName), buffer);

  return `/uploads/${category}/${fileName}`;
}

// ลบไฟล์รูปเก่าออกจากดิสก์ตอนแอดมินเปลี่ยน/ลบรูป กันไฟล์ค้างสะสมใน public/uploads
// จำกัดให้ลบได้เฉพาะใต้ /uploads/ เท่านั้น (path มาจากค่าที่ saveUploadedImage สร้างไว้เองเสมอ) กันลบผิดโฟลเดอร์
export async function deleteUploadedImage(publicPath) {
  if (!publicPath || !publicPath.startsWith("/uploads/")) return;
  const filePath = path.join(process.cwd(), "public", publicPath);
  try {
    await fs.unlink(filePath);
  } catch {
    // ไฟล์อาจถูกลบไปแล้วหรือไม่มีอยู่จริง ไม่เป็นไร
  }
}

// รวม logic ของช่องรูปภาพในฟอร์มแอดมิน: มีไฟล์ใหม่ -> ใช้ไฟล์ใหม่, กด "ลบรูปนี้" ไว้ไม่มีไฟล์ใหม่ -> ล้างรูป,
// ไม่แตะอะไรเลย -> คืนค่า undefined (ไม่ต้องอัปเดตคอลัมน์ image_path) — และลบไฟล์รูปเก่าทิ้งเมื่อถูกแทนที่/ลบ
export async function resolveImageUpdate(formData, fieldName, category, existingPath) {
  const newPath = await saveUploadedImage(formData.get(fieldName), category);
  if (newPath) {
    if (existingPath) await deleteUploadedImage(existingPath);
    return newPath;
  }

  const removed = formData.get(`remove_${fieldName}`) === "1";
  if (removed) {
    if (existingPath) await deleteUploadedImage(existingPath);
    return null;
  }

  return undefined;
}
