// แปลงข้อความธรรมดา (ที่แอดมินพิมพ์ในกล่องข้อความ) เป็น HTML แบบง่าย และแปลงกลับ
// เพื่อให้แอดมินไม่ต้องรู้จัก HTML เลย แค่พิมพ์และเว้นบรรทัดว่างเพื่อขึ้นย่อหน้าใหม่
// ทั้งสองฟังก์ชันนี้เป็นคู่กัน (round-trip) ตราบใดที่ body ในฐานข้อมูลถูกสร้างจาก plainTextToHtml เท่านั้น

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function unescapeHtml(text) {
  return text
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

export function plainTextToHtml(text) {
  const paragraphs = text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return paragraphs
    .map((p) => `<p>${escapeHtml(p).replace(/\n/g, "<br>")}</p>`)
    .join("\n");
}

export function htmlToPlainText(html) {
  if (!html) return "";
  return html
    .split(/<\/p>\s*<p>/)
    .map((chunk) =>
      unescapeHtml(chunk.replace(/^<p>/, "").replace(/<\/p>$/, "").replace(/<br\s*\/?>/g, "\n"))
    )
    .join("\n\n");
}
