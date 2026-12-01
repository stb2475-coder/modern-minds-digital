import db from '../config/db.js';

// Find admin by email.
export const findAdminByEmail = async (email) => {
  const [rows] = await db.execute(
    `SELECT
       id,
       full_name,
       email,
       password_hash,
       role,
       status
     FROM admin_users
     WHERE email = ?
     LIMIT 1`,
    [email],
  );

  return rows[0] || null;
};

// Update the last login timestamp.
export const updateAdminLastLogin = async (adminId) => {
  await db.execute(
    `UPDATE admin_users
     SET last_login_at = CURRENT_TIMESTAMP
     WHERE id = ?`,
    [adminId],
  );
};

// Create the first admin safely.
export const createInitialAdminAtomically = async (adminData) => {
  const connection = await db.getConnection();

  let lockAcquired = false;

  try {
    const [lockRows] = await connection.query(
      `SELECT GET_LOCK(
        'modern_minds_initial_admin_bootstrap',
        10
      ) AS acquired`,
    );

    if (lockRows[0].acquired !== 1) {
      const error = new Error('Unable to acquire initial admin creation lock.');

      error.statusCode = 503;
      throw error;
    }

    lockAcquired = true;

    const [existingAdmins] = await connection.execute('SELECT id FROM admin_users LIMIT 1');

    if (existingAdmins.length > 0) {
      const error = new Error('Initial administrator already exists.');

      error.statusCode = 409;
      throw error;
    }

    const { full_name, email, password_hash, role } = adminData;

    const [result] = await connection.execute(
      `INSERT INTO admin_users
       (
         full_name,
         email,
         password_hash,
         role,
         status,
         password_changed_at
       )
       VALUES (?, ?, ?, ?, 'active', CURRENT_TIMESTAMP)`,
      [full_name, email, password_hash, role],
    );

    return result.insertId;
  } finally {
    if (lockAcquired) {
      try {
        await connection.query(
          `SELECT RELEASE_LOCK(
            'modern_minds_initial_admin_bootstrap'
          )`,
        );
      } finally {
        connection.release();
      }
    } else {
      connection.release();
    }
  }
};
