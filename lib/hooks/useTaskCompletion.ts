/**
 * Hook for managing task completion state
 * Provides type-safe task tracking with localStorage persistence
 */
'use client';

import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { TaskCompletionsSchema, type TaskCompletions } from '../schemas/validation';
import { STORAGE_KEYS } from '../constants/storage-keys';

/**
 * Hook for managing task completion tracking
 *
 * @returns Object with task completion state and helper functions
 *
 * @example
 * const { completions, toggleTask, isTaskCompleted, getProgress } = useTaskCompletion();
 * toggleTask('milestone-1', 0); // Toggle first task of milestone-1
 * const completed = isTaskCompleted('milestone-1', 0); // Check if task is completed
 * const progress = getProgress('milestone-1'); // Get completion percentage
 */
export function useTaskCompletion() {
  const [completions, setCompletions] = useLocalStorage<TaskCompletions>(
    STORAGE_KEYS.TASK_COMPLETIONS,
    TaskCompletionsSchema,
    {}
  );

  /**
   * Toggle a specific task's completion status
   */
  const toggleTask = useCallback(
    (milestoneId: string, taskIndex: number) => {
      setCompletions((prev) => {
        const milestoneCompletions = prev[milestoneId] || {};
        const newMilestoneCompletions = {
          ...milestoneCompletions,
          [taskIndex]: !milestoneCompletions[taskIndex],
        };

        return {
          ...prev,
          [milestoneId]: newMilestoneCompletions,
        };
      });
    },
    [setCompletions]
  );

  /**
   * Set a specific task's completion status
   */
  const setTaskCompleted = useCallback(
    (milestoneId: string, taskIndex: number, completed: boolean) => {
      setCompletions((prev) => {
        const milestoneCompletions = prev[milestoneId] || {};
        const newMilestoneCompletions = {
          ...milestoneCompletions,
          [taskIndex]: completed,
        };

        return {
          ...prev,
          [milestoneId]: newMilestoneCompletions,
        };
      });
    },
    [setCompletions]
  );

  /**
   * Check if a specific task is completed
   */
  const isTaskCompleted = useCallback(
    (milestoneId: string, taskIndex: number): boolean => {
      return completions[milestoneId]?.[taskIndex] || false;
    },
    [completions]
  );

  /**
   * Get completion percentage for a milestone
   */
  const getProgress = useCallback(
    (milestoneId: string, totalTasks: number): number => {
      const milestoneCompletions = completions[milestoneId] || {};
      const completedCount = Object.values(milestoneCompletions).filter(Boolean).length;
      return totalTasks > 0 ? (completedCount / totalTasks) * 100 : 0;
    },
    [completions]
  );

  /**
   * Get overall progress across all milestones
   */
  const getOverallProgress = useCallback(
    (milestones: { id: string; tasks: unknown[] }[]): number => {
      const totalTasks = milestones.reduce((sum, m) => sum + m.tasks.length, 0);
      const completedTasks = milestones.reduce((sum, m) => {
        const milestoneCompletions = completions[m.id] || {};
        return sum + Object.values(milestoneCompletions).filter(Boolean).length;
      }, 0);

      return totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
    },
    [completions]
  );

  /**
   * Mark entire milestone as completed
   */
  const completeMilestone = useCallback(
    (milestoneId: string, taskCount: number) => {
      setCompletions((prev) => {
        const newMilestoneCompletions: Record<number, boolean> = {};
        for (let i = 0; i < taskCount; i++) {
          newMilestoneCompletions[i] = true;
        }

        return {
          ...prev,
          [milestoneId]: newMilestoneCompletions,
        };
      });
    },
    [setCompletions]
  );

  /**
   * Reset all task completions
   */
  const resetAll = useCallback(() => {
    setCompletions({});
  }, [setCompletions]);

  /**
   * Reset completions for a specific milestone
   */
  const resetMilestone = useCallback(
    (milestoneId: string) => {
      setCompletions((prev) => {
        const newCompletions = { ...prev };
        delete newCompletions[milestoneId];
        return newCompletions;
      });
    },
    [setCompletions]
  );

  return {
    completions,
    setCompletions,
    toggleTask,
    setTaskCompleted,
    isTaskCompleted,
    getProgress,
    getOverallProgress,
    completeMilestone,
    resetAll,
    resetMilestone,
  };
}
