const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.6-flash";

// สถานะ HTTP ที่ถือว่า "ชั่วคราว" ของฝั่ง Gemini เอง (โมเดลโหลดสูง/ชนโควต้าเป็นพัก ๆ) คุ้มค่าที่จะลองใหม่อัตโนมัติ
// ต่างจาก 400 (request ผิด) หรือ 403 (key ผิด) ที่ retry ไปก็ยังพังเหมือนเดิม ไม่ควรลองซ้ำให้เสียเวลา
const RETRYABLE_STATUS = new Set([429, 503]);
const RETRY_DELAYS_MS = [1000, 2000];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function callGemini(apiKey, systemPrompt, contents) {
  return fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents,
        // maxOutputTokens ต้องเผื่อสูง เพราะ gemini-3.6-flash หัก "thinking" tokens จาก budget เดียวกันนี้ด้วย
        // (เจอเคสจริง: ตอบสั้น ๆ แต่ thoughtsTokenCount กิน token ไปหลายร้อยจนคำตอบขาดกลางคำที่ 1024)
        generationConfig: { temperature: 0.4, maxOutputTokens: 8192 },
      }),
    }
  );
}

// เรียก Google Gemini API (free tier) แบบ REST ตรง ๆ — ไม่มี official SDK แบบเบาเท่า fetch
// จึงไม่ผูกกับ SDK ตัวไหนเป็นพิเศษ, คืนเฉพาะข้อความคำตอบเป็น string
export async function askGemini({ systemPrompt, history, message }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("ยังไม่ได้ตั้งค่า GEMINI_API_KEY");
  }

  const contents = [
    ...history.map((turn) => ({
      role: turn.role === "assistant" ? "model" : "user",
      parts: [{ text: turn.text }],
    })),
    { role: "user", parts: [{ text: message }] },
  ];

  let res;
  let errBody = "";
  for (let attempt = 0; attempt <= RETRY_DELAYS_MS.length; attempt++) {
    res = await callGemini(apiKey, systemPrompt, contents);
    if (res.ok) break;

    errBody = await res.text().catch(() => "");
    if (!RETRYABLE_STATUS.has(res.status) || attempt === RETRY_DELAYS_MS.length) break;
    await sleep(RETRY_DELAYS_MS[attempt]);
  }

  if (!res.ok) {
    const err = new Error(`Gemini API error ${res.status}: ${errBody}`);
    err.status = res.status;
    err.quotaExceeded = res.status === 429 && /generate_content_free_tier_requests/.test(errBody);
    throw err;
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") || "";
  if (!text) {
    throw new Error("Gemini ไม่ส่งคำตอบกลับมา (อาจถูกบล็อกด้วย safety filter)");
  }
  return text;
}
