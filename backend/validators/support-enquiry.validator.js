export const validateSupportEnquiry = (data) => {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return {
      valid: false,
      message: 'Invalid request data.',
    };
  }

  const { name, email, message } = data;

  if (typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string') {
    return {
      valid: false,
      message: 'Name, email and message are required.',
    };
  }

  const normalizedName = name.trim();
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedMessage = message.trim();

  if (normalizedName.length < 2 || normalizedName.length > 150) {
    return {
      valid: false,
      message: 'Name must contain between 2 and 150 characters.',
    };
  }

  if (normalizedEmail.length > 255 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return {
      valid: false,
      message: 'Please enter a valid email address.',
    };
  }

  if (normalizedMessage.length < 10 || normalizedMessage.length > 5000) {
    return {
      valid: false,
      message: 'Message must contain between 10 and 5000 characters.',
    };
  }

  return {
    valid: true,
    data: {
      name: normalizedName,
      email: normalizedEmail,
      message: normalizedMessage,
    },
  };
};
