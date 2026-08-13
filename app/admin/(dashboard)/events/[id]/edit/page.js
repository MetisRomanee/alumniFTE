import { notFound } from "next/navigation";
import AdminForm from "@/components/admin/AdminForm";
import { getRecord } from "@/lib/admin/crud";
import { toDateInputValue } from "@/lib/admin/dates";
import { EVENT_FIELDS } from "../../fields";
import { updateEventAction } from "../../actions";

export const metadata = { title: "แก้ไขกิจกรรม | แอดมิน" };

export default async function EditEventPage({ params }) {
  const { id } = await params;
  const record = await getRecord("events", id);
  if (!record) notFound();

  const values = {
    ...record,
    event_date: toDateInputValue(record.event_date),
    image: record.image_path,
  };

  return (
    <div>
      <h1 className="font-heading text-2xl text-primary font-bold mb-6">
        แก้ไขกิจกรรม
      </h1>
      <AdminForm
        fields={EVENT_FIELDS}
        action={updateEventAction.bind(null, Number(id))}
        values={values}
        submitLabel="บันทึกการแก้ไข"
        cancelHref="/admin/events"
      />
    </div>
  );
}
