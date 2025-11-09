"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Progress } from "@/components/ui/progress";
import { UserProfile, LifeTransition } from "@/lib/types";
import { LIFE_TRANSITION_CONTEXTS } from "@/lib/ai-prompts";
import { Baby, Home, Briefcase, Heart, Sunset, Rocket } from "lucide-react";

const TRANSITION_ICONS: Record<LifeTransition, any> = {
  "first-baby": Baby,
  "buying-home": Home,
  "career-change": Briefcase,
  "getting-married": Heart,
  retirement: Sunset,
  "starting-business": Rocket,
};

interface QuizProps {
  onComplete: (profile: UserProfile) => void;
}

export default function LifeTransitionQuiz({ onComplete }: QuizProps) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<{
    name: string;
    age: string;
    income: string;
    location: string;
    transition: LifeTransition | "";
    timeline: string;
    currentSavings: string;
    hasPartner: string;
    dependents: string;
  }>({
    name: "",
    age: "",
    income: "",
    location: "",
    transition: "",
    timeline: "",
    currentSavings: "",
    hasPartner: "",
    dependents: "",
  });

  const totalSteps = 6;
  const progress = (step / totalSteps) * 100;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      // Submit the form
      if (!formData.transition) return; // Safety check

      const profile: UserProfile = {
        name: formData.name,
        age: parseInt(formData.age),
        income: parseInt(formData.income),
        location: formData.location,
        transition: formData.transition as LifeTransition,
        timeline: formData.timeline,
        currentSavings: formData.currentSavings
          ? parseInt(formData.currentSavings)
          : undefined,
        hasPartner: formData.hasPartner === "yes",
        dependents: formData.dependents ? parseInt(formData.dependents) : undefined,
      };
      onComplete(profile);
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const isStepValid = () => {
    switch (step) {
      case 0:
        return formData.name.trim() !== "";
      case 1:
        return formData.transition !== "";
      case 2:
        return formData.age !== "" && parseInt(formData.age) > 0;
      case 3:
        return formData.income !== "" && parseInt(formData.income) > 0;
      case 4:
        return formData.location.trim() !== "";
      case 5:
        return formData.timeline !== "";
      default:
        return true;
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6">
      <div className="mb-8">
        <Progress value={progress} className="h-2" />
        <p className="text-sm text-muted-foreground mt-2">
          Step {step + 1} of {totalSteps + 1}
        </p>
      </div>

      <Card className="p-8">
        {step === 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Let's get started!</h2>
            <p className="text-muted-foreground">
              First, what should we call you?
            </p>
            <div>
              <Label htmlFor="name">Your Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Enter your name"
                className="mt-2"
              />
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">
              What life transition are you going through?
            </h2>
            <p className="text-muted-foreground">
              Select the one that best describes your situation:
            </p>
            <RadioGroup
              value={formData.transition}
              onValueChange={(value: LifeTransition) =>
                setFormData({ ...formData, transition: value })
              }
            >
              {(Object.keys(LIFE_TRANSITION_CONTEXTS) as LifeTransition[]).map(
                (transition) => {
                  const Icon = TRANSITION_ICONS[transition];
                  const context = LIFE_TRANSITION_CONTEXTS[transition];
                  return (
                    <div
                      key={transition}
                      className="flex items-start space-x-3 p-4 rounded-lg border hover:bg-accent cursor-pointer transition-colors"
                      onClick={() =>
                        setFormData({ ...formData, transition })
                      }
                    >
                      <RadioGroupItem value={transition} id={transition} />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <Icon className="w-5 h-5 text-primary" />
                          <Label
                            htmlFor={transition}
                            className="font-semibold cursor-pointer"
                          >
                            {context.title}
                          </Label>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          {context.description}
                        </p>
                      </div>
                    </div>
                  );
                }
              )}
            </RadioGroup>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Tell us about yourself</h2>
            <div>
              <Label htmlFor="age">Your Age</Label>
              <Input
                id="age"
                type="number"
                value={formData.age}
                onChange={(e) =>
                  setFormData({ ...formData, age: e.target.value })
                }
                placeholder="30"
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="dependents">
                Number of dependents (optional)
              </Label>
              <Input
                id="dependents"
                type="number"
                value={formData.dependents}
                onChange={(e) =>
                  setFormData({ ...formData, dependents: e.target.value })
                }
                placeholder="0"
                className="mt-2"
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Financial overview</h2>
            <div>
              <Label htmlFor="income">Annual Household Income (before tax)</Label>
              <Input
                id="income"
                type="number"
                value={formData.income}
                onChange={(e) =>
                  setFormData({ ...formData, income: e.target.value })
                }
                placeholder="75000"
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="savings">Current Savings (optional)</Label>
              <Input
                id="savings"
                type="number"
                value={formData.currentSavings}
                onChange={(e) =>
                  setFormData({ ...formData, currentSavings: e.target.value })
                }
                placeholder="10000"
                className="mt-2"
              />
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Where are you located?</h2>
            <p className="text-muted-foreground">
              This helps us provide location-specific advice
            </p>
            <div>
              <Label htmlFor="location">City, State</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
                }
                placeholder="San Francisco, CA"
                className="mt-2"
              />
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Timeline</h2>
            <p className="text-muted-foreground">
              When is this transition happening?
            </p>
            <RadioGroup
              value={formData.timeline}
              onValueChange={(value) =>
                setFormData({ ...formData, timeline: value })
              }
            >
              {[
                { value: "Now - 3 months", label: "Happening now or very soon (0-3 months)" },
                { value: "3-6 months", label: "In the next 3-6 months" },
                { value: "6-12 months", label: "Within 6-12 months" },
                { value: "1-2 years", label: "In 1-2 years" },
                { value: "2+ years", label: "More than 2 years away" },
              ].map((option) => (
                <div
                  key={option.value}
                  className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-accent cursor-pointer"
                  onClick={() =>
                    setFormData({ ...formData, timeline: option.value })
                  }
                >
                  <RadioGroupItem value={option.value} id={option.value} />
                  <Label htmlFor={option.value} className="cursor-pointer flex-1">
                    {option.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        )}

        {step === 6 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">One last thing...</h2>
            <p className="text-muted-foreground">
              Do you have a partner you're planning this with?
            </p>
            <RadioGroup
              value={formData.hasPartner}
              onValueChange={(value) =>
                setFormData({ ...formData, hasPartner: value })
              }
            >
              <div
                className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-accent cursor-pointer"
                onClick={() => setFormData({ ...formData, hasPartner: "yes" })}
              >
                <RadioGroupItem value="yes" id="yes" />
                <Label htmlFor="yes" className="cursor-pointer">
                  Yes, planning together
                </Label>
              </div>
              <div
                className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-accent cursor-pointer"
                onClick={() => setFormData({ ...formData, hasPartner: "no" })}
              >
                <RadioGroupItem value="no" id="no" />
                <Label htmlFor="no" className="cursor-pointer">
                  No, planning solo
                </Label>
              </div>
            </RadioGroup>
          </div>
        )}

        <div className="flex justify-between mt-8">
          <Button
            onClick={handleBack}
            variant="outline"
            disabled={step === 0}
          >
            Back
          </Button>
          <Button onClick={handleNext} disabled={!isStepValid()}>
            {step === totalSteps ? "Generate My Roadmap" : "Next"}
          </Button>
        </div>
      </Card>
    </div>
  );
}
