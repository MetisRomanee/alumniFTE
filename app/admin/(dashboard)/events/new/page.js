import AdminForm from "@/components/admin/AdminForm";
import { EVENT_FIELDS } from "../fields";
import { createEventAction } from "../actions";

export const metadata = { title: "เพิ่มกิจกรรม | แอดมิน" };

export default function NewEventPage() {
  return (
    <div>
      <h1 className="font-heading text-2xl text-primary font-bold mb-6">
        เพิ่มกิจกรรม
      </h1>
      <AdminForm
        fields={EVENT_FIELDS}
        action={createEventAction}
        submitLabel="เพิ่มกิจกรรม"
        cancelHref="/admin/events"
      />
    </div>
  );
}
