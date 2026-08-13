import { notFound } from "next/navigation";
import AdminForm from "@/components/admin/AdminForm";
import { getRecord } from "@/lib/admin/crud";
import { INFO_SYSTEM_FIELDS } from "../../fields";
import { updateInfoSystemAction } from "../../actions";

export const metadata = { title: "แก้ไขระบบสารสนเทศ | แอดมิน" };

export default async function EditInfoSystemPage({ params }) {
  const { id } = await params;
  const record = await getRecord("info_systems", id);
  if (!record) notFound();

  return (
    <div>
      <h1 className="font-heading text-2xl text-primary font-bold mb-6">
        แก้ไขระบบสารสนเทศ
      </h1>
      <AdminForm
        fields={INFO_SYSTEM_FIELDS}
        action={updateInfoSystemAction.bind(null, Number(id))}
        values={record}
        submitLabel="บันทึกการแก้ไข"
        cancelHref="/admin/info-system"
      />
    </div>
  );
}
