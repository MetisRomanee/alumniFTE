/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  // อนุญาตให้เข้า dev server ผ่าน IP วง LAN ได้ (เช่น เปิดจากมือถือ/เครื่องอื่นในวง) — ไม่งั้น Next.js 16
  // จะบล็อก WebSocket ของ dev client (webpack-hmr) เพราะ origin ไม่ตรงกับ localhost ทำให้หน้าเว็บ
  // hydrate ไม่สมบูรณ์และปุ่มต่าง ๆ (เช่น แชทบอท) กดไม่ตอบสนอง
  allowedDevOrigins: ["192.168.1.177"],
  // /events ถูกยุบรวมเข้ากับ /news (ปฏิทินกิจกรรมอยู่ท้ายหน้าเดียวกัน) — กันลิงก์/บุ๊กมาร์กเก่าพัง
  async redirects() {
    return [
      {
        source: "/events",
        destination: "/news#calendar",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
