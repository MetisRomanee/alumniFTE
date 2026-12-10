import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import LoginForm from "@/components/LoginForm";
import { getMemberSession } from "@/lib/memberAuth";
import { getDictionary } from "@/lib/i18n/locale";

export const metadata = { title: "เข้าสู่ระบบ | สมาคมศิษย์เก่า คอบ. มจพ." };

// หน้าเข้าสู่ระบบหน้าเดียวของทั้งเว็บ — ปุ่ม "เข้าสู่ระบบ" บน Navbar ชี้มาที่นี่
// สมาชิกศิษย์เก่ากรอกรหัสนักศึกษา, แอดมินกรอกชื่อผู้ใช้แอดมินในช่องเดียวกัน (แยกให้ใน memberLoginAction)
// /admin/login เดิมถูก redirect มาที่นี่ใน proxy.js
// หน้าตาตามแบบร่างบน canvas "ปรับดีไซน์เว็บศิษย์เก่า" (บอร์ด เข้าสู่ระบบ)
export default async function MemberLoginPage() {
  if (await getMemberSession()) redirect("/");

  const t = (await getDictionary()).auth;

  // การ์ด 2 ฝั่ง: ซ้าย = ภาพอาคารคณะ + ทับสีเขียวเข้ม + โลโก้ + สิทธิประโยชน์สมาชิก (โชว์เฉพาะ lg+)
  // ขวา = แท็บสลับ เข้าสู่ระบบ/สมัครสมาชิก + ฟอร์ม — จอแคบกว่า lg เหลือแค่ฝั่งนี้
  return (
    <div className="bg-[#f1f5f2] py-14 px-gutter">
      <div className="max-w-[1040px] mx-auto bg-white rounded-3xl border border-[#e2e8e3] shadow-[0_20px_48px_rgba(0,40,20,0.08)] overflow-hidden flex min-h-[640px]">
        <div className="hidden lg:block lg:w-1/2 relative bg-[#00321c] text-on-primary">
          {/* ไฟล์เก็บไว้ที่ public/images/login-background.jpg */}
          <Image
            src="/images/login-background.jpg"
            alt="อาคารคณะครุศาสตร์อุตสาหกรรม มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ"
            fill
            priority
            sizes="520px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[rgba(0,40,22,0.74)]" />
          <div className="relative h-full p-10 flex flex-col justify-between gap-8">
            <div className="flex items-center gap-3">
              <Image
                src="/images/fte-logo.png"
                alt=""
                width={44}
                height={44}
                className="w-11 h-11 object-contain bg-white rounded-xl p-1"
              />
              <span className="font-bold">{t.loginBrand}</span>
            </div>
            <div className="flex flex-col gap-5">
              <h2 className="font-heading text-[30px] leading-snug font-bold">{t.loginPanelTitle}</h2>
              <ul className="flex flex-col gap-3 text-[15px]">
                {t.loginBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-2.5">
                    <span className="shrink-0 w-7 h-7 rounded-full bg-secondary-container text-[#3a2e00] flex items-center justify-center">
                      <span className="material-symbols-outlined text-base font-bold" aria-hidden="true">check</span>
                    </span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex-1 px-6 py-10 md:px-11 md:py-12 flex flex-col justify-center gap-6">
          {/* แท็บสลับไปหน้าสมัครสมาชิก (เป็นลิงก์ ไม่ใช่ tab state เพราะคนละหน้า) */}
          <nav aria-label={t.submitLogin} className="flex p-1 bg-[#eef1ef] rounded-xl">
            <span
              aria-current="page"
              className="flex-1 flex items-center justify-center min-h-11 rounded-[9px] bg-white text-primary font-bold text-[15px] shadow-sm"
            >
              {t.submitLogin}
            </span>
            <Link
              href="/register"
              className="flex-1 flex items-center justify-center min-h-11 rounded-[9px] text-on-surface-variant font-semibold text-[15px] hover:text-primary transition-colors"
            >
              {t.goRegister}
            </Link>
          </nav>

          <div>
            <h1 className="font-heading text-[28px] text-primary font-bold mb-1.5">{t.loginWelcome}</h1>
            <p className="text-[15px] text-on-surface-variant">{t.loginSubtitle}</p>
          </div>

          <LoginForm t={t} />

          <p className="text-[13px] text-on-surface-variant text-center">{t.loginIdHint}</p>
        </div>
      </div>
    </div>
  );
}
