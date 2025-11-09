"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import LifeTransitionQuiz from "@/components/LifeTransitionQuiz";
import { UserProfile } from "@/lib/types";
import { Loader2 } from "lucide-react";

export default function OnboardingPage() {
  const router = useRouter();
  const [isGenerating, setIsGenerating] = useState(false);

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

      const roadmap = await response.json();

      // Store roadmap in localStorage for demo purposes
      localStorage.setItem("finpath-roadmap", JSON.stringify(roadmap));
      localStorage.setItem("finpath-profile", JSON.stringify(profile));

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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-muted">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto" />
          <h2 className="text-2xl font-bold">Creating your personalized roadmap...</h2>
          <p className="text-muted-foreground">
            Our AI is analyzing your situation and building a custom financial plan.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted py-12">
      <LifeTransitionQuiz onComplete={handleQuizComplete} />
    </div>
  );
}
