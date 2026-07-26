import { Router } from 'express';
import { body } from 'express-validator';
import {
  register,
  login,
  sendOTP,
  verifyOTP,
  getMe,
} from '../controllers/auth.controller.js';
import { authenticateJwt } from '../middleware/auth.middleware.js';
import { handleValidationErrors } from '../middleware/validate.middleware.js';

const router = Router();

router.post(
  '/signup',
  [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  ],
  handleValidationErrors,
  register
);

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  handleValidationErrors,
  login
);

router.post(
  '/send-otp',
  [body('phoneNumber').notEmpty().withMessage('Phone number is required')],
  handleValidationErrors,
  sendOTP
);

router.post(
  '/verify-otp',
  [
    body('phoneNumber').notEmpty().withMessage('Phone number is required'),
    body('otpCode').notEmpty().withMessage('OTP code is required'),
  ],
  handleValidationErrors,
  verifyOTP
);

router.get('/me', authenticateJwt, getMe);

export default router;
