const MESSAGES = {
  created: "เพิ่มข้อมูลเรียบร้อยแล้ว",
  updated: "บันทึกการแก้ไขเรียบร้อยแล้ว",
  deleted: "ลบข้อมูลเรียบร้อยแล้ว",
};

// แถบแจ้งผลสำเร็จ ใช้ร่วมกันทุกหน้าแอดมิน — อ่านค่าจาก ?saved= ใน URL หลัง redirect
export default function SavedBanner({ status }) {
  const message = MESSAGES[status];
  if (!message) return null;

  return (
    <div className="mb-6 bg-primary-container/20 text-primary text-sm px-4 py-3 rounded-lg flex items-center gap-2">
      <span className="material-symbols-outlined text-lg">check_circle</span>
      {message}
    </div>
  );
}
