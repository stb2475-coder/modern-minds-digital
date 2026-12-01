import db from '../config/db.js';

export const createSupportEnquiry = async (enquiryData) => {
  const { name, email, message } = enquiryData;

  const [result] = await db.execute(
    `INSERT INTO support_enquiries
      (name, email, message)
     VALUES (?, ?, ?)`,
    [name, email, message],
  );

  const [rows] = await db.execute(
    `SELECT
       id,
       name,
       email,
       message,
       status,
       created_at,
       updated_at
     FROM support_enquiries
     WHERE id = ?
     LIMIT 1`,
    [result.insertId],
  );

  return rows[0];
};

export const getSupportEnquiries = async (page, limit) => {
  const offset = (page - 1) * limit;

  const [rows] = await db.execute(
    `SELECT
       id,
       name,
       email,
       message,
       status,
       created_at,
       updated_at
     FROM support_enquiries
     ORDER BY created_at DESC, id DESC
     LIMIT ? OFFSET ?`,
    [limit, offset],
  );

  const [countRows] = await db.execute(
    `SELECT COUNT(*) AS total
     FROM support_enquiries`,
  );

  return {
    enquiries: rows,
    total: Number(countRows[0].total),
  };
};
