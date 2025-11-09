"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import FinancialTimeline from "@/components/FinancialTimeline";
import VisualTimelineTop from "@/components/VisualTimelineTop";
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
  ExternalLink,
} from "lucide-react";
import { supabase, getCurrentUser } from "@/lib/supabase";
import Header from "@/components/Header";

export default function DashboardPage() {
  const router = useRouter();
  const [roadmap, setRoadmap] = useState<FinancialRoadmap | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [comparison, setComparison] = useState<DecisionComparisonType | null>(null);
  const [isLoadingComparison, setIsLoadingComparison] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editedProfile, setEditedProfile] = useState<UserProfile | null>(null);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [isGeneratingTip, setIsGeneratingTip] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function loadData() {
      try {
        // Check if user is authenticated
        const user = await getCurrentUser();
        if (!user) {
          // Not logged in - try localStorage for demo/sample personas
          const savedRoadmap = localStorage.getItem("finpath-roadmap");
          const savedProfile = localStorage.getItem("finpath-profile");

          if (savedRoadmap && savedProfile) {
            setRoadmap(JSON.parse(savedRoadmap));
            setProfile(JSON.parse(savedProfile));
          } else {
            router.push("/onboarding");
          }
          return;
        }

        // Get session token
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
          // Fallback to localStorage
          const savedRoadmap = localStorage.getItem("finpath-roadmap");
          const savedProfile = localStorage.getItem("finpath-profile");

          if (savedRoadmap && savedProfile) {
            setRoadmap(JSON.parse(savedRoadmap));
            setProfile(JSON.parse(savedProfile));
          } else {
            router.push("/");
          }
          return;
        }

        // Fetch from API with auth
        const response = await fetch("/api/save-roadmap", {
          headers: {
            "Authorization": `Bearer ${session.access_token}`,
          },
        });

        if (!response.ok) {
          // Fallback to localStorage for sample personas
          const savedRoadmap = localStorage.getItem("finpath-roadmap");
          const savedProfile = localStorage.getItem("finpath-profile");

          if (savedRoadmap && savedProfile) {
            setRoadmap(JSON.parse(savedRoadmap));
            setProfile(JSON.parse(savedProfile));
          } else {
            router.push("/onboarding");
          }
          return;
        }

        const { data } = await response.json();
        
        // Map database fields to expected format
        const mappedProfile = {
          name: data.profile.name,
          age: data.profile.age,
          income: data.profile.income,
          location: data.profile.location,
          transition: data.profile.transition,
          timeline: data.profile.timeline,
          currentSavings: data.profile.current_savings,
          hasPartner: data.profile.has_partner,
          dependents: data.profile.dependents,
        };

        setRoadmap(data.roadmap);
        setProfile(mappedProfile);
      } catch (error) {
        console.error("Error loading data:", error);
        
        // Try localStorage as last resort
        const savedRoadmap = localStorage.getItem("finpath-roadmap");
        const savedProfile = localStorage.getItem("finpath-profile");

        if (savedRoadmap && savedProfile) {
          setRoadmap(JSON.parse(savedRoadmap));
          setProfile(JSON.parse(savedProfile));
        } else {
          router.push("/onboarding");
        }
      }
    }

    loadData();
  }, [router]);

  useEffect(() => {
    // Debug: Track comparison state changes
    console.log("Comparison state updated:", comparison);
  }, [comparison]);

  const scrollToMilestone = (milestoneId: string) => {
    // Scroll to the milestone in the detailed timeline below
    const element = document.getElementById(`milestone-${milestoneId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleGenerateComparison = async () => {
    if (!profile) return;

    setIsLoadingComparison(true);

    // Pre-built demo comparisons for all 3 sample personas
    const demoComparisons: Record<string, any> = {
      // Sarah Thompson - First Baby
      "Sarah Thompson": {
        question: "Should we hire a nanny, use daycare, or have one parent stay home?",
        options: [
          {
            name: "Full-Time Nanny",
            upfrontCost: 500,
            monthlyCost: 2400,
            firstYearTotal: 29300,
            fiveYearTotal: 146500,
            pros: [
              "One-on-one attention for your baby",
              "Flexible schedule that adapts to your needs",
              "Care in your own home (no drop-off/pick-up hassle)",
              "No exposure to daycare illnesses in first year"
            ],
            cons: [
              "Most expensive option at $2,400/month",
              "Finding reliable, qualified nanny is time-consuming",
              "Need backup plan if nanny is sick or quits",
              "Less socialization with other children"
            ]
          },
          {
            name: "Daycare Center",
            upfrontCost: 200,
            monthlyCost: 1800,
            firstYearTotal: 21800,
            fiveYearTotal: 109000,
            pros: [
              "Save $600/month vs nanny ($7,200/year)",
              "Structured early learning curriculum",
              "Socialization with peers from day one",
              "Licensed, regulated facility with trained staff"
            ],
            cons: [
              "Strict drop-off/pick-up hours (6am-6pm typical)",
              "More frequent illnesses (6-8 colds first year common)",
              "Long waitlists - need to apply 6-12 months ahead",
              "Less individual attention (1:4 ratio for infants)"
            ]
          },
          {
            name: "Parent Stays Home",
            upfrontCost: 0,
            monthlyCost: 0,
            firstYearTotal: -40000,
            fiveYearTotal: -200000,
            pros: [
              "No childcare costs - save $21,800/year",
              "Maximum bonding time with baby",
              "Complete control over daily routine and development",
              "Flexible schedule for family needs"
            ],
            cons: [
              "Loss of $40,000 annual income (50% household income)",
              "Career gap may impact future earning potential",
              "Loss of employer benefits (health insurance, 401k match)",
              "Potential for isolation and loss of professional identity"
            ]
          }
        ],
        aiRecommendation: "Daycare Center",
        factors: [
          "At $80k income, daycare ($1,800/mo) is 27% of gross income - tight but manageable with dual income",
          "Seattle has excellent daycare programs with strong early learning curriculums",
          "Maintaining dual income provides financial stability and reduces risk",
          "Dependent Care FSA saves $1,200/year in taxes on daycare expenses",
          "Parent staying home means 50% household income loss - very risky with Seattle cost of living"
        ]
      },

      // Marcus Johnson - Career Change
      "Marcus Johnson": {
        question: "Should I do a coding bootcamp, online courses, or self-study to change careers?",
        options: [
          {
            name: "Full-Time Coding Bootcamp",
            upfrontCost: 15000,
            monthlyCost: 0,
            firstYearTotal: 15000,
            fiveYearTotal: 15000,
            pros: [
              "Fastest path to job-ready (12 weeks intensive)",
              "Strong career support and employer network",
              "Structured curriculum with live mentorship",
              "High placement rates (80%+ at top bootcamps like App Academy, Hack Reactor)"
            ],
            cons: [
              "Most expensive option ($15,000 upfront)",
              "Must quit job - 3 months without income",
              "Extremely intense (60-80 hour weeks)",
              "Quality varies - research carefully"
            ]
          },
          {
            name: "Part-Time Online Courses",
            upfrontCost: 2000,
            monthlyCost: 0,
            firstYearTotal: 2000,
            fiveYearTotal: 2000,
            pros: [
              "87% cheaper than bootcamp ($13k savings)",
              "Keep current job and income while learning",
              "Self-paced - learn on nights and weekends",
              "Access to high-quality platforms (Coursera, Udacity, Pluralsight)"
            ],
            cons: [
              "Takes 6-12 months vs 3 months for bootcamp",
              "Requires strong self-discipline and time management",
              "Less structured career support and networking",
              "Must build portfolio independently to prove skills"
            ]
          },
          {
            name: "Self-Study (Free Resources)",
            upfrontCost: 0,
            monthlyCost: 0,
            firstYearTotal: 0,
            fiveYearTotal: 0,
            pros: [
              "Completely free (YouTube, freeCodeCamp, MDN docs)",
              "Ultimate flexibility - learn at your own pace",
              "Keep job and full income",
              "Learn exactly what you need, skip what you don't"
            ],
            cons: [
              "No structure or accountability - easy to give up",
              "Slowest path (12-18 months typical to job-ready)",
              "No credential or certificate to show employers",
              "Can get stuck without mentor guidance"
            ]
          }
        ],
        aiRecommendation: "Part-Time Online Courses",
        factors: [
          "At $65k salary, you can't afford 3 months without income for bootcamp",
          "Your 9-month timeline aligns perfectly with part-time online learning (6-9 months)",
          "Austin has a strong tech scene that values skills over credentials - portfolio matters most",
          "You can start freelancing after 3-4 months of learning to test the market and build income bridge",
          "Keep current income = zero financial risk while building new skills"
        ]
      },

      // Emily & James Martinez - Buying Home
      "Emily & James Martinez": {
        question: "Should we buy now with 10% down or wait a year to save 20% down?",
        options: [
          {
            name: "Buy Now (10% down)",
            upfrontCost: 45000,
            monthlyCost: 2950,
            firstYearTotal: 80400,
            fiveYearTotal: 222000,
            pros: [
              "Start building equity immediately instead of paying rent",
              "Lock in current interest rates (historically still favorable)",
              "No more rent payments - save $2,200/month",
              "Benefit from home appreciation (Denver avg 5-7%/year)"
            ],
            cons: [
              "PMI adds $200/month ($12,000 over 5 years until 20% equity)",
              "Higher monthly payment with smaller down payment",
              "Less cash reserves after closing ($25k - $45k = low cushion)",
              "Closing costs and moving expenses upfront"
            ]
          },
          {
            name: "Wait 1 Year (20% down)",
            upfrontCost: 90000,
            monthlyCost: 2450,
            firstYearTotal: 29400,
            fiveYearTotal: 237400,
            pros: [
              "No PMI required - save $200/month ($12,000 over 5 years)",
              "Lower monthly payment ($500/month less)",
              "Better loan terms and negotiating power",
              "Larger cash cushion after purchase for emergencies"
            ],
            cons: [
              "Pay another year of rent ($26,400 lost)",
              "Risk of home prices rising 5-7% ($22k-32k on $450k home)",
              "Risk of interest rates increasing (could cost $150+/month)",
              "Delayed equity building - miss a year of appreciation"
            ]
          }
        ],
        aiRecommendation: "Buy now with 10% down",
        factors: [
          "Your combined $120k income comfortably supports $2,950/month payment (29% of gross)",
          "Denver market is competitive with 5-7% annual appreciation - waiting costs you",
          "Current rates are favorable compared to 2023 highs - lock in now",
          "PMI is temporary and drops off automatically at 78% LTV (or request removal at 80%)",
          "You'll recover PMI costs through appreciation and rent savings within 18-24 months"
        ]
      }
    };

    // Try to find pre-built comparison for this persona
    const demoComparison = demoComparisons[profile.name];

    if (demoComparison) {
      // Simulate realistic API delay
      setTimeout(() => {
        setComparison(demoComparison);
        setIsLoadingComparison(false);
      }, 2000);
      return;
    }

    // If no pre-built comparison exists, attempt to generate via OpenAI API
    try {
      let question = "";
      let options: string[] = [];

      // Generate question based on transition type
      switch (profile.transition) {
        case "first-baby":
          question = "Should I hire a nanny, use daycare, or have a parent stay home?";
          options = ["Full-time nanny", "Daycare center", "Parent stays home"];
          break;
        case "buying-home":
          question = "Should I buy now or wait to save a larger down payment?";
          options = ["Buy now with 10% down", "Wait and save 20% down"];
          break;
        case "career-change":
          question = "Should I do a bootcamp, online courses, or self-study?";
          options = ["Coding bootcamp", "Online courses", "Self-study"];
          break;
        case "getting-married":
          question = "Should we combine finances or keep them separate?";
          options = ["Fully combined", "Partially combined", "Separate accounts"];
          break;
        case "retirement":
          question = "Should I prioritize 401k or Roth IRA?";
          options = ["Max out 401k first", "Max out Roth IRA first", "Split contributions"];
          break;
        case "starting-business":
          question = "Should I quit my job or start as a side business?";
          options = ["Quit and go full-time", "Build as side business first"];
          break;
        default:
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
      setComparison(data.data || data);
    } catch (error) {
      console.error("Error generating comparison:", error);
      alert("Failed to generate comparison. This feature requires a custom roadmap generated via the AI (not a sample persona). Please try creating a custom roadmap from the onboarding page.");
    } finally {
      setIsLoadingComparison(false);
    }
  };

  const handleRegenerateWithEdits = async () => {
    if (!editedProfile) return;

    setIsRegenerating(true);

    try {
      // Get custom question from textarea
      const customQuestion = (document.getElementById('custom-question-textarea') as HTMLTextAreaElement)?.value || '';

      // Build enhanced prompt that includes custom question
      const enhancedProfile = {
        ...editedProfile,
        // Add custom context if provided
        ...(customQuestion && {
          customContext: customQuestion
        })
      };

      console.log('Regenerating with profile:', enhancedProfile);

      // Call OpenAI API with edited profile
      const response = await fetch("/api/generate-roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enhancedProfile),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to regenerate");
      }

      const result = await response.json();
      const newRoadmap = result.data || result;

      console.log('New roadmap generated:', newRoadmap);

      // Update roadmap with new data
      setRoadmap(newRoadmap);
      setProfile(editedProfile);

      // Save to localStorage
      localStorage.setItem("finpath-roadmap", JSON.stringify(newRoadmap));
      localStorage.setItem("finpath-profile", JSON.stringify(editedProfile));

      // Close modal
      setShowEditModal(false);
      setIsRegenerating(false);

      // Show success with confetti
      if (typeof window !== 'undefined' && (window as any).confetti) {
        (window as any).confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }

      // Visual feedback
      alert(`✅ Roadmap regenerated successfully!\n\nUpdated with:\n- Income: $${editedProfile.income.toLocaleString()}\n- Location: ${editedProfile.location}\n- Timeline: ${editedProfile.timeline}${customQuestion ? '\n- Custom question addressed in insights' : ''}`);
    } catch (error) {
      console.error("Failed to regenerate:", error);
      alert(`❌ Failed to regenerate roadmap.\n\nError: ${error instanceof Error ? error.message : 'Unknown error'}\n\nPlease check:\n- OpenAI API key is configured\n- Internet connection\n- Try again in a moment`);
      setIsRegenerating(false);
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
      <Header />

      {/* Welcome Section */}
      <div className="border-b bg-background/95">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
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
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              AI-Generated Insights for You
            </h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                if (profile) {
                  setEditedProfile({ ...profile });
                  setShowEditModal(true);
                }
              }}
              className="gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Regenerate with AI
            </Button>
          </div>
          <ul className="space-y-2">
            {roadmap?.keyInsights?.map((insight, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-primary mt-1">
                  {insight.includes("🤖") ? "⏳" : "•"}
                </span>
                <span className={insight.includes("🤖") ? "text-muted-foreground italic" : "text-muted-foreground"}>
                  {insight}
                </span>
              </li>
            )) || (
              <li className="text-muted-foreground">No insights available yet.</li>
            )}
          </ul>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="roadmap" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
            <TabsTrigger value="compare">Compare Options</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
          </TabsList>

          <TabsContent value="roadmap" className="space-y-6">
            {/* Visual Timeline at Top */}
            {roadmap?.milestones && roadmap.milestones.length > 0 && (
              <VisualTimelineTop
                milestones={roadmap.milestones}
                transitionType={profile?.transition || "Financial Goal"}
                timeline={profile?.timeline || "12 months"}
                onMilestoneClick={scrollToMilestone}
              />
            )}

            {/* Milestone Categories Legend */}
            <Card className="p-4">
              <h3 className="text-sm font-semibold mb-3">Milestone Categories:</h3>
              <div className="flex flex-wrap gap-4">
                {(() => {
                  // Get unique categories from current roadmap
                  const usedCategories = new Set(
                    roadmap?.milestones?.map((m) => m.category) || []
                  );

                  const categoryInfo = [
                    { key: 'planning', color: 'bg-blue-500', label: 'Planning & Research' },
                    { key: 'savings', color: 'bg-green-500', label: 'Savings Goals' },
                    { key: 'action', color: 'bg-purple-500', label: 'Action Items' },
                    { key: 'protection', color: 'bg-orange-500', label: 'Protection & Insurance' },
                    { key: 'education', color: 'bg-pink-500', label: 'Education & Learning' },
                  ];

                  // Only show categories that exist in current roadmap
                  return categoryInfo
                    .filter((cat) => usedCategories.has(cat.key))
                    .map((cat) => (
                      <div key={cat.key} className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${cat.color}`} />
                        <span className="text-sm">{cat.label}</span>
                      </div>
                    ));
                })()}

                {roadmap?.milestones?.length === 0 && (
                  <span className="text-sm text-muted-foreground">
                    No categories to display
                  </span>
                )}
              </div>
            </Card>

            {/* Existing Financial Timeline */}
            <div ref={timelineRef}>
              <FinancialTimeline 
                milestones={roadmap?.milestones || []} 
                userProfile={profile ? {
                  name: profile.name,
                  age: profile.age,
                  income: profile.income,
                  location: profile.location,
                  transition: profile.transition,
                  timeline: profile.timeline
                } : undefined}
              />
            </div>
            
            {/* Educational Content */}
            <Card className="p-6 bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-900">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-blue-600" />
                  Financial Tip
                </h3>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={async () => {
                    if (!profile || isGeneratingTip) return; // Prevent concurrent calls

                    setIsGeneratingTip(true);

                    try {
                      const tipElement = document.getElementById('financial-tip-text');
                      if (!tipElement) {
                        setIsGeneratingTip(false);
                        return;
                      }

                      // Show loading state
                      const originalTip = tipElement.textContent;
                      tipElement.textContent = "🤖 AI is generating a personalized tip for you...";
                      tipElement.className = "text-muted-foreground leading-relaxed italic animate-pulse";

                      // Call OpenAI to generate tip
                      const response = await fetch("/api/generate-roadmap", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(profile),
                      });

                      if (!response.ok) throw new Error("Failed to generate tip");

                      const result = await response.json();
                      const newRoadmap = result.data || result;

                      // Pick a random insight as the tip
                      const randomTip =
                        newRoadmap.keyInsights?.[
                          Math.floor(Math.random() * newRoadmap.keyInsights.length)
                        ] || "Keep making progress on your financial goals!";

                      // Animate tip change
                      tipElement.className = "text-muted-foreground leading-relaxed";
                      tipElement.textContent = randomTip;

                      // Brief success animation
                      setTimeout(() => {
                        tipElement.style.transform = "scale(1.02)";
                        setTimeout(() => {
                          tipElement.style.transform = "scale(1)";
                        }, 200);
                      }, 100);

                    } catch (error) {
                      console.error("Failed to generate tip:", error);
                      const tipElement = document.getElementById('financial-tip-text');
                      if (tipElement) {
                        tipElement.className = "text-muted-foreground leading-relaxed";
                        tipElement.textContent = "Unable to generate new tip. Using OpenAI API requires configuration. You can still use the existing insights above!";
                      }
                    } finally {
                      // Always re-enable button after delay
                      setTimeout(() => {
                        setIsGeneratingTip(false);
                      }, 1000);
                    }
                  }}
                  disabled={isGeneratingTip}
                  className="gap-1"
                >
                  {isGeneratingTip ? (
                    <>
                      <Loader2 className="w-3 h-3 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3 h-3" />
                      New Tip
                    </>
                  )}
                </Button>
              </div>
              <p id="financial-tip-text" className="text-muted-foreground leading-relaxed">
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
                  <h3 className="text-xl font-semibold mb-2">
                    AI is analyzing your options...
                  </h3>
                  <p className="text-muted-foreground mb-2">
                    Our AI is comparing costs, benefits, and long-term impacts based on your
                    specific situation: {profile?.location}, ${profile?.income?.toLocaleString()} income.
                  </p>
                  <p className="text-xs text-muted-foreground">
                    This uses GPT-4o to generate personalized financial analysis in real-time.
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
            ) : !comparison || !comparison.options || comparison.options.length === 0 ? (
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

          {/* Resources Tab */}
          <TabsContent value="resources" className="space-y-6">
            <Card>
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-4">Financial Resources & Tools</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  All the calculators, guides, and tools you need for your {profile?.transition || "financial journey"}.
                </p>

                {/* Calculators Section */}
                <div className="mb-8">
                  <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                    🧮 Calculators
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <a
                      href="https://www.nerdwallet.com/mortgages/mortgage-calculator"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 p-3 rounded-lg border hover:bg-muted/50 transition-colors group"
                    >
                      <div className="flex-1">
                        <div className="text-sm font-medium group-hover:text-primary">Mortgage Calculator</div>
                        <div className="text-xs text-muted-foreground">Calculate monthly payments</div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground" />
                    </a>

                    <a
                      href="https://www.nerdwallet.com/mortgages/how-much-house-can-i-afford/calculate-debt-to-income-ratio"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 p-3 rounded-lg border hover:bg-muted/50 transition-colors group"
                    >
                      <div className="flex-1">
                        <div className="text-sm font-medium group-hover:text-primary">Debt-to-Income Calculator</div>
                        <div className="text-xs text-muted-foreground">Check your DTI ratio</div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground" />
                    </a>

                    <a
                      href="https://www.nerdwallet.com/article/finance/nerdwallet-budget-calculator"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 p-3 rounded-lg border hover:bg-muted/50 transition-colors group"
                    >
                      <div className="flex-1">
                        <div className="text-sm font-medium group-hover:text-primary">Budget Calculator</div>
                        <div className="text-xs text-muted-foreground">Plan your monthly budget</div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground" />
                    </a>

                    <a
                      href="https://www.bankrate.com/banking/savings/savings-calculator/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 p-3 rounded-lg border hover:bg-muted/50 transition-colors group"
                    >
                      <div className="flex-1">
                        <div className="text-sm font-medium group-hover:text-primary">Savings Calculator</div>
                        <div className="text-xs text-muted-foreground">Calculate compound growth</div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground" />
                    </a>
                  </div>
                </div>

                {/* Insurance Section */}
                <div className="mb-8">
                  <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                    🛡️ Insurance
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <a
                      href="https://www.policygenius.com/life-insurance/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 p-3 rounded-lg border hover:bg-muted/50 transition-colors group"
                    >
                      <div className="flex-1">
                        <div className="text-sm font-medium group-hover:text-primary">Life Insurance Quotes</div>
                        <div className="text-xs text-muted-foreground">Compare policies</div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground" />
                    </a>

                    <a
                      href="https://www.healthcare.gov/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 p-3 rounded-lg border hover:bg-muted/50 transition-colors group"
                    >
                      <div className="flex-1">
                        <div className="text-sm font-medium group-hover:text-primary">Health Insurance</div>
                        <div className="text-xs text-muted-foreground">Find coverage options</div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground" />
                    </a>

                    <a
                      href="https://www.policygenius.com/disability-insurance/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 p-3 rounded-lg border hover:bg-muted/50 transition-colors group"
                    >
                      <div className="flex-1">
                        <div className="text-sm font-medium group-hover:text-primary">Disability Insurance</div>
                        <div className="text-xs text-muted-foreground">Protect your income</div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground" />
                    </a>
                  </div>
                </div>

                {/* Savings & Banking Section */}
                <div className="mb-8">
                  <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                    💰 Savings & Banking
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <a
                      href="https://www.nerdwallet.com/best/banking/high-yield-online-savings-accounts"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 p-3 rounded-lg border hover:bg-muted/50 transition-colors group"
                    >
                      <div className="flex-1">
                        <div className="text-sm font-medium group-hover:text-primary">High-Yield Savings Accounts</div>
                        <div className="text-xs text-muted-foreground">Best rates compared</div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground" />
                    </a>

                    <a
                      href="https://www.bankrate.com/banking/savings/how-to-set-up-automatic-savings/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 p-3 rounded-lg border hover:bg-muted/50 transition-colors group"
                    >
                      <div className="flex-1">
                        <div className="text-sm font-medium group-hover:text-primary">Automatic Savings Guide</div>
                        <div className="text-xs text-muted-foreground">Set up transfers</div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground" />
                    </a>

                    <a
                      href="https://www.savingforcollege.com/compare-529-plans"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 p-3 rounded-lg border hover:bg-muted/50 transition-colors group"
                    >
                      <div className="flex-1">
                        <div className="text-sm font-medium group-hover:text-primary">529 College Savings Plans</div>
                        <div className="text-xs text-muted-foreground">Compare by state</div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground" />
                    </a>
                  </div>
                </div>

                {/* Credit & Loans Section */}
                <div className="mb-8">
                  <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                    📊 Credit & Loans
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <a
                      href="https://www.annualcreditreport.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 p-3 rounded-lg border hover:bg-muted/50 transition-colors group"
                    >
                      <div className="flex-1">
                        <div className="text-sm font-medium group-hover:text-primary">Free Credit Report</div>
                        <div className="text-xs text-muted-foreground">Official annual report</div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground" />
                    </a>

                    <a
                      href="https://www.creditkarma.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 p-3 rounded-lg border hover:bg-muted/50 transition-colors group"
                    >
                      <div className="flex-1">
                        <div className="text-sm font-medium group-hover:text-primary">Free Credit Score</div>
                        <div className="text-xs text-muted-foreground">Monitor your credit</div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground" />
                    </a>

                    <a
                      href="https://www.nerdwallet.com/mortgages/mortgage-rates"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 p-3 rounded-lg border hover:bg-muted/50 transition-colors group"
                    >
                      <div className="flex-1">
                        <div className="text-sm font-medium group-hover:text-primary">Mortgage Rates</div>
                        <div className="text-xs text-muted-foreground">Compare lenders</div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground" />
                    </a>
                  </div>
                </div>

                {/* Real Estate & Home Section */}
                {(profile?.transition?.toLowerCase().includes('home') ||
                  profile?.transition?.toLowerCase().includes('buy')) && (
                  <div className="mb-8">
                    <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                      🏠 Real Estate & Home
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <a
                        href="https://www.realtor.com/realestateagents"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 p-3 rounded-lg border hover:bg-muted/50 transition-colors group"
                      >
                        <div className="flex-1">
                          <div className="text-sm font-medium group-hover:text-primary">Find a Real Estate Agent</div>
                          <div className="text-xs text-muted-foreground">Local agent directory</div>
                        </div>
                        <ExternalLink className="w-4 h-4 text-muted-foreground" />
                      </a>

                      <a
                        href="https://www.nachi.org/find-an-inspector"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 p-3 rounded-lg border hover:bg-muted/50 transition-colors group"
                      >
                        <div className="flex-1">
                          <div className="text-sm font-medium group-hover:text-primary">Find a Home Inspector</div>
                          <div className="text-xs text-muted-foreground">Certified inspectors</div>
                        </div>
                        <ExternalLink className="w-4 h-4 text-muted-foreground" />
                      </a>
                    </div>
                  </div>
                )}

                {/* Childcare Section - Conditional */}
                {(profile?.transition?.toLowerCase().includes('baby') ||
                  profile?.transition?.toLowerCase().includes('parent')) && (
                  <div>
                    <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                      👶 Childcare
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <a
                        href="https://www.care.com/c/daycare-near-me/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 p-3 rounded-lg border hover:bg-muted/50 transition-colors group"
                      >
                        <div className="flex-1">
                          <div className="text-sm font-medium group-hover:text-primary">Find Daycare</div>
                          <div className="text-xs text-muted-foreground">Search near you</div>
                        </div>
                        <ExternalLink className="w-4 h-4 text-muted-foreground" />
                      </a>

                      <a
                        href="https://www.care.com/nannies"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 p-3 rounded-lg border hover:bg-muted/50 transition-colors group"
                      >
                        <div className="flex-1">
                          <div className="text-sm font-medium group-hover:text-primary">Find Nannies</div>
                          <div className="text-xs text-muted-foreground">Hire caregivers</div>
                        </div>
                        <ExternalLink className="w-4 h-4 text-muted-foreground" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && editedProfile && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-background rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    <Sparkles className="w-6 h-6 text-primary" />
                    Edit Your Information
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    Update your details to regenerate a personalized roadmap
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowEditModal(false)}
                  disabled={isRegenerating}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </Button>
              </div>

              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name</label>
                    <input
                      type="text"
                      value={editedProfile.name}
                      onChange={(e) => setEditedProfile({ ...editedProfile, name: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary"
                      disabled={isRegenerating}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Age</label>
                    <input
                      type="number"
                      value={editedProfile.age}
                      onChange={(e) => setEditedProfile({ ...editedProfile, age: parseInt(e.target.value) })}
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary"
                      disabled={isRegenerating}
                      min="18"
                      max="100"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Annual Income</label>
                    <input
                      type="number"
                      value={editedProfile.income}
                      onChange={(e) => setEditedProfile({ ...editedProfile, income: parseInt(e.target.value) })}
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary"
                      disabled={isRegenerating}
                      placeholder="80000"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Location</label>
                    <input
                      type="text"
                      value={editedProfile.location}
                      onChange={(e) => setEditedProfile({ ...editedProfile, location: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary"
                      disabled={isRegenerating}
                      placeholder="Seattle, WA"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Timeline</label>
                  <input
                    type="text"
                    value={editedProfile.timeline}
                    onChange={(e) => setEditedProfile({ ...editedProfile, timeline: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary"
                    disabled={isRegenerating}
                    placeholder="6 months"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Additional Questions (Optional)
                    <span className="text-xs text-muted-foreground ml-2">
                      AI will address these in your insights
                    </span>
                  </label>
                  <textarea
                    id="custom-question-textarea"
                    placeholder="e.g., What if I lose my job? How do I handle unexpected medical expenses? What if interest rates rise?"
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary min-h-[100px] resize-y"
                    disabled={isRegenerating}
                    defaultValue=""
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    <strong>Examples:</strong> "What if childcare costs increase?" • "How do I prepare for job loss?" • "What about inflation?"
                  </p>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-900">
                    <strong>💡 Tip:</strong> The more accurate your information, the better your personalized roadmap.
                    All fields will be used to generate AI insights specific to your situation.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <Button
                  onClick={handleRegenerateWithEdits}
                  disabled={isRegenerating}
                  className="flex-1 gap-2"
                  size="lg"
                >
                  {isRegenerating ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Regenerating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Regenerate Roadmap
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowEditModal(false)}
                  disabled={isRegenerating}
                  size="lg"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
