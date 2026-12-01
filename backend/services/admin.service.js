import bcrypt from 'bcryptjs';

import { createInitialAdminAtomically } from '../repositories/admin.repository.js';

import { validateInitialAdmin } from '../validators/admin.validator.js';

export const createInitialAdminService = async (requestData) => {
  // 1. Validate incoming data
  const validation = validateInitialAdmin(requestData);

  if (!validation.valid) {
    const error = new Error(validation.message);
    error.statusCode = 400;
    throw error;
  }

  const { full_name, email, password } = validation.data;

  // 2. Hash password
  const passwordHash = await bcrypt.hash(password, 12);

  // 3. Create the initial admin atomically
  const adminId = await createInitialAdminAtomically({
    full_name,
    email,
    password_hash: passwordHash,
    role: 'admin',
  });

  // 4. Return safe details
  return {
    id: adminId,
    full_name,
    email,
    role: 'admin',
    status: 'active',
  };
};
