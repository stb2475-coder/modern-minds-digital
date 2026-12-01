import {
  submitConsultationEnquiry as submitConsultationEnquiryService,
  fetchConsultationEnquiries,
} from '../services/consultation-enquiry.service.js';

export const submitConsultationEnquiry = async (req, res) => {
  try {
    const result = await submitConsultationEnquiryService(req.body);

    return res.status(201).json(result);
  } catch (error) {
    console.error('Consultation enquiry submission error:', error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode === 400 ? error.message : 'Unable to submit consultation enquiry.',
    });
  }
};

export const getConsultationEnquiries = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const result = await fetchConsultationEnquiries(page, limit);

    return res.status(200).json(result);
  } catch (error) {
    console.error('Consultation enquiry retrieval error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve consultation enquiries.',
    });
  }
};
