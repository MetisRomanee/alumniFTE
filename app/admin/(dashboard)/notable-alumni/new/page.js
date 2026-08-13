import AdminForm from "@/components/admin/AdminForm";
import { ALUMNI_FIELDS } from "../fields";
import { createAlumniAction } from "../actions";

export const metadata = { title: "เพิ่มศิษย์เก่าดีเด่น | แอดมิน" };

export default function NewAlumniPage() {
  return (
    <div>
      <h1 className="font-heading text-2xl text-primary font-bold mb-6">
        เพิ่มศิษย์เก่าดีเด่น
      </h1>
      <AdminForm
        fields={ALUMNI_FIELDS}
        action={createAlumniAction}
        submitLabel="เพิ่มศิษย์เก่า"
        cancelHref="/admin/notable-alumni"
      />
    </div>
  );
}
