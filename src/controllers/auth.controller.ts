import { Request, Response } from 'express';
import { store, UserProfile } from '../models/store.js';
import { supabase, isSupabaseConfigured } from '../config/supabase.js';
import { generateToken } from '../utils/jwt.js';
import { hashPassword, comparePassword } from '../utils/password.js';
import { successResponse, errorResponse } from '../utils/response.js';
import { AuthenticatedRequest } from '../middleware/auth.middleware.js';

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return errorResponse(res, 'Email and password are required.', 400);
    }

    // 1. SUPABASE DATABASE FLOW
    if (isSupabaseConfigured && supabase) {
      const { data: existingUser } = await supabase
        .from('users')
        .select('id')
        .eq('email', email.toLowerCase())
        .single();

      if (existingUser) {
        return errorResponse(res, 'An account with this email already exists.', 400);
      }

      const hashedPassword = await hashPassword(password);

      const { data: newDbUser, error: insertError } = await supabase
        .from('users')
        .insert([
          {
            email: email.toLowerCase(),
            password: hashedPassword,
          },
        ])
        .select()
        .single();

      if (insertError) {
        console.warn('⚠️ [SUPABASE WARNING]: Table public.users not found or error. Falling back to MemoryStore.', insertError.message);
      } else if (newDbUser) {
        const token = generateToken({
          userId: newDbUser.id,
          email: newDbUser.email,
        });

        return successResponse(
          res,
          {
            token,
            user: {
              id: newDbUser.id,
              email: newDbUser.email,
            },
            hasProfile: false,
          },
          'Account created successfully in Supabase database!',
          201
        );
      }
    }

    // 2. FALLBACK IN-MEMORY STORE FLOW
    if (store.getUserByEmail(email)) {
      return errorResponse(res, 'An account with this email already exists.', 400);
    }

    const hashedPassword = await hashPassword(password);
    const newUserId = `user_${Date.now()}`;

    const newUser: UserProfile = {
      id: newUserId,
      fullName: '',
      email,
      password: hashedPassword,
      age: 22,
      gender: 'other',
      lookingFor: 'both',
      bio: 'Hey there! I am new to FRD.',
      location: 'San Francisco, CA',
      distanceKm: 0,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
      photos: [],
      interests: [],
      verified: true,
      online: true,
      lastActive: 'Just now',
      createdAt: new Date().toISOString(),
    };

    store.createUser(newUser);

    const token = generateToken({
      userId: newUser.id,
      email: newUser.email,
    });

    return successResponse(
      res,
      {
        token,
        user: { id: newUser.id, email: newUser.email },
        hasProfile: false,
      },
      'Account created successfully!',
      201
    );
  } catch (error: any) {
    return errorResponse(res, 'Registration failed.', 500, error.message);
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return errorResponse(res, 'Email and password are required.', 400);
    }

    // 1. SUPABASE DATABASE FLOW
    if (isSupabaseConfigured && supabase) {
      const { data: dbUser } = await supabase
        .from('users')
        .select('*')
        .eq('email', email.toLowerCase())
        .single();

      if (dbUser) {
        if (password && dbUser.password) {
          const isMatch = await comparePassword(password, dbUser.password);
          if (!isMatch) {
            return errorResponse(res, 'Invalid credentials. Incorrect password.', 401);
          }
        }

        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('user_id', dbUser.id)
          .single();

        const hasProfile = Boolean(profile);

        const token = generateToken({
          userId: dbUser.id,
          email: dbUser.email,
        });

        return successResponse(
          res,
          {
            token,
            user: {
              id: dbUser.id,
              email: dbUser.email,
            },
            hasProfile,
            profile: profile ? {
              fullName: profile.full_name,
              gender: profile.gender,
              dob: profile.dob,
              bio: profile.bio,
              avatar: profile.avatar,
            } : null,
          },
          'Login successful!'
        );
      }
    }

    // 2. FALLBACK IN-MEMORY STORE FLOW
    const user = store.getUserByEmail(email);

    if (!user) {
      return errorResponse(res, 'Invalid credentials. User not found.', 401);
    }

    if (password && user.password) {
      const isMatch = await comparePassword(password, user.password);
      if (!isMatch) {
        return errorResponse(res, 'Invalid credentials. Password incorrect.', 401);
      }
    }

    const token = generateToken({
      userId: user.id,
      email: user.email,
    });

    const hasProfile = Boolean(user.fullName && user.fullName !== '');

    return successResponse(
      res,
      {
        token,
        user: { id: user.id, email: user.email, fullName: user.fullName },
        hasProfile,
      },
      'Login successful!'
    );
  } catch (error: any) {
    return errorResponse(res, 'Login failed.', 500, error.message);
  }
};

export const sendOTP = async (req: Request, res: Response) => {
  try {
    const { phoneNumber } = req.body;
    if (!phoneNumber) {
      return errorResponse(res, 'Phone number is required.', 400);
    }

    const mockOTP = '123456';
    store.setOTP(phoneNumber, mockOTP);

    return successResponse(
      res,
      { phoneNumber, demoOTP: '123456' },
      `OTP code sent successfully to ${phoneNumber}.`
    );
  } catch (error: any) {
    return errorResponse(res, 'Failed to send OTP.', 500, error.message);
  }
};

export const verifyOTP = async (req: Request, res: Response) => {
  try {
    const { phoneNumber, otpCode } = req.body;

    const isValid = store.verifyOTP(phoneNumber, otpCode);
    if (!isValid) {
      return errorResponse(res, 'Invalid or expired OTP code.', 400);
    }

    let user = store.getUserByPhone(phoneNumber);
    if (!user) {
      const newUserId = `user_phone_${Date.now()}`;
      user = {
        id: newUserId,
        fullName: `FRD Member (${phoneNumber.slice(-4)})`,
        phoneNumber,
        age: 23,
        gender: 'other',
        lookingFor: 'both',
        bio: 'Joined FRD via Phone OTP!',
        location: 'San Francisco, CA',
        distanceKm: 0,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
        photos: [],
        interests: ['Socializing', 'Events'],
        verified: true,
        online: true,
        lastActive: 'Just now',
        createdAt: new Date().toISOString(),
      };
      store.createUser(user);
    }

    const token = generateToken({
      userId: user.id,
      phoneNumber: user.phoneNumber,
    });

    return successResponse(
      res,
      { token, user, hasProfile: true },
      'Phone OTP verification successful!'
    );
  } catch (error: any) {
    return errorResponse(res, 'OTP verification failed.', 500, error.message);
  }
};

export const getMe = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      return errorResponse(res, 'Unauthorized token payload.', 401);
    }

    if (isSupabaseConfigured && supabase) {
      const { data: dbUser } = await supabase
        .from('users')
        .select('id, email, created_at')
        .eq('id', userId)
        .single();

      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', userId)
        .single();

      if (dbUser) {
        return successResponse(
          res,
          {
            user: dbUser,
            hasProfile: Boolean(profile),
            profile: profile || null,
          },
          'User profile retrieved.'
        );
      }
    }

    const user = store.getUserById(userId);
    if (!user) {
      return errorResponse(res, 'User profile not found.', 404);
    }

    const { password: _, ...userWithoutPassword } = user;
    return successResponse(
      res,
      {
        user: userWithoutPassword,
        hasProfile: Boolean(user.fullName),
      },
      'User profile retrieved.'
    );
  } catch (error: any) {
    return errorResponse(res, 'Error fetching user profile.', 500, error.message);
  }
};
