import { LifeTransition, FinancialMilestone } from "./types";
import { addDays, addMonths, addYears, format, parseISO } from "date-fns";

export interface TimelineEvent {
  id: string;
  title: string;
  date: Date;
  dateString: string; // formatted for display
  milestone: FinancialMilestone;
  isDependency: boolean;
}

/**
 * Parse timeline string like "6 months" or "1 year" into months
 */
function parseTimelineToMonths(timeline: string): number {
  const lower = timeline.toLowerCase();
  
  if (lower.includes("year")) {
    const match = lower.match(/(\d+)\s*year/);
    return match ? parseInt(match[1]) * 12 : 12;
  }
  
  if (lower.includes("month")) {
    const match = lower.match(/(\d+)\s*month/);
    return match ? parseInt(match[1]) : 6;
  }
  
  // Default to 6 months if can't parse
  return 6;
}

/**
 * Parse milestone timeframe to relative months from now
 */
function parseTimeframeToMonths(timeframe: string): number {
  const lower = timeframe.toLowerCase();
  
  if (lower.includes("now") || lower === "immediate") {
    return 0;
  }
  
  if (lower.includes("month")) {
    // Extract range like "Month 1-2" or "Month 3-6"
    const match = lower.match(/month\s*(\d+)[-–](\d+)/);
    if (match) {
      // Use the start of the range
      return parseInt(match[1]);
    }
    
    // Single month like "Month 3"
    const singleMatch = lower.match(/month\s*(\d+)/);
    if (singleMatch) {
      return parseInt(singleMatch[1]);
    }
  }
  
  if (lower.includes("year")) {
    const match = lower.match(/(\d+)\s*\+?\s*year/);
    return match ? parseInt(match[1]) * 12 : 12;
  }
  
  // Default to immediate
  return 0;
}

/**
 * Generate timeline events from milestones with realistic dates
 */
export function generateTimeline(
  milestones: FinancialMilestone[],
  transition: LifeTransition,
  userTimeline: string,
  startDate: Date = new Date()
): TimelineEvent[] {
  const events: TimelineEvent[] = [];
  const totalMonths = parseTimelineToMonths(userTimeline);
  
  // Sort milestones by priority first (critical > important > recommended)
  const priorityOrder = { critical: 0, important: 1, recommended: 2 };
  const sortedMilestones = [...milestones].sort((a, b) => {
    const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority];
    if (priorityDiff !== 0) return priorityDiff;
    
    // Then by timeframe
    return parseTimeframeToMonths(a.timeframe) - parseTimeframeToMonths(b.timeframe);
  });
  
  // Track dependencies (critical tasks that should complete before others)
  const criticalMilestones = sortedMilestones.filter(m => m.priority === "critical");
  let lastCriticalDate = startDate;
  
  sortedMilestones.forEach((milestone, index) => {
    let targetMonths = parseTimeframeToMonths(milestone.timeframe);
    
    // Add realistic buffer between milestones
    const buffer = milestone.priority === "critical" ? 0 : 2; // 2 week buffer for non-critical
    
    // Calculate target date
    let targetDate: Date;
    
    if (milestone.priority === "critical") {
      // Critical milestones should be spread out to be realistic
      const criticalIndex = criticalMilestones.findIndex(m => m.id === milestone.id);
      const spreadMonths = Math.floor((totalMonths * 0.6) / criticalMilestones.length);
      targetMonths = criticalIndex * spreadMonths;
      targetDate = addMonths(startDate, targetMonths);
      lastCriticalDate = targetDate;
    } else {
      // Non-critical can happen after critical milestones
      targetDate = addMonths(startDate, targetMonths);
      
      // If this would be before the last critical milestone, push it back
      if (targetDate < lastCriticalDate) {
        targetDate = addDays(lastCriticalDate, buffer);
      }
    }
    
    // Add some spacing if dates are too close
    if (events.length > 0) {
      const lastEventDate = events[events.length - 1].date;
      const daysBetween = Math.floor((targetDate.getTime() - lastEventDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (daysBetween < 7) {
        // Ensure at least 1 week between milestones
        targetDate = addDays(lastEventDate, 7);
      }
    }
    
    events.push({
      id: milestone.id,
      title: milestone.title,
      date: targetDate,
      dateString: format(targetDate, "MMM d, yyyy"),
      milestone: milestone,
      isDependency: milestone.priority === "critical",
    });
  });
  
  return events;
}

/**
 * Get transition-specific milestone dependencies
 */
export function getMilestoneDependencies(transition: LifeTransition): Record<string, string[]> {
  const dependencies: Record<LifeTransition, Record<string, string[]>> = {
    "first-baby": {
      "start-529": ["emergency-fund", "insurance-review"],
      "adjust-budget": ["calculate-costs"],
    },
    "buying-home": {
      "make-offer": ["down-payment-saved", "mortgage-approved"],
      "shop-mortgage": ["credit-score-improved"],
      "down-payment": ["budget-calculated"],
    },
    "career-change": {
      "make-transition": ["income-bridge", "skill-building"],
      "negotiate-exit": ["new-job-secured"],
    },
    "getting-married": {
      "joint-accounts": ["financial-discussion"],
      "plan-wedding": ["budget-set"],
    },
    "retirement": {
      "retire": ["retirement-number", "healthcare-plan", "withdrawal-strategy"],
      "withdrawal-strategy": ["retirement-number"],
    },
    "starting-business": {
      "launch-business": ["runway-saved", "accounting-setup", "insurance-secured"],
      "accounting-setup": ["business-entity"],
    },
  };
  
  return dependencies[transition] || {};
}

/**
 * Calculate the deadline for a specific milestone given dependencies
 */
export function calculateMilestoneDeadline(
  milestone: FinancialMilestone,
  allMilestones: FinancialMilestone[],
  transition: LifeTransition,
  startDate: Date = new Date()
): Date {
  const dependencies = getMilestoneDependencies(transition);
  const milestoneDepIds = dependencies[milestone.id] || [];
  
  let latestDependencyDate = startDate;
  
  // Find the latest dependency completion date
  milestoneDepIds.forEach((depId) => {
    const depMilestone = allMilestones.find(m => m.id.includes(depId));
    if (depMilestone) {
      const depDate = addMonths(startDate, parseTimeframeToMonths(depMilestone.timeframe));
      if (depDate > latestDependencyDate) {
        latestDependencyDate = depDate;
      }
    }
  });
  
  // Add buffer after dependencies (2 weeks)
  const baseDate = addDays(latestDependencyDate, 14);
  
  // Calculate target date from timeframe
  const targetMonths = parseTimeframeToMonths(milestone.timeframe);
  const timeframeDate = addMonths(startDate, targetMonths);
  
  // Return the later of dependency date + buffer or timeframe date
  return timeframeDate > baseDate ? timeframeDate : baseDate;
}

/**
 * Format a relative timeframe into a human-readable string
 */
export function formatRelativeTimeframe(date: Date, fromDate: Date = new Date()): string {
  const diffMs = date.getTime() - fromDate.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const diffMonths = Math.floor(diffDays / 30);
  
  if (diffDays < 0) {
    return "Overdue";
  } else if (diffDays === 0) {
    return "Today";
  } else if (diffDays === 1) {
    return "Tomorrow";
  } else if (diffDays < 7) {
    return `In ${diffDays} days`;
  } else if (diffDays < 30) {
    const weeks = Math.floor(diffDays / 7);
    return `In ${weeks} week${weeks > 1 ? 's' : ''}`;
  } else if (diffMonths < 12) {
    return `In ${diffMonths} month${diffMonths > 1 ? 's' : ''}`;
  } else {
    const years = Math.floor(diffMonths / 12);
    return `In ${years} year${years > 1 ? 's' : ''}`;
  }
}

