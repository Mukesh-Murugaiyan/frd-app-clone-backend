import { Response } from 'express';
import { store, SocialEvent } from '../models/store.js';
import { successResponse, errorResponse } from '../utils/response.js';
import { AuthenticatedRequest } from '../middleware/auth.middleware.js';

export const getEvents = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const events = store.getAllEvents();
    return successResponse(res, events, 'Social events fetched successfully.');
  } catch (error: any) {
    return errorResponse(res, 'Error fetching social events.', 500, error.message);
  }
};

export const createEvent = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const hostId = req.user?.userId || 'user_alex_123';
    const host = store.getUserById(hostId);

    const { title, description, category, date, time, location, distanceKm, maxAttendees, price, image } = req.body;

    const newEvent: SocialEvent = {
      id: `event_${Date.now()}`,
      title,
      description,
      category: category || 'Coffee & Board Games',
      hostName: host?.fullName || 'Alex Morgan',
      hostAvatar: host?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
      date: date || 'Sat, Upcoming',
      time: time || '4:00 PM - 6:00 PM',
      location: location || 'Downtown SF',
      distanceKm: distanceKm || 1.5,
      attendeesCount: 1,
      maxAttendees: maxAttendees || 15,
      attendeeIds: [hostId],
      image: image || 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=800&q=80',
      price: price || 'Free',
    };

    const saved = store.createEvent(newEvent);
    return successResponse(res, saved, 'Social event created successfully!', 201);
  } catch (error: any) {
    return errorResponse(res, 'Error creating event.', 500, error.message);
  }
};

export const joinEvent = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?.userId || 'user_alex_123';
    const { id } = req.params;

    const updatedEvent = store.joinEvent(id, userId);
    if (!updatedEvent) {
      return errorResponse(res, 'Event not found.', 404);
    }

    return successResponse(res, updatedEvent, 'You joined this social event!');
  } catch (error: any) {
    return errorResponse(res, 'Error joining event.', 500, error.message);
  }
};
