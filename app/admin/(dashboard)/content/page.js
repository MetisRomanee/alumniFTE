import Link from "next/link";
import AdminTable from "@/components/admin/AdminTable";
import SavedBanner from "@/components/admin/SavedBanner";
import { query } from "@/lib/db";
import { deleteContentAction } from "./actions";

export const metadata = { title: "จัดการเนื้อหา | แอดมิน" };

const TYPE_LABELS = { news: "ข่าวสาร", event: "กิจกรรม", scholarship: "ทุนการศึกษา" };
const TABS = [
  { value: undefined, label: "ทั้งหมด" },
  { value: "news", label: "ข่าวสาร" },
  { value: "event", label: "กิจกรรม" },
  { value: "scholarship", label: "ทุนการศึกษา" },
];

const COLUMNS = [
  { key: "type", label: "ประเภท", render: (row) => TYPE_LABELS[row.type] || row.type },
  { key: "title", label: "หัวข้อ" },
  {
    key: "item_date",
    label: "วันที่",
    render: (row) => (row.item_date ? new Date(row.item_date).toLocaleDateString("th-TH") : "-"),
  },
];

export default async function AdminContentListPage({ searchParams }) {
  const { saved, type } = await searchParams;
  const activeType = ["news", "event", "scholarship"].includes(type) ? type : undefined;

  const rows = activeType
    ? await query("SELECT * FROM contents WHERE type = ? ORDER BY item_date DESC, sort_order ASC", [
        activeType,
      ])
    : await query("SELECT * FROM contents ORDER BY item_date DESC, sort_order ASC");

  return (
    <div>
      <SavedBanner status={saved} />
      <div className="flex justify-between items-center mb-4">
        <h1 className="font-heading text-2xl text-primary font-bold">จัดการเนื้อหา</h1>
        <Link
          href={activeType ? `/admin/content/new?type=${activeType}` : "/admin/content/new"}
          className="bg-primary text-on-primary px-5 py-2 rounded-full text-sm font-bold hover:opacity-90"
        >
          + เพิ่มเนื้อหา
        </Link>
      </div>

      {/* แท็บกรองตามประเภท — เนื้อหามากขึ้นแล้วยังหาของแต่ละหมวดง่าย ไม่ต้องไล่สกอลทั้งลิสต์ */}
      <div className="flex gap-2 mb-6 border-b border-border-light">
        {TABS.map((tab) => {
          const isActive = tab.value === activeType;
          const href = tab.value ? `/admin/content?type=${tab.value}` : "/admin/content";
          return (
            <Link
              key={tab.label}
              href={href}
              className={
                isActive
                  ? "px-4 py-2 text-sm font-bold text-primary border-b-2 border-primary"
                  : "px-4 py-2 text-sm text-on-surface-variant hover:text-primary"
              }
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      <AdminTable
        columns={COLUMNS}
        rows={rows}
        entity="content"
        deleteAction={deleteContentAction}
      />
    </div>
  );
}
