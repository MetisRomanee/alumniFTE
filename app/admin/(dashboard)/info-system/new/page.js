import AdminForm from "@/components/admin/AdminForm";
import { INFO_SYSTEM_FIELDS } from "../fields";
import { createInfoSystemAction } from "../actions";

export const metadata = { title: "เพิ่มระบบสารสนเทศ | แอดมิน" };

export default function NewInfoSystemPage() {
  return (
    <div>
      <h1 className="font-heading text-2xl text-primary font-bold mb-6">
        เพิ่มระบบสารสนเทศ
      </h1>
      <AdminForm
        fields={INFO_SYSTEM_FIELDS}
        action={createInfoSystemAction}
        submitLabel="เพิ่มระบบ"
        cancelHref="/admin/info-system"
      />
    </div>
  );
}
