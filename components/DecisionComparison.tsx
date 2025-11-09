"use client";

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

export default function DecisionComparison({
  question,
  options,
  aiRecommendation,
  factors,
}: DecisionComparisonProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">{question}</h2>
        <p className="text-muted-foreground">
          Here's a detailed comparison to help you decide:
        </p>
      </div>

      {/* Cost Comparison Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {options.map((option, index) => (
          <Card key={index} className="p-6 space-y-4">
            <div>
              <h3 className="text-xl font-semibold mb-2">{option.name}</h3>
              {option.recommendation && (
                <Badge variant="default" className="mb-2">
                  Recommended
                </Badge>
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
              <ul className="space-y-1">
                {option.pros.map((pro, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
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
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-red-500 mt-0.5">•</span>
                    {con}
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        ))}
      </div>

      {/* AI Recommendation */}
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

      {/* Key Factors */}
      <Card className="p-6">
        <h4 className="font-semibold mb-3">Key Factors to Consider</h4>
        <ul className="space-y-2">
          {factors.map((factor, index) => (
            <li
              key={index}
              className="text-sm text-muted-foreground flex items-start gap-2"
            >
              <span className="text-primary mt-1">•</span>
              {factor}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
