import AdminForm from "@/components/admin/AdminForm";
import { NEWS_FIELDS } from "../fields";
import { createNewsAction } from "../actions";

export const metadata = { title: "เพิ่มข่าวสาร | แอดมิน" };

export default function NewNewsPage() {
  return (
    <div>
      <h1 className="font-heading text-2xl text-primary font-bold mb-6">
        เพิ่มข่าวสาร
      </h1>
      <AdminForm
        fields={NEWS_FIELDS}
        action={createNewsAction}
        submitLabel="เพิ่มข่าว"
        cancelHref="/admin/news"
      />
    </div>
  );
}
