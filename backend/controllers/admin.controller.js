import { createInitialAdminService } from '../services/admin.service.js';

// ==========================================
// CREATE INITIAL ADMINISTRATOR
// ==========================================

export const createInitialAdmin = async (req, res) => {
  try {
    // Pass Postman request body to service
    const admin = await createInitialAdminService(req.body);

    // Send successful response
    return res.status(201).json({
      success: true,
      message: 'Initial administrator created successfully.',
      admin,
    });
  } catch (error) {
    // Log error on backend terminal
    console.error('Admin creation error:', error.message);

    // Send appropriate error response
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode ? error.message : 'Unable to create administrator.',
    });
  }
};
