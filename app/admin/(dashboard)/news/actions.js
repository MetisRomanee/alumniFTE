"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { createRecord, updateRecord, deleteRecord, getRecord } from "@/lib/admin/crud";
import { resolveImageUpdate, deleteUploadedImage } from "@/lib/uploads";

const TABLE = "news";

function parseNewsForm(formData) {
  return {
    title: formData.get("title")?.toString() || "",
    excerpt: formData.get("excerpt")?.toString() || "",
    content: formData.get("content")?.toString() || null,
    category: formData.get("category")?.toString() || null,
    tag: formData.get("tag")?.toString() || null,
    published_date: formData.get("published_date")?.toString() || null,
    views: Number(formData.get("views")) || 0,
    featured: formData.get("featured") ? 1 : 0,
    sort_order: Number(formData.get("sort_order")) || 0,
  };
}

export async function createNewsAction(prevState, formData) {
  await requireAdmin();

  try {
    const data = parseNewsForm(formData);
    const imagePath = await resolveImageUpdate(formData, "image", "news", null);
    if (imagePath !== undefined) data.image_path = imagePath;
    await createRecord(TABLE, data);
  } catch (err) {
    return { error: err.message || "เกิดข้อผิดพลาด กรุณาลองใหม่" };
  }

  revalidatePath("/");
  revalidatePath("/news");
  redirect("/admin/news?saved=created");
}

export async function updateNewsAction(id, prevState, formData) {
  await requireAdmin();

  try {
    const existing = await getRecord(TABLE, id);
    const data = parseNewsForm(formData);
    const imagePath = await resolveImageUpdate(formData, "image", "news", existing?.image_path);
    if (imagePath !== undefined) data.image_path = imagePath;
    await updateRecord(TABLE, id, data);
  } catch (err) {
    return { error: err.message || "เกิดข้อผิดพลาด กรุณาลองใหม่" };
  }

  revalidatePath("/");
  revalidatePath("/news");
  redirect("/admin/news?saved=updated");
}

export async function deleteNewsAction(id) {
  await requireAdmin();
  const existing = await getRecord(TABLE, id);
  await deleteRecord(TABLE, id);
  await deleteUploadedImage(existing?.image_path);
  revalidatePath("/");
  revalidatePath("/news");
  redirect("/admin/news?saved=deleted");
}
