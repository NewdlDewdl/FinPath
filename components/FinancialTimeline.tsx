"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import confetti from "canvas-confetti";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { FinancialMilestone } from "@/lib/types";
import TaskAIChat from "@/components/TaskAIChat";
import {
  CheckCircle2,
  Circle,
  DollarSign,
  TrendingUp,
  Clock,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Sparkles,
  Star,
} from "lucide-react";

interface TimelineProps {
  milestones: FinancialMilestone[];
  onMilestoneUpdate?: (milestoneId: string, completed: boolean) => void;
  userProfile?: {
    name: string;
    age: number;
    income: number;
    location: string;
    transition: string;
    timeline: string;
  };
}

// Enhanced helper function to detect task type and return highly specific action link
function getTaskActionLink(
  taskText: string,
  userProfile?: { income?: number; location?: string; transition?: string }
): { text: string; url: string; icon: string } | null {
  const lowerTask = taskText.toLowerCase();

  // Extract numbers from task text for pre-filling
  const dollarMatch = taskText.match(/\$([0-9,]+)/);
  const dollarAmount = dollarMatch ? dollarMatch[1].replace(/,/g, '') : null;

  const monthMatch = taskText.match(/\$([0-9,]+)\/month/);
  const monthAmount = monthMatch ? monthMatch[1].replace(/,/g, '') : null;

  const percentMatch = taskText.match(/(\d+)%/);
  const percentAmount = percentMatch ? percentMatch[1] : null;

  // SPECIFIC CALCULATORS with pre-filled values
  if (lowerTask.includes('calculate') || lowerTask.includes('budget for')) {
    // Mortgage calculator
    if (lowerTask.includes('mortgage') || lowerTask.includes('payment') || lowerTask.includes('afford')) {
      const income = userProfile?.income || 120000;
      return {
        text: 'Mortgage Calculator',
        url: `https://www.nerdwallet.com/mortgages/mortgage-calculator`,
        icon: '🏠'
      };
    }

    // Debt-to-income calculator
    if (lowerTask.includes('debt') || lowerTask.includes('dti')) {
      return {
        text: 'DTI Calculator',
        url: 'https://www.nerdwallet.com/mortgages/how-much-house-can-i-afford/calculate-debt-to-income-ratio',
        icon: '📊'
      };
    }

    // Budget calculator
    if (lowerTask.includes('expense') || lowerTask.includes('budget')) {
      return {
        text: 'Budget Calculator',
        url: 'https://www.nerdwallet.com/article/finance/nerdwallet-budget-calculator',
        icon: '💰'
      };
    }

    // Savings gap calculator
    if (lowerTask.includes('gap') || lowerTask.includes('save')) {
      return {
        text: 'Calculate Savings',
        url: 'https://www.bankrate.com/banking/savings/savings-calculator/',
        icon: '🧮'
      };
    }

    // Generic calculator fallback
    return {
      text: 'Financial Calculator',
      url: 'https://www.calculator.net/finance-calculator.html',
      icon: '🧮'
    };
  }

  // HIGH-YIELD SAVINGS ACCOUNTS
  if (lowerTask.includes('open') && (lowerTask.includes('savings account') || lowerTask.includes('high-yield'))) {
    return {
      text: 'Best HYSA Rates',
      url: 'https://www.nerdwallet.com/best/banking/high-yield-online-savings-accounts',
      icon: '💰'
    };
  }

  // AUTOMATIC TRANSFERS
  if (lowerTask.includes('automatic transfer') || lowerTask.includes('auto') || lowerTask.includes('recurring')) {
    // Try to include the amount if found
    if (monthAmount) {
      return {
        text: `Set up $${monthAmount}/mo`,
        url: 'https://www.bankrate.com/banking/savings/how-to-set-up-automatic-savings/',
        icon: '⚡'
      };
    }
    return {
      text: 'Auto-Transfer Guide',
      url: 'https://www.bankrate.com/banking/savings/how-to-set-up-automatic-savings/',
      icon: '⚡'
    };
  }

  // INSURANCE - Specific types
  if (lowerTask.includes('insurance') || lowerTask.includes('coverage')) {
    // Life insurance with amount
    if (lowerTask.includes('life insurance')) {
      if (dollarAmount) {
        return {
          text: `Get $${dollarAmount} Quote`,
          url: `https://www.policygenius.com/life-insurance/`,
          icon: '🛡️'
        };
      }
      return {
        text: 'Life Insurance Quotes',
        url: 'https://www.policygenius.com/life-insurance/',
        icon: '🛡️'
      };
    }

    // Health insurance
    if (lowerTask.includes('health')) {
      return {
        text: 'Health Insurance',
        url: 'https://www.healthcare.gov/',
        icon: '🏥'
      };
    }

    // Disability insurance
    if (lowerTask.includes('disability')) {
      return {
        text: 'Disability Insurance',
        url: 'https://www.policygenius.com/disability-insurance/',
        icon: '🦽'
      };
    }

    // Generic insurance
    return {
      text: 'Compare Insurance',
      url: 'https://www.policygenius.com/',
      icon: '🛡️'
    };
  }

  // CREDIT REPORTS & SCORES
  if (lowerTask.includes('credit report') || lowerTask.includes('pull credit')) {
    return {
      text: 'Free Credit Report',
      url: 'https://www.annualcreditreport.com/',
      icon: '📊'
    };
  }

  if (lowerTask.includes('credit score') || lowerTask.includes('check score')) {
    return {
      text: 'Free Credit Score',
      url: 'https://www.creditkarma.com/',
      icon: '📈'
    };
  }

  // MORTGAGE SHOPPING
  if (lowerTask.includes('mortgage') || lowerTask.includes('lender') || lowerTask.includes('pre-qual') || lowerTask.includes('pre-approv')) {
    if (lowerTask.includes('rate')) {
      return {
        text: 'Compare Mortgage Rates',
        url: 'https://www.nerdwallet.com/mortgages/mortgage-rates',
        icon: '🏦'
      };
    }
    return {
      text: 'Get Pre-Approved',
      url: 'https://www.nerdwallet.com/mortgages/mortgage-rates',
      icon: '🏦'
    };
  }

  // CHILDCARE - Location aware
  if (lowerTask.includes('daycare') || lowerTask.includes('childcare')) {
    if (userProfile?.location) {
      const city = userProfile.location.split(',')[0].trim().toLowerCase().replace(/\s+/g, '-');
      const state = userProfile.location.split(',')[1]?.trim().toLowerCase().replace(/\s+/g, '-');
      if (city && state) {
        return {
          text: `Daycares in ${userProfile.location.split(',')[0]}`,
          url: `https://www.care.com/c/daycare-near-me/`,
          icon: '👶'
        };
      }
    }
    return {
      text: 'Find Daycare',
      url: 'https://www.care.com/c/daycare-near-me/',
      icon: '👶'
    };
  }

  // NANNY services
  if (lowerTask.includes('nanny')) {
    return {
      text: 'Find Nannies',
      url: 'https://www.care.com/nannies',
      icon: '👨‍👩‍👧'
    };
  }

  // 529 COLLEGE SAVINGS - State aware
  if (lowerTask.includes('529') || lowerTask.includes('college savings')) {
    if (userProfile?.location) {
      const state = userProfile.location.split(',')[1]?.trim();

      // Washington state has GET program
      if (state?.toLowerCase().includes('wa') || state?.toLowerCase().includes('washington')) {
        return {
          text: 'Washington GET 529',
          url: 'https://www.wastate529.wa.gov/',
          icon: '🎓'
        };
      }

      // California has ScholarShare
      if (state?.toLowerCase().includes('ca') || state?.toLowerCase().includes('california')) {
        return {
          text: 'California ScholarShare',
          url: 'https://www.scholarshare529.com/',
          icon: '🎓'
        };
      }
    }

    // Generic 529 comparison
    return {
      text: 'Compare 529 Plans',
      url: 'https://www.savingforcollege.com/compare-529-plans',
      icon: '🎓'
    };
  }

  // JOB SEARCH / NETWORKING
  if (lowerTask.includes('linkedin') || lowerTask.includes('update profile') || lowerTask.includes('network')) {
    return {
      text: 'Update LinkedIn',
      url: 'https://www.linkedin.com/',
      icon: '💼'
    };
  }

  if (lowerTask.includes('resume') || lowerTask.includes('cv')) {
    return {
      text: 'Resume Builder',
      url: 'https://www.resume.io/',
      icon: '📄'
    };
  }

  // HOME INSPECTION
  if (lowerTask.includes('inspection') || lowerTask.includes('inspector')) {
    return {
      text: 'Find Inspector',
      url: 'https://www.nachi.org/find-an-inspector',
      icon: '🔍'
    };
  }

  // REAL ESTATE AGENTS
  if (lowerTask.includes('agent') || lowerTask.includes('realtor')) {
    return {
      text: 'Find Real Estate Agent',
      url: 'https://www.realtor.com/realestateagents',
      icon: '🏘️'
    };
  }

  // TAX PREPARATION
  if (lowerTask.includes('tax') && !lowerTask.includes('credit')) {
    if (lowerTask.includes('w-4') || lowerTask.includes('w4')) {
      return {
        text: 'W-4 Calculator',
        url: 'https://www.irs.gov/individuals/tax-withholding-estimator',
        icon: '📋'
      };
    }
    if (lowerTask.includes('fsa') || lowerTask.includes('dependent care')) {
      return {
        text: 'FSA Info',
        url: 'https://www.healthcare.gov/have-job-based-coverage/flexible-spending-accounts/',
        icon: '💳'
      };
    }
    return {
      text: 'Tax Resources',
      url: 'https://www.irs.gov/',
      icon: '📝'
    };
  }

  // ESTATE PLANNING
  if (lowerTask.includes('will') || lowerTask.includes('estate') || lowerTask.includes('beneficiar')) {
    return {
      text: 'Create a Will',
      url: 'https://www.nolo.com/legal-encyclopedia/wills',
      icon: '📜'
    };
  }

  // EMERGENCY FUND ACCOUNTS
  if (lowerTask.includes('emergency fund')) {
    return {
      text: 'Best Savings Accounts',
      url: 'https://www.nerdwallet.com/best/banking/high-yield-online-savings-accounts',
      icon: '🚨'
    };
  }

  return null;
}

const CATEGORY_COLORS = {
  savings: "bg-green-500",
  planning: "bg-blue-500",
  action: "bg-purple-500",
  protection: "bg-orange-500",
  education: "bg-pink-500",
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'planning': return 'bg-blue-500';
    case 'savings': return 'bg-green-500';
    case 'action': return 'bg-purple-500';
    case 'protection': return 'bg-orange-500';
    case 'education': return 'bg-pink-500';
    default: return 'bg-gray-500';
  }
};

const PRIORITY_VARIANTS = {
  critical: "destructive",
  important: "default",
  recommended: "secondary",
} as const;

export default function FinancialTimeline({
  milestones,
  onMilestoneUpdate,
  userProfile,
}: TimelineProps) {
  const [expandedMilestones, setExpandedMilestones] = useState<Set<string>>(
    new Set(milestones.slice(0, 2).map((m) => m.id))
  );
  
  const [openChatTaskId, setOpenChatTaskId] = useState<string | null>(null);
  
  const [pinnedTasks, setPinnedTasks] = useState<Set<string>>(new Set());
  
  // State to track task completions
  const [taskCompletions, setTaskCompletions] = useState<Record<string, Record<number, boolean>>>(() => {
    // Try to load from localStorage first
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("finpath-task-completions");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          // Merge with current milestones to ensure all tasks are tracked
          const merged: Record<string, Record<number, boolean>> = {};
          milestones.forEach((milestone) => {
            merged[milestone.id] = parsed[milestone.id] || {};
            milestone.tasks.forEach((task, index) => {
              if (merged[milestone.id][index] === undefined) {
                merged[milestone.id][index] = task.completed;
              }
            });
          });
          return merged;
        } catch (e) {
          // If parsing fails, fall through to default initialization
        }
      }
    }
    
    // Initialize from milestones
    const initial: Record<string, Record<number, boolean>> = {};
    milestones.forEach((milestone) => {
      initial[milestone.id] = {};
      milestone.tasks.forEach((task, index) => {
        initial[milestone.id][index] = task.completed;
      });
    });
    return initial;
  });

  // Load pinned tasks from localStorage
  useEffect(() => {
    const storedPins = localStorage.getItem('finpath-pinned-tasks');
    if (storedPins) {
      try {
        const pinsArray = JSON.parse(storedPins);
        setPinnedTasks(new Set(pinsArray));
      } catch (error) {
        console.error('Failed to load pinned tasks:', error);
      }
    }
  }, []);

  // Save to localStorage whenever task completions change
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("finpath-task-completions", JSON.stringify(taskCompletions));
    }
  }, [taskCompletions]);

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedMilestones);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedMilestones(newExpanded);
  };

  const celebrateMilestone = () => {
    // Trigger confetti celebration
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: NodeJS.Timeout = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);
  };

  const toggleTaskCompletion = (milestoneId: string, taskIndex: number) => {
    setTaskCompletions((prev) => {
      const newCompletions = { ...prev };
      if (!newCompletions[milestoneId]) {
        newCompletions[milestoneId] = {};
      }
      
      // Check if milestone was already completed before this toggle
      const milestone = milestones.find((m) => m.id === milestoneId);
      const wasCompleted = milestone ? milestone.tasks.every((_, idx) => 
        newCompletions[milestoneId]?.[idx] === true
      ) : false;
      
      newCompletions[milestoneId] = {
        ...newCompletions[milestoneId],
        [taskIndex]: !newCompletions[milestoneId][taskIndex],
      };
      
      // Check if all tasks in this milestone are now completed
      if (milestone) {
        const allTasksCompleted = milestone.tasks.every((_, idx) => 
          newCompletions[milestoneId][idx] === true
        );
        
        // Trigger confetti if milestone just became completed (wasn't before)
        if (allTasksCompleted && !wasCompleted) {
          celebrateMilestone();
        }
        
        // Update milestone completion status
        if (onMilestoneUpdate) {
          onMilestoneUpdate(milestoneId, allTasksCompleted);
        }
      }
      
      return newCompletions;
    });
  };

  const togglePin = (milestoneId: string, taskIndex: number) => {
    const pinId = `${milestoneId}-${taskIndex}`;

    setPinnedTasks(prev => {
      const newPins = new Set(prev);
      if (newPins.has(pinId)) {
        newPins.delete(pinId);
      } else {
        newPins.add(pinId);
      }

      // Save to localStorage
      localStorage.setItem('finpath-pinned-tasks', JSON.stringify([...newPins]));

      return newPins;
    });
  };

  const sortTasksWithPins = (tasks: any[], milestoneId: string) => {
    return [...tasks].sort((a, b) => {
      const indexA = tasks.indexOf(a);
      const indexB = tasks.indexOf(b);
      const pinIdA = `${milestoneId}-${indexA}`;
      const pinIdB = `${milestoneId}-${indexB}`;

      const aPinned = pinnedTasks.has(pinIdA);
      const bPinned = pinnedTasks.has(pinIdB);

      if (aPinned && !bPinned) return -1;
      if (!aPinned && bPinned) return 1;
      return 0;
    });
  };

  // Calculate completed milestones based on task completions
  const completedCount = milestones.filter((m) => {
    const allTasksCompleted = m.tasks.every((_, idx) => 
      taskCompletions[m.id]?.[idx] ?? m.tasks[idx].completed
    );
    return allTasksCompleted || m.completed;
  }).length;
  const progressPercentage = (completedCount / milestones.length) * 100;

  return (
    <div className="space-y-6">
      {/* Progress Overview */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="p-6">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">Your Progress</h3>
              <span className="text-sm text-muted-foreground">
                {completedCount} of {milestones.length} completed
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </div>
        </Card>
      </motion.div>

      {/* AI-Generated Progress Insights */}
      {completedCount > 0 && completedCount < milestones.length && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="p-6 bg-primary/5 border-primary/20">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-2">AI Insight: You're Making Progress!</h3>
                <p className="text-sm text-muted-foreground">
                  Based on your completion rate, you're {Math.round(progressPercentage)}% through your roadmap.
                  {progressPercentage > 50
                    ? " Great momentum! Focus on the critical items to stay on track."
                    : " Consider tackling the critical priority items first for maximum impact."}
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Timeline */}
      <motion.div
        className="relative space-y-4"
        initial="hidden"
        animate="show"
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: {
              staggerChildren: 0.1,
            },
          },
        }}
      >
        {/* Vertical line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border hidden md:block" />

        {milestones.map((milestone, index) => {
          const isExpanded = expandedMilestones.has(milestone.id);
          const taskProgress = milestone.tasks.filter((t, idx) => 
            taskCompletions[milestone.id]?.[idx] ?? t.completed
          ).length;
          const taskPercentage =
            (taskProgress / milestone.tasks.length) * 100;
          
          // Check if milestone should be marked as completed
          const allTasksCompleted = milestone.tasks.every((_, idx) => 
            taskCompletions[milestone.id]?.[idx] ?? milestone.tasks[idx].completed
          );
          const milestoneCompleted = allTasksCompleted || milestone.completed;

          return (
            <motion.div
              key={milestone.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.4 }}
            >
              <Card 
                id={`milestone-${milestone.id}`}
                className="relative overflow-hidden transition-all hover:shadow-xl"
              >
                {/* Category color strip */}
                <div
                  className={`absolute left-0 top-0 bottom-0 w-1 ${
                    getCategoryColor(milestone.category)
                  }`}
                />

                <div className="p-6 pl-8">
                  <div className="flex items-start gap-4">
                    {/* Checkpoint removed - was causing visual bugs */}
                    {/* Timeline progression shown via card borders and completion badges instead */}

                    <div className="flex-1 space-y-3">
                      {/* Header */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            <h3 className="font-semibold text-lg">
                              {milestone.title}
                            </h3>
                            {milestone.priority === 'critical' && (
                              <Badge variant="destructive" className="text-xs">Critical</Badge>
                            )}
                            {milestone.priority === 'important' && (
                              <Badge variant="default" className="text-xs">Important</Badge>
                            )}
                            {milestone.priority === 'recommended' && (
                              <Badge variant="secondary" className="text-xs">Recommended</Badge>
                            )}
                            {milestoneCompleted && (
                              <motion.div
                                initial={{ scale: 0, rotate: -180 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ type: "spring", stiffness: 200 }}
                              >
                                <CheckCircle2 className="w-5 h-5 text-green-500" />
                              </motion.div>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {milestone.description}
                          </p>
                        </div>

                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleExpanded(milestone.id)}
                          className="transition-transform hover:scale-110"
                        >
                          <motion.div
                            animate={{ rotate: isExpanded ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <ChevronDown className="w-4 h-4" />
                          </motion.div>
                        </Button>
                      </div>

                      {/* Meta info */}
                      <div className="flex flex-wrap gap-2">
                        {milestone.timeframe && milestone.timeframe.trim() !== "" && (
                          <Badge variant="outline" className="gap-1">
                            <Clock className="w-3 h-3" />
                            {milestone.timeframe.trim() === "Now" 
                              ? "Immediate Priority" 
                              : milestone.timeframe}
                          </Badge>
                        )}
                        {milestone.estimatedCost !== undefined && 
                         milestone.estimatedCost !== null && 
                         milestone.estimatedCost > 0 && (
                          <Badge variant="outline" className="gap-1">
                            <DollarSign className="w-3 h-3" />
                            ${milestone.estimatedCost.toLocaleString()}
                          </Badge>
                        )}
                        {milestone.potentialSavings !== undefined && 
                         milestone.potentialSavings !== null && 
                         milestone.potentialSavings > 0 && (
                          <Badge
                            variant="outline"
                            className="gap-1 text-green-600"
                          >
                            <TrendingUp className="w-3 h-3" />
                            Save ${milestone.potentialSavings.toLocaleString()}
                          </Badge>
                        )}
                      </div>

                      {/* Expanded content */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-3 pt-4 border-t">
                              <div className="flex justify-between items-center">
                                <span className="text-sm font-medium">Tasks</span>
                                <span className="text-xs text-muted-foreground">
                                  {taskProgress} of {milestone.tasks.length}
                                </span>
                              </div>
                              <Progress value={taskPercentage} className="h-2" />
                              <motion.ul
                                className="space-y-2"
                                initial="hidden"
                                animate="show"
                                variants={{
                                  hidden: { opacity: 0 },
                                  show: {
                                    opacity: 1,
                                    transition: { staggerChildren: 0.05 },
                                  },
                                }}
                              >
                                {sortTasksWithPins(milestone.tasks, milestone.id).map((task, sortedIndex) => {
                                  // Get original index for tracking completion
                                  const taskIndex = milestone.tasks.indexOf(task);
                                  const isCompleted = taskCompletions[milestone.id]?.[taskIndex] ?? task.completed;
                                  const taskActionLink = getTaskActionLink(task.task, userProfile);
                                  const chatId = `${milestone.id}-${taskIndex}`;
                                  const isChatOpen = openChatTaskId === chatId;
                                  const pinId = `${milestone.id}-${taskIndex}`;
                                  const isPinned = pinnedTasks.has(pinId);
                                  
                                  return (
                                    <div key={taskIndex}>
                                      <motion.li
                                        variants={{
                                          hidden: { opacity: 0, x: -10 },
                                          show: { opacity: 1, x: 0 },
                                        }}
                                        className={`flex items-start gap-2 group ${isPinned ? 'bg-yellow-50 dark:bg-yellow-950/10 rounded-md p-2 -m-2' : ''}`}
                                      >
                                        <div
                                          className="flex items-start gap-2 flex-1 cursor-pointer hover:bg-muted/50 rounded-md p-2 -m-2 transition-colors"
                                          onClick={() => toggleTaskCompletion(milestone.id, taskIndex)}
                                        >
                                          <motion.div
                                            animate={isCompleted ? { scale: [1, 1.2, 1] } : {}}
                                            transition={{ duration: 0.2 }}
                                          >
                                            {isCompleted ? (
                                              <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            ) : (
                                              <Circle className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0 group-hover:text-primary transition-colors" />
                                            )}
                                          </motion.div>
                                          <span
                                            className={
                                              isCompleted
                                                ? "line-through text-muted-foreground"
                                                : ""
                                            }
                                          >
                                            {task.task}
                                          </span>
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="flex items-center gap-1 flex-shrink-0">
                                          {/* Pin/Star Button */}
                                          <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              togglePin(milestone.id, taskIndex);
                                            }}
                                            className={`h-7 w-7 p-0 ${isPinned ? 'text-yellow-500 hover:text-yellow-600' : 'text-muted-foreground hover:text-yellow-500'}`}
                                            title={isPinned ? "Unpin task" : "Pin task to top"}
                                          >
                                            <Star className={`w-3.5 h-3.5 ${isPinned ? 'fill-current' : ''}`} />
                                          </Button>

                                          {/* Action Link */}
                                          {taskActionLink && !isCompleted && (
                                            <a
                                              href={taskActionLink.url}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              className="flex items-center gap-1 text-xs text-primary hover:underline whitespace-nowrap px-2 py-1 rounded-md hover:bg-primary/10 transition-colors"
                                              onClick={(e) => e.stopPropagation()}
                                            >
                                              <span>{taskActionLink.icon}</span>
                                              <span className="hidden sm:inline">{taskActionLink.text}</span>
                                              <ExternalLink className="w-3 h-3" />
                                            </a>
                                          )}

                                          {/* Ask AI Button */}
                                          <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              setOpenChatTaskId(isChatOpen ? null : chatId);
                                            }}
                                            className="h-7 px-2 gap-1"
                                            title="Ask AI about this task"
                                          >
                                            <Sparkles className="w-3 h-3" />
                                            <span className="text-xs hidden md:inline">Ask AI</span>
                                          </Button>
                                        </div>
                                      </motion.li>

                                      {/* AI Chat Component */}
                                      {userProfile && (
                                        <TaskAIChat
                                          task={task}
                                          milestone={{
                                            title: milestone.title,
                                            description: milestone.description,
                                          }}
                                          userProfile={userProfile}
                                          isOpen={isChatOpen}
                                          onClose={() => setOpenChatTaskId(null)}
                                        />
                                      )}
                                    </div>
                                  );
                                })}
                              </motion.ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
