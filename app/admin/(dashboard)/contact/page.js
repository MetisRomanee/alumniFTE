import AdminForm from "@/components/admin/AdminForm";
import SavedBanner from "@/components/admin/SavedBanner";
import { query } from "@/lib/db";
import { updateContactAction } from "./actions";

export const metadata = { title: "จัดการข้อมูลติดต่อ | แอดมิน" };

const FIELDS = [
  { name: "address", label: "ที่อยู่", type: "textarea", rows: 3 },
  { name: "phone", label: "เบอร์โทรศัพท์", type: "text" },
  { name: "email", label: "อีเมล", type: "text" },
  { name: "facebook_url", label: "ลิงก์ Facebook", type: "url" },
  { name: "line_url", label: "ลิงก์ LINE", type: "url" },
  { name: "map_embed_url", label: "ลิงก์ Google Maps (embed URL)", type: "url" },
];

export default async function AdminContactPage({ searchParams }) {
  const { saved } = await searchParams;
  const rows = await query("SELECT * FROM contact_info WHERE id = 1");
  const record = rows[0] || {};

  return (
    <div>
      <h1 className="font-heading text-2xl text-primary font-bold mb-6">
        จัดการข้อมูลติดต่อ
      </h1>
      <SavedBanner status={saved} />
      <AdminForm
        fields={FIELDS}
        action={updateContactAction}
        values={record}
        submitLabel="บันทึก"
      />
    </div>
  );
}
