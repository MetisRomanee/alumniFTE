"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { query } from "@/lib/db";
import { plainTextToHtml } from "@/lib/admin/richtext";

export async function updateAboutAction(prevState, formData) {
  await requireAdmin();

  try {
    const title = formData.get("title")?.toString() || "";
    const bodyText = formData.get("body")?.toString() || "";
    const body = plainTextToHtml(bodyText);

    await query("UPDATE pages_content SET title = ?, body = ? WHERE slug = 'about'", [
      title,
      body,
    ]);
  } catch (err) {
    return { error: err.message || "เกิดข้อผิดพลาด กรุณาลองใหม่" };
  }

  revalidatePath("/about");
  redirect("/admin/about?saved=updated");
}
