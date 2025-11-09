/**
 * Hook for managing pinned/favorited tasks
 * Provides type-safe pinning with localStorage persistence
 */
'use client';

import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { PinnedTasksSchema, type PinnedTasks } from '../schemas/validation';
import { STORAGE_KEYS } from '../constants/storage-keys';

/**
 * Hook for managing pinned tasks
 *
 * @returns Object with pinned tasks state and helper functions
 *
 * @example
 * const { pinnedTasks, togglePin, isPinned, clearAll } = usePinnedTasks();
 * togglePin('milestone-1'); // Toggle pin status
 * const pinned = isPinned('milestone-1'); // Check if pinned
 */
export function usePinnedTasks() {
  const [pinnedTasks, setPinnedTasks] = useLocalStorage<PinnedTasks>(
    STORAGE_KEYS.PINNED_TASKS,
    PinnedTasksSchema,
    []
  );

  /**
   * Toggle pin status for a milestone
   */
  const togglePin = useCallback(
    (milestoneId: string) => {
      setPinnedTasks((prev) => {
        if (prev.includes(milestoneId)) {
          return prev.filter((id) => id !== milestoneId);
        } else {
          return [...prev, milestoneId];
        }
      });
    },
    [setPinnedTasks]
  );

  /**
   * Pin a milestone
   */
  const pin = useCallback(
    (milestoneId: string) => {
      setPinnedTasks((prev) => {
        if (!prev.includes(milestoneId)) {
          return [...prev, milestoneId];
        }
        return prev;
      });
    },
    [setPinnedTasks]
  );

  /**
   * Unpin a milestone
   */
  const unpin = useCallback(
    (milestoneId: string) => {
      setPinnedTasks((prev) => prev.filter((id) => id !== milestoneId));
    },
    [setPinnedTasks]
  );

  /**
   * Check if a milestone is pinned
   */
  const isPinned = useCallback(
    (milestoneId: string): boolean => {
      return pinnedTasks.includes(milestoneId);
    },
    [pinnedTasks]
  );

  /**
   * Clear all pinned tasks
   */
  const clearAll = useCallback(() => {
    setPinnedTasks([]);
  }, [setPinnedTasks]);

  /**
   * Get count of pinned tasks
   */
  const pinnedCount = pinnedTasks.length;

  return {
    pinnedTasks,
    togglePin,
    pin,
    unpin,
    isPinned,
    clearAll,
    pinnedCount,
  };
}
