import { Router } from 'express';

import {
  submitContactEnquiry,
  getContactEnquiries,
} from '../controllers/contact-enquiry.controller.js';

import { authenticateToken } from '../middleware/authenticateToken.js';

import { authorizeRoles } from '../middleware/authorizeRoles.js';

const router = Router();

// Public route: website visitors can submit enquiries.
router.post('/', submitContactEnquiry);

// Protected route: only authenticated administrators can view enquiries.
router.get('/', authenticateToken, authorizeRoles('admin', 'super_admin'), getContactEnquiries);

export default router;
