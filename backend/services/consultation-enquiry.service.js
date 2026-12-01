import { validateConsultationEnquiry } from '../validators/consultation-enquiry.validator.js';

import {
  createConsultationEnquiry,
  getConsultationEnquiries,
} from '../repositories/consultation-enquiry.repository.js';

export const submitConsultationEnquiry = async (data) => {
  const validation = validateConsultationEnquiry(data);

  if (!validation.valid) {
    const error = new Error(validation.message);
    error.statusCode = 400;
    throw error;
  }

  const enquiry = await createConsultationEnquiry(validation.data);

  return {
    success: true,
    message: 'Consultation enquiry submitted successfully.',
    enquiry,
  };
};

export const fetchConsultationEnquiries = async (page = 1, limit = 10) => {
  const safePage = Math.max(1, Number.parseInt(page, 10) || 1);
  const safeLimit = Math.min(100, Math.max(1, Number.parseInt(limit, 10) || 10));

  const result = await getConsultationEnquiries(safePage, safeLimit);

  return {
    success: true,
    message: 'Consultation enquiries retrieved successfully.',
    enquiries: result.enquiries,
    total: result.total,
    pagination: {
      page: safePage,
      limit: safeLimit,
      total: result.total,
      totalPages: Math.ceil(result.total / safeLimit),
    },
  };
};
