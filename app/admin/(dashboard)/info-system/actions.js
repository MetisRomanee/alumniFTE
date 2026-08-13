"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { createRecord, updateRecord, deleteRecord } from "@/lib/admin/crud";

const TABLE = "info_systems";

function parseInfoSystemForm(formData) {
  return {
    name: formData.get("name")?.toString() || "",
    description: formData.get("description")?.toString() || "",
    url: formData.get("url")?.toString() || "",
    icon: formData.get("icon")?.toString() || null,
    sort_order: Number(formData.get("sort_order")) || 0,
  };
}

export async function createInfoSystemAction(prevState, formData) {
  await requireAdmin();

  try {
    await createRecord(TABLE, parseInfoSystemForm(formData));
  } catch (err) {
    return { error: err.message || "เกิดข้อผิดพลาด กรุณาลองใหม่" };
  }

  revalidatePath("/info-system");
  redirect("/admin/info-system?saved=created");
}

export async function updateInfoSystemAction(id, prevState, formData) {
  await requireAdmin();

  try {
    await updateRecord(TABLE, id, parseInfoSystemForm(formData));
  } catch (err) {
    return { error: err.message || "เกิดข้อผิดพลาด กรุณาลองใหม่" };
  }

  revalidatePath("/info-system");
  redirect("/admin/info-system?saved=updated");
}

export async function deleteInfoSystemAction(id) {
  await requireAdmin();
  await deleteRecord(TABLE, id);
  revalidatePath("/info-system");
  redirect("/admin/info-system?saved=deleted");
}
