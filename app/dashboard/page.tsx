"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import FinancialTimeline from "@/components/FinancialTimeline";
import DecisionComparison from "@/components/DecisionComparison";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { FinancialRoadmap, UserProfile, DecisionComparison as DecisionComparisonType } from "@/lib/types";
import { LIFE_TRANSITION_CONTEXTS } from "@/lib/ai-prompts";
import {
  Sparkles,
  DollarSign,
  TrendingUp,
  Lightbulb,
  Calculator,
  Loader2,
  ArrowLeft,
} from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  const [roadmap, setRoadmap] = useState<FinancialRoadmap | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [comparison, setComparison] = useState<DecisionComparisonType | null>(null);
  const [isLoadingComparison, setIsLoadingComparison] = useState(false);

  useEffect(() => {
    // Load data from localStorage
    const savedRoadmap = localStorage.getItem("finpath-roadmap");
    const savedProfile = localStorage.getItem("finpath-profile");

    if (savedRoadmap && savedProfile) {
      setRoadmap(JSON.parse(savedRoadmap));
      setProfile(JSON.parse(savedProfile));
    } else {
      // Redirect to onboarding if no data
      router.push("/onboarding");
    }
  }, [router]);

  const handleGenerateComparison = async () => {
    if (!profile) return;

    // For demo purposes, use pre-built comparison for Emily & James
    if (profile.name === "Emily & James Martinez") {
      setIsLoadingComparison(true);
      
      // Simulate loading delay for realistic feel
      setTimeout(() => {
        const demoComparison = {
          question: "Should we buy now or wait and save a larger down payment?",
          options: [
            {
              name: "Buy Now (10% down)",
              upfrontCost: 45000,
              monthlyCost: 2950,
              firstYearTotal: 80400,
              fiveYearTotal: 222000,
              pros: [
                "Start building equity immediately",
                "Lock in current interest rates",
                "No more rent payments",
                "Benefit from appreciation"
              ],
              cons: [
                "PMI adds $200/month ($12k over 5 years)",
                "Higher monthly payment",
                "Less cash reserves",
                "Closing costs upfront"
              ]
            },
            {
              name: "Wait 1 Year (20% down)",
              upfrontCost: 90000,
              monthlyCost: 2450,
              firstYearTotal: 29400,
              fiveYearTotal: 237400,
              pros: [
                "No PMI (save $12k over 5 years)",
                "Lower monthly payment",
                "Better loan terms",
                "More cash cushion"
              ],
              cons: [
                "Another year of rent ($30k)",
                "Risk of rising prices",
                "Risk of higher rates",
                "Delayed equity building"
              ]
            }
          ],
          aiRecommendation: "Buy now with 10% down",
          factors: [
            "Current rates are favorable compared to recent highs",
            "Your combined income of $120k supports the payment comfortably",
            "Denver market is competitive - prices rising 5-7% annually",
            "PMI is temporary and can be removed after 20% equity"
          ]
        };

        setComparison(demoComparison);
        setIsLoadingComparison(false);
      }, 2000);
      return;
    }

    setIsLoadingComparison(true);

    try {
      // Different comparison based on transition
      let question = "";
      let options: string[] = [];

      if (profile.transition === "first-baby") {
        question = "Should I hire a nanny, use daycare, or have a parent stay home?";
        options = ["Full-time nanny", "Daycare center", "Parent stays home"];
      } else if (profile.transition === "buying-home") {
        question = "Should I rent or buy in my current market?";
        options = ["Buy a home", "Continue renting"];
      } else {
        question = "What's the best financial approach for my situation?";
        options = ["Option A", "Option B"];
      }

      const response = await fetch("/api/compare-options", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userProfile: profile,
          question,
          options,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate comparison");
      }

      const data = await response.json();
      setComparison(data);
    } catch (error) {
      console.error("Error generating comparison:", error);
      alert("Failed to generate comparison. Please try again.");
    } finally {
      setIsLoadingComparison(false);
    }
  };

  if (!roadmap || !profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const transitionContext = roadmap?.transition ? LIFE_TRANSITION_CONTEXTS[roadmap.transition] : null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push("/")}
                className="mb-2"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
              <h1 className="text-3xl font-bold">
                Welcome back, {profile.name}!
              </h1>
              <p className="text-muted-foreground mt-1">
                {transitionContext?.title || "Your Financial Journey"}
              </p>
            </div>
            <Badge variant="outline" className="gap-1">
              <Sparkles className="w-4 h-4" />
              AI-Powered
            </Badge>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Stats Cards */}
          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  Estimated Total Cost
                </p>
                <p className="text-2xl font-bold mt-1">
                  ${roadmap?.totalEstimatedCost?.toLocaleString() || "0"}
                </p>
              </div>
              <div className="p-2 bg-primary/10 rounded-lg">
                <DollarSign className="w-5 h-5 text-primary" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  Potential Savings
                </p>
                <p className="text-2xl font-bold mt-1 text-green-600">
                  ${roadmap?.potentialSavings?.toLocaleString() || "0"}
                </p>
              </div>
              <div className="p-2 bg-green-100 rounded-lg">
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Milestones</p>
                <p className="text-2xl font-bold mt-1">
                  {roadmap?.milestones?.length || 0}
                </p>
              </div>
              <div className="p-2 bg-blue-100 rounded-lg">
                <Lightbulb className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </Card>
        </div>

        {/* Key Insights */}
        <Card className="p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Key Insights for You
          </h2>
          <ul className="space-y-2">
            {roadmap?.keyInsights?.map((insight, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span className="text-muted-foreground">{insight}</span>
              </li>
            )) || (
              <li className="text-muted-foreground">No insights available yet.</li>
            )}
          </ul>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="roadmap" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="roadmap">Your Roadmap</TabsTrigger>
            <TabsTrigger value="compare">Compare Options</TabsTrigger>
          </TabsList>

          <TabsContent value="roadmap" className="space-y-6">
            {/* Milestone Categories Legend */}
            <Card className="p-4">
              <h3 className="text-sm font-semibold mb-3">Milestone Categories:</h3>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500" />
                  <span className="text-sm">Planning & Research</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-sm">Savings Goals</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-purple-500" />
                  <span className="text-sm">Action Items</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-orange-500" />
                  <span className="text-sm">Protection & Insurance</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-pink-500" />
                  <span className="text-sm">Education & Learning</span>
                </div>
              </div>
            </Card>

            <FinancialTimeline milestones={roadmap?.milestones || []} />
            
            {/* Educational Content */}
            <Card className="p-6 bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-900">
              <h3 className="font-semibold mb-3 text-lg flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-blue-600" />
                Financial Tip: Emergency Funds
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                An emergency fund isn't about being paranoid—it's about sleeping well at night.
                Aim for 3-6 months of essential expenses in a high-yield savings account.
                This financial cushion protects you from unexpected job loss, medical bills, or urgent home repairs without going into debt.
              </p>
            </Card>
          </TabsContent>

          <TabsContent value="compare" className="space-y-6">
            {isLoadingComparison ? (
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center mb-8"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="inline-block mb-4"
                  >
                    <Sparkles className="w-10 h-10 text-primary" />
                  </motion.div>
                  <h3 className="text-xl font-semibold mb-2">Analyzing your options...</h3>
                  <p className="text-muted-foreground">
                    Our AI is comparing costs, benefits, and long-term impacts.
                  </p>
                </motion.div>

                {/* Comparison Skeleton */}
                <div className="grid md:grid-cols-2 gap-6">
                  {[1, 2].map((i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: i === 1 ? -20 : 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                    >
                      <Card className="p-6 space-y-4">
                        <Skeleton className="h-6 w-32" />
                        <div className="space-y-3">
                          <Skeleton className="h-4 w-full" />
                          <Skeleton className="h-4 w-24" />
                          <Skeleton className="h-4 w-full" />
                          <Skeleton className="h-4 w-32" />
                        </div>
                        <div className="border-t pt-4 space-y-2">
                          <Skeleton className="h-4 w-20" />
                          <Skeleton className="h-3 w-full" />
                          <Skeleton className="h-3 w-5/6" />
                          <Skeleton className="h-3 w-4/6" />
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <Card className="p-6">
                    <Skeleton className="h-5 w-48 mb-3" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4 mt-2" />
                  </Card>
                </motion.div>
              </div>
            ) : !comparison ? (
              <Card className="p-12 text-center">
                <Calculator className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">
                  Decision Comparison Tool
                </h3>
                <p className="text-muted-foreground mb-6">
                  Get AI-powered insights to compare major financial decisions
                  specific to your situation.
                </p>
                <Button
                  onClick={handleGenerateComparison}
                  disabled={isLoadingComparison}
                  size="lg"
                  className="transition-transform hover:scale-105 active:scale-95"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate Comparison
                </Button>
              </Card>
            ) : (
              <DecisionComparison
                question={comparison.question}
                options={comparison.options}
                aiRecommendation={comparison.aiRecommendation}
                factors={comparison.factors}
              />
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
