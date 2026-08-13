import AdminForm from "@/components/admin/AdminForm";
import SavedBanner from "@/components/admin/SavedBanner";
import { query } from "@/lib/db";
import { htmlToPlainText } from "@/lib/admin/richtext";
import { updateAboutAction } from "./actions";

export const metadata = { title: "จัดการหน้าเกี่ยวกับเรา | แอดมิน" };

const FIELDS = [
  { name: "title", label: "หัวข้อหน้า", type: "text", required: true },
  {
    name: "body",
    label: "เนื้อหา (พิมพ์ข้อความปกติได้เลย เว้นบรรทัดว่าง 1 บรรทัดเพื่อขึ้นย่อหน้าใหม่)",
    type: "textarea",
    rows: 10,
    required: true,
  },
];

export default async function AdminAboutPage({ searchParams }) {
  const { saved } = await searchParams;
  const rows = await query("SELECT * FROM pages_content WHERE slug = 'about'");
  const record = rows[0]
    ? { ...rows[0], body: htmlToPlainText(rows[0].body) }
    : { title: "", body: "" };

  return (
    <div>
      <h1 className="font-heading text-2xl text-primary font-bold mb-6">
        จัดการหน้าเกี่ยวกับเรา
      </h1>
      <SavedBanner status={saved} />
      <AdminForm
        fields={FIELDS}
        action={updateAboutAction}
        values={record}
        submitLabel="บันทึก"
      />
    </div>
  );
}
