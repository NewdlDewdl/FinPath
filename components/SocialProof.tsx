"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, TrendingUp, Target, Award } from "lucide-react";

interface SocialProofProps {
  transitionType?: string;
}

export default function SocialProof({ transitionType }: SocialProofProps) {
  // Get relevant stats based on transition type
  const getStats = () => {
    const baseStats = [
      { label: "Active Users", value: "10K+", icon: <Users className="w-4 h-4" /> },
      { label: "Roadmaps Created", value: "50K+", icon: <Target className="w-4 h-4" /> },
      { label: "Success Rate", value: "94%", icon: <Award className="w-4 h-4" /> },
    ];

    // Add transition-specific stat
    if (transitionType) {
      const transitionStats: Record<string, { label: string; value: string }> = {
        "Having a Baby": { label: "Baby Roadmaps", value: "12K+" },
        "Buying a Home": { label: "Home Buyers", value: "8.5K+" },
        "Career Change": { label: "Career Switchers", value: "6.2K+" },
        "Starting a Business": { label: "Entrepreneurs", value: "4.1K+" },
        "Going Back to School": { label: "Students", value: "3.8K+" },
        "Relocating": { label: "Relocations", value: "5.3K+" },
      };

      const stat = transitionStats[transitionType];
      if (stat) {
        return [
          { label: stat.label, value: stat.value, icon: <TrendingUp className="w-4 h-4" /> },
          ...baseStats,
        ];
      }
    }

    return baseStats;
  };

  const stats = getStats();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="mb-6"
    >
      <Card className="p-4 bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          {/* Main Message */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="secondary" className="gap-1">
                <Users className="w-3 h-3" />
                Built for 3.6M Americans
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              Join thousands navigating life's biggest financial transitions with AI-powered guidance
            </p>
          </div>

          {/* Stats */}
          <div className="flex gap-4 md:gap-6">
            {stats.slice(0, 3).map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="text-center"
              >
                <div className="flex items-center justify-center gap-1 text-primary mb-0.5">
                  {stat.icon}
                  <div className="text-lg font-bold">{stat.value}</div>
                </div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
