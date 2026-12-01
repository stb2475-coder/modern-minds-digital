import db from '../config/db.js';

export const createConsultationEnquiry = async (data) => {
  const [result] = await db.execute(
    `INSERT INTO consultation_enquiries
      (name, email, company, service, message)
     VALUES (?, ?, ?, ?, ?)`,
    [data.name, data.email, data.company, data.service, data.message],
  );

  const [rows] = await db.execute(
    `SELECT
      id,
      name,
      email,
      company,
      service,
      message,
      status,
      created_at,
      updated_at
     FROM consultation_enquiries
     WHERE id = ?`,
    [result.insertId],
  );

  return rows[0];
};

export const getConsultationEnquiries = async (page, limit) => {
  const offset = (page - 1) * limit;

  const [rows] = await db.execute(
    `SELECT
      id,
      name,
      email,
      company,
      service,
      message,
      status,
      created_at,
      updated_at
     FROM consultation_enquiries
     ORDER BY created_at DESC, id DESC
     LIMIT ? OFFSET ?`,
    [limit, offset],
  );

  const [countRows] = await db.execute(
    `SELECT COUNT(*) AS total
     FROM consultation_enquiries`,
  );

  return {
    enquiries: rows,
    total: Number(countRows[0].total),
  };
};
