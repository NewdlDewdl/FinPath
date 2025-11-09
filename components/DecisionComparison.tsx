"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ComparisonOption } from "@/lib/types";
import { Check, X, TrendingUp, TrendingDown, DollarSign, RotateCcw, Info } from "lucide-react";
import { SPRING_CONFIGS, ANIMATION_DURATIONS, ANIMATION_VARIANTS } from "@/lib/constants/animations";

interface DecisionComparisonProps {
  question: string;
  options: ComparisonOption[];
  aiRecommendation: string;
  factors: string[];
}

// Helper to calculate savings
function calculateSavings(options: ComparisonOption[], aiRecommendation: string): number {
  if (!options || options.length < 2) return 0;

  const recommended = options.find(opt => opt.name === aiRecommendation);
  if (!recommended) return 0;

  // Find the most expensive option
  const mostExpensive = options.reduce((max, opt) =>
    opt.fiveYearTotal > max.fiveYearTotal ? opt : max
  , options[0]);

  // Calculate 5-year savings
  const savings = mostExpensive.fiveYearTotal - recommended.fiveYearTotal;

  return Math.abs(savings);
}

export default function DecisionComparison({
  question,
  options,
  aiRecommendation,
  factors,
}: DecisionComparisonProps) {
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});

  // Debug logging
  console.log("DecisionComparison received props:", {
    question,
    options,
    aiRecommendation,
    factors,
  });

  // Safety check
  if (!options || options.length === 0) {
    console.log("DecisionComparison: No options available, showing fallback");
    return <div className="text-center text-muted-foreground">No comparison data available</div>;
  }

  // Calculate savings
  const savings = calculateSavings(options, aiRecommendation);

  const toggleFlip = (index: number) => {
    setFlippedCards((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <div className="space-y-6">
      <motion.div
        variants={ANIMATION_VARIANTS.slideUp}
        initial="initial"
        animate="animate"
        transition={SPRING_CONFIGS.gentle}
      >
        <h2 className="text-2xl font-bold mb-2">{question}</h2>
        <p className="text-muted-foreground flex items-center gap-2">
          Here's a detailed comparison to help you decide
          <Badge variant="outline" className="text-xs">
            <Info className="w-3 h-3 mr-1" />
            Click cards to flip
          </Badge>
        </p>
      </motion.div>

      {/* Flip Card Comparison */}
      <div className="grid md:grid-cols-2 gap-6">
        {options.map((option, index) => {
          const isFlipped = flippedCards[index] || false;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...SPRING_CONFIGS.gentle, delay: 0.2 + index * 0.1 }}
              style={{ perspective: 1000 }}
              className="h-[500px]"
            >
              <motion.div
                className="relative w-full h-full cursor-pointer"
                onClick={() => toggleFlip(index)}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={SPRING_CONFIGS.snappy}
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Front of Card */}
                <Card
                  className="absolute inset-0 p-6 space-y-4 hover:shadow-xl transition-shadow duration-300"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{option.name}</h3>
                      {option.recommendation && (
                        <motion.div
                          variants={ANIMATION_VARIANTS.pulse}
                          initial="initial"
                          animate="animate"
                        >
                          <Badge variant="default" className="mb-2">
                            Recommended
                          </Badge>
                        </motion.div>
                      )}
                    </div>
                    <RotateCcw className="w-5 h-5 text-muted-foreground" />
                  </div>

                  {/* Cost breakdown */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">
                        Upfront Cost
                      </span>
                      <span className="font-semibold">
                        ${option.upfrontCost.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">
                        Monthly Cost
                      </span>
                      <span className="font-semibold">
                        ${option.monthlyCost.toLocaleString()}/mo
                      </span>
                    </div>
                    <Separator />
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">First Year Total</span>
                      <span className="text-lg font-bold">
                        ${option.firstYearTotal.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">
                        5-Year Total
                      </span>
                      <span className="font-semibold text-muted-foreground">
                        ${option.fiveYearTotal.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="text-xs text-center text-muted-foreground">
                      Click to see pros & cons
                    </p>
                  </div>
                </Card>

                {/* Back of Card */}
                <Card
                  className="absolute inset-0 p-6 space-y-4 hover:shadow-xl transition-shadow duration-300 overflow-y-auto"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                >
                  <div className="flex items-start justify-between">
                    <h3 className="text-xl font-semibold">{option.name}</h3>
                    <RotateCcw className="w-5 h-5 text-muted-foreground" />
                  </div>

                  <Separator />

                  {/* Pros */}
                  <div>
                    <h4 className="text-sm font-semibold mb-2 flex items-center gap-1 text-green-600">
                      <Check className="w-4 h-4" />
                      Pros
                    </h4>
                    <ul className="space-y-1">
                      {option.pros.map((pro, i) => (
                        <li
                          key={i}
                          className="text-sm text-muted-foreground flex items-start gap-2"
                        >
                          <span className="text-green-500 mt-0.5">•</span>
                          {pro}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Cons */}
                  <div>
                    <h4 className="text-sm font-semibold mb-2 flex items-center gap-1 text-red-600">
                      <X className="w-4 h-4" />
                      Cons
                    </h4>
                    <ul className="space-y-1">
                      {option.cons.map((con, i) => (
                        <li
                          key={i}
                          className="text-sm text-muted-foreground flex items-start gap-2"
                        >
                          <span className="text-red-500 mt-0.5">•</span>
                          {con}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="text-xs text-center text-muted-foreground">
                      Click to see cost details
                    </p>
                  </div>
                </Card>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Savings Callout - Only show if there are actual savings */}
      {savings > 0 && (
        <motion.div
          variants={ANIMATION_VARIANTS.scale}
          initial="initial"
          animate="animate"
          transition={{ ...SPRING_CONFIGS.bouncy, delay: 0.6 }}
        >
          <Card className="p-6 bg-gradient-to-br from-green-500/10 via-green-400/5 to-emerald-500/10 border-green-500/30">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <motion.div
                  className="p-3 bg-green-500/20 rounded-full"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                >
                  <TrendingUp className="w-8 h-8 text-green-600" />
                </motion.div>
                <div>
                  <h3 className="text-lg font-semibold text-green-700 dark:text-green-400">
                    You Could Save
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    By choosing the recommended option
                  </p>
                </div>
              </div>
              <motion.div
                className="text-center"
                variants={ANIMATION_VARIANTS.pulse}
                initial="initial"
                animate="animate"
              >
                <div className="text-4xl font-bold text-green-600 dark:text-green-400">
                  ${savings.toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground">over 5 years</div>
              </motion.div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* AI Recommendation */}
      <motion.div
        variants={ANIMATION_VARIANTS.slideUp}
        initial="initial"
        animate="animate"
        transition={{ ...SPRING_CONFIGS.gentle, delay: 0.8 }}
      >
        <Card className="p-6 bg-primary/5 border-primary/20">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <DollarSign className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold mb-2">AI Recommendation</h4>
              <p className="text-sm text-muted-foreground">
                {aiRecommendation}
              </p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Key Factors */}
      <motion.div
        variants={ANIMATION_VARIANTS.slideUp}
        initial="initial"
        animate="animate"
        transition={{ ...SPRING_CONFIGS.gentle, delay: 1.0 }}
      >
        <Card className="p-6">
          <h4 className="font-semibold mb-3">Key Factors to Consider</h4>
          <motion.ul
            className="space-y-2"
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.1, delayChildren: 1.2 },
              },
            }}
          >
            {factors.map((factor, index) => (
              <motion.li
                key={index}
                variants={{
                  hidden: { opacity: 0, x: -10 },
                  show: { opacity: 1, x: 0 },
                }}
                className="text-sm text-muted-foreground flex items-start gap-2"
              >
                <span className="text-primary mt-1">•</span>
                {factor}
              </motion.li>
            ))}
          </motion.ul>
        </Card>
      </motion.div>
    </div>
  );
}
