export const validateInitialAdmin = (data) => {
  // 1. Extract fields from request body
  const { full_name, email, password } = data;

  // 2. Check required fields
  if (!full_name || !email || !password) {
    return {
      valid: false,
      message: 'Full name, email and password are required.',
    };
  }

  // 3. Check data types
  if (typeof full_name !== 'string' || typeof email !== 'string' || typeof password !== 'string') {
    return {
      valid: false,
      message: 'All fields must contain valid text values.',
    };
  }

  // 4. Normalize name and email
  const normalizedName = full_name.trim();
  const normalizedEmail = email.trim().toLowerCase();

  // 5. Validate full name
  if (normalizedName.length < 2 || normalizedName.length > 150) {
    return {
      valid: false,
      message: 'Full name must contain between 2 and 150 characters.',
    };
  }

  // 6. Validate email
  if (normalizedEmail.length > 255 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return {
      valid: false,
      message: 'Please enter a valid email address.',
    };
  }

  // 7. Validate password
  if (password.length < 12 || Buffer.byteLength(password, 'utf8') > 72) {
    return {
      valid: false,
      message: 'Password must contain at least 12 characters and no more than 72 UTF-8 bytes.',
    };
  }

  // 8. Return validated and normalized data
  return {
    valid: true,
    data: {
      full_name: normalizedName,
      email: normalizedEmail,
      password,
    },
  };
};
