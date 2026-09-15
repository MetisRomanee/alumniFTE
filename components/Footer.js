import { query } from "@/lib/db";

// ลิงก์ในคอลัมน์ "เกี่ยวกับเรา" ของ footer แยกเป็น data ให้แก้ไขง่าย
// ทั้งหมดชี้ไปหน้า /about จริงที่มีอยู่แล้ว (ยังไม่มีหน้าย่อยแยกตามหัวข้อ)
const ABOUT_LINKS = [
  { label: "ประวัติและสัญลักษณ์", href: "/about" },
  { label: "วัตถุประสงค์", href: "/about" },
  { label: "วิสัยทัศน์และพันธกิจ", href: "/about" },
];

// ท้ายเว็บไซต์ (Footer): ข้อมูลสมาคม + ลิงก์เกี่ยวกับเรา + ข้อมูลติดต่อจริงจาก DB + ลิขสิทธิ์
// เป็น async server component ดึง contact_info เดียวกับหน้า /contact เพื่อไม่ให้ข้อมูลไม่ตรงกัน
export default async function Footer() {
  const rows = await query("SELECT * FROM contact_info WHERE id = 1");
  const contact = rows[0];

  const socialIcons = [
    contact?.facebook_url && { icon: "public", label: "Facebook", href: contact.facebook_url },
    contact?.email && { icon: "mail", label: "อีเมล", href: `mailto:${contact.email}` },
    contact?.phone && { icon: "call", label: "โทรศัพท์", href: `tel:${contact.phone.replace(/[^0-9+]/g, "")}` },
  ].filter(Boolean);

  return (
    <footer className="bg-surface-container-lowest border-t-4 border-primary w-full pt-section-padding pb-stack-lg mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter px-gutter max-w-[1280px] mx-auto">
        {/* คอลัมน์ 1: ชื่อสมาคม คำอธิบายสั้น และไอคอนช่องทางติดต่อ */}
        <div className="md:col-span-5">
          <div className="font-heading text-2xl font-bold text-on-surface mb-6">
            สมาคมศิษย์เก่าคณะครุศาสตร์อุตสาหกรรม มจพ.
          </div>
          <p className="text-on-surface-variant font-body text-base mb-8">
            สมาคมศิษย์เก่าคณะครุศาสตร์อุตสาหกรรม (FTE)
            มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ
            ศูนย์กลางการรวมตัวของเหล่านักวิชาชีพครูช่างและนักการศึกษาทางเทคนิค
          </p>
          <div className="flex gap-4">
            {socialIcons.map((item) => (
              <a
                key={item.icon}
                href={item.href}
                target={item.icon === "public" ? "_blank" : undefined}
                rel={item.icon === "public" ? "noreferrer" : undefined}
                aria-label={item.label}
                className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"
              >
                <span className="material-symbols-outlined">{item.icon}</span>
              </a>
            ))}
          </div>
        </div>

        {/* คอลัมน์ 2: ลิงก์ "เกี่ยวกับเรา" */}
        <div className="md:col-span-3">
          <h5 className="font-bold text-on-surface mb-6">เกี่ยวกับเรา</h5>
          <ul className="space-y-4">
            {ABOUT_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-on-surface-variant hover:text-primary transition-all"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* คอลัมน์ 3: ข้อมูลติดต่อสมาคม — ดึงจาก contact_info ตัวเดียวกับหน้า /contact */}
        <div className="md:col-span-4">
          <h5 className="font-bold text-on-surface mb-6">ติดต่อเรา</h5>
          {contact?.address && (
            <p className="text-on-surface-variant font-body text-base mb-4 leading-relaxed">
              {contact.address}
            </p>
          )}
          {contact?.phone && (
            <p className="text-on-surface-variant font-body text-base mb-2">
              โทร. {contact.phone}
            </p>
          )}
          {contact?.line_url && (
            <p className="text-on-surface-variant font-body text-base">
              <a href={contact.line_url} target="_blank" rel="noreferrer" className="hover:text-primary">
                LINE
              </a>
            </p>
          )}
        </div>
      </div>

      {/* แถบล่างสุด: ลิขสิทธิ์ + ลิงก์นโยบาย */}
      <div className="max-w-[1280px] mx-auto px-gutter mt-16 pt-8 border-t border-border-light flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-on-surface-variant text-sm">
          {/* ใช้ปีปัจจุบันอัตโนมัติ แทนการฝังปี พ.ศ./ค.ศ. ตายตัวไว้ในโค้ด */}
          © {new Date().getFullYear()} สมาคมศิษย์เก่าคณะครุศาสตร์อุตสาหกรรม มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ
        </p>
        <div className="flex gap-6 text-sm">
          <a href="#" className="text-on-surface-variant hover:text-primary">
            นโยบายความเป็นส่วนตัว
          </a>
          <a href="#" className="text-on-surface-variant hover:text-primary">
            ข้อกำหนดการใช้งาน
          </a>
          <a href="#" className="text-on-surface-variant hover:text-primary">
            แผนผังเว็บไซต์
          </a>
        </div>
      </div>
    </footer>
  );
}
