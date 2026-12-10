// เรนเดอร์ไดอะแกรมที่วาดด้วย HTML (v2/src/*.html) เป็น PNG 300 dpi และ PDF (เวกเตอร์)
// ความกว้างหน้า = 552 px (CSS) = 14.6 ซม. = ความกว้างพื้นที่พิมพ์ A4 แนวตั้ง -> วางในเล่มที่ 100% ได้พอดี
// ใช้: node design/v2/shoot-html.js [ไฟล์ html ...]   (ไม่ระบุ = ทุกไฟล์ใน v2/src)
const { chromium } = require("../tools/node_modules/playwright-core");
const path = require("path");
const fs = require("fs");

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const SRC = path.join(__dirname, "src");
const files = process.argv.slice(2).length
  ? process.argv.slice(2).map((f) => path.resolve(f))
  : fs.readdirSync(SRC).filter((f) => f.endsWith(".html")).map((f) => path.join(SRC, f));

(async () => {
  const browser = await chromium.launch({ executablePath: CHROME });
  for (const file of files) {
    const base = path.basename(file, ".html");
    const page = await browser.newPage({ viewport: { width: 552, height: 400 }, deviceScaleFactor: 300 / 96 });
    await page.goto("file:///" + file.split(path.sep).join("/"));
    await page.evaluate(() => document.fonts.ready);
    const el = await page.$("#figure");
    await el.screenshot({ path: path.join(__dirname, "png", base + ".png") });
    const box = await el.boundingBox();
    await page.pdf({ path: path.join(__dirname, "vector", base + ".pdf"), width: "552px", height: Math.ceil(box.height + 2) + "px", printBackground: true, pageRanges: "1" });
    console.log("saved png/" + base + ".png + vector/" + base + ".pdf");
    await page.close();
  }
  await browser.close();
})();
