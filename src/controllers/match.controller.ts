import { Response } from 'express';
import { store } from '../models/store.js';
import { successResponse, errorResponse } from '../utils/response.js';
import { AuthenticatedRequest } from '../middleware/auth.middleware.js';

export const handleSwipe = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const fromUserId = req.user?.userId || 'user_alex_123';
    const { targetUserId, action } = req.body;

    if (!targetUserId || !action) {
      return errorResponse(res, 'targetUserId and action (like, pass, superlike) are required.', 400);
    }

    const result = store.recordSwipe({
      id: `swipe_${Date.now()}`,
      fromUserId,
      toUserId: targetUserId,
      action,
      createdAt: new Date().toISOString(),
    });

    if (result.isMatch && result.match) {
      const matchedUser = store.getUserById(targetUserId);
      return successResponse(
        res,
        {
          isMatch: true,
          match: result.match,
          matchedUser,
        },
        'It is a Match! 🎉'
      );
    }

    return successResponse(
      res,
      { isMatch: false },
      `Swiped ${action} on user successfully.`
    );
  } catch (error: any) {
    return errorResponse(res, 'Error processing swipe action.', 500, error.message);
  }
};

export const getMatches = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?.userId || 'user_alex_123';
    const matches = store.getUserMatches(userId);
    return successResponse(res, matches, 'Matches list retrieved successfully.');
  } catch (error: any) {
    return errorResponse(res, 'Error retrieving matches.', 500, error.message);
  }
};
