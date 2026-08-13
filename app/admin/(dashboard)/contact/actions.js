"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { query } from "@/lib/db";

export async function updateContactAction(prevState, formData) {
  await requireAdmin();

  const fields = [
    "address",
    "phone",
    "email",
    "facebook_url",
    "line_url",
    "map_embed_url",
  ];

  try {
    const values = fields.map((name) => formData.get(name)?.toString() || null);
    await query(
      `UPDATE contact_info SET ${fields.map((f) => `${f} = ?`).join(", ")} WHERE id = 1`,
      values
    );
  } catch (err) {
    return { error: err.message || "เกิดข้อผิดพลาด กรุณาลองใหม่" };
  }

  revalidatePath("/contact");
  redirect("/admin/contact?saved=updated");
}
