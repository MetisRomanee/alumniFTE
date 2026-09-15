"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { createRecord, updateRecord, deleteRecord, getRecord } from "@/lib/admin/crud";
import { resolveImageUpdate, deleteUploadedImage } from "@/lib/uploads";

const TABLE = "contents";

// หน้าสาธารณะที่แสดงเนื้อหาแต่ละประเภท — ใช้ตอน revalidate หลังเพิ่ม/แก้/ลบ
const PUBLIC_PATH_BY_TYPE = {
  news: "/news",
  event: "/news",
  scholarship: "/scholarships",
};

function parseContentForm(formData) {
  const type = formData.get("type")?.toString() || "news";
  return {
    type,
    title: formData.get("title")?.toString() || "",
    excerpt: formData.get("excerpt")?.toString() || "",
    content: type === "news" ? formData.get("content")?.toString() || null : null,
    category: type === "news" ? formData.get("category")?.toString() || null : null,
    tag: type === "news" ? formData.get("tag")?.toString() || null : null,
    featured: type === "news" && formData.get("featured") ? 1 : 0,
    views: type === "news" ? Number(formData.get("views")) || 0 : 0,
    item_date: formData.get("item_date")?.toString() || null,
    event_time: type === "event" ? formData.get("event_time")?.toString() || null : null,
    location: type === "event" ? formData.get("location")?.toString() || null : null,
    amount: type === "scholarship" ? formData.get("amount")?.toString() || null : null,
    application_url:
      type === "scholarship" ? formData.get("application_url")?.toString() || null : null,
    sort_order: Number(formData.get("sort_order")) || 0,
  };
}

function revalidateForType(type) {
  revalidatePath("/");
  revalidatePath(PUBLIC_PATH_BY_TYPE[type] || "/news");
}

export async function createContentAction(prevState, formData) {
  await requireAdmin();

  let data;
  try {
    data = parseContentForm(formData);
    if ((data.type === "news" || data.type === "event") && !data.item_date) {
      return { error: "กรุณาระบุวันที่" };
    }
    const imagePath = await resolveImageUpdate(formData, "image", "content", null);
    if (imagePath !== undefined) data.image_path = imagePath;
    await createRecord(TABLE, data);
  } catch (err) {
    return { error: err.message || "เกิดข้อผิดพลาด กรุณาลองใหม่" };
  }

  revalidateForType(data.type);
  redirect(`/admin/content?type=${data.type}&saved=created`);
}

export async function updateContentAction(id, prevState, formData) {
  await requireAdmin();

  let data;
  try {
    const existing = await getRecord(TABLE, id);
    data = parseContentForm(formData);
    if ((data.type === "news" || data.type === "event") && !data.item_date) {
      return { error: "กรุณาระบุวันที่" };
    }
    const imagePath = await resolveImageUpdate(formData, "image", "content", existing?.image_path);
    if (imagePath !== undefined) data.image_path = imagePath;
    await updateRecord(TABLE, id, data);
  } catch (err) {
    return { error: err.message || "เกิดข้อผิดพลาด กรุณาลองใหม่" };
  }

  revalidateForType(data.type);
  redirect(`/admin/content?type=${data.type}&saved=updated`);
}

export async function deleteContentAction(id) {
  await requireAdmin();
  const existing = await getRecord(TABLE, id);
  await deleteRecord(TABLE, id);
  await deleteUploadedImage(existing?.image_path);
  revalidateForType(existing?.type);
  redirect(`/admin/content?type=${existing?.type}&saved=deleted`);
}
