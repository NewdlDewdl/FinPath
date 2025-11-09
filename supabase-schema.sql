-- FinPath Database Schema for Supabase
-- Run this in Supabase Dashboard → SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  age INTEGER,
  income NUMERIC,
  location TEXT,
  transition TEXT,
  timeline TEXT,
  current_savings NUMERIC,
  has_partner BOOLEAN,
  dependents INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Roadmaps table
CREATE TABLE roadmaps (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  roadmap_data JSONB NOT NULL,
  generated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(profile_id)
);

-- Task completions table
CREATE TABLE task_completions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  roadmap_id UUID REFERENCES roadmaps(id) ON DELETE CASCADE,
  milestone_id TEXT NOT NULL,
  task_index INTEGER NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMP WITH TIME ZONE,
  UNIQUE(roadmap_id, milestone_id, task_index)
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE roadmaps ENABLE ROW LEVEL SECURITY;
ALTER TABLE task_completions ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = user_id);

-- RLS Policies for roadmaps
CREATE POLICY "Users can view own roadmap"
  ON roadmaps FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own roadmap"
  ON roadmaps FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own roadmap"
  ON roadmaps FOR UPDATE
  USING (auth.uid() = user_id);

-- RLS Policies for task_completions
CREATE POLICY "Users can view own task completions"
  ON task_completions FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM roadmaps
    WHERE roadmaps.id = task_completions.roadmap_id
    AND roadmaps.user_id = auth.uid()
  ));

CREATE POLICY "Users can insert own task completions"
  ON task_completions FOR INSERT
  WITH CHECK (EXISTS (
    SELECT 1 FROM roadmaps
    WHERE roadmaps.id = task_completions.roadmap_id
    AND roadmaps.user_id = auth.uid()
  ));

CREATE POLICY "Users can update own task completions"
  ON task_completions FOR UPDATE
  USING (EXISTS (
    SELECT 1 FROM roadmaps
    WHERE roadmaps.id = task_completions.roadmap_id
    AND roadmaps.user_id = auth.uid()
  ));

CREATE POLICY "Users can delete own task completions"
  ON task_completions FOR DELETE
  USING (EXISTS (
    SELECT 1 FROM roadmaps
    WHERE roadmaps.id = task_completions.roadmap_id
    AND roadmaps.user_id = auth.uid()
  ));

