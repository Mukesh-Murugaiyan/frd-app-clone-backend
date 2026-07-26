import { Router } from 'express';
import { body } from 'express-validator';
import { handleSwipe, getMatches } from '../controllers/match.controller.js';
import { authenticateJwt } from '../middleware/auth.middleware.js';
import { handleValidationErrors } from '../middleware/validate.middleware.js';

const router = Router();

router.post(
  '/swipe',
  authenticateJwt,
  [
    body('targetUserId').notEmpty().withMessage('targetUserId is required'),
    body('action').isIn(['like', 'pass', 'superlike']).withMessage('Action must be like, pass, or superlike'),
  ],
  handleValidationErrors,
  handleSwipe
);

router.get('/', authenticateJwt, getMatches);

export default router;
