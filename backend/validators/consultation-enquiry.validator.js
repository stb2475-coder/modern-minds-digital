export const validateConsultationEnquiry = (data) => {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return {
      valid: false,
      message: 'Invalid request data.',
    };
  }

  const name = String(data.name ?? '').trim();
  const email = String(data.email ?? '')
    .trim()
    .toLowerCase();
  const company = String(data.company ?? '').trim();
  const service = String(data.service ?? '').trim();
  const message = String(data.message ?? '').trim();

  if (name.length < 2 || name.length > 150) {
    return {
      valid: false,
      message: 'Name must contain between 2 and 150 characters.',
    };
  }

  if (email.length > 255 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      valid: false,
      message: 'Please provide a valid email address.',
    };
  }

  if (company.length > 200) {
    return {
      valid: false,
      message: 'Company name cannot exceed 200 characters.',
    };
  }

  if (!service || service.length > 150) {
    return {
      valid: false,
      message: 'Please select a valid service.',
    };
  }

  if (message.length < 20 || message.length > 5000) {
    return {
      valid: false,
      message: 'Message must contain between 20 and 5000 characters.',
    };
  }

  return {
    valid: true,
    data: {
      name,
      email,
      company: company || null,
      service,
      message,
    },
  };
};
