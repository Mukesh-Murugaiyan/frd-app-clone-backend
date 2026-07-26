import { Router } from 'express';
import {
  getDiscoverFeed,
  getUserById,
  updateProfile,
  createOrUpdateProfile,
  getMyProfile,
} from '../controllers/user.controller.js';
import { authenticateJwt } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/discover', authenticateJwt, getDiscoverFeed);
router.post('/profile', authenticateJwt, createOrUpdateProfile);
router.get('/profile', authenticateJwt, getMyProfile);
router.put('/profile', authenticateJwt, updateProfile);
router.get('/:id', authenticateJwt, getUserById);

export default router;
