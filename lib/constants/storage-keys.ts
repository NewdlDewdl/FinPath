/**
 * Centralized localStorage keys for the FinPath application
 * Using constants ensures type safety and prevents typos
 */
export const STORAGE_KEYS = {
  /** User's financial roadmap data */
  ROADMAP: 'finpath-roadmap',

  /** User profile information */
  PROFILE: 'finpath-profile',

  /** Task completion tracking */
  TASK_COMPLETIONS: 'finpath-task-completions',

  /** Pinned tasks/milestones */
  PINNED_TASKS: 'finpath-pinned-tasks',

  /** Milestone celebration state (which thresholds shown) */
  MILESTONE_CELEBRATIONS: 'finpath-milestone-celebrations',

  /** Compliance disclaimer acknowledgment */
  COMPLIANCE_SHOWN: 'finpath-compliance-shown',

  /** User preferences (theme, reduced motion, etc) */
  PREFERENCES: 'finpath-preferences',
} as const;

export type StorageKey = typeof STORAGE_KEYS[keyof typeof STORAGE_KEYS];
