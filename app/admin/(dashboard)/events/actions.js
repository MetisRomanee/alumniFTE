"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { createRecord, updateRecord, deleteRecord, getRecord } from "@/lib/admin/crud";
import { resolveImageUpdate, deleteUploadedImage } from "@/lib/uploads";

const TABLE = "events";

function parseEventForm(formData) {
  return {
    title: formData.get("title")?.toString() || "",
    description: formData.get("description")?.toString() || "",
    event_date: formData.get("event_date")?.toString() || null,
    event_time: formData.get("event_time")?.toString() || null,
    location: formData.get("location")?.toString() || null,
    sort_order: Number(formData.get("sort_order")) || 0,
  };
}

export async function createEventAction(prevState, formData) {
  await requireAdmin();

  try {
    const data = parseEventForm(formData);
    const imagePath = await resolveImageUpdate(formData, "image", "events", null);
    if (imagePath !== undefined) data.image_path = imagePath;
    await createRecord(TABLE, data);
  } catch (err) {
    return { error: err.message || "เกิดข้อผิดพลาด กรุณาลองใหม่" };
  }

  revalidatePath("/events");
  redirect("/admin/events?saved=created");
}

export async function updateEventAction(id, prevState, formData) {
  await requireAdmin();

  try {
    const existing = await getRecord(TABLE, id);
    const data = parseEventForm(formData);
    const imagePath = await resolveImageUpdate(formData, "image", "events", existing?.image_path);
    if (imagePath !== undefined) data.image_path = imagePath;
    await updateRecord(TABLE, id, data);
  } catch (err) {
    return { error: err.message || "เกิดข้อผิดพลาด กรุณาลองใหม่" };
  }

  revalidatePath("/events");
  redirect("/admin/events?saved=updated");
}

export async function deleteEventAction(id) {
  await requireAdmin();
  const existing = await getRecord(TABLE, id);
  await deleteRecord(TABLE, id);
  await deleteUploadedImage(existing?.image_path);
  revalidatePath("/events");
  redirect("/admin/events?saved=deleted");
}
