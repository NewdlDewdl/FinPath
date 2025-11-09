"use client";

import { useState, useEffect } from "react";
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

  const toggleTaskCompletion = (milestoneId: string, taskIndex: number) => {
    setTaskCompletions((prev) => {
      const newCompletions = { ...prev };
      if (!newCompletions[milestoneId]) {
        newCompletions[milestoneId] = {};
      }
      newCompletions[milestoneId] = {
        ...newCompletions[milestoneId],
        [taskIndex]: !newCompletions[milestoneId][taskIndex],
      };
      
      // Check if all tasks in this milestone are completed
      const milestone = milestones.find((m) => m.id === milestoneId);
      if (milestone) {
        const allTasksCompleted = milestone.tasks.every((_, idx) => 
          newCompletions[milestoneId][idx] === true
        );
        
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

      {/* Timeline */}
      <div className="relative space-y-4">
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
            <Card
              key={milestone.id}
              className="relative overflow-hidden transition-all hover:shadow-lg"
            >
              {/* Category color strip */}
              <div
                className={`absolute left-0 top-0 bottom-0 w-1 ${
                  CATEGORY_COLORS[milestone.category]
                }`}
              />

              <div className="p-6 pl-8">
                <div className="flex items-start gap-4">
                  {/* Checkpoint */}
                  <div className="hidden md:flex absolute left-4 items-center justify-center w-5 h-5 bg-background border-2 border-primary rounded-full">
                    {milestoneCompleted ? (
                      <div className="w-3 h-3 bg-primary rounded-full" />
                    ) : (
                      <div className="w-2 h-2 bg-muted rounded-full" />
                    )}
                  </div>

                  <div className="flex-1 space-y-3">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-lg">
                            {milestone.title}
                          </h3>
                          {milestoneCompleted && (
                            <CheckCircle2 className="w-5 h-5 text-green-500" />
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
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </Button>
                    </div>

                    {/* Meta info */}
                    <div className="flex flex-wrap gap-2">
                      <Badge variant={PRIORITY_VARIANTS[milestone.priority]}>
                        {milestone.priority}
                      </Badge>
                      <Badge variant="outline" className="gap-1">
                        <Clock className="w-3 h-3" />
                        {milestone.timeframe}
                      </Badge>
                      {milestone.estimatedCost && (
                        <Badge variant="outline" className="gap-1">
                          <DollarSign className="w-3 h-3" />
                          ${milestone.estimatedCost.toLocaleString()}
                        </Badge>
                      )}
                      {milestone.potentialSavings && (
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
                    {isExpanded && (
                      <div className="space-y-3 pt-4 border-t">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Tasks</span>
                          <span className="text-xs text-muted-foreground">
                            {taskProgress} of {milestone.tasks.length}
                          </span>
                        </div>
                        <Progress value={taskPercentage} className="h-2" />
                        <ul className="space-y-2">
                          {milestone.tasks.map((task, taskIndex) => {
                            const isCompleted = taskCompletions[milestone.id]?.[taskIndex] ?? task.completed;
                            return (
                              <li
                                key={taskIndex}
                                className="flex items-start gap-2 text-sm cursor-pointer hover:bg-muted/50 rounded-md p-2 -m-2 transition-colors"
                                onClick={() => toggleTaskCompletion(milestone.id, taskIndex)}
                              >
                                {isCompleted ? (
                                  <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                ) : (
                                  <Circle className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0 hover:text-primary transition-colors" />
                                )}
                                <span
                                  className={
                                    isCompleted
                                      ? "line-through text-muted-foreground"
                                      : "cursor-pointer"
                                  }
                                >
                                  {task.task}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
