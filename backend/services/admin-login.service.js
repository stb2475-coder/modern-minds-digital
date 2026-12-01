import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

import { findAdminByEmail, updateAdminLastLogin } from '../repositories/admin.repository.js';

import { validateAdminLogin } from '../validators/admin-login.validator.js';

export const adminLoginService = async (requestData) => {
  // 1. Validate request.
  const validation = validateAdminLogin(requestData);

  if (!validation.valid) {
    const error = new Error(validation.message);
    error.statusCode = 400;
    throw error;
  }

  const { email, password } = validation.data;

  // 2. Find administrator.
  const admin = await findAdminByEmail(email);

  // Use a generic error to avoid revealing whether an email exists.
  if (!admin) {
    const error = new Error('Invalid email or password.');
    error.statusCode = 401;
    throw error;
  }

  // 3. Verify password.
  const passwordMatches = await bcrypt.compare(password, admin.password_hash);

  if (!passwordMatches) {
    const error = new Error('Invalid email or password.');
    error.statusCode = 401;
    throw error;
  }

  // 4. Check account status.
  if (admin.status !== 'active') {
    const error = new Error('Your administrator account is disabled.');
    error.statusCode = 403;
    throw error;
  }

  // 5. Check administrator role.
  if (!['admin', 'super_admin'].includes(admin.role)) {
    const error = new Error('You are not authorized to access this area.');
    error.statusCode = 403;
    throw error;
  }

  // 6. Ensure JWT configuration exists.
  if (!process.env.JWT_SECRET || !process.env.JWT_ISSUER || !process.env.JWT_AUDIENCE) {
    throw new Error('JWT configuration is missing.');
  }

  // 7. Generate access token.
  const accessToken = jwt.sign(
    {
      role: admin.role,
    },
    process.env.JWT_SECRET,
    {
      subject: String(admin.id),
      expiresIn: process.env.JWT_EXPIRES_IN || '15m',
      issuer: process.env.JWT_ISSUER,
      audience: process.env.JWT_AUDIENCE,
    },
  );

  // 8. Update last login.
  await updateAdminLastLogin(admin.id);

  // 9. Return safe response.
  return {
    admin: {
      id: admin.id,
      full_name: admin.full_name,
      email: admin.email,
      role: admin.role,
    },
    accessToken,
    tokenType: 'Bearer',
    expiresIn: process.env.JWT_EXPIRES_IN || '15m',
  };
};
