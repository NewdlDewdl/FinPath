/**
 * Context for managing task completion state across the app
 * Provides centralized task tracking with localStorage persistence
 */
'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import { useTaskCompletion } from '../hooks/useTaskCompletion';
import { usePinnedTasks } from '../hooks/usePinnedTasks';
import { useCelebrations } from '../hooks/useCelebrations';
import type { TaskCompletions } from '../schemas/validation';

interface TaskCompletionContextValue {
  // Task completion
  completions: TaskCompletions;
  setCompletions: React.Dispatch<React.SetStateAction<TaskCompletions>>;
  toggleTask: (milestoneId: string, taskIndex: number) => void;
  setTaskCompleted: (milestoneId: string, taskIndex: number, completed: boolean) => void;
  isTaskCompleted: (milestoneId: string, taskIndex: number) => boolean;
  getProgress: (milestoneId: string, totalTasks: number) => number;
  getOverallProgress: (milestones: { id: string; tasks: unknown[] }[]) => number;
  completeMilestone: (milestoneId: string, taskCount: number) => void;
  resetAll: () => void;
  resetMilestone: (milestoneId: string) => void;

  // Pinned tasks
  pinnedTasks: string[];
  togglePin: (milestoneId: string) => void;
  pin: (milestoneId: string) => void;
  unpin: (milestoneId: string) => void;
  isPinned: (milestoneId: string) => boolean;
  clearAllPins: () => void;
  pinnedCount: number;

  // Celebrations
  hasShownCelebration: (threshold: 25 | 50 | 75 | 100) => boolean;
  markCelebrationShown: (threshold: 25 | 50 | 75 | 100) => void;
  shouldCelebrate: (threshold: 25 | 50 | 75 | 100, currentProgress: number) => boolean;
  getNextThreshold: (currentProgress: number) => 25 | 50 | 75 | 100 | null;
  resetCelebrations: () => void;
  getCelebrationMessage: (threshold: 25 | 50 | 75 | 100) => string;
}

const TaskCompletionContext = createContext<TaskCompletionContextValue | undefined>(undefined);

interface TaskCompletionProviderProps {
  children: ReactNode;
}

/**
 * Provider component for task completion tracking
 * Wraps components that need access to task completion state
 *
 * @example
 * <TaskCompletionProvider>
 *   <FinancialTimeline />
 * </TaskCompletionProvider>
 */
export function TaskCompletionProvider({ children }: TaskCompletionProviderProps) {
  const taskCompletion = useTaskCompletion();
  const pinnedTasks = usePinnedTasks();
  const celebrations = useCelebrations();

  const value: TaskCompletionContextValue = {
    // Task completion
    completions: taskCompletion.completions,
    setCompletions: taskCompletion.setCompletions,
    toggleTask: taskCompletion.toggleTask,
    setTaskCompleted: taskCompletion.setTaskCompleted,
    isTaskCompleted: taskCompletion.isTaskCompleted,
    getProgress: taskCompletion.getProgress,
    getOverallProgress: taskCompletion.getOverallProgress,
    completeMilestone: taskCompletion.completeMilestone,
    resetAll: taskCompletion.resetAll,
    resetMilestone: taskCompletion.resetMilestone,

    // Pinned tasks
    pinnedTasks: pinnedTasks.pinnedTasks,
    togglePin: pinnedTasks.togglePin,
    pin: pinnedTasks.pin,
    unpin: pinnedTasks.unpin,
    isPinned: pinnedTasks.isPinned,
    clearAllPins: pinnedTasks.clearAll,
    pinnedCount: pinnedTasks.pinnedCount,

    // Celebrations
    hasShownCelebration: celebrations.hasShownCelebration,
    markCelebrationShown: celebrations.markShown,
    shouldCelebrate: celebrations.shouldCelebrate,
    getNextThreshold: celebrations.getNextThreshold,
    resetCelebrations: celebrations.resetCelebrations,
    getCelebrationMessage: celebrations.getCelebrationMessage,
  };

  return (
    <TaskCompletionContext.Provider value={value}>{children}</TaskCompletionContext.Provider>
  );
}

/**
 * Hook to access task completion context
 *
 * @throws Error if used outside TaskCompletionProvider
 *
 * @example
 * const { toggleTask, isTaskCompleted, isPinned } = useTaskCompletionContext();
 */
export function useTaskCompletionContext(): TaskCompletionContextValue {
  const context = useContext(TaskCompletionContext);

  if (context === undefined) {
    throw new Error('useTaskCompletionContext must be used within a TaskCompletionProvider');
  }

  return context;
}
