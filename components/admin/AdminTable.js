import Link from "next/link";
import DeleteButton from "@/components/admin/DeleteButton";

// ตารางรายการแอดมินแบบ generic — ใช้ร่วมกันทุก entity ที่เป็น list (news, notable_alumni, events, scholarships)
export default function AdminTable({ columns, rows, entity, deleteAction }) {
  return (
    <div className="bg-white border border-border-light rounded-2xl overflow-hidden">
      <table className="w-full text-sm text-left">
        <thead className="bg-surface-subtle text-on-surface-variant">
          <tr>
            {columns.map((col) => (
              <th key={col.key} className="px-4 py-3 font-bold">
                {col.label}
              </th>
            ))}
            <th className="px-4 py-3 font-bold text-right">จัดการ</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr>
              <td
                colSpan={columns.length + 1}
                className="px-4 py-6 text-center text-on-surface-variant"
              >
                ยังไม่มีข้อมูล
              </td>
            </tr>
          )}
          {rows.map((row) => (
            <tr key={row.id} className="border-t border-border-light">
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-3 text-on-surface">
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
              <td className="px-4 py-3 text-right whitespace-nowrap">
                <Link
                  href={`/admin/${entity}/${row.id}/edit`}
                  className="text-primary hover:underline text-xs font-bold mr-4"
                >
                  แก้ไข
                </Link>
                <form
                  action={deleteAction.bind(null, row.id)}
                  className="inline"
                >
                  <DeleteButton />
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
