import { Be_Vietnam_Pro, Sarabun } from "next/font/google";
import { getLocale } from "@/lib/i18n/locale";
import "./globals.css";

// ฟอนต์หัวข้อ/UI ภาษาอังกฤษ (ตามที่ระบุใน DESIGN.md ของเทมเพลต)
const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// ฟอนต์เนื้อหาภาษาไทย อ่านง่ายกว่าเมื่อผสมกับข้อความไทยจำนวนมาก
const sarabun = Sarabun({
  variable: "--font-sarabun",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
});

// Metadata สำหรับ SEO และ tab title ของเบราว์เซอร์
export const metadata = {
  title: "สมาคมศิษย์เก่า คอบ. มจพ. | Alumni Association of FTE KMUTNB",
  description:
    "เว็บไซต์สมาคมศิษย์เก่าคณะครุศาสตร์อุตสาหกรรม มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ",
};

export default async function RootLayout({ children }) {
  // อ่านภาษาปัจจุบันจากคุกกี้ (ตั้งค่าโดย LanguageSwitcher) เพื่อให้ attribute lang ของ <html>
  // ตรงกับภาษาที่ผู้ใช้เลือกจริง — ไม่งั้น screen reader/เบราว์เซอร์จะอ่านเนื้อหาอังกฤษด้วยกฎภาษาไทยผิดๆ
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      className={`${beVietnamPro.variable} ${sarabun.variable} h-full antialiased`}
    >
      <head>
        {/* Material Symbols เป็น icon font ที่ next/font ไม่รองรับโดยตรง จึงโหลดผ่าน <link> ปกติ
            กฎ lint นี้เขียนไว้สำหรับ Pages Router (_document.js) แต่ layout.js นี้คือ root layout
            ที่ครอบทุกหน้าอยู่แล้วใน App Router จึงไม่เข้าเงื่อนไขปัญหาที่กฎเตือนจริง */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
