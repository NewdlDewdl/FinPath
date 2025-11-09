"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Circle, TrendingUp, Calendar, Target, Trophy, Zap, Star, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

interface Milestone {
  id: string;
  title: string;
  timeframe: string;
  tasks: Array<{ task: string; completed: boolean }>;
  category: string;
}

interface VisualTimelineTopProps {
  milestones: Milestone[];
  transitionType: string;
  timeline: string;
  onMilestoneClick?: (milestoneId: string) => void;
}

export default function VisualTimelineTop({
  milestones,
  transitionType,
  timeline,
  onMilestoneClick,
}: VisualTimelineTopProps) {
  // Calculate progress
  const totalTasks = milestones.reduce((sum, m) => sum + m.tasks.length, 0);
  const completedTasks = milestones.reduce(
    (sum, m) => sum + m.tasks.filter((t) => t.completed).length,
    0
  );
  const progressPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const completedMilestones = milestones.filter((m) =>
    m.tasks.every((t) => t.completed)
  ).length;

  // Track celebration milestones
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationMessage, setCelebrationMessage] = useState("");
  const [celebrationIcon, setCelebrationIcon] = useState<React.ReactNode>(null);

  // Check for milestone celebrations
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const celebratedKey = 'finpath-celebrated-milestones';
    const celebrated = JSON.parse(localStorage.getItem(celebratedKey) || '{}');

    let shouldCelebrate = false;
    let message = "";
    let icon = null;

    if (progressPercentage >= 100 && !celebrated['100']) {
      shouldCelebrate = true;
      message = "Journey Complete! You're ready for your next chapter!";
      icon = <Trophy className="w-8 h-8 text-yellow-500" />;
      celebrated['100'] = true;
    } else if (progressPercentage >= 75 && !celebrated['75']) {
      shouldCelebrate = true;
      message = "Amazing Progress! You're almost there!";
      icon = <Star className="w-8 h-8 text-purple-500" />;
      celebrated['75'] = true;
    } else if (progressPercentage >= 50 && !celebrated['50']) {
      shouldCelebrate = true;
      message = "Halfway There! Keep up the momentum!";
      icon = <Zap className="w-8 h-8 text-blue-500" />;
      celebrated['50'] = true;
    } else if (progressPercentage >= 25 && !celebrated['25']) {
      shouldCelebrate = true;
      message = "Great Start! You're making real progress!";
      icon = <Sparkles className="w-8 h-8 text-green-500" />;
      celebrated['25'] = true;
    }

    if (shouldCelebrate) {
      localStorage.setItem(celebratedKey, JSON.stringify(celebrated));
      setCelebrationMessage(message);
      setCelebrationIcon(icon);
      setShowCelebration(true);

      // Auto-hide after 5 seconds
      setTimeout(() => setShowCelebration(false), 5000);
    }
  }, [progressPercentage]);

  return (
    <>
      {/* Celebration Toast */}
      {showCelebration && (
        <motion.div
          initial={{ opacity: 0, y: -100, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.9 }}
          transition={{ type: "spring", duration: 0.6 }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 max-w-md w-full mx-4"
        >
          <Card className="p-4 bg-gradient-to-br from-primary/20 to-primary/5 border-primary shadow-2xl">
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 0.5, repeat: 3 }}
              >
                {celebrationIcon}
              </motion.div>
              <div className="flex-1">
                <p className="font-bold text-lg">{celebrationMessage}</p>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      <Card className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-primary/10 border-primary/20 mb-6">
        <div className="p-6">
          {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Target className="w-6 h-6 text-primary" />
              Your Financial Journey
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {transitionType} • {timeline} timeline
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{progressPercentage}%</div>
              <div className="text-xs text-muted-foreground">Complete</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{completedMilestones}/{milestones.length}</div>
              <div className="text-xs text-muted-foreground">Milestones</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{completedTasks}/{totalTasks}</div>
              <div className="text-xs text-muted-foreground">Tasks</div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="relative h-2 bg-muted rounded-full overflow-hidden mb-8">
          <motion.div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-primary/60"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>

        {/* Visual Timeline */}
        <div className="relative">
          {/* Desktop: Horizontal Timeline */}
          <div className="hidden md:block">
            <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4">
              {milestones.map((milestone, index) => {
                const isCompleted = milestone.tasks.every((t) => t.completed);
                const isInProgress =
                  !isCompleted && milestone.tasks.some((t) => t.completed);
                const tasksCompleted = milestone.tasks.filter((t) => t.completed).length;

                return (
                  <div key={milestone.id} className="flex items-center flex-shrink-0">
                    {/* Milestone Node */}
                    <motion.button
                      onClick={() => onMilestoneClick?.(milestone.id)}
                      className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-primary/5 transition-colors cursor-pointer group"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {/* Circle */}
                      <motion.div
                        className={`relative flex items-center justify-center w-12 h-12 rounded-full border-2 transition-colors ${
                          isCompleted
                            ? "bg-green-500 border-green-600"
                            : isInProgress
                            ? "bg-primary border-primary"
                            : "bg-background border-muted"
                        }`}
                        animate={isCompleted ? { scale: [1, 1.1, 1] } : {}}
                        transition={{ duration: 0.3 }}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-6 h-6 text-white" />
                        ) : isInProgress ? (
                          <div className="text-xs font-bold text-white">
                            {tasksCompleted}/{milestone.tasks.length}
                          </div>
                        ) : (
                          <Circle className="w-6 h-6 text-muted-foreground" />
                        )}
                      </motion.div>

                      {/* Label */}
                      <div className="text-center max-w-[120px]">
                        <div className={`text-xs font-medium line-clamp-2 ${
                          isCompleted ? "text-green-600" : isInProgress ? "text-primary" : "text-muted-foreground"
                        }`}>
                          {milestone.title}
                        </div>
                        <div className="text-xs text-muted-foreground mt-0.5">
                          {milestone.timeframe}
                        </div>
                      </div>
                    </motion.button>

                    {/* Connector Line */}
                    {index < milestones.length - 1 && (
                      <div className="w-8 h-0.5 bg-border mx-1 flex-shrink-0" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile: Vertical Compact Timeline */}
          <div className="md:hidden space-y-2">
            {milestones.map((milestone) => {
              const isCompleted = milestone.tasks.every((t) => t.completed);
              const tasksCompleted = milestone.tasks.filter((t) => t.completed).length;

              return (
                <button
                  key={milestone.id}
                  onClick={() => onMilestoneClick?.(milestone.id)}
                  className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-primary/5 transition-colors"
                >
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                      isCompleted
                        ? "bg-green-500 border-green-600"
                        : "bg-background border-primary"
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    ) : (
                      <div className="text-xs font-bold text-primary">
                        {tasksCompleted}/{milestone.tasks.length}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 text-left">
                    <div className="text-sm font-medium">{milestone.title}</div>
                    <div className="text-xs text-muted-foreground">
                      {milestone.timeframe}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-6 pt-4 border-t text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-muted-foreground">Completed</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-muted-foreground">In Progress</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full border-2 border-muted" />
            <span className="text-muted-foreground">Not Started</span>
          </div>
        </div>

        {/* Motivational Message */}
        {progressPercentage > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 text-center"
          >
            <Badge variant="outline" className="gap-1">
              <TrendingUp className="w-3 h-3" />
              {progressPercentage < 25
                ? "Great start! Keep going!"
                : progressPercentage < 50
                ? "You're making progress!"
                : progressPercentage < 75
                ? "Halfway there!"
                : progressPercentage < 100
                ? "Almost there!"
                : "Journey complete! 🎉"}
            </Badge>
          </motion.div>
        )}
      </div>
    </Card>
    </>
  );
}

