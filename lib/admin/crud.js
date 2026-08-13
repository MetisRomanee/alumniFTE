import { query } from "@/lib/db";

// ฟังก์ชัน CRUD กลางสำหรับตารางที่มีโครงสร้างแบบ "list ของ record ธรรมดา"
// (news, notable_alumni, events, info_systems)
//
// สำคัญ: table/orderBy/คีย์ของ data มาจาก config ที่เขียนไว้ในโค้ดของเราเองเท่านั้น
// (ดู app/admin/<entity>/config.js) ไม่เคยรับมาจาก input ของผู้ใช้โดยตรง
// จึงปลอดภัยที่จะประกอบเป็นส่วนหนึ่งของ SQL ได้ ส่วน "ค่า" ของข้อมูลใช้ placeholder (?) เสมอ

export function listRecords(table, orderBy = "id ASC") {
  return query(`SELECT * FROM ${table} ORDER BY ${orderBy}`);
}

export async function getRecord(table, id) {
  const rows = await query(`SELECT * FROM ${table} WHERE id = ?`, [id]);
  return rows[0] || null;
}

export async function createRecord(table, data) {
  const columns = Object.keys(data);
  const placeholders = columns.map(() => "?").join(", ");
  const values = columns.map((col) => data[col]);

  const result = await query(
    `INSERT INTO ${table} (${columns.join(", ")}) VALUES (${placeholders})`,
    values
  );
  return result.insertId;
}

export async function updateRecord(table, id, data) {
  const columns = Object.keys(data);
  const setClause = columns.map((col) => `${col} = ?`).join(", ");
  const values = columns.map((col) => data[col]);

  await query(`UPDATE ${table} SET ${setClause} WHERE id = ?`, [...values, id]);
}

export async function deleteRecord(table, id) {
  await query(`DELETE FROM ${table} WHERE id = ?`, [id]);
}
