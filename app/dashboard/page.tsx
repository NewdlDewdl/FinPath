"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import FinancialTimeline from "@/components/FinancialTimeline";
import DecisionComparison from "@/components/DecisionComparison";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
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

  const transitionContext = LIFE_TRANSITION_CONTEXTS[roadmap.transition];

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
                {transitionContext.title}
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
                  ${roadmap.totalEstimatedCost.toLocaleString()}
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
                  ${roadmap.potentialSavings.toLocaleString()}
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
                  {roadmap.milestones.length}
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
            {roadmap.keyInsights.map((insight, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span className="text-muted-foreground">{insight}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="roadmap" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="roadmap">Your Roadmap</TabsTrigger>
            <TabsTrigger value="compare">Compare Options</TabsTrigger>
          </TabsList>

          <TabsContent value="roadmap" className="space-y-6">
            <FinancialTimeline milestones={roadmap.milestones} />
          </TabsContent>

          <TabsContent value="compare" className="space-y-6">
            {!comparison ? (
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
                >
                  {isLoadingComparison ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Comparison
                    </>
                  )}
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
