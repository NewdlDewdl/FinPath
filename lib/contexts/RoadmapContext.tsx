/**
 * Context for managing roadmap and profile data
 * Provides centralized state management with localStorage persistence
 */
'use client';

import React, { createContext, useContext, useCallback, ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  FinancialRoadmapSchema,
  UserProfileSchema,
  type FinancialRoadmap,
  type UserProfile,
} from '../schemas/validation';
import { STORAGE_KEYS } from '../constants/storage-keys';

interface RoadmapContextValue {
  roadmap: FinancialRoadmap | null;
  profile: UserProfile | null;
  setRoadmap: (roadmap: FinancialRoadmap | null) => void;
  setProfile: (profile: UserProfile | null) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  clearRoadmap: () => void;
  isLoading: boolean;
}

const RoadmapContext = createContext<RoadmapContextValue | undefined>(undefined);

interface RoadmapProviderProps {
  children: ReactNode;
}

/**
 * Provider component for roadmap and profile data
 * Wraps the app to provide roadmap context to all components
 *
 * @example
 * <RoadmapProvider>
 *   <App />
 * </RoadmapProvider>
 */
export function RoadmapProvider({ children }: RoadmapProviderProps) {
  const [roadmap, setRoadmapState] = useLocalStorage<FinancialRoadmap | null>(
    STORAGE_KEYS.ROADMAP,
    FinancialRoadmapSchema.nullable(),
    null
  );

  const [profile, setProfileState] = useLocalStorage<UserProfile | null>(
    STORAGE_KEYS.PROFILE,
    UserProfileSchema.nullable(),
    null
  );

  const setRoadmap = useCallback(
    (newRoadmap: FinancialRoadmap | null) => {
      setRoadmapState(newRoadmap);
    },
    [setRoadmapState]
  );

  const setProfile = useCallback(
    (newProfile: UserProfile | null) => {
      setProfileState(newProfile);
    },
    [setProfileState]
  );

  const updateProfile = useCallback(
    (updates: Partial<UserProfile>) => {
      if (!profile) return;

      const updatedProfile = { ...profile, ...updates };
      setProfileState(updatedProfile);
    },
    [profile, setProfileState]
  );

  const clearRoadmap = useCallback(() => {
    setRoadmapState(null);
    setProfileState(null);
  }, [setRoadmapState, setProfileState]);

  const isLoading = false; // Can be enhanced with actual loading state

  const value: RoadmapContextValue = {
    roadmap,
    profile,
    setRoadmap,
    setProfile,
    updateProfile,
    clearRoadmap,
    isLoading,
  };

  return <RoadmapContext.Provider value={value}>{children}</RoadmapContext.Provider>;
}

/**
 * Hook to access roadmap context
 *
 * @throws Error if used outside RoadmapProvider
 *
 * @example
 * const { roadmap, profile, setProfile } = useRoadmap();
 */
export function useRoadmap(): RoadmapContextValue {
  const context = useContext(RoadmapContext);

  if (context === undefined) {
    throw new Error('useRoadmap must be used within a RoadmapProvider');
  }

  return context;
}
