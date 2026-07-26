import { Response } from 'express';
import { store, MessageRecord } from '../models/store.js';
import { successResponse, errorResponse } from '../utils/response.js';
import { AuthenticatedRequest } from '../middleware/auth.middleware.js';

export const getMatchMessages = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { matchId } = req.params;
    const messages = store.getMatchMessages(matchId);
    return successResponse(res, messages, 'Chat history retrieved successfully.');
  } catch (error: any) {
    return errorResponse(res, 'Error fetching chat messages.', 500, error.message);
  }
};

export const sendMessage = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const senderId = req.user?.userId || 'user_alex_123';
    const { matchId } = req.params;
    const { text, receiverId } = req.body;

    if (!text || !text.trim()) {
      return errorResponse(res, 'Message text cannot be empty.', 400);
    }

    const newMessage: MessageRecord = {
      id: `msg_${Date.now()}`,
      matchId,
      senderId,
      receiverId: receiverId || 'user_sophia_456',
      text,
      createdAt: new Date().toISOString(),
      read: false,
    };

    const saved = store.addMessage(newMessage);
    return successResponse(res, saved, 'Message sent successfully.', 201);
  } catch (error: any) {
    return errorResponse(res, 'Error sending message.', 500, error.message);
  }
};
