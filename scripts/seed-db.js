// สคริปต์ตั้งค่าฐานข้อมูลเริ่มต้น: รัน db/schema.sql แล้ว seed บัญชีแอดมิน 1 บัญชี
// ใช้งาน: node scripts/seed-db.js [username]
// ต้องมี XAMPP MySQL รันอยู่ก่อน และมีไฟล์ .env.local ตั้งค่าการเชื่อมต่อไว้แล้ว

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");

function loadEnvLocal() {
  const envPath = path.join(__dirname, "..", ".env.local");
  const content = fs.readFileSync(envPath, "utf8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if (!(key in process.env)) process.env[key] = value;
  }
}

function generatePassword() {
  return crypto.randomBytes(9).toString("base64url");
}

async function main() {
  loadEnvLocal();

  const username = process.argv[2] || "admin";
  const password = generatePassword();

  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    multipleStatements: true,
  });

  const schemaSql = fs.readFileSync(
    path.join(__dirname, "..", "db", "schema.sql"),
    "utf8"
  );
  await connection.query(schemaSql);
  await connection.query(`USE ${process.env.DB_NAME || "alumni_fte"}`);

  const passwordHash = await bcrypt.hash(password, 10);
  await connection.query(
    `INSERT INTO admin_users (username, password_hash) VALUES (?, ?)
     ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash)`,
    [username, passwordHash]
  );

  await connection.end();

  console.log("ตั้งค่าฐานข้อมูลเสร็จแล้ว");
  console.log("บัญชีแอดมิน (จดไว้ รหัสผ่านจะไม่แสดงซ้ำอีก):");
  console.log(`  username: ${username}`);
  console.log(`  password: ${password}`);
}

main().catch((err) => {
  console.error("Seed ฐานข้อมูลล้มเหลว:", err);
  process.exit(1);
});
