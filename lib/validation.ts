import { z } from "zod";

// Life transition enum
export const LifeTransitionSchema = z.enum([
  "first-baby",
  "buying-home",
  "career-change",
  "getting-married",
  "retirement",
  "starting-business",
]);

// User Profile Schema
export const UserProfileSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name too long"),
  age: z.number().int().min(18, "Age must be at least 18").max(120, "Invalid age"),
  income: z.number().min(0, "Income cannot be negative").max(10000000, "Income value too high"),
  location: z.string().min(1, "Location is required").max(100, "Location too long"),
  transition: LifeTransitionSchema,
  timeline: z.string().min(1, "Timeline is required").max(50, "Timeline too long"),
  currentSavings: z.number().min(0, "Savings cannot be negative").optional(),
  hasPartner: z.boolean().optional(),
  dependents: z.number().int().min(0, "Dependents cannot be negative").max(20, "Invalid number of dependents").optional(),
});

// Generate Roadmap Request Schema
export const GenerateRoadmapRequestSchema = UserProfileSchema;

// Comparison Option Schema (for validating AI response)
export const ComparisonOptionSchema = z.object({
  name: z.string().min(1),
  upfrontCost: z.number(),
  monthlyCost: z.number(),
  firstYearTotal: z.number(),
  fiveYearTotal: z.number(),
  pros: z.array(z.string()),
  cons: z.array(z.string()),
  recommendation: z.string().optional(),
});

// Decision Comparison Response Schema
export const DecisionComparisonSchema = z.object({
  question: z.string(),
  options: z.array(ComparisonOptionSchema).min(2),
  aiRecommendation: z.string(),
  factors: z.array(z.string()),
});

// Compare Options Request Schema
export const CompareOptionsRequestSchema = z.object({
  userProfile: UserProfileSchema,
  question: z.string().min(5, "Question is too short").max(500, "Question too long"),
  options: z.array(z.string().min(1)).min(2, "At least 2 options required").max(5, "Maximum 5 options allowed"),
});

// Financial Milestone Schema (for validating AI response)
export const FinancialMilestoneSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  category: z.enum(["savings", "planning", "action", "protection", "education"]),
  timeframe: z.string().min(1),
  priority: z.enum(["critical", "important", "recommended"]),
  completed: z.boolean(),
  tasks: z.array(
    z.object({
      task: z.string().min(1),
      completed: z.boolean(),
    })
  ),
  estimatedCost: z.number().optional(),
  potentialSavings: z.number().optional(),
});

// Roadmap Response Schema (for validating AI response)
export const RoadmapResponseSchema = z.object({
  milestones: z.array(FinancialMilestoneSchema).min(5, "Need at least 5 milestones").max(10, "Too many milestones"),
  totalEstimatedCost: z.number(),
  potentialSavings: z.number(),
  keyInsights: z.array(z.string()).min(1).max(10),
});

// Type exports for convenience
export type UserProfileInput = z.infer<typeof UserProfileSchema>;
export type GenerateRoadmapRequest = z.infer<typeof GenerateRoadmapRequestSchema>;
export type CompareOptionsRequest = z.infer<typeof CompareOptionsRequestSchema>;
export type RoadmapResponse = z.infer<typeof RoadmapResponseSchema>;
export type DecisionComparisonResponse = z.infer<typeof DecisionComparisonSchema>;

