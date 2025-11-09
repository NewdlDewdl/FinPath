/**
 * Hook for managing milestone celebration state
 * Tracks which celebration thresholds have been shown
 */
'use client';

import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { MilestoneCelebrationSchema, type MilestoneCelebration } from '../schemas/validation';
import { STORAGE_KEYS } from '../constants/storage-keys';

type CelebrationThreshold = 25 | 50 | 75 | 100;

/**
 * Hook for managing celebration milestones
 *
 * @returns Object with celebration state and helper functions
 *
 * @example
 * const { hasShownCelebration, markShown, shouldCelebrate } = useCelebrations();
 * if (shouldCelebrate(75, progress)) {
 *   showConfetti();
 *   markShown(75);
 * }
 */
export function useCelebrations() {
  const [celebrations, setCelebrations] = useLocalStorage<MilestoneCelebration>(
    STORAGE_KEYS.MILESTONE_CELEBRATIONS,
    MilestoneCelebrationSchema,
    {
      shown25: false,
      shown50: false,
      shown75: false,
      shown100: false,
    }
  );

  /**
   * Check if a celebration threshold has been shown
   */
  const hasShownCelebration = useCallback(
    (threshold: CelebrationThreshold): boolean => {
      switch (threshold) {
        case 25:
          return celebrations.shown25;
        case 50:
          return celebrations.shown50;
        case 75:
          return celebrations.shown75;
        case 100:
          return celebrations.shown100;
        default:
          return false;
      }
    },
    [celebrations]
  );

  /**
   * Mark a celebration threshold as shown
   */
  const markShown = useCallback(
    (threshold: CelebrationThreshold) => {
      setCelebrations((prev) => {
        switch (threshold) {
          case 25:
            return { ...prev, shown25: true };
          case 50:
            return { ...prev, shown50: true };
          case 75:
            return { ...prev, shown75: true };
          case 100:
            return { ...prev, shown100: true };
          default:
            return prev;
        }
      });
    },
    [setCelebrations]
  );

  /**
   * Determine if we should celebrate based on current progress
   * Returns true if progress crossed threshold and hasn't been celebrated yet
   */
  const shouldCelebrate = useCallback(
    (threshold: CelebrationThreshold, currentProgress: number): boolean => {
      return currentProgress >= threshold && !hasShownCelebration(threshold);
    },
    [hasShownCelebration]
  );

  /**
   * Get the next uncelebrated threshold
   */
  const getNextThreshold = useCallback(
    (currentProgress: number): CelebrationThreshold | null => {
      const thresholds: CelebrationThreshold[] = [25, 50, 75, 100];

      for (const threshold of thresholds) {
        if (currentProgress >= threshold && !hasShownCelebration(threshold)) {
          return threshold;
        }
      }

      return null;
    },
    [hasShownCelebration]
  );

  /**
   * Reset all celebrations (useful when starting new roadmap)
   */
  const resetCelebrations = useCallback(() => {
    setCelebrations({
      shown25: false,
      shown50: false,
      shown75: false,
      shown100: false,
    });
  }, [setCelebrations]);

  /**
   * Get celebration message based on threshold
   */
  const getCelebrationMessage = useCallback((threshold: CelebrationThreshold): string => {
    switch (threshold) {
      case 25:
        return "🎉 You're making great progress! 25% complete!";
      case 50:
        return "🚀 Halfway there! You're crushing your financial goals!";
      case 75:
        return "💪 Amazing work! 75% of your roadmap complete!";
      case 100:
        return "🎊 Congratulations! You've completed your financial roadmap!";
      default:
        return "Great job!";
    }
  }, []);

  return {
    celebrations,
    hasShownCelebration,
    markShown,
    shouldCelebrate,
    getNextThreshold,
    resetCelebrations,
    getCelebrationMessage,
  };
}
