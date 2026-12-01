export const validateAdminLogin = (data) => {
  if (!data || typeof data !== 'object') {
    return {
      valid: false,
      message: 'Invalid request data.',
    };
  }

  const { email, password } = data;

  if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
    return {
      valid: false,
      message: 'Email and password are required.',
    };
  }

  const normalizedEmail = email.trim().toLowerCase();

  if (normalizedEmail.length > 255 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return {
      valid: false,
      message: 'Please enter a valid email address.',
    };
  }

  if (Buffer.byteLength(password, 'utf8') > 72) {
    return {
      valid: false,
      message: 'Invalid email or password.',
    };
  }

  return {
    valid: true,
    data: {
      email: normalizedEmail,
      password,
    },
  };
};
