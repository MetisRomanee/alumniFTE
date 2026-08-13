import Link from "next/link";
import AdminTable from "@/components/admin/AdminTable";
import SavedBanner from "@/components/admin/SavedBanner";
import { listRecords } from "@/lib/admin/crud";
import { deleteAlumniAction } from "./actions";

export const metadata = { title: "จัดการศิษย์เก่าดีเด่น | แอดมิน" };

const COLUMNS = [
  {
    key: "image_path",
    label: "รูป",
    render: (row) =>
      row.image_path ? (
        <img
          src={row.image_path}
          alt=""
          className="w-12 h-12 object-cover rounded-full"
        />
      ) : (
        <span className="text-outline text-xs">—</span>
      ),
  },
  { key: "name", label: "ชื่อ-นามสกุล" },
  { key: "role", label: "ตำแหน่ง" },
];

export default async function AdminAlumniListPage({ searchParams }) {
  const { saved } = await searchParams;
  const rows = await listRecords("notable_alumni", "sort_order ASC, id DESC");

  return (
    <div>
      <SavedBanner status={saved} />
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-heading text-2xl text-primary font-bold">
          จัดการศิษย์เก่าดีเด่น
        </h1>
        <Link
          href="/admin/notable-alumni/new"
          className="bg-primary text-on-primary px-5 py-2 rounded-full text-sm font-bold hover:opacity-90"
        >
          + เพิ่มศิษย์เก่า
        </Link>
      </div>
      <AdminTable
        columns={COLUMNS}
        rows={rows}
        entity="notable-alumni"
        deleteAction={deleteAlumniAction}
      />
    </div>
  );
}
