import mysql from "mysql2/promise";

// connection pool ตัวเดียวใช้ร่วมกันทั้งแอป (server-side เท่านั้น)
// เก็บไว้บน globalThis แทนตัวแปรโมดูลเฉย ๆ เพราะ Next dev server ทำ hot-reload ไฟล์นี้บ่อยมาก
// (ทุกครั้งที่แก้โค้ด) ถ้าใช้ตัวแปรโมดูลธรรมดา แต่ละรอบ reload จะสร้าง pool ใหม่ทับของเก่าโดยไม่ปิด
// connection เดิมก่อน สะสมจนชน MySQL connection limit ("Too many connections") ได้
const globalForPool = globalThis;

export function getPool() {
  if (!globalForPool.__mysqlPool) {
    globalForPool.__mysqlPool = mysql.createPool({
      host: process.env.DB_HOST || "127.0.0.1",
      port: Number(process.env.DB_PORT) || 3306,
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME || "alumni_fte",
      waitForConnections: true,
      connectionLimit: 10,
    });
  }
  return globalForPool.__mysqlPool;
}

export async function query(sql, params) {
  const [rows] = await getPool().query(sql, params);
  return rows;
}
