/**
 * Zod validation schemas for type-safe data handling
 * Ensures data integrity from localStorage, API responses, and user input
 */
import { z } from 'zod';

/**
 * Life transition type schema
 */
export const LifeTransitionSchema = z.enum([
  'first-baby',
  'buying-home',
  'career-change',
  'getting-married',
  'retirement',
  'starting-business',
]);

/**
 * User profile schema with validation rules
 */
export const UserProfileSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name too long'),
  age: z.number().int().min(18, 'Must be 18+').max(100, 'Invalid age'),
  income: z.number().nonnegative('Income must be positive'),
  location: z.string().min(1, 'Location is required').max(100, 'Location too long'),
  transition: LifeTransitionSchema,
  timeline: z.string().min(1, 'Timeline is required'),
  currentSavings: z.number().nonnegative('Savings must be positive').optional(),
  hasPartner: z.boolean().optional(),
  dependents: z.number().int().nonnegative('Dependents must be non-negative').optional(),
});

/**
 * Financial milestone task schema
 */
export const FinancialTaskSchema = z.object({
  task: z.string().min(1, 'Task description required'),
  completed: z.boolean().default(false),
});

/**
 * Financial milestone category schema
 */
export const MilestoneCategorySchema = z.enum([
  'savings',
  'planning',
  'action',
  'protection',
  'education',
]);

/**
 * Financial milestone priority schema
 */
export const MilestonePrioritySchema = z.enum([
  'critical',
  'important',
  'recommended',
]);

/**
 * Complete financial milestone schema
 */
export const FinancialMilestoneSchema = z.object({
  id: z.string().min(1, 'Milestone ID required'),
  title: z.string().min(1, 'Title required'),
  description: z.string().min(1, 'Description required'),
  category: MilestoneCategorySchema,
  timeframe: z.string().min(1, 'Timeframe required'),
  priority: MilestonePrioritySchema,
  completed: z.boolean().default(false),
  tasks: z.array(FinancialTaskSchema).min(1, 'At least one task required'),
  estimatedCost: z.number().nonnegative('Cost must be positive').optional(),
  potentialSavings: z.number().nonnegative('Savings must be positive').optional(),
});

/**
 * Financial roadmap schema
 */
export const FinancialRoadmapSchema = z.object({
  transition: LifeTransitionSchema,
  userProfile: UserProfileSchema,
  milestones: z.array(FinancialMilestoneSchema).min(1, 'At least one milestone required'),
  totalEstimatedCost: z.number().nonnegative('Total cost must be positive'),
  potentialSavings: z.number().nonnegative('Savings must be positive'),
  keyInsights: z.array(z.string()).min(1, 'At least one insight required'),
  generatedAt: z.union([z.date(), z.string().transform((str) => new Date(str))]),
});

/**
 * Comparison option schema
 */
export const ComparisonOptionSchema = z.object({
  name: z.string().min(1, 'Option name required'),
  upfrontCost: z.number(),
  monthlyCost: z.number().nonnegative('Monthly cost must be non-negative'),
  firstYearTotal: z.number(),
  fiveYearTotal: z.number(),
  pros: z.array(z.string()).min(1, 'At least one pro required'),
  cons: z.array(z.string()).min(1, 'At least one con required'),
  recommendation: z.string().optional(),
});

/**
 * Decision comparison schema
 */
export const DecisionComparisonSchema = z.object({
  question: z.string().min(1, 'Question required'),
  options: z.array(ComparisonOptionSchema).min(2, 'At least two options required'),
  aiRecommendation: z.string().min(1, 'AI recommendation required'),
  factors: z.array(z.string()).min(1, 'At least one factor required'),
});

/**
 * Task completion tracking schema
 * Maps milestone IDs to task indices and their completion status
 */
export const TaskCompletionsSchema = z.record(
  z.string(), // milestone ID
  z.record(z.string(), z.boolean()) // task index (as string) -> completion status
);

/**
 * Pinned tasks schema
 * Array of milestone IDs that are pinned
 */
export const PinnedTasksSchema = z.array(z.string());

/**
 * Milestone celebration state schema
 * Tracks which celebration thresholds have been shown (25%, 50%, 75%, 100%)
 */
export const MilestoneCelebrationSchema = z.object({
  shown25: z.boolean().default(false),
  shown50: z.boolean().default(false),
  shown75: z.boolean().default(false),
  shown100: z.boolean().default(false),
});

/**
 * User preferences schema
 */
export const UserPreferencesSchema = z.object({
  theme: z.enum(['light', 'dark', 'system']).default('system'),
  reducedMotion: z.boolean().default(false),
  compactMode: z.boolean().default(false),
});

/**
 * Type exports inferred from schemas
 * These ensure TypeScript types match Zod validation
 */
export type LifeTransition = z.infer<typeof LifeTransitionSchema>;
export type UserProfile = z.infer<typeof UserProfileSchema>;
export type FinancialTask = z.infer<typeof FinancialTaskSchema>;
export type MilestoneCategory = z.infer<typeof MilestoneCategorySchema>;
export type MilestonePriority = z.infer<typeof MilestonePrioritySchema>;
export type FinancialMilestone = z.infer<typeof FinancialMilestoneSchema>;
export type FinancialRoadmap = z.infer<typeof FinancialRoadmapSchema>;
export type ComparisonOption = z.infer<typeof ComparisonOptionSchema>;
export type DecisionComparison = z.infer<typeof DecisionComparisonSchema>;
export type TaskCompletions = z.infer<typeof TaskCompletionsSchema>;
export type PinnedTasks = z.infer<typeof PinnedTasksSchema>;
export type MilestoneCelebration = z.infer<typeof MilestoneCelebrationSchema>;
export type UserPreferences = z.infer<typeof UserPreferencesSchema>;

/**
 * Safe parse helper for localStorage data
 * Returns null if validation fails instead of throwing
 */
export function safeParseLocalStorage<T>(
  schema: z.ZodSchema<T>,
  key: string
): T | null {
  try {
    const data = localStorage.getItem(key);
    if (!data) return null;

    const parsed = JSON.parse(data);
    const result = schema.safeParse(parsed);

    if (!result.success) {
      console.error(`Validation failed for ${key}:`, result.error);
      return null;
    }

    return result.data;
  } catch (error) {
    console.error(`Failed to parse localStorage key "${key}":`, error);
    return null;
  }
}

/**
 * Safe stringify and save to localStorage
 * Validates data before saving
 */
export function safeSaveLocalStorage<T>(
  schema: z.ZodSchema<T>,
  key: string,
  data: T
): boolean {
  try {
    const result = schema.safeParse(data);

    if (!result.success) {
      console.error(`Validation failed for ${key}:`, result.error);
      return false;
    }

    localStorage.setItem(key, JSON.stringify(result.data));
    return true;
  } catch (error) {
    console.error(`Failed to save to localStorage key "${key}":`, error);
    return false;
  }
}
