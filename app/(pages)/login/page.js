import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import MemberForm from "@/components/MemberForm";
import { memberLoginAction } from "@/lib/member-actions";
import { getMemberSession } from "@/lib/memberAuth";
import { getDictionary } from "@/lib/i18n/locale";

export const metadata = { title: "เข้าสู่ระบบ | สมาคมศิษย์เก่า คอบ. มจพ." };

// หน้าเข้าสู่ระบบหน้าเดียวของทั้งเว็บ — ปุ่ม "เข้าสู่ระบบ" บน Navbar ชี้มาที่นี่
// สมาชิกศิษย์เก่ากรอกรหัสนักศึกษา, แอดมินกรอกชื่อผู้ใช้แอดมินในช่องเดียวกัน (แยกให้ใน memberLoginAction)
// /admin/login เดิมถูก redirect มาที่นี่ใน proxy.js
export default async function MemberLoginPage() {
  if (await getMemberSession()) redirect("/");

  const t = (await getDictionary()).auth;
  const fields = [
    // ไม่ใส่ inputMode numeric เพราะแอดมินต้องพิมพ์ชื่อผู้ใช้ที่เป็นตัวอักษรในช่องนี้ด้วย
    {
      name: "student_id",
      label: t.loginId,
      required: true,
      autoComplete: "username",
      hint: t.loginIdHint,
      full: true,
    },
    {
      name: "password",
      label: t.password,
      type: "password",
      required: true,
      autoComplete: "current-password",
      full: true,
    },
  ];

  // การ์ด 2 ฝั่ง: ซ้าย = ภาพอาคารคณะ + overlay ไล่เฉดดำ (ย้ายมาจากหน้า /admin/login เดิม) โชว์เฉพาะ lg+
  // ขวา = ฟอร์มเข้าสู่ระบบ — จอแคบกว่า lg เหลือแค่ฟอร์มอย่างเดียว
  return (
    <div className="py-section-padding px-gutter max-w-[1040px] mx-auto">
      <div className="bg-white rounded-2xl border border-border-light overflow-hidden flex min-h-[560px]">
        <div className="hidden lg:block lg:w-1/2 relative">
          {/* ไฟล์เก็บไว้ที่ public/images/login-background.jpg */}
          <Image
            src="/images/login-background.jpg"
            alt="อาคารคณะครุศาสตร์อุตสาหกรรม มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ"
            fill
            priority
            sizes="520px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />
          <p className="absolute inset-x-0 bottom-0 p-10 text-2xl font-bold leading-snug text-on-primary">
            {t.loginImageCaption}
          </p>
        </div>
        <div className="flex-1 p-6 md:p-10 flex flex-col justify-center">
          <h1 className="font-heading text-3xl text-primary font-bold mb-2">
            {t.loginTitle}
          </h1>
          <p className="text-on-surface-variant mb-8">{t.loginSubtitle}</p>

          <MemberForm
            fields={fields}
            action={memberLoginAction}
            submitLabel={t.submitLogin}
            pendingLabel={t.pending}
          />

          <p className="text-sm text-on-surface-variant text-center mt-6">
            {t.noAccount}{" "}
            <Link
              href="/register"
              className="text-primary font-bold hover:underline"
            >
              {t.goRegister}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
