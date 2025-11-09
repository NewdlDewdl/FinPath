export type LifeTransition =
  | "first-baby"
  | "buying-home"
  | "career-change"
  | "getting-married"
  | "retirement"
  | "starting-business";

export interface UserProfile {
  name: string;
  age: number;
  income: number;
  location: string;
  transition: LifeTransition;
  timeline: string; // e.g., "6 months", "1 year"
  currentSavings?: number;
  hasPartner?: boolean;
  dependents?: number;
}

export interface FinancialMilestone {
  id: string;
  title: string;
  description: string;
  category: "savings" | "planning" | "action" | "protection" | "education";
  timeframe: string; // e.g., "Now", "Month 1-2", "Month 3-6"
  priority: "critical" | "important" | "recommended";
  completed: boolean;
  tasks: {
    task: string;
    completed: boolean;
  }[];
  estimatedCost?: number;
  potentialSavings?: number;
}

export interface FinancialRoadmap {
  transition: LifeTransition;
  userProfile: UserProfile;
  milestones: FinancialMilestone[];
  totalEstimatedCost: number;
  potentialSavings: number;
  keyInsights: string[];
  generatedAt: Date;
}

export interface ComparisonOption {
  name: string;
  upfrontCost: number;
  monthlyCost: number;
  firstYearTotal: number;
  fiveYearTotal: number;
  pros: string[];
  cons: string[];
  recommendation?: string;
}

export interface DecisionComparison {
  question: string;
  options: ComparisonOption[];
  aiRecommendation: string;
  factors: string[];
}
