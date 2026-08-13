import Link from "next/link";
import AdminTable from "@/components/admin/AdminTable";
import SavedBanner from "@/components/admin/SavedBanner";
import { listRecords } from "@/lib/admin/crud";
import { deleteInfoSystemAction } from "./actions";

export const metadata = { title: "จัดการระบบสารสนเทศ | แอดมิน" };

const COLUMNS = [
  { key: "name", label: "ชื่อระบบ" },
  {
    key: "url",
    label: "ลิงก์",
    render: (row) => (
      <a href={row.url} target="_blank" rel="noreferrer" className="text-primary hover:underline">
        {row.url}
      </a>
    ),
  },
];

export default async function AdminInfoSystemListPage({ searchParams }) {
  const { saved } = await searchParams;
  const rows = await listRecords("info_systems", "sort_order ASC, id ASC");

  return (
    <div>
      <SavedBanner status={saved} />
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-heading text-2xl text-primary font-bold">
          จัดการระบบสารสนเทศ
        </h1>
        <Link
          href="/admin/info-system/new"
          className="bg-primary text-on-primary px-5 py-2 rounded-full text-sm font-bold hover:opacity-90"
        >
          + เพิ่มระบบ
        </Link>
      </div>
      <AdminTable
        columns={COLUMNS}
        rows={rows}
        entity="info-system"
        deleteAction={deleteInfoSystemAction}
      />
    </div>
  );
}
