import { adminLoginService } from '../services/admin-login.service.js';

export const adminLogin = async (req, res) => {
  try {
    const result = await adminLoginService(req.body);

    return res.status(200).json({
      success: true,
      message: 'Administrator login successful.',
      ...result,
    });
  } catch (error) {
    console.error('Admin login error:', error.message);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode ? error.message : 'Unable to process login request.',
    });
  }
};
