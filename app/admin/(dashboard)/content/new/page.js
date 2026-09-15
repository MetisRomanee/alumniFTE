import AdminForm from "@/components/admin/AdminForm";
import { CONTENT_FIELDS } from "../fields";
import { createContentAction } from "../actions";

export const metadata = { title: "เพิ่มเนื้อหา | แอดมิน" };

const VALID_TYPES = ["news", "event", "scholarship"];

// รับ ?type=event มาจากปุ่ม "+เพิ่ม..." ของแต่ละหมวดในแดชบอร์ด/หน้ารายการ
// ให้ dropdown ประเภทเนื้อหาเลือกไว้ล่วงหน้าให้ตรงหมวดที่กดมา ไม่ต้องมาเลือกซ้ำเอง
export default async function NewContentPage({ searchParams }) {
  const { type } = await searchParams;
  const initialType = VALID_TYPES.includes(type) ? type : undefined;

  return (
    <div>
      <h1 className="font-heading text-2xl text-primary font-bold mb-6">เพิ่มเนื้อหา</h1>
      <AdminForm
        fields={CONTENT_FIELDS}
        action={createContentAction}
        values={initialType ? { type: initialType } : {}}
        submitLabel="เพิ่มเนื้อหา"
        cancelHref="/admin/content"
      />
    </div>
  );
}
