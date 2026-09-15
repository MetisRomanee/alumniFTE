/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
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
