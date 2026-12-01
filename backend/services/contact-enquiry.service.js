import {
  createContactEnquiry,
  getContactEnquiries,
} from '../repositories/contact-enquiry.repository.js';

import { validateContactEnquiry } from '../validators/contact-enquiry.validator.js';

export const submitContactEnquiryService = async (requestData) => {
  const validation = validateContactEnquiry(requestData);

  if (!validation.valid) {
    const error = new Error(validation.message);
    error.statusCode = 400;
    throw error;
  }

  return await createContactEnquiry(validation.data);
};

export const getContactEnquiriesService = async (query) => {
  const requestedPage = Number(query.page) || 1;
  const requestedLimit = Number(query.limit) || 10;

  const page = Math.max(1, Math.floor(requestedPage));

  const limit = Math.min(100, Math.max(1, Math.floor(requestedLimit)));

  const result = await getContactEnquiries(page, limit);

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
