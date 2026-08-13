import { notFound } from "next/navigation";
import AdminForm from "@/components/admin/AdminForm";
import { getRecord } from "@/lib/admin/crud";
import { toDateInputValue } from "@/lib/admin/dates";
import { NEWS_FIELDS } from "../../fields";
import { updateNewsAction } from "../../actions";

export const metadata = { title: "แก้ไขข่าวสาร | แอดมิน" };

export default async function EditNewsPage({ params }) {
  const { id } = await params;
  const record = await getRecord("news", id);
  if (!record) notFound();

  const values = {
    ...record,
    published_date: toDateInputValue(record.published_date),
    image: record.image_path,
  };

  return (
    <div>
      <h1 className="font-heading text-2xl text-primary font-bold mb-6">
        แก้ไขข่าวสาร
      </h1>
      <AdminForm
        fields={NEWS_FIELDS}
        action={updateNewsAction.bind(null, Number(id))}
        values={values}
        submitLabel="บันทึกการแก้ไข"
        cancelHref="/admin/news"
      />
    </div>
  );
}
