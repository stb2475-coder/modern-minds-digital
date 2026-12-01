import { Router } from 'express';

import {
  submitSupportEnquiry,
  getSupportEnquiries,
} from '../controllers/support-enquiry.controller.js';

import { authenticateToken } from '../middleware/authenticateToken.js';

import { authorizeRoles } from '../middleware/authorizeRoles.js';

const router = Router();

// Public route: website visitors can submit support enquiries.
router.post('/', submitSupportEnquiry);

// Protected route: only authenticated admins can view enquiries.
router.get('/', authenticateToken, authorizeRoles('admin', 'super_admin'), getSupportEnquiries);

export default router;
