"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import confetti from "canvas-confetti";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { FinancialMilestone } from "@/lib/types";
import {
  CheckCircle2,
  Circle,
  DollarSign,
  TrendingUp,
  Clock,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface TimelineProps {
  milestones: FinancialMilestone[];
  onMilestoneUpdate?: (milestoneId: string, completed: boolean) => void;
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
}: TimelineProps) {
  const [expandedMilestones, setExpandedMilestones] = useState<Set<string>>(
    new Set(milestones.slice(0, 2).map((m) => m.id))
  );
  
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
              <Card className="relative overflow-hidden transition-all hover:shadow-xl">
                {/* Category color strip */}
                <div
                  className={`absolute left-0 top-0 bottom-0 w-1 ${
                    getCategoryColor(milestone.category)
                  }`}
                />

                <div className="p-6 pl-8">
                  <div className="flex items-start gap-4">
                    {/* Checkpoint */}
                    <motion.div
                      className="hidden md:flex absolute left-4 items-center justify-center w-5 h-5 bg-background border-2 border-primary rounded-full"
                      animate={milestoneCompleted ? { scale: [1, 1.2, 1] } : {}}
                      transition={{ duration: 0.3 }}
                    >
                      {milestoneCompleted ? (
                        <motion.div
                          className="w-3 h-3 bg-primary rounded-full"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.2 }}
                        />
                      ) : (
                        <div className="w-2 h-2 bg-muted rounded-full" />
                      )}
                    </motion.div>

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
                        {milestone.timeframe && milestone.timeframe !== "" && (
                          <Badge variant="outline" className="gap-1">
                            <Clock className="w-3 h-3" />
                            {milestone.timeframe}
                          </Badge>
                        )}
                        {milestone.estimatedCost !== undefined && milestone.estimatedCost > 0 && (
                          <Badge variant="outline" className="gap-1">
                            <DollarSign className="w-3 h-3" />
                            ${milestone.estimatedCost.toLocaleString()}
                          </Badge>
                        )}
                        {milestone.potentialSavings !== undefined && milestone.potentialSavings > 0 && (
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
                                {milestone.tasks.map((task, taskIndex) => {
                                  const isCompleted = taskCompletions[milestone.id]?.[taskIndex] ?? task.completed;
                                  return (
                                    <motion.li
                                      key={taskIndex}
                                      variants={{
                                        hidden: { opacity: 0, x: -10 },
                                        show: { opacity: 1, x: 0 },
                                      }}
                                      className="flex items-start gap-2 text-sm cursor-pointer hover:bg-muted/50 rounded-md p-2 -m-2 transition-colors"
                                      onClick={() => toggleTaskCompletion(milestone.id, taskIndex)}
                                      whileHover={{ x: 4 }}
                                      whileTap={{ scale: 0.98 }}
                                    >
                                      <motion.div
                                        animate={isCompleted ? { scale: [1, 1.2, 1] } : {}}
                                        transition={{ duration: 0.2 }}
                                      >
                                        {isCompleted ? (
                                          <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                        ) : (
                                          <Circle className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0 hover:text-primary transition-colors" />
                                        )}
                                      </motion.div>
                                      <span
                                        className={
                                          isCompleted
                                            ? "line-through text-muted-foreground"
                                            : "cursor-pointer"
                                        }
                                      >
                                        {task.task}
                                      </span>
                                    </motion.li>
                                  );
                                })}
                              </motion.ul>

                              {/* Suggested Resources */}
                              {milestone.category === "planning" && (
                                <div className="mt-4 pt-4 border-t">
                                  <p className="text-sm font-medium mb-2">📚 Suggested Resources:</p>
                                  <div className="space-y-1">
                                    <a href="#" className="text-sm text-primary hover:underline block">
                                      → Pre-approval checklist
                                    </a>
                                    <a href="#" className="text-sm text-primary hover:underline block">
                                      → Calculate your debt-to-income ratio
                                    </a>
                                  </div>
                                </div>
                              )}

                              {milestone.category === "savings" && (
                                <div className="mt-4 pt-4 border-t">
                                  <p className="text-sm font-medium mb-2">📚 Suggested Resources:</p>
                                  <div className="space-y-1">
                                    <a href="#" className="text-sm text-primary hover:underline block">
                                      → High-yield savings accounts comparison
                                    </a>
                                    <a href="#" className="text-sm text-primary hover:underline block">
                                      → Automatic savings calculator
                                    </a>
                                  </div>
                                </div>
                              )}

                              {milestone.category === "action" && (
                                <div className="mt-4 pt-4 border-t">
                                  <p className="text-sm font-medium mb-2">📚 Suggested Resources:</p>
                                  <div className="space-y-1">
                                    <a href="#" className="text-sm text-primary hover:underline block">
                                      → Find local real estate agents
                                    </a>
                                    <a href="#" className="text-sm text-primary hover:underline block">
                                      → Home inspection checklist
                                    </a>
                                  </div>
                                </div>
                              )}

                              {milestone.category === "protection" && (
                                <div className="mt-4 pt-4 border-t">
                                  <p className="text-sm font-medium mb-2">📚 Suggested Resources:</p>
                                  <div className="space-y-1">
                                    <a href="#" className="text-sm text-primary hover:underline block">
                                      → Compare insurance quotes
                                    </a>
                                    <a href="#" className="text-sm text-primary hover:underline block">
                                      → Understanding policy terms
                                    </a>
                                  </div>
                                </div>
                              )}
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
