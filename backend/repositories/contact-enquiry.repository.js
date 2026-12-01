import db from '../config/db.js';

export const createContactEnquiry = async (enquiryData) => {
  const { name, email, phone, company, service, budget, message } = enquiryData;

  const [result] = await db.execute(
    `INSERT INTO contact_enquiries
    (
      name,
      email,
      phone,
      company,
      service,
      budget,
      message
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [name, email, phone, company || null, service, budget, message],
  );

  const [rows] = await db.execute(
    `SELECT
      id,
      name,
      email,
      phone,
      company,
      service,
      budget,
      message,
      status,
      created_at,
      updated_at
    FROM contact_enquiries
    WHERE id = ?
    LIMIT 1`,
    [result.insertId],
  );

  return rows[0];
};

export const getContactEnquiries = async (page, limit) => {
  const offset = (page - 1) * limit;

  const [rows] = await db.execute(
    `SELECT
      id,
      name,
      email,
      phone,
      company,
      service,
      budget,
      message,
      status,
      created_at,
      updated_at
    FROM contact_enquiries
    ORDER BY created_at DESC, id DESC
    LIMIT ? OFFSET ?`,
    [limit, offset],
  );

  const [countRows] = await db.execute(
    `SELECT COUNT(*) AS total
    FROM contact_enquiries`,
  );

  return {
    enquiries: rows,
    total: Number(countRows[0].total),
  };
};
