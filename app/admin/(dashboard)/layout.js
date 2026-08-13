import { requireAdmin } from "@/lib/auth";
import AdminSidebarNav from "@/components/admin/AdminSidebarNav";
import { logoutAction } from "./actions";

// requireAdmin() คือชั้นป้องกันจริงของโซนแอดมิน (proxy.js เป็นแค่ optimistic check ชั้นแรก)
export default async function AdminDashboardLayout({ children }) {
  const session = await requireAdmin();

  return (
    <div className="min-h-screen flex bg-surface-subtle">
      <aside className="w-64 bg-primary text-on-primary flex flex-col shrink-0">
        <div className="px-6 py-6 border-b border-white/15">
          <p className="font-heading font-bold text-lg leading-tight">
            แอดมิน
          </p>
          <p className="text-xs opacity-70 mt-1">สมาคมศิษย์เก่า คอบ. มจพ.</p>
        </div>
        <AdminSidebarNav />
        <div className="px-6 py-4 border-t border-white/15">
          <p className="text-xs opacity-70 mb-2">
            เข้าสู่ระบบในชื่อ {session.username}
          </p>
          <form action={logoutAction}>
            <button
              type="submit"
              className="text-sm font-bold hover:underline"
            >
              ออกจากระบบ
            </button>
          </form>
        </div>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
