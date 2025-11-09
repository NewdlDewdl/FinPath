"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ComparisonOption } from "@/lib/types";
import { Check, X, TrendingUp, TrendingDown, DollarSign } from "lucide-react";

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

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl font-bold mb-2">{question}</h2>
        <p className="text-muted-foreground">
          Here's a detailed comparison to help you decide:
        </p>
      </motion.div>

      {/* Cost Comparison Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {options.map((option, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
          >
            <Card className="p-6 space-y-4 h-full hover:shadow-xl transition-shadow duration-300">
              <div>
                <h3 className="text-xl font-semibold mb-2">{option.name}</h3>
                {option.recommendation && (
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Badge variant="default" className="mb-2">
                      Recommended
                    </Badge>
                  </motion.div>
                )}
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

            <Separator />

              {/* Pros */}
              <div>
                <h4 className="text-sm font-semibold mb-2 flex items-center gap-1 text-green-600">
                  <Check className="w-4 h-4" />
                  Pros
                </h4>
                <motion.ul
                  className="space-y-1"
                  initial="hidden"
                  animate="show"
                  variants={{
                    hidden: { opacity: 0 },
                    show: {
                      opacity: 1,
                      transition: { staggerChildren: 0.1, delayChildren: 0.5 },
                    },
                  }}
                >
                  {option.pros.map((pro, i) => (
                    <motion.li
                      key={i}
                      variants={{
                        hidden: { opacity: 0, x: -10 },
                        show: { opacity: 1, x: 0 },
                      }}
                      className="text-sm text-muted-foreground flex items-start gap-2"
                    >
                      <span className="text-green-500 mt-0.5">•</span>
                      {pro}
                    </motion.li>
                  ))}
                </motion.ul>
              </div>

              {/* Cons */}
              <div>
                <h4 className="text-sm font-semibold mb-2 flex items-center gap-1 text-red-600">
                  <X className="w-4 h-4" />
                  Cons
                </h4>
                <motion.ul
                  className="space-y-1"
                  initial="hidden"
                  animate="show"
                  variants={{
                    hidden: { opacity: 0 },
                    show: {
                      opacity: 1,
                      transition: { staggerChildren: 0.1, delayChildren: 0.6 },
                    },
                  }}
                >
                  {option.cons.map((con, i) => (
                    <motion.li
                      key={i}
                      variants={{
                        hidden: { opacity: 0, x: -10 },
                        show: { opacity: 1, x: 0 },
                      }}
                      className="text-sm text-muted-foreground flex items-start gap-2"
                    >
                      <span className="text-red-500 mt-0.5">•</span>
                      {con}
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Savings Callout - Only show if there are actual savings */}
      {savings > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6, type: "spring" }}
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
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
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
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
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
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.5 }}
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
