import { notFound } from "next/navigation";
import AdminForm from "@/components/admin/AdminForm";
import { getRecord } from "@/lib/admin/crud";
import { ALUMNI_FIELDS } from "../../fields";
import { updateAlumniAction } from "../../actions";

export const metadata = { title: "แก้ไขศิษย์เก่าดีเด่น | แอดมิน" };

export default async function EditAlumniPage({ params }) {
  const { id } = await params;
  const record = await getRecord("notable_alumni", id);
  if (!record) notFound();

  const values = { ...record, image: record.image_path };

  return (
    <div>
      <h1 className="font-heading text-2xl text-primary font-bold mb-6">
        แก้ไขศิษย์เก่าดีเด่น
      </h1>
      <AdminForm
        fields={ALUMNI_FIELDS}
        action={updateAlumniAction.bind(null, Number(id))}
        values={values}
        submitLabel="บันทึกการแก้ไข"
        cancelHref="/admin/notable-alumni"
      />
    </div>
  );
}
