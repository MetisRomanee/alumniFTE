// จับภาพหน้าจอ mockup (HTML ใน design/*/src/*.html) เป็น PNG
// ใช้: node design/tools/shoot.js [ไฟล์ html ...]   (ไม่ระบุ = ทุกไฟล์)
// - ไฟล์ใน 03-ui-user และ 07-chat-widget ได้ทั้งภาพ desktop (1440px) และ mobile (390px)
// - ไฟล์ใน 04-ui-admin ได้เฉพาะ desktop
// - ถ้าในไฟล์มี <meta name="shot" content="desktop"> จะถ่ายเฉพาะ desktop
const { chromium } = require("playwright-core");
const path = require("path");
const fs = require("fs");

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const DESIGN = path.resolve(__dirname, "..");

function allMockups() {
  return ["03-ui-user", "04-ui-admin", "07-chat-widget"].flatMap((dir) => {
    const src = path.join(DESIGN, dir, "src");
    if (!fs.existsSync(src)) return [];
    return fs.readdirSync(src).filter((f) => f.endsWith(".html")).map((f) => path.join(src, f));
  });
}

(async () => {
  const files = process.argv.slice(2).length ? process.argv.slice(2).map((f) => path.resolve(f)) : allMockups();
  const browser = await chromium.launch({ executablePath: CHROME });
  for (const file of files) {
    const html = fs.readFileSync(file, "utf8");
    const isAdmin = file.includes("04-ui-admin");
    const desktopOnly = isAdmin || /<meta name="shot" content="desktop">/.test(html);
    const outDir = path.dirname(path.dirname(file));
    const base = path.basename(file, ".html");
    const w = (html.match(/<meta name="width" content="(\d+)">/) || [])[1];
    const variants = [["desktop", { width: w ? Number(w) : 1440, height: 900 }, 1]];
    if (!desktopOnly) variants.push(["mobile", { width: 390, height: 844 }, 2]);
    for (const [name, viewport, scale] of variants) {
      const page = await browser.newPage({ viewport, deviceScaleFactor: scale });
      await page.goto("file:///" + file.replace(/\\/g, "/"), { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(400);
      const out = path.join(outDir, `${base}-${name}.png`);
      await page.screenshot({ path: out, fullPage: !/<meta name="fullpage" content="false">/.test(html) });
      console.log("saved", path.relative(DESIGN, out));
      await page.close();
    }
  }
  await browser.close();
})();
