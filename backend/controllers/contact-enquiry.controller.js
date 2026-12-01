import {
  submitContactEnquiryService,
  getContactEnquiriesService,
} from '../services/contact-enquiry.service.js';

export const submitContactEnquiry = async (req, res) => {
  try {
    const enquiry = await submitContactEnquiryService(req.body);

    return res.status(201).json({
      success: true,
      message: 'Your contact enquiry has been submitted successfully.',
      enquiry,
    });
  } catch (error) {
    console.error('Contact enquiry submission error:', error.message);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode
        ? error.message
        : 'Unable to submit your enquiry. Please try again.',
    });
  }
};

export const getContactEnquiries = async (req, res) => {
  try {
    const result = await getContactEnquiriesService(req.query);

    return res.status(200).json({
      success: true,
      message: 'Contact enquiries retrieved successfully.',
      ...result,
    });
  } catch (error) {
    console.error('Contact enquiry retrieval error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve contact enquiries.',
    });
  }
};
