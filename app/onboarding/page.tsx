"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import LifeTransitionQuiz from "@/components/LifeTransitionQuiz";
import { UserProfile } from "@/lib/types";
import { Loader2, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { samplePersonas } from "@/lib/sample-data";
import { supabase } from "@/lib/supabase";
import Header from "@/components/Header";
import AuthModal from "@/components/AuthModal";

export default function OnboardingPage() {
  const router = useRouter();
  const [isGenerating, setIsGenerating] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const loadSamplePersona = (name: 'sarah' | 'marcus' | 'emilyJames') => {
    const persona = samplePersonas[name];
    localStorage.setItem("finpath-roadmap", JSON.stringify(persona.roadmap));
    localStorage.setItem("finpath-profile", JSON.stringify(persona.profile));
    router.push("/dashboard");
  };

  const handleQuizComplete = async (profile: UserProfile) => {
    setIsGenerating(true);

    try {
      // Call API to generate roadmap
      const response = await fetch("/api/generate-roadmap", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(profile),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const errorMessage = errorData.error || errorData.details || "Failed to generate roadmap";
        throw new Error(errorMessage);
      }

      const result = await response.json();
      const roadmap = result.data || result; // Handle both response formats

      // Store roadmap in localStorage (fallback)
      localStorage.setItem("finpath-roadmap", JSON.stringify(roadmap));
      localStorage.setItem("finpath-profile", JSON.stringify(profile));

      // Save to Supabase if authenticated
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
          await fetch("/api/save-roadmap", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${session.access_token}`,
            },
            body: JSON.stringify({
              userProfile: profile,
              roadmap,
            }),
          });
        }
      } catch (dbError) {
        console.error("Failed to save to database:", dbError);
        // Continue anyway - localStorage is backup
      }

      // Navigate to dashboard
      router.push("/dashboard");
    } catch (error) {
      console.error("Error generating roadmap:", error);
      const errorMessage = error instanceof Error ? error.message : "Failed to generate your roadmap. Please try again.";
      alert(errorMessage);
      setIsGenerating(false);
    }
  };

  if (isGenerating) {
    return (
      <>
        <Header onSignInClick={() => setShowAuthModal(true)} />

        <div className="min-h-screen bg-gradient-to-b from-background to-muted py-12">
          <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-6 mb-12"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="inline-block"
            >
              <Sparkles className="w-12 h-12 text-primary mx-auto" />
            </motion.div>
            <h2 className="text-3xl font-bold">Creating your personalized roadmap...</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our AI is analyzing your situation and building a custom financial plan tailored to your unique needs.
            </p>
          </motion.div>

          {/* Skeleton Preview */}
          <div className="space-y-6">
            {/* Stats Cards Skeleton */}
            <div className="grid md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="p-6">
                    <Skeleton className="h-4 w-24 mb-3" />
                    <Skeleton className="h-8 w-32" />
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Insights Skeleton */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="p-6">
                <Skeleton className="h-6 w-48 mb-4" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-4 w-4/6" />
                </div>
              </Card>
            </motion.div>

            {/* Timeline Skeleton */}
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <Card className="p-6">
                    <div className="flex items-start gap-4">
                      <Skeleton className="h-10 w-10 rounded-full" />
                      <div className="flex-1 space-y-3">
                        <Skeleton className="h-6 w-64" />
                        <Skeleton className="h-4 w-full" />
                        <div className="flex gap-2">
                          <Skeleton className="h-6 w-20" />
                          <Skeleton className="h-6 w-24" />
                          <Skeleton className="h-6 w-28" />
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header onSignInClick={() => setShowAuthModal(true)} />

      <div className="min-h-screen bg-gradient-to-b from-background to-muted py-12">
        <div className="container mx-auto px-4 max-w-4xl">
        {/* Main quiz form - MAKE THIS PROMINENT */}
        <div className="mb-8">
          <div className="text-center mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="default" className="mb-4">
                <Sparkles className="w-4 h-4 mr-2" />
                AI-Powered Personalization
              </Badge>
              <h2 className="text-2xl font-bold mb-2">
                Tell Us About Your Situation
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Answer 6 questions and our AI will generate a personalized financial roadmap
                tailored exactly to your income, location, timeline, and goals.
              </p>
            </motion.div>
          </div>

          <LifeTransitionQuiz onComplete={handleQuizComplete} />
        </div>

        {/* Sample personas - MOVE TO BOTTOM, MAKE SMALLER */}
        <div className="mt-12 pt-8 border-t border-muted">
          <p className="text-sm text-muted-foreground text-center mb-4">
            Want to see a quick demo first? Try a sample persona:
          </p>
          <div className="flex flex-wrap gap-2 justify-center max-w-2xl mx-auto">
            <Button
              onClick={() => loadSamplePersona('sarah')}
              variant="outline"
              size="sm"
              className="text-sm"
            >
              👶 Sarah - New Parent
            </Button>
            <Button
              onClick={() => loadSamplePersona('marcus')}
              variant="outline"
              size="sm"
              className="text-sm"
            >
              💼 Marcus - Career Change
            </Button>
            <Button
              onClick={() => loadSamplePersona('emilyJames')}
              variant="outline"
              size="sm"
              className="text-sm"
            >
              🏠 Emily & James - Homebuyers
            </Button>
          </div>
          <p className="text-xs text-muted-foreground text-center mt-3">
            Sample personas use pre-generated data for instant demos.
            For real AI personalization, fill out the form above.
          </p>
        </div>
        </div>
      </div>

      {/* AuthModal */}
      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onSuccess={() => {
            setShowAuthModal(false);
            router.push('/dashboard');
          }}
        />
      )}
    </>
  );
}
