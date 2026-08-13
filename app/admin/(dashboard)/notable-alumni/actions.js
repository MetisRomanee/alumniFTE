"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { createRecord, updateRecord, deleteRecord, getRecord } from "@/lib/admin/crud";
import { resolveImageUpdate, deleteUploadedImage } from "@/lib/uploads";

const TABLE = "notable_alumni";

function parseAlumniForm(formData) {
  return {
    name: formData.get("name")?.toString() || "",
    role: formData.get("role")?.toString() || "",
    description: formData.get("description")?.toString() || "",
    graduation_year: formData.get("graduation_year")?.toString() || null,
    sort_order: Number(formData.get("sort_order")) || 0,
  };
}

export async function createAlumniAction(prevState, formData) {
  await requireAdmin();

  try {
    const data = parseAlumniForm(formData);
    const imagePath = await resolveImageUpdate(formData, "image", "alumni", null);
    if (imagePath !== undefined) data.image_path = imagePath;
    await createRecord(TABLE, data);
  } catch (err) {
    return { error: err.message || "เกิดข้อผิดพลาด กรุณาลองใหม่" };
  }

  revalidatePath("/");
  revalidatePath("/notable-alumni");
  redirect("/admin/notable-alumni?saved=created");
}

export async function updateAlumniAction(id, prevState, formData) {
  await requireAdmin();

  try {
    const existing = await getRecord(TABLE, id);
    const data = parseAlumniForm(formData);
    const imagePath = await resolveImageUpdate(formData, "image", "alumni", existing?.image_path);
    if (imagePath !== undefined) data.image_path = imagePath;
    await updateRecord(TABLE, id, data);
  } catch (err) {
    return { error: err.message || "เกิดข้อผิดพลาด กรุณาลองใหม่" };
  }

  revalidatePath("/");
  revalidatePath("/notable-alumni");
  redirect("/admin/notable-alumni?saved=updated");
}

export async function deleteAlumniAction(id) {
  await requireAdmin();
  const existing = await getRecord(TABLE, id);
  await deleteRecord(TABLE, id);
  await deleteUploadedImage(existing?.image_path);
  revalidatePath("/");
  revalidatePath("/notable-alumni");
  redirect("/admin/notable-alumni?saved=deleted");
}
