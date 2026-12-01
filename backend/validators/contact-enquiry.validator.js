export const validateContactEnquiry = (data) => {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return {
      valid: false,
      message: 'Invalid request data.',
    };
  }

  const { name, email, phone, company, service, budget, message } = data;

  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof phone !== 'string' ||
    typeof service !== 'string' ||
    typeof budget !== 'string' ||
    typeof message !== 'string'
  ) {
    return {
      valid: false,
      message: 'Please provide all required fields.',
    };
  }

  const normalizedData = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone.trim(),
    company: typeof company === 'string' ? company.trim() : '',
    service: service.trim(),
    budget: budget.trim(),
    message: message.trim(),
  };

  if (normalizedData.name.length < 2 || normalizedData.name.length > 150) {
    return {
      valid: false,
      message: 'Name must contain between 2 and 150 characters.',
    };
  }

  if (
    normalizedData.email.length > 255 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedData.email)
  ) {
    return {
      valid: false,
      message: 'Please enter a valid email address.',
    };
  }

  if (normalizedData.phone.length < 7 || normalizedData.phone.length > 30) {
    return {
      valid: false,
      message: 'Please enter a valid phone number.',
    };
  }

  if (normalizedData.company.length > 200) {
    return {
      valid: false,
      message: 'Company name cannot exceed 200 characters.',
    };
  }

  if (normalizedData.service.length < 2 || normalizedData.service.length > 150) {
    return {
      valid: false,
      message: 'Please select a valid service.',
    };
  }

  if (normalizedData.budget.length < 2 || normalizedData.budget.length > 50) {
    return {
      valid: false,
      message: 'Please select a valid budget.',
    };
  }

  if (normalizedData.message.length < 20 || normalizedData.message.length > 5000) {
    return {
      valid: false,
      message: 'Message must contain between 20 and 5000 characters.',
    };
  }

  return {
    valid: true,
    data: normalizedData,
  };
};
