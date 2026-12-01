import {
  createSupportEnquiry,
  getSupportEnquiries,
} from '../repositories/support-enquiry.repository.js';

import { validateSupportEnquiry } from '../validators/support-enquiry.validator.js';

export const submitSupportEnquiryService = async (requestData) => {
  const validation = validateSupportEnquiry(requestData);

  if (!validation.valid) {
    const error = new Error(validation.message);
    error.statusCode = 400;
    throw error;
  }

  return await createSupportEnquiry(validation.data);
};

export const getSupportEnquiriesService = async (query) => {
  const requestedPage = Number(query.page) || 1;
  const requestedLimit = Number(query.limit) || 10;

  const page = Math.max(1, Math.floor(requestedPage));
  const limit = Math.min(100, Math.max(1, Math.floor(requestedLimit)));

  const result = await getSupportEnquiries(page, limit);

  return {
    ...result,
    pagination: {
      page,
      limit,
      total: result.total,
      totalPages: Math.ceil(result.total / limit),
    },
  };
};
