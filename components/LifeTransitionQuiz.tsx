"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { UserProfile, LifeTransition } from "@/lib/types";
import { LIFE_TRANSITION_CONTEXTS } from "@/lib/ai-prompts";
import { Baby, Home, Briefcase, Heart, Sunset, Rocket } from "lucide-react";

const COMMON_CITIES = [
  'New York, NY',
  'Los Angeles, CA',
  'Chicago, IL',
  'Houston, TX',
  'Phoenix, AZ',
  'Philadelphia, PA',
  'San Antonio, TX',
  'San Diego, CA',
  'Dallas, TX',
  'San Jose, CA',
  'Seattle, WA',
  'Boston, MA',
  'San Francisco, CA',
  'Denver, CO',
  'Austin, TX',
  'Other'
];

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
    customLocation: string;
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
    customLocation: "",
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
        location: formData.location === 'Other' ? formData.customLocation : formData.location,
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
        const age = parseInt(formData.age);
        return formData.age !== "" && age >= 18 && age <= 100;
      case 3:
        const income = parseInt(formData.income);
        return formData.income !== "" && income >= 0 && income <= 10000000;
      case 4:
        if (formData.location === 'Other') {
          return formData.customLocation.trim() !== "";
        }
        return formData.location !== "";
      case 5:
        return formData.timeline !== "";
      default:
        return true;
    }
  };

  // Animation variants for step transitions
  const stepVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -300 : 300,
      opacity: 0,
    }),
  };

  const [[currentStep, direction], setStepState] = useState([step, 0]);

  const handleNextWithAnimation = () => {
    if (step < totalSteps) {
      setStepState([step + 1, 1]);
      setStep(step + 1);
    } else {
      handleNext();
    }
  };

  const handleBackWithAnimation = () => {
    if (step > 0) {
      setStepState([step - 1, -1]);
      setStep(step - 1);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6">
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Progress value={progress} className="h-2" />
        <p className="text-sm text-muted-foreground mt-2">
          Step {step + 1} of {totalSteps + 1}
        </p>
      </motion.div>

      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={step}
          custom={direction}
          variants={stepVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
          }}
        >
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
                    <motion.div
                      key={transition}
                      className="flex items-start space-x-3 p-4 rounded-lg border hover:bg-accent cursor-pointer transition-colors"
                      onClick={() =>
                        setFormData({ ...formData, transition })
                      }
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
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
                    </motion.div>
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
                min="18"
                max="100"
                value={formData.age}
                onChange={(e) =>
                  setFormData({ ...formData, age: e.target.value })
                }
                placeholder="30"
                className="mt-2"
              />
              <p className="text-xs text-muted-foreground mt-1">Must be between 18 and 100</p>
            </div>
            <div>
              <Label htmlFor="dependents">
                Number of dependents (optional)
              </Label>
              <Input
                id="dependents"
                type="number"
                min="0"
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
                min="0"
                max="10000000"
                value={formData.income}
                onChange={(e) =>
                  setFormData({ ...formData, income: e.target.value })
                }
                placeholder="75000"
                className="mt-2"
              />
              <p className="text-xs text-muted-foreground mt-1">Enter your total household income</p>
            </div>
            <div>
              <Label htmlFor="savings">Current Savings (optional)</Label>
              <Input
                id="savings"
                type="number"
                min="0"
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
              <Select
                value={formData.location}
                onValueChange={(value) =>
                  setFormData({ ...formData, location: value })
                }
              >
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select your city" />
                </SelectTrigger>
                <SelectContent>
                  {COMMON_CITIES.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {formData.location === 'Other' && (
              <div>
                <Label htmlFor="customLocation">Enter your city</Label>
                <Input
                  id="customLocation"
                  value={formData.customLocation}
                  onChange={(e) =>
                    setFormData({ ...formData, customLocation: e.target.value })
                  }
                  placeholder="Your City, State"
                  className="mt-2"
                />
              </div>
            )}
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
                onClick={handleBackWithAnimation}
                variant="outline"
                disabled={step === 0}
                className="transition-transform hover:scale-105 active:scale-95"
              >
                Back
              </Button>
              <Button
                onClick={handleNextWithAnimation}
                disabled={!isStepValid()}
                className="transition-transform hover:scale-105 active:scale-95"
              >
                {step === totalSteps ? "Generate My Roadmap" : "Next"}
              </Button>
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
