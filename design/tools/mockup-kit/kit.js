// ชุดเครื่องมือกลางสำหรับ mockup ทุกหน้า: โหลด Tailwind + ฟอนต์ + ธีมสีเดียวกับเว็บจริง (app/globals.css)
// และแทรก Navbar / Footer (ฝั่งผู้ใช้) หรือ Sidebar (ฝั่งหลังบ้าน) ให้อัตโนมัติ
(function () {
  const KIT = document.currentScript.src.replace(/kit\.js.*$/, "");
  document.write('<script src="https://cdn.tailwindcss.com"></' + "script>");
  document.write(
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;500;600;700&family=Be+Vietnam+Pro:wght@500;600;700&display=swap">' +
      '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap">' +
      "<style>body{font-family:Sarabun,'Leelawadee UI',sans-serif}.font-heading{font-family:'Be Vietnam Pro',Sarabun,sans-serif}" +
      ".material-symbols-outlined{font-variation-settings:'FILL' 0,'wght' 400;line-height:1;vertical-align:middle}" +
      ".fill{font-variation-settings:'FILL' 1}.annot{outline:2px dashed #DE2E15;outline-offset:4px;position:relative}" +
      ".annot-tag{position:absolute;top:-14px;right:-6px;background:#DE2E15;color:#fff;font-size:11px;font-weight:700;border-radius:999px;padding:1px 8px;z-index:5}</style>"
  );
  document.write(
    "<script>tailwind.config={theme:{extend:{colors:{" +
      "primary:'#00502d','on-primary':'#ffffff','primary-container':'#006b3e','on-primary-container':'#91e9b0'," +
      "secondary:'#725c00','secondary-container':'#fed000','on-secondary-container':'#6f5900'," +
      "tertiary:'#792b32','tertiary-container':'#974248'," +
      "surface:'#f9f9fc','surface-subtle':'#f8f9fa','surface-container-low':'#f3f3f6','surface-container':'#eeeef0','surface-container-high':'#e8e8ea'," +
      "'on-surface':'#1a1c1e','on-surface-variant':'#3f4941',outline:'#6f7a70','outline-variant':'#bec9be','border-light':'#e9ebec'," +
      "error:'#ba1a1a','error-container':'#ffdad6','success-green':'#28a745','kmutnb-red':'#de2e15'}}}}</" +
      "script>"
  );

  const USER_LINKS = [
    ["หน้าแรก", "/"],
    ["เกี่ยวกับเรา", "/about"],
    ["ข่าวสาร", "/news"],
    ["ปฏิทินกิจกรรม", "/events"],
    ["คลังภาพ", "/gallery"],
    ["ทุนการศึกษา", "/scholarships"],
    ["ศิษย์เก่า", "/notable-alumni"],
    ["ประกาศงาน", "/jobs"],
    ["ติดต่อเรา", "/contact"],
  ];

  const ADMIN_LINKS = [
    ["dashboard", "แดชบอร์ด", "/admin"],
    ["verified_user", "ยืนยันสมาชิก", "/admin/members/verify"],
    ["groups", "ทะเบียนศิษย์เก่า", "/admin/members"],
    ["article", "จัดการเนื้อหา", "/admin/content"],
    ["event", "กิจกรรมและผู้ลงทะเบียน", "/admin/events"],
    ["photo_library", "คลังภาพ", "/admin/gallery"],
    ["work", "ประกาศงาน", "/admin/jobs"],
    ["military_tech", "ศิษย์เก่าดีเด่น / กรรมการ", "/admin/notable-alumni"],
    ["smart_toy", "แชตบอต (FAQ / ประวัติ)", "/admin/chatbot"],
    ["info", "ข้อมูลสมาคม / ติดต่อ", "/admin/about"],
    ["manage_accounts", "ผู้ใช้และสิทธิ์", "/admin/users"],
  ];

  function userNav(active, member, mobile) {
    const right = member
      ? `<a class="flex items-center gap-1.5 text-sm font-medium text-primary"><span class="material-symbols-outlined text-2xl">account_circle</span><span class="hidden sm:inline">สวัสดี, </span>${member}</a>
         <button class="hidden sm:block border border-outline-variant text-on-surface-variant px-4 py-2 rounded-lg text-sm font-medium">ออกจากระบบ</button>`
      : `<a class="hidden sm:inline-block bg-primary text-on-primary px-6 py-2 rounded-lg text-sm font-medium">เข้าสู่ระบบ</a>`;
    const links = USER_LINKS.map(
      ([l, h]) =>
        `<a class="${h === active ? "text-secondary-container font-bold border-b-2 border-secondary-container" : "text-white/90"} py-3 text-sm whitespace-nowrap">${l}</a>`
    ).join("");
    return `<nav class="w-full shadow-sm">
      <div class="bg-white border-b border-border-light"><div class="flex items-center justify-between h-16 px-6 max-w-[1280px] mx-auto gap-4">
        <a class="flex items-center gap-3 min-w-0"><img src="${KIT}ftelogo.png" class="h-9 w-9 object-contain">
          <span class="hidden md:block font-heading text-lg font-bold text-primary truncate">สมาคมศิษย์เก่าคณะครุศาสตร์อุตสาหกรรม มจพ.</span>
          <span class="md:hidden font-heading text-base font-bold text-primary">ศิษย์เก่า คอ. มจพ.</span></a>
        <div class="flex items-center gap-4">${right}<span class="lg:hidden material-symbols-outlined text-on-surface-variant text-3xl">menu</span></div>
      </div></div>
      <div class="hidden lg:block bg-primary"><div class="flex items-center justify-center px-6 max-w-[1280px] mx-auto gap-7">${links}</div></div>
    </nav>`;
  }

  function userFooter() {
    return `<footer class="bg-primary text-white mt-16"><div class="max-w-[1280px] mx-auto px-6 py-10 grid gap-8 md:grid-cols-3 text-sm">
      <div><div class="flex items-center gap-3 mb-3"><img src="${KIT}ftelogo.png" class="h-10 w-10 bg-white rounded-full p-1"><b class="font-heading">สมาคมศิษย์เก่า คอ. มจพ.</b></div>
      <p class="text-white/75">อาคาร 52 และ 44 เลขที่ 1518 ถนนประชาราษฎร์ 1 แขวงวงศ์สว่าง เขตบางซื่อ กรุงเทพฯ 10800</p></div>
      <div><b class="block mb-3">เมนู</b><p class="text-white/75 leading-7">ข่าวสาร · ปฏิทินกิจกรรม · คลังภาพ · ทุนการศึกษา · ประกาศงาน</p></div>
      <div><b class="block mb-3">ติดต่อ</b><p class="text-white/75 leading-7">โทร. 02-587-6079<br>teched@fte.kmutnb.ac.th</p></div>
    </div><div class="text-center text-xs text-white/60 py-4 border-t border-white/15">© 2570 สมาคมศิษย์เก่าคณะครุศาสตร์อุตสาหกรรม มจพ.</div></footer>`;
  }

  function chatFab() {
    return `<button class="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-primary text-white shadow-lg flex items-center justify-center z-40"><span class="material-symbols-outlined text-3xl">chat</span></button>`;
  }

  function adminSidebar(active, role) {
    const items = ADMIN_LINKS.filter(([, , h]) => role === "admin" || h !== "/admin/users")
      .map(
        ([icon, l, h]) =>
          `<a class="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm ${h === active ? "bg-white/15 font-bold" : "text-white/85"}"><span class="material-symbols-outlined text-xl">${icon}</span>${l}</a>`
      )
      .join("");
    return `<aside class="w-64 bg-primary text-white flex flex-col shrink-0 min-h-screen">
      <div class="px-6 py-6 border-b border-white/15 flex items-center gap-3"><img src="${KIT}ftelogo.png" class="h-10 w-10 bg-white rounded-full p-1">
        <div><p class="font-heading font-bold leading-tight">ระบบหลังบ้าน</p><p class="text-xs opacity-70">สมาคมศิษย์เก่า คอ. มจพ.</p></div></div>
      <nav class="flex-1 px-3 py-4 flex flex-col gap-1">${items}</nav>
      <div class="px-6 py-4 border-t border-white/15 text-xs"><p class="opacity-70">เข้าสู่ระบบในชื่อ</p>
        <p class="font-bold text-sm">${role === "admin" ? "ผู้ดูแลระบบ" : "กรรมการ (ตัวอย่าง)"}</p>
        <span class="inline-block mt-1 px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-bold">${role === "admin" ? "ADMIN" : "COMMITTEE"}</span></div>
    </aside>`;
  }

  window.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-user-nav]").forEach((el) => {
      el.outerHTML = userNav(el.dataset.userNav, el.dataset.member);
    });
    document.querySelectorAll("[data-user-footer]").forEach((el) => {
      el.outerHTML = userFooter() + (el.dataset.chat === "off" ? "" : chatFab());
    });
    document.querySelectorAll("[data-admin-sidebar]").forEach((el) => {
      el.outerHTML = adminSidebar(el.dataset.adminSidebar, el.dataset.role || "committee");
    });
  });
})();
