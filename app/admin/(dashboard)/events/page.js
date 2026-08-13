import Link from "next/link";
import AdminTable from "@/components/admin/AdminTable";
import SavedBanner from "@/components/admin/SavedBanner";
import { listRecords } from "@/lib/admin/crud";
import { deleteEventAction } from "./actions";

export const metadata = { title: "จัดการปฏิทินกิจกรรม | แอดมิน" };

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
  { key: "title", label: "ชื่อกิจกรรม" },
  {
    key: "event_date",
    label: "วันที่",
    render: (row) => new Date(row.event_date).toLocaleDateString("th-TH"),
  },
  { key: "location", label: "สถานที่" },
];

export default async function AdminEventsListPage({ searchParams }) {
  const { saved } = await searchParams;
  const rows = await listRecords("events", "event_date DESC, sort_order ASC");

  return (
    <div>
      <SavedBanner status={saved} />
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-heading text-2xl text-primary font-bold">
          จัดการปฏิทินกิจกรรม
        </h1>
        <Link
          href="/admin/events/new"
          className="bg-primary text-on-primary px-5 py-2 rounded-full text-sm font-bold hover:opacity-90"
        >
          + เพิ่มกิจกรรม
        </Link>
      </div>
      <AdminTable
        columns={COLUMNS}
        rows={rows}
        entity="events"
        deleteAction={deleteEventAction}
      />
    </div>
  );
}
