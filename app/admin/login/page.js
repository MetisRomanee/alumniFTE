import AdminForm from "@/components/admin/AdminForm";
import { loginAction } from "./actions";

export const metadata = { title: "เข้าสู่ระบบแอดมิน | สมาคมศิษย์เก่า คอบ. มจพ." };

const FIELDS = [
  { name: "username", label: "ชื่อผู้ใช้", type: "text", required: true },
  { name: "password", label: "รหัสผ่าน", type: "password", required: true },
];

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-subtle px-4">
      <div className="w-full max-w-md">
        <h1 className="font-heading text-2xl text-primary font-bold mb-6 text-center">
          เข้าสู่ระบบแอดมิน
        </h1>
        <AdminForm
          fields={FIELDS}
          action={loginAction}
          submitLabel="เข้าสู่ระบบ"
          cancelHref="/"
        />
      </div>
    </div>
  );
}
