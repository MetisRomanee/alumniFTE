// ลิงก์ในคอลัมน์ "เกี่ยวกับเรา" ของ footer แยกเป็น data ให้แก้ไขง่าย
const ABOUT_LINKS = [
  { label: "ประวัติและสัญลักษณ์", href: "#" },
  { label: "วัตถุประสงค์", href: "#" },
  { label: "วิสัยทัศน์และพันธกิจ", href: "#" },
  { label: "สมัครสมาชิก", href: "#" },
];

// ไอคอนโซเชียล/ช่องทางติดต่อด่วน (ใช้ Material Symbols)
const SOCIAL_ICONS = [
  { icon: "public", label: "เว็บไซต์" },
  { icon: "mail", label: "อีเมล" },
  { icon: "call", label: "โทรศัพท์" },
];

// ท้ายเว็บไซต์ (Footer): ข้อมูลสมาคม + ลิงก์เกี่ยวกับเรา + ข้อมูลติดต่อ + ลิขสิทธิ์
export default function Footer() {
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
            {SOCIAL_ICONS.map((item) => (
              <a
                key={item.icon}
                href="#"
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

        {/* คอลัมน์ 3: ข้อมูลติดต่อสมาคม — ใส่ที่อยู่/เบอร์โทร/ช่องทางติดต่อจริงก่อนเผยแพร่ */}
        <div className="md:col-span-4">
          <h5 className="font-bold text-on-surface mb-6">ติดต่อเรา</h5>
          <p className="text-on-surface-variant font-body text-base mb-4 leading-relaxed">
            [ที่อยู่สมาคม]
          </p>
          <p className="text-on-surface-variant font-body text-base mb-2">
            โทร. [เบอร์โทรศัพท์]
          </p>
          <p className="text-on-surface-variant font-body text-base">
            Line ID : [Line ID]
          </p>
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
