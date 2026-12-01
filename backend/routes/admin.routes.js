import { Router } from 'express';

import { createInitialAdmin } from '../controllers/admin.controller.js';

import { adminLogin } from '../controllers/admin-login.controller.js';

import { verifyBootstrapSecret } from '../middleware/verifyBootstrapSecret.js';

import { authenticateToken } from '../middleware/authenticateToken.js';

import { authorizeRoles } from '../middleware/authorizeRoles.js';

const router = Router();

// INITIAL ADMIN CREATION
router.post('/bootstrap', verifyBootstrapSecret, createInitialAdmin);

// ADMIN LOGIN
router.post('/login', adminLogin);

// PROTECTED ADMIN TEST ROUTE
router.get('/protected', authenticateToken, authorizeRoles('admin', 'super_admin'), (req, res) => {
  return res.status(200).json({
    success: true,
    message: 'You have successfully accessed a protected admin route.',
    admin: {
      id: req.user.id,
      role: req.user.role,
    },
  });
});

export default router;
