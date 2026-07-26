import { Response } from 'express';
import { store } from '../models/store.js';
import { supabase, isSupabaseConfigured } from '../config/supabase.js';
import { successResponse, errorResponse } from '../utils/response.js';
import { AuthenticatedRequest } from '../middleware/auth.middleware.js';

export const getDiscoverFeed = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const currentUserId = req.user?.userId || 'user_alex_123';
    const mode = (req.query.mode as 'dating' | 'friendship' | 'all') || 'all';

    const profiles = store.getDiscoverUsers(currentUserId, mode);
    return successResponse(res, profiles, 'Discover profiles fetched successfully.');
  } catch (error: any) {
    return errorResponse(res, 'Error loading discover feed.', 500, error.message);
  }
};

export const getUserById = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const user = store.getUserById(id);

    if (!user) {
      return errorResponse(res, 'User not found.', 404);
    }

    const { password: _, ...userPublicProfile } = user;
    return successResponse(res, userPublicProfile, 'User profile fetched.');
  } catch (error: any) {
    return errorResponse(res, 'Error fetching user.', 500, error.message);
  }
};

export const createOrUpdateProfile = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      return errorResponse(res, 'Unauthorized token payload.', 401);
    }

    const { fullName, gender, dob, bio, location } = req.body;

    if (!fullName || !gender || !dob) {
      return errorResponse(res, 'Full name, gender, and date of birth are required fields.', 400);
    }

    // 1. SUPABASE FLOW
    if (isSupabaseConfigured && supabase) {
      const { data: profile, error } = await supabase
        .from('profiles')
        .upsert(
          {
            user_id: userId,
            full_name: fullName,
            gender: gender,
            dob: dob,
            bio: bio || 'Hey there! I am new to FRD.',
            location: location || 'San Francisco, CA',
          },
          { onConflict: 'user_id' }
        )
        .select()
        .single();

      if (error) {
        console.warn('⚠️ [SUPABASE WARNING]: Table public.profiles not found or error. Falling back to MemoryStore.', error.message);
      } else if (profile) {
        return successResponse(
          res,
          {
            id: profile.id,
            userId: profile.user_id,
            fullName: profile.full_name,
            gender: profile.gender,
            dob: profile.dob,
            bio: profile.bio,
            location: profile.location,
            avatar: profile.avatar,
          },
          'Profile created and saved successfully in Supabase!'
        );
      }
    }

    // 2. FALLBACK IN-MEMORY FLOW
    const updatedUser = store.updateUser(userId, {
      fullName,
      gender: gender as any,
      bio: bio || 'Hey there! I am new to FRD.',
      location: location || 'San Francisco, CA',
    });

    return successResponse(
      res,
      {
        userId,
        fullName,
        gender,
        dob,
        bio: bio || 'Hey there! I am new to FRD.',
      },
      'Profile saved in memory store!'
    );
  } catch (error: any) {
    return errorResponse(res, 'Error creating profile.', 500, error.message);
  }
};

export const getMyProfile = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      return errorResponse(res, 'Unauthorized.', 401);
    }

    if (isSupabaseConfigured && supabase) {
      const { data: profile, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', userId)
        .single();

      if (!error && profile) {
        return successResponse(res, {
          id: profile.id,
          userId: profile.user_id,
          fullName: profile.full_name,
          gender: profile.gender,
          dob: profile.dob,
          bio: profile.bio,
          location: profile.location,
          avatar: profile.avatar,
        }, 'User profile retrieved.');
      }
    }

    const user = store.getUserById(userId);
    if (user) {
      return successResponse(res, user, 'User profile retrieved.');
    }

    return errorResponse(res, 'Profile not found.', 404);
  } catch (error: any) {
    return errorResponse(res, 'Error getting profile.', 500, error.message);
  }
};

export const updateProfile = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      return errorResponse(res, 'Unauthorized.', 401);
    }

    const updates = req.body;
    delete updates.password;
    delete updates.id;

    const updatedUser = store.updateUser(userId, updates);
    if (!updatedUser) {
      return errorResponse(res, 'User not found.', 404);
    }

    const { password: _, ...userWithoutPassword } = updatedUser;
    return successResponse(res, userWithoutPassword, 'Profile updated successfully.');
  } catch (error: any) {
    return errorResponse(res, 'Error updating profile.', 500, error.message);
  }
};
