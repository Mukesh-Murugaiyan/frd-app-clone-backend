-- ========================================================
-- FRD App Clone - Supabase Database Schema
-- Run this script in your Supabase SQL Editor (SQL Editor -> New query -> Run)
-- ========================================================

-- 1. Create Core Users Table (Authentication)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create User Profiles Table (Gathering details: name, gender, dob)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  gender TEXT NOT NULL,
  dob TEXT NOT NULL,
  bio TEXT DEFAULT 'Hey there! I am new to FRD.',
  location TEXT DEFAULT 'San Francisco, CA',
  avatar TEXT DEFAULT 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Enable Row Level Security (RLS)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 4. RLS Policies for Users and Profiles
CREATE POLICY "Allow public insert for users" ON public.users FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public select for users" ON public.users FOR SELECT USING (true);

CREATE POLICY "Allow public insert for profiles" ON public.profiles FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public select for profiles" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Allow public update for profiles" ON public.profiles FOR UPDATE USING (true);
