import { Router } from 'express';
import authRoutes from './auth.routes.js';
import userRoutes from './user.routes.js';
import matchRoutes from './match.routes.js';
import chatRoutes from './chat.routes.js';
import eventRoutes from './event.routes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/user', userRoutes);
router.use('/matches', matchRoutes);
router.use('/chats', chatRoutes);
router.use('/events', eventRoutes);

export default router;
