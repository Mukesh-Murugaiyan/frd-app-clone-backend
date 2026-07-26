import { Router } from 'express';
import { body } from 'express-validator';
import { getMatchMessages, sendMessage } from '../controllers/chat.controller.js';
import { authenticateJwt } from '../middleware/auth.middleware.js';
import { handleValidationErrors } from '../middleware/validate.middleware.js';

const router = Router();

router.get('/:matchId/messages', authenticateJwt, getMatchMessages);

router.post(
  '/:matchId/messages',
  authenticateJwt,
  [body('text').trim().notEmpty().withMessage('Message text cannot be empty')],
  handleValidationErrors,
  sendMessage
);

export default router;
