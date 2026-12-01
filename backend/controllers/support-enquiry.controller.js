import {
  submitSupportEnquiryService,
  getSupportEnquiriesService,
} from '../services/support-enquiry.service.js';

export const submitSupportEnquiry = async (req, res) => {
  try {
    const enquiry = await submitSupportEnquiryService(req.body);

    return res.status(201).json({
      success: true,
      message: 'Your support enquiry has been submitted successfully.',
      enquiry,
    });
  } catch (error) {
    console.error('Support enquiry submission error:', error.message);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode
        ? error.message
        : 'Unable to submit your enquiry. Please try again.',
    });
  }
};

export const getSupportEnquiries = async (req, res) => {
  try {
    const result = await getSupportEnquiriesService(req.query);

    return res.status(200).json({
      success: true,
      message: 'Support enquiries retrieved successfully.',
      ...result,
    });
  } catch (error) {
    console.error('Support enquiry retrieval error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve support enquiries.',
    });
  }
};
