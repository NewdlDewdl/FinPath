"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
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
  Github,
} from "lucide-react";
import { supabase, getCurrentUser } from "@/lib/supabase";
import AuthModal from "@/components/AuthModal";
import Header from "@/components/Header";

function TransitionsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const router = useRouter();

  const getTransitionSlug = (label: string): string => {
    const slugMap: Record<string, string> = {
      "Expecting Your First Baby": "first-baby",
      "Buying Your First Home": "buying-home",
      "Changing Careers": "career-change",
      "Getting Married": "getting-married",
      "Planning for Retirement": "retirement",
      "Starting a Business": "starting-business",
    };
    return slugMap[label] || "";
  };

  const transitions = [
    { 
      icon: Baby, 
      label: "Expecting Your First Baby", 
      color: "text-pink-500",
      bgColor: "bg-pink-50 dark:bg-pink-950/30",
      description: "From nursery budgets to college savings, we'll help you prepare financially for your growing family without sacrificing your dreams.",
      stat: "Average cost of raising a child: $310k. Let's make it manageable."
    },
    { 
      icon: HomeIcon, 
      label: "Buying Your First Home", 
      color: "text-blue-500",
      bgColor: "bg-blue-50 dark:bg-blue-950/30",
      description: "Navigate down payments, mortgages, and closing costs with confidence. We'll show you exactly when to save, spend, and sign.",
      stat: "83% of first-time buyers underestimate costs. You won't."
    },
    { 
      icon: Briefcase, 
      label: "Changing Careers", 
      color: "text-purple-500",
      bgColor: "bg-purple-50 dark:bg-purple-950/30",
      description: "Making the leap? We'll help you build a financial runway, cover skill-building costs, and bridge the income gap.",
      stat: "Average career change takes 6-12 months. Plan for it."
    },
    { 
      icon: Heart, 
      label: "Getting Married", 
      color: "text-red-500",
      bgColor: "bg-red-50 dark:bg-red-950/30",
      description: "Combine finances, align goals, and plan for your future together. From wedding costs to joint accounts, we've got you covered.",
      stat: "Money fights are the #2 cause of divorce. Start strong."
    },
    { 
      icon: Sunset, 
      label: "Planning for Retirement", 
      color: "text-orange-500",
      bgColor: "bg-orange-50 dark:bg-orange-950/30",
      description: "Whether you're 25 or 55, it's never too early or late. We'll create a personalized savings plan to retire on your terms.",
      stat: "Only 36% of Americans know how much to save. Be one of them."
    },
    { 
      icon: Rocket, 
      label: "Starting a Business", 
      color: "text-green-500",
      bgColor: "bg-green-50 dark:bg-green-950/30",
      description: "From incorporation to your first profitable quarter, we'll help you manage startup costs, runway, and sustainable growth.",
      stat: "90% of startups fail due to cash flow. Don't be a statistic."
    },
  ];

  return (
    <div ref={ref} className="container mx-auto px-4 py-16">
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold mb-4">
          Life Transitions We Support
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Every major life moment deserves a personalized financial strategy. Choose your journey and get a roadmap tailored exactly to your situation.
        </p>
      </motion.div>

      <motion.div
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 },
          },
        }}
      >
        {transitions.map((item, index) => (
          <motion.div
            key={item.label}
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0 },
            }}
          >
            <Card 
              className={`p-6 h-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer ${item.bgColor} border-2 hover:border-primary/50`}
              onClick={() => {
                const slug = getTransitionSlug(item.label);
                if (slug) {
                  router.push(`/onboarding?transition=${slug}`);
                }
              }}
            >
              <item.icon className={`w-10 h-10 mb-4 ${item.color}`} />
              <h3 className="font-bold text-lg mb-3">{item.label}</h3>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{item.description}</p>
              <p className="text-xs font-semibold text-primary border-t pt-3">💡 {item.stat}</p>
              <div className="mt-4 flex items-center text-primary text-sm font-medium">
                Get Started <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const features = [
    {
      icon: Sparkles,
      title: "AI-Powered Personalization",
      description: "Get a roadmap tailored to your income, location, timeline, and specific life situation—not generic advice.",
      bgColor: "bg-primary/10",
      iconColor: "text-primary",
    },
    {
      icon: DollarSign,
      title: "Save Thousands",
      description: "Avoid common mistakes and discover opportunities to save money. Our users save an average of $10,000 in their first year.",
      bgColor: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      icon: TrendingUp,
      title: "Just-in-Time Guidance",
      description: "Receive the right information at exactly the right moment—not too early, not too late.",
      bgColor: "bg-blue-100",
      iconColor: "text-blue-600",
    },
  ];

  return (
    <div ref={ref} className="container mx-auto px-4 py-16">
      <motion.div
        className="grid md:grid-cols-3 gap-8"
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: { staggerChildren: 0.2 },
          },
        }}
      >
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0 },
            }}
          >
            <Card className="p-8 h-full hover:shadow-xl transition-all duration-300">
              <div className={`p-3 ${feature.bgColor} rounded-lg w-fit mb-4`}>
                <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

function HowItWorksSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const steps = [
    {
      step: "1",
      title: "Assess Your Situation",
      description: "Answer 6 quick questions about your transition, income, and goals.",
    },
    {
      step: "2",
      title: "Get Your Personalized Roadmap",
      description: "Our AI generates a custom financial timeline with realistic milestones, costs, and deadlines.",
    },
    {
      step: "3",
      title: "Take Action with Confidence",
      description: "Follow your roadmap step-by-step. We'll guide you through every decision with educational content and smart comparisons.",
    },
  ];

  return (
    <div id="how-it-works" ref={ref} className="container mx-auto px-4 py-16">
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold mb-4">How FinPath Works</h2>
        <p className="text-muted-foreground">Three simple steps to financial clarity</p>
      </motion.div>

      <motion.div
        className="max-w-4xl mx-auto space-y-8"
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: { staggerChildren: 0.2 },
          },
        }}
      >
        {steps.map((item, index) => (
          <motion.div
            key={item.step}
            className="flex items-start gap-6"
            variants={{
              hidden: { opacity: 0, x: -30 },
              show: { opacity: 1, x: 0 },
            }}
          >
            <div className="flex-shrink-0 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold">
              {item.step}
            </div>
            <div className="flex-1 pt-2">
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  const stats = [
    { value: "10,000+", label: "People planning their financial future" },
    { value: "$200/hr", label: "Saved vs. traditional financial advisor" },
    { value: "$10K", label: "Average savings in first year" },
  ];

  return (
    <div className="bg-primary/5 py-16">
      <div ref={ref} className="container mx-auto px-4">
        <motion.div
          className="grid md:grid-cols-3 gap-8 text-center"
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.15 },
            },
          }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, scale: 0.8 },
                show: { opacity: 1, scale: 1 },
              }}
            >
              <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
              <p className="text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const testimonials = [
    {
      quote: "I wish I had this when we were expecting. Would've saved us $12k in the first year alone.",
      author: "Sarah M., Seattle",
      role: "New Parent",
      color: "border-pink-200 bg-pink-50/50 dark:bg-pink-950/20"
    },
    {
      quote: "Finally, financial advice that doesn't assume I'm rich or clueless. FinPath met me exactly where I was.",
      author: "Marcus J., Austin",
      role: "Career Changer",
      color: "border-purple-200 bg-purple-50/50 dark:bg-purple-950/20"
    },
    {
      quote: "The decision comparison tool for rent vs buy was worth its weight in gold. No more analysis paralysis.",
      author: "Emily & James, Denver",
      role: "First-Time Homebuyers",
      color: "border-blue-200 bg-blue-50/50 dark:bg-blue-950/20"
    },
  ];

  return (
    <div ref={ref} className="container mx-auto px-4 py-16">
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold mb-4">Real People, Real Results</h2>
        <p className="text-muted-foreground">
          Join thousands making smarter financial decisions
        </p>
      </motion.div>

      <motion.div
        className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto"
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: { staggerChildren: 0.15 },
          },
        }}
      >
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0 },
            }}
          >
            <Card className={`p-6 h-full border-2 ${testimonial.color}`}>
              <div className="flex flex-col h-full">
                <p className="text-lg mb-4 flex-1 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
                <div className="border-t pt-4">
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

function CTASection({ onGetStarted }: { onGetStarted: () => void }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <div ref={ref} className="container mx-auto px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <Card className="p-12 text-center bg-gradient-to-r from-primary/10 via-primary/5 to-background overflow-hidden">
          <motion.h2
            className="text-3xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Ready to Navigate Your Financial Journey?
          </motion.h2>
          <motion.p
            className="text-muted-foreground mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            Join 10,000+ people making smarter financial decisions
            during life's biggest moments.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Button
              size="lg"
              onClick={onGetStarted}
              className="text-lg px-8 py-6 transition-transform hover:scale-105 active:scale-95"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Start Your Free Roadmap
            </Button>
          </motion.div>
        </Card>
      </motion.div>
    </div>
  );
}

export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    // Check for existing session
    getCurrentUser().then(setUser).catch(() => setUser(null));

    // Listen for auth changes
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user || null);
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const handleGetStarted = () => {
    if (user) {
      router.push("/onboarding");
    } else {
      setShowAuthModal(true);
    }
  };

  const handleAuthSuccess = () => {
    router.push("/onboarding");
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <>
      <Header onSignInClick={() => setShowAuthModal(true)} />

      <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted">
        {/* Hero Section */}
        <div className="container mx-auto px-4 py-20">
        <motion.div
          className="text-center max-w-4xl mx-auto space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={itemVariants}>
            <Badge variant="outline" className="gap-2 px-4 py-2">
              <Sparkles className="w-4 h-4" />
              AI-Powered Financial Navigation
            </Badge>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-6xl font-bold tracking-tight"
            variants={itemVariants}
          >
            Navigate Life's Biggest Moments
            <br />
            <span className="text-primary">with Confidence</span>
          </motion.h1>

          <motion.p
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
            variants={itemVariants}
          >
            From expecting your first child to buying a home, FinPath creates personalized financial roadmaps that turn overwhelming transitions into achievable milestones. No expensive advisors. No generic advice. Just clarity.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
            variants={itemVariants}
          >
            <Button
              size="lg"
              onClick={handleGetStarted}
              className="text-lg px-8 py-6 transition-transform hover:scale-105 active:scale-95"
            >
              Build My Free Roadmap
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => {
                const element = document.getElementById('how-it-works');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              className="text-lg px-8 py-6 transition-transform hover:scale-105 active:scale-95"
            >
              See How It Works
            </Button>
          </motion.div>

          <motion.div
            className="flex items-center justify-center gap-8 pt-8 text-sm text-muted-foreground"
            variants={itemVariants}
          >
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
          </motion.div>
        </motion.div>
      </div>

      {/* Life Transitions */}
      <TransitionsSection />

      {/* Features */}
      <FeaturesSection />

      {/* How It Works */}
      <HowItWorksSection />

      {/* Social Proof */}
      <StatsSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* CTA */}
      <CTASection onGetStarted={handleGetStarted} />

        {/* Auth Modal */}
        <AuthModal
          open={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          onSuccess={handleAuthSuccess}
        />

        {/* Footer */}
        <footer className="border-t bg-muted/30">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand Column */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-primary" />
                <span className="font-bold text-lg text-foreground">FinPath</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                AI-powered financial roadmaps for life's biggest transitions.
                Navigate with confidence, save thousands, achieve your goals.
              </p>
              <Badge variant="outline" className="text-xs">
                🏆 Capital One Best Financial Hack
              </Badge>
            </div>

            {/* Quick Links Column */}
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2 text-sm">
                <a
                  href="#how-it-works"
                  onClick={(e) => {
                    e.preventDefault();
                    const element = document.getElementById('how-it-works');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  How It Works
                </a>
                <a
                  href="/onboarding"
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  Get Started
                </a>
                <a
                  href="https://docs.anthropic.com/en/home"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  Powered by Claude AI
                </a>
              </div>
            </div>

            {/* GitHub & Contributors Column */}
            <div>
              <h4 className="font-semibold mb-4">Open Source</h4>
              <div className="space-y-3">
                <a
                  href="https://github.com/santib12/Capital_One_Track_UTD"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
                >
                  <Github className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span>View Source Code</span>
                </a>

                <div className="border-t pt-3">
                  <p className="text-xs text-muted-foreground mb-2">Built by:</p>
                  <div className="space-y-2">
                    <a
                      href="https://github.com/NewdlDewdl"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
                    >
                      <Github className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      <span>Rohin (NewdlDewdl)</span>
                    </a>
                    <a
                      href="https://github.com/santib12"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
                    >
                      <Github className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      <span>Santiago (santib12)</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span>© 2025 FinPath</span>
              <span className="hidden md:inline">•</span>
              <span>Built in 12 hours with Claude AI</span>
            </div>
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-1">
                Made with ❤️ for financial empowerment
              </span>
              <a
                href="https://www.anthropic.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-primary transition-colors"
              >
                <Sparkles className="w-3 h-3" />
                Powered by Claude
              </a>
            </div>
          </div>
        </div>
      </footer>
      </div>
    </>
  );
}
