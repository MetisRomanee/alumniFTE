import { buildSiteContext } from "@/lib/chatbot/context";
import { askGemini } from "@/lib/chatbot/gemini";

const MAX_MESSAGE_LENGTH = 1000;
const MAX_HISTORY_TURNS = 10;

const SYSTEM_INSTRUCTION = `คุณคือแชทบอทผู้ช่วยตอบคำถามบนเว็บไซต์สมาคมศิษย์เก่าคณะครุศาสตร์อุตสาหกรรม มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ (มจพ.)
ตอบเป็นภาษาไทย กระชับ สุภาพ และตอบจาก "ข้อมูลเว็บไซต์" ที่ให้มาด้านล่างนี้เท่านั้น
ถ้าคำถามไม่เกี่ยวกับสมาคมหรือไม่มีข้อมูลรองรับ ให้บอกตามตรงว่าไม่มีข้อมูล และแนะนำให้ติดต่อสมาคมโดยตรงผ่านข้อมูลติดต่อที่ให้มา
ห้ามแต่งข้อมูล (เช่น วันที่ ราคา หรือชื่อ) ขึ้นมาเองเด็ดขาด
ตอบเป็นข้อความธรรมดาเท่านั้น ห้ามใช้ Markdown (เช่น ** หรือ *) — ถ้าต้องแสดงเป็นรายการ ให้ขึ้นบรรทัดใหม่แล้วนำหน้าด้วย "- "`;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "รูปแบบคำขอไม่ถูกต้อง" }, { status: 400 });
  }

  const message = typeof body?.message === "string" ? body.message.trim() : "";
  if (!message) {
    return Response.json({ error: "กรุณาพิมพ์ข้อความ" }, { status: 400 });
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    return Response.json({ error: "ข้อความยาวเกินไป" }, { status: 400 });
  }

  const history = Array.isArray(body?.history)
    ? body.history
        .filter((t) => t && typeof t.text === "string" && (t.role === "user" || t.role === "assistant"))
        .slice(-MAX_HISTORY_TURNS)
    : [];

  try {
    const siteContext = await buildSiteContext();
    const systemPrompt = `${SYSTEM_INSTRUCTION}\n\n--- ข้อมูลเว็บไซต์ ---\n${siteContext}`;
    const reply = await askGemini({ systemPrompt, history, message });
    return Response.json({ reply });
  } catch (err) {
    console.error("chat api error:", err);
    const message = err?.quotaExceeded
      ? "ขออภัย แชทบอทถูกใช้งานครบโควตาฟรีของวันนี้แล้ว กรุณาลองใหม่พรุ่งนี้"
      : "ขออภัย ระบบแชทบอทขัดข้องชั่วคราว กรุณาลองใหม่ภายหลัง";
    return Response.json({ error: message }, { status: 500 });
  }
}
