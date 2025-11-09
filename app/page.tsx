"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  Baby,
  Home as HomeIcon,
  Briefcase,
  Heart,
  Sunset,
  Rocket,
  CheckCircle2,
  ArrowRight,
  DollarSign,
  TrendingUp,
} from "lucide-react";

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto space-y-8">
          <Badge variant="outline" className="gap-2 px-4 py-2">
            <Sparkles className="w-4 h-4" />
            AI-Powered Financial Navigation
          </Badge>

          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            Navigate Life's Big Moments
            <br />
            <span className="text-primary">With Financial Confidence</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Major life transitions are when you need financial guidance the most.
            FinPath provides personalized AI-powered roadmaps to help you make
            smart decisions and avoid costly mistakes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button
              size="lg"
              onClick={() => router.push("/onboarding")}
              className="text-lg px-8 py-6"
            >
              Get Your Free Roadmap
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6">
              See How It Works
            </Button>
          </div>

          <div className="flex items-center justify-center gap-8 pt-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              Free to start
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              No credit card required
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              2 minutes to complete
            </div>
          </div>
        </div>
      </div>

      {/* Life Transitions */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            We Support You Through Every Transition
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Whether you're starting a family, buying a home, or planning
            retirement, FinPath provides guidance tailored to your unique
            situation.
          </p>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { icon: Baby, label: "First Baby", color: "text-pink-500" },
            { icon: HomeIcon, label: "Buying Home", color: "text-blue-500" },
            { icon: Briefcase, label: "Career Change", color: "text-purple-500" },
            { icon: Heart, label: "Getting Married", color: "text-red-500" },
            { icon: Sunset, label: "Retirement", color: "text-orange-500" },
            { icon: Rocket, label: "Starting Business", color: "text-green-500" },
          ].map((item) => (
            <Card
              key={item.label}
              className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer"
            >
              <item.icon className={`w-8 h-8 mx-auto mb-3 ${item.color}`} />
              <p className="font-semibold text-sm">{item.label}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="p-8">
            <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">
              AI-Powered Personalization
            </h3>
            <p className="text-muted-foreground">
              Get a roadmap tailored to your income, location, timeline, and
              specific life situation—not generic advice.
            </p>
          </Card>

          <Card className="p-8">
            <div className="p-3 bg-green-100 rounded-lg w-fit mb-4">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Save Thousands</h3>
            <p className="text-muted-foreground">
              Avoid common mistakes and discover opportunities to save money.
              Our users save an average of $10,000 in their first year.
            </p>
          </Card>

          <Card className="p-8">
            <div className="p-3 bg-blue-100 rounded-lg w-fit mb-4">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">
              Just-in-Time Guidance
            </h3>
            <p className="text-muted-foreground">
              Receive the right information at exactly the right moment—not too
              early, not too late.
            </p>
          </Card>
        </div>
      </div>

      {/* How It Works */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">How FinPath Works</h2>
          <p className="text-muted-foreground">Three simple steps to financial clarity</p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {[
            {
              step: "1",
              title: "Tell Us Your Story",
              description:
                "Complete a quick 2-minute assessment about your life transition, income, and timeline.",
            },
            {
              step: "2",
              title: "Get Your AI Roadmap",
              description:
                "Our AI analyzes your situation and creates a personalized financial roadmap with milestones and action items.",
            },
            {
              step: "3",
              title: "Make Better Decisions",
              description:
                "Use our comparison tools and insights to navigate major financial decisions with confidence.",
            },
          ].map((item) => (
            <div key={item.step} className="flex items-start gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold">
                {item.step}
              </div>
              <div className="flex-1 pt-2">
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Social Proof */}
      <div className="bg-primary/5 py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">$200/hr</div>
              <p className="text-muted-foreground">
                Saved vs. traditional financial advisor
              </p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">98%</div>
              <p className="text-muted-foreground">
                User satisfaction rate
              </p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">$10K</div>
              <p className="text-muted-foreground">
                Average savings in first year
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="container mx-auto px-4 py-20">
        <Card className="p-12 text-center bg-gradient-to-r from-primary/10 via-primary/5 to-background">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Navigate Your Financial Journey?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of people who are making smarter financial decisions
            during life's biggest moments.
          </p>
          <Button
            size="lg"
            onClick={() => router.push("/onboarding")}
            className="text-lg px-8 py-6"
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Start Your Free Roadmap
          </Button>
        </Card>
      </div>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="font-semibold text-foreground">FinPath</span>
            </div>
            <div>
              Built with AI • Powered by empathy • Designed for your success
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
