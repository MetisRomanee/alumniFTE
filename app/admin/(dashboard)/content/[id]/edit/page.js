import { notFound } from "next/navigation";
import AdminForm from "@/components/admin/AdminForm";
import { getRecord } from "@/lib/admin/crud";
import { CONTENT_FIELDS } from "../../fields";
import { updateContentAction } from "../../actions";

export const metadata = { title: "แก้ไขเนื้อหา | แอดมิน" };

export default async function EditContentPage({ params }) {
  const { id } = await params;
  const record = await getRecord("contents", id);
  if (!record) notFound();

  return (
    <div>
      <h1 className="font-heading text-2xl text-primary font-bold mb-6">แก้ไขเนื้อหา</h1>
      <AdminForm
        fields={CONTENT_FIELDS}
        action={updateContentAction.bind(null, Number(id))}
        values={record}
        submitLabel="บันทึกการแก้ไข"
        cancelHref="/admin/content"
      />
    </div>
  );
}
