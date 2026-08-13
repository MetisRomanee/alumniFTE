import Link from "next/link";
import AdminTable from "@/components/admin/AdminTable";
import SavedBanner from "@/components/admin/SavedBanner";
import { listRecords } from "@/lib/admin/crud";
import { deleteNewsAction } from "./actions";

export const metadata = { title: "จัดการข่าวสาร | แอดมิน" };

const COLUMNS = [
  {
    key: "image_path",
    label: "รูป",
    render: (row) =>
      row.image_path ? (
        <img
          src={row.image_path}
          alt=""
          className="w-12 h-12 object-cover rounded"
        />
      ) : (
        <span className="text-outline text-xs">—</span>
      ),
  },
  { key: "title", label: "หัวข้อ" },
  { key: "category", label: "หมวดข่าว", render: (row) => row.category || row.tag || "—" },
  {
    key: "published_date",
    label: "วันที่",
    render: (row) => new Date(row.published_date).toLocaleDateString("th-TH"),
  },
  { key: "featured", label: "ข่าวเด่น", render: (row) => (row.featured ? "✓" : "") },
];

export default async function AdminNewsListPage({ searchParams }) {
  const { saved } = await searchParams;
  const rows = await listRecords("news", "featured DESC, sort_order ASC, id DESC");

  return (
    <div>
      <SavedBanner status={saved} />
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-heading text-2xl text-primary font-bold">
          จัดการข่าวสาร
        </h1>
        <Link
          href="/admin/news/new"
          className="bg-primary text-on-primary px-5 py-2 rounded-full text-sm font-bold hover:opacity-90"
        >
          + เพิ่มข่าว
        </Link>
      </div>
      <AdminTable
        columns={COLUMNS}
        rows={rows}
        entity="news"
        deleteAction={deleteNewsAction}
      />
    </div>
  );
}
