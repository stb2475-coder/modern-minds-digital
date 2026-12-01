import { Router } from 'express';

import {
  submitConsultationEnquiry,
  getConsultationEnquiries,
} from '../controllers/consultation-enquiry.controller.js';

import { authenticateToken } from '../middleware/authenticateToken.js';

import { authorizeRoles } from '../middleware/authorizeRoles.js';

const router = Router();

router.post('/', submitConsultationEnquiry);

router.get(
  '/',
  authenticateToken,
  authorizeRoles('admin', 'super_admin'),
  getConsultationEnquiries,
);

export default router;
