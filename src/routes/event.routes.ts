import { Router } from 'express';
import { body } from 'express-validator';
import { getEvents, createEvent, joinEvent } from '../controllers/event.controller.js';
import { authenticateJwt } from '../middleware/auth.middleware.js';
import { handleValidationErrors } from '../middleware/validate.middleware.js';

const router = Router();

router.get('/', authenticateJwt, getEvents);

router.post(
  '/',
  authenticateJwt,
  [
    body('title').trim().notEmpty().withMessage('Event title is required'),
    body('description').trim().notEmpty().withMessage('Description is required'),
  ],
  handleValidationErrors,
  createEvent
);

router.post('/:id/join', authenticateJwt, joinEvent);

export default router;
