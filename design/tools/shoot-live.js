// จับภาพหน้าจอเว็บไซต์จริงที่รันอยู่ (npm run dev) เป็นหลักฐาน Responsive Design
// ใช้: node design/tools/shoot-live.js http://localhost:3123
const { chromium } = require("playwright-core");
const path = require("path");
const fs = require("fs");

const BASE = process.argv[2] || "http://localhost:3000";
const OUT = path.resolve(__dirname, "..", "03-ui-user", "existing");
const ROUTES = [
  ["user-00-home", "/"],
  ["user-01-login", "/login"],
  ["user-02-register-current", "/register"],
  ["user-10-about", "/about"],
  ["user-11-news", "/news"],
  ["user-12-scholarships", "/scholarships"],
  ["user-13-notable-alumni", "/notable-alumni"],
  ["user-14-contact", "/contact"],
];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });
  for (const [name, route] of ROUTES) {
    for (const [variant, viewport, scale] of [["desktop", { width: 1440, height: 900 }, 1], ["mobile", { width: 390, height: 844 }, 2]]) {
      const page = await browser.newPage({ viewport, deviceScaleFactor: scale });
      await page.goto(BASE + route, { waitUntil: "networkidle", timeout: 180000 });
      // เลื่อนลงจนสุดเพื่อให้ ScrollReveal แสดงทุกส่วน แล้วกลับขึ้นบน
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(800);
      const out = path.join(OUT, `${name}-${variant}.png`);
      await page.screenshot({ path: out, fullPage: true });
      console.log("saved", path.relative(path.resolve(__dirname, ".."), out));
      await page.close();
    }
  }
  await browser.close();
})();
