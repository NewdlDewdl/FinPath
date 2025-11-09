import { UserProfile, FinancialRoadmap, FinancialMilestone } from "./types";

// Sample Persona 1: Sarah - First-time parent in Seattle
export const sarahProfile: UserProfile = {
  name: "Sarah Thompson",
  age: 32,
  income: 80000,
  location: "Seattle, WA",
  transition: "first-baby",
  timeline: "6 months",
  currentSavings: 12000,
  hasPartner: true,
  dependents: 0,
};

export const sarahRoadmap: FinancialRoadmap = {
  transition: "first-baby",
  userProfile: sarahProfile,
  milestones: [
    {
      id: "emergency-fund-baby",
      title: "Build Baby Emergency Fund",
      description:
        "With a baby on the way, you'll need a robust emergency fund to cover unexpected medical expenses, baby-related costs, and provide peace of mind during parental leave. Aim for 6 months of expenses ($30,000) given your dual income situation.",
      category: "savings",
      timeframe: "Now",
      priority: "critical",
      completed: false,
      tasks: [
        {
          task: "Calculate total monthly expenses including estimated baby costs ($500-800/month)",
          completed: false,
        },
        {
          task: "Open a high-yield savings account (Ally, Marcus, or CIT Bank offer 4%+ APY)",
          completed: false,
        },
        {
          task: "Set up automatic transfer of $3,000/month to emergency fund",
          completed: false,
        },
        {
          task: "Reach initial goal of $15,000 within 2 months",
          completed: false,
        },
      ],
      estimatedCost: 30000,
      potentialSavings: 0,
    },
    {
      id: "insurance-review-baby",
      title: "Review and Update Insurance Coverage",
      description:
        "Having a baby is a major life change that requires updating your insurance. You'll need adequate life insurance to protect your growing family, and should review your health insurance for maternity and pediatric coverage.",
      category: "protection",
      timeframe: "Month 1-2",
      priority: "critical",
      completed: false,
      tasks: [
        {
          task: "Get term life insurance quotes (aim for 10-12x annual income coverage)",
          completed: false,
        },
        {
          task: "Review health insurance: confirm maternity coverage, deductibles, and out-of-pocket max",
          completed: false,
        },
        {
          task: "Consider short-term disability insurance if not offered by employer",
          completed: false,
        },
        {
          task: "Update beneficiaries on all accounts to include partner and future child",
          completed: false,
        },
      ],
      estimatedCost: 1200,
      potentialSavings: 0,
    },
    {
      id: "childcare-planning",
      title: "Plan for Childcare Costs",
      description:
        "Childcare in Seattle averages $1,500-2,500/month. Starting research early is critical - many daycares have 6-12 month waitlists. This will be one of your largest expenses.",
      category: "planning",
      timeframe: "Month 1-3",
      priority: "critical",
      completed: false,
      tasks: [
        {
          task: "Research daycare options in your area (expect $1,800-2,500/month in Seattle)",
          completed: false,
        },
        {
          task: "Get on waitlists for top 3 daycare centers NOW (many have 12+ month waits)",
          completed: false,
        },
        {
          task: "Compare daycare vs nanny costs (nanny share could save 30-40%)",
          completed: false,
        },
        {
          task: "Sign up for Dependent Care FSA through employer (save $5,000 pre-tax)",
          completed: false,
        },
        {
          task: "Budget $20,000-30,000/year for childcare in your planning",
          completed: false,
        },
      ],
      estimatedCost: 25000,
      potentialSavings: 1500,
    },
    {
      id: "budget-adjustment-baby",
      title: "Adjust Budget for Baby Expenses",
      description:
        "Beyond childcare, expect $300-500/month for diapers, formula, clothes, and gear in the first year. Front-loaded costs for gear (crib, stroller, car seat) will be $2,000-4,000.",
      category: "planning",
      timeframe: "Month 2-3",
      priority: "important",
      completed: false,
      tasks: [
        {
          task: "Create baby budget: diapers ($80/mo), formula if needed ($150/mo), clothes ($50/mo)",
          completed: false,
        },
        {
          task: "Research and budget for essential gear ($3,000: crib, stroller, car seat, etc)",
          completed: false,
        },
        {
          task: "Sign up for Amazon baby registry for 15% completion discount",
          completed: false,
        },
        {
          task: "Reduce discretionary spending by $400/month to offset new baby costs",
          completed: false,
        },
      ],
      estimatedCost: 8000,
      potentialSavings: 500,
    },
    {
      id: "529-college-savings",
      title: "Start 529 College Savings Plan",
      description:
        "Starting early makes a huge difference due to compound interest. Even $100/month from birth could grow to $30,000+ by college. Washington's GET program offers state tax benefits.",
      category: "savings",
      timeframe: "Month 3-6",
      priority: "important",
      completed: false,
      tasks: [
        {
          task: "Research Washington's 529 GET program (guaranteed tuition) vs traditional 529",
          completed: false,
        },
        {
          task: "Open 529 account with initial $500 contribution",
          completed: false,
        },
        {
          task: "Set up automatic monthly contribution of $200 (increases to $35k by age 18)",
          completed: false,
        },
        {
          task: "Share 529 account info with grandparents for birthday/holiday gifts",
          completed: false,
        },
      ],
      estimatedCost: 2400,
      potentialSavings: 0,
    },
    {
      id: "parental-leave-planning",
      title: "Plan Parental Leave Finances",
      description:
        "Washington offers 12 weeks paid family leave at 90% of wages (capped). Understanding your total leave options and planning for any unpaid time is crucial.",
      category: "planning",
      timeframe: "Month 2-4",
      priority: "important",
      completed: false,
      tasks: [
        {
          task: "Review employer parental leave policy (paid/unpaid weeks)",
          completed: false,
        },
        {
          task: "Apply for Washington Paid Family Leave (90% wages, up to $1,000/week)",
          completed: false,
        },
        {
          task: "Calculate income during leave vs expenses to identify any gap",
          completed: false,
        },
        {
          task: "Save extra $2,000 to cover any shortfall during unpaid leave weeks",
          completed: false,
        },
      ],
      estimatedCost: 2000,
      potentialSavings: 0,
    },
    {
      id: "tax-optimization-baby",
      title: "Optimize Taxes with New Dependent",
      description:
        "A new child brings significant tax benefits: Child Tax Credit ($2,000), Dependent Care FSA ($5,000 pre-tax), and potentially Earned Income Credit depending on income.",
      category: "planning",
      timeframe: "Month 4-6",
      priority: "recommended",
      completed: false,
      tasks: [
        {
          task: "Update W-4 to reflect new dependent (reduces withholding, increases take-home)",
          completed: false,
        },
        {
          task: "Maximize Dependent Care FSA ($5,000 saves $1,200+ in taxes)",
          completed: false,
        },
        {
          task: "Understand Child Tax Credit ($2,000 for 2024)",
          completed: false,
        },
        {
          task: "Consult with tax professional or use tax software to optimize filing",
          completed: false,
        },
      ],
      estimatedCost: 0,
      potentialSavings: 3200,
    },
  ],
  totalEstimatedCost: 68600,
  potentialSavings: 5200,
  keyInsights: [
    "With your $80,000 income, you can allocate approximately $2,000/month toward baby preparation and expenses.",
    "Seattle's high cost of living means childcare will be your largest ongoing expense at $1,800-2,500/month.",
    "Your 6-month timeline is tight - prioritize emergency fund, insurance, and getting on daycare waitlists immediately.",
    "Dual income provides stability, but plan for reduced income during parental leave.",
  ],
  generatedAt: new Date(),
};

// Sample Persona 2: Marcus - Career changer in Austin
export const marcusProfile: UserProfile = {
  name: "Marcus Johnson",
  age: 28,
  income: 65000,
  location: "Austin, TX",
  transition: "career-change",
  timeline: "9 months",
  currentSavings: 8000,
  hasPartner: false,
  dependents: 0,
};

export const marcusRoadmap: FinancialRoadmap = {
  transition: "career-change",
  userProfile: marcusProfile,
  milestones: [
    {
      id: "income-bridge-fund",
      title: "Build Income Bridge Fund",
      description:
        "Before making any career change, you need a financial safety net. As a single person, aim for 6 months of expenses ($18,000) to give yourself breathing room during the transition. This is non-negotiable.",
      category: "savings",
      timeframe: "Now",
      priority: "critical",
      completed: false,
      tasks: [
        {
          task: "Calculate monthly expenses: rent, food, insurance, utilities, minimums ($3,000/month)",
          completed: false,
        },
        {
          task: "Set aggressive savings target: $2,000/month for next 5 months",
          completed: false,
        },
        {
          task: "Move savings to separate high-yield account to avoid temptation",
          completed: false,
        },
        {
          task: "Consider side hustle to accelerate savings (tutoring, freelancing)",
          completed: false,
        },
      ],
      estimatedCost: 18000,
      potentialSavings: 0,
    },
    {
      id: "skill-assessment",
      title: "Assess Skill Gap and Training Needs",
      description:
        "Moving to a new field requires honest assessment of your skills vs market needs. Whether it's a coding bootcamp, certification, or online courses, budget both time and money for education.",
      category: "planning",
      timeframe: "Month 1-2",
      priority: "critical",
      completed: false,
      tasks: [
        {
          task: "Research target role requirements on LinkedIn and job postings",
          completed: false,
        },
        {
          task: "Identify skill gaps between current abilities and target role",
          completed: false,
        },
        {
          task: "Compare training options: bootcamp ($10k-15k), online courses ($500-2k), self-study",
          completed: false,
        },
        {
          task: "Create learning plan with timeline (nights/weekends vs full-time immersive)",
          completed: false,
        },
      ],
      estimatedCost: 5000,
      potentialSavings: 0,
    },
    {
      id: "benefits-transition",
      title: "Plan for Benefits Transition",
      description:
        "Losing employer health insurance is a major concern. COBRA costs $600-700/month for individual coverage. ACA marketplace may be cheaper, especially with reduced income during training.",
      category: "protection",
      timeframe: "Month 2-3",
      priority: "critical",
      completed: false,
      tasks: [
        {
          task: "Understand COBRA: 18 months continuation but $600-700/month cost",
          completed: false,
        },
        {
          task: "Explore ACA marketplace plans (Healthcare.gov) - may qualify for subsidies",
          completed: false,
        },
        {
          task: "Budget $400-700/month for health insurance during transition",
          completed: false,
        },
        {
          task: "Plan 401k decision: keep with old employer, rollover to IRA, or cash out (don't!)",
          completed: false,
        },
      ],
      estimatedCost: 4200,
      potentialSavings: 0,
    },
    {
      id: "network-build",
      title: "Build Network in Target Industry",
      description:
        "Career changes succeed through relationships. Start networking NOW - attend meetups, reach out for informational interviews, engage on LinkedIn. Many jobs aren't posted publicly.",
      category: "action",
      timeframe: "Month 1-6",
      priority: "important",
      completed: false,
      tasks: [
        {
          task: "Update LinkedIn profile to reflect target career (use keywords from job postings)",
          completed: false,
        },
        {
          task: "Join 2-3 relevant professional groups or Slack communities",
          completed: false,
        },
        {
          task: "Attend at least 2 industry meetups/month in Austin (tech scene is strong)",
          completed: false,
        },
        {
          task: "Reach out for 5 informational interviews with people in target roles",
          completed: false,
        },
        {
          task: "Start personal project or portfolio to demonstrate new skills",
          completed: false,
        },
      ],
      estimatedCost: 500,
      potentialSavings: 0,
    },
    {
      id: "side-income-start",
      title: "Build Side Income in New Field",
      description:
        "Before quitting your job, test the waters. Freelance projects, contract work, or part-time gigs in your target field validate your skills AND provide income bridge.",
      category: "action",
      timeframe: "Month 3-7",
      priority: "important",
      completed: false,
      tasks: [
        {
          task: "Create profile on Upwork, Fiverr, or industry-specific freelance platform",
          completed: false,
        },
        {
          task: "Take on 2-3 small projects to build portfolio (even at lower rates)",
          completed: false,
        },
        {
          task: "Aim for $500-1,000/month side income before transition",
          completed: false,
        },
        {
          task: "Document successes and learnings for resume/interview stories",
          completed: false,
        },
      ],
      estimatedCost: 0,
      potentialSavings: 3000,
    },
    {
      id: "transition-strategy",
      title: "Negotiate Transition Strategy",
      description:
        "How you leave matters. Options: gradual reduction to part-time, unpaid leave for training, or clean break. Each has financial implications. Plan the conversation with your manager.",
      category: "planning",
      timeframe: "Month 5-7",
      priority: "important",
      completed: false,
      tasks: [
        {
          task: "Decide on timeline: immediate quit, 2-week notice, or negotiate part-time transition",
          completed: false,
        },
        {
          task: "Research company policies on leave of absence or reduced hours",
          completed: false,
        },
        {
          task: "Prepare conversation with manager (stay professional, emphasize it's personal growth)",
          completed: false,
        },
        {
          task: "Consider consulting back to old employer during transition (maintains income stream)",
          completed: false,
        },
      ],
      estimatedCost: 0,
      potentialSavings: 0,
    },
    {
      id: "budget-reduce",
      title: "Reduce Fixed Expenses Before Transition",
      description:
        "Lower your burn rate now to stretch savings further. Every $100/month you cut buys you 2+ weeks of runway. Review subscriptions, housing, transportation for cuts.",
      category: "planning",
      timeframe: "Month 2-6",
      priority: "recommended",
      completed: false,
      tasks: [
        {
          task: "Audit all subscriptions - cancel anything non-essential (target $100-200/month savings)",
          completed: false,
        },
        {
          task: "Consider roommate or cheaper housing if lease is up (Austin rent is rising fast)",
          completed: false,
        },
        {
          task: "Reduce dining out and entertainment budget by 50% ($300/month savings)",
          completed: false,
        },
        {
          task: "Prepay 6 months of essential bills if possible (car insurance, etc) at discount",
          completed: false,
        },
      ],
      estimatedCost: 0,
      potentialSavings: 2400,
    },
  ],
  totalEstimatedCost: 27700,
  potentialSavings: 5400,
  keyInsights: [
    "Your $65,000 income allows for $1,500-2,000/month in savings if you're aggressive - that's crucial for building your runway.",
    "Austin has a strong tech and startup scene - leverage local meetups and networking events for career change support.",
    "As a single person without dependents, you have flexibility but also need to be extra cautious - there's no backup income.",
    "Your 9-month timeline is realistic IF you start building skills and networking immediately.",
  ],
  generatedAt: new Date(),
};

// Sample Persona 3: Emily & James - First-time homebuyers in Denver
export const emilyJamesProfile: UserProfile = {
  name: "Emily & James Martinez",
  age: 29,
  income: 120000,
  location: "Denver, CO",
  transition: "buying-home",
  timeline: "12 months",
  currentSavings: 25000,
  hasPartner: true,
  dependents: 0,
};

export const emilyJamesRoadmap: FinancialRoadmap = {
  transition: "buying-home",
  userProfile: emilyJamesProfile,
  milestones: [
    {
      id: "affordability-calculation",
      title: "Calculate True Home Affordability",
      description:
        "Pre-approval tells you the maximum lenders will give you, but that's often too much. Use the 28/36 rule: no more than 28% of gross income on housing, 36% on total debt. For your $120k income, that's $2,800/month max.",
      category: "planning",
      timeframe: "Now",
      priority: "critical",
      completed: false,
      tasks: [
        {
          task: "Calculate 28% rule: $120k income = max $2,800/month for PITI (principal, interest, tax, insurance)",
          completed: false,
        },
        {
          task: "Research Denver median home prices ($550k) and property taxes (0.5%)",
          completed: false,
        },
        {
          task: "Use mortgage calculator: $2,800/month = ~$450k home with 20% down at 7% rate",
          completed: false,
        },
        {
          task: "Set realistic budget: $400-475k (leaves room for bidding wars in hot market)",
          completed: false,
        },
      ],
      estimatedCost: 0,
      potentialSavings: 0,
    },
    {
      id: "down-payment-savings",
      title: "Save for 20% Down Payment + Closing Costs",
      description:
        "For a $450k home, you need $90k down (20% to avoid PMI) + $10-15k closing costs (2-3%). Your $25k savings means you need $75k more in 12 months = $6,250/month savings rate.",
      category: "savings",
      timeframe: "Month 1-10",
      priority: "critical",
      completed: false,
      tasks: [
        {
          task: "Set savings goal: $90k down payment + $12k closing = $102k total needed",
          completed: false,
        },
        {
          task: "Calculate gap: $102k - $25k current = $77k to save over 12 months ($6,400/month)",
          completed: false,
        },
        {
          task: "Open dedicated home savings account, keep separate from emergency fund",
          completed: false,
        },
        {
          task: "Set up automatic transfer: $6,500/month from checking to home savings",
          completed: false,
        },
        {
          task: "Find extra $500-1,000/month: reduce dining, entertainment, one partner side hustle",
          completed: false,
        },
      ],
      estimatedCost: 102000,
      potentialSavings: 3000,
    },
    {
      id: "credit-optimization",
      title: "Optimize Credit Scores for Best Rates",
      description:
        "Credit score difference between 740 and 780+ can save you 0.25-0.5% on your rate. On a $360k mortgage, that's $50-100/month = $18-36k over life of loan. Worth the effort!",
      category: "action",
      timeframe: "Month 1-4",
      priority: "important",
      completed: false,
      tasks: [
        {
          task: "Pull credit reports from all 3 bureaus (AnnualCreditReport.com)",
          completed: false,
        },
        {
          task: "Dispute any errors or inaccuracies (can boost score 20-50 points)",
          completed: false,
        },
        {
          task: "Pay down credit card balances to under 10% utilization (major score factor)",
          completed: false,
        },
        {
          task: "Don't open new credit cards or make large purchases in next 12 months",
          completed: false,
        },
        {
          task: "Set up auto-pay for all bills to ensure perfect payment history",
          completed: false,
        },
      ],
      estimatedCost: 0,
      potentialSavings: 25000,
    },
    {
      id: "mortgage-shopping",
      title: "Shop for Best Mortgage Rate",
      description:
        "Don't just go with your bank. Get quotes from at least 3-5 lenders: local banks, credit unions, online lenders. Compare APR (includes fees), not just rate. Even 0.125% difference matters.",
      category: "action",
      timeframe: "Month 8-10",
      priority: "critical",
      completed: false,
      tasks: [
        {
          task: "Get pre-qualified with 3-5 lenders (doesn't hurt credit if within 45 days)",
          completed: false,
        },
        {
          task: "Compare offers: look at APR, points, lender fees, closing costs",
          completed: false,
        },
        {
          task: "Consider local credit union (often 0.25% lower rates for members)",
          completed: false,
        },
        {
          task: "Negotiate: show competing offers to get lenders to match or beat",
          completed: false,
        },
        {
          task: "Get pre-approval letter (stronger than pre-qual when making offers)",
          completed: false,
        },
      ],
      estimatedCost: 500,
      potentialSavings: 15000,
    },
    {
      id: "home-search",
      title: "Strategic Home Search and Offer Strategy",
      description:
        "Denver market can be competitive. Work with a buyer's agent (seller pays commission), research neighborhoods thoroughly, and be ready to act fast on the right property.",
      category: "action",
      timeframe: "Month 9-11",
      priority: "important",
      completed: false,
      tasks: [
        {
          task: "Interview 3 buyer's agents, check reviews, ensure they know your target neighborhoods",
          completed: false,
        },
        {
          task: "Create must-have vs nice-to-have list (be realistic - perfect home doesn't exist)",
          completed: false,
        },
        {
          task: "Research Denver neighborhoods: commute, schools (future), walkability, appreciation trends",
          completed: false,
        },
        {
          task: "Attend open houses to calibrate expectations and compare properties",
          completed: false,
        },
        {
          task: "Prepare for quick decisions: have financing ready, inspection contingency plan",
          completed: false,
        },
      ],
      estimatedCost: 0,
      potentialSavings: 0,
    },
    {
      id: "inspection-negotiation",
      title: "Home Inspection and Negotiation",
      description:
        "NEVER skip inspection ($400-600). It protects your largest purchase. Use findings to negotiate repairs or price reduction. Also budget for immediate repairs/improvements after closing.",
      category: "action",
      timeframe: "Month 11",
      priority: "important",
      completed: false,
      tasks: [
        {
          task: "Hire reputable inspector ($450-600) within contingency period",
          completed: false,
        },
        {
          task: "Attend inspection - ask questions, understand home systems",
          completed: false,
        },
        {
          task: "Prioritize major issues (roof, foundation, HVAC) vs cosmetic",
          completed: false,
        },
        {
          task: "Negotiate repair credit or price reduction for significant findings",
          completed: false,
        },
        {
          task: "Budget $3,000-5,000 for immediate repairs and minor improvements post-closing",
          completed: false,
        },
      ],
      estimatedCost: 5000,
      potentialSavings: 8000,
    },
    {
      id: "hidden-costs-budget",
      title: "Budget for Hidden Homeownership Costs",
      description:
        "Mortgage is just the start. Property tax ($230/month for $450k home), insurance ($125/month), HOA if applicable, maintenance (1-4% of home value/year = $375-1,500/month). Be prepared!",
      category: "planning",
      timeframe: "Month 6-8",
      priority: "important",
      completed: false,
      tasks: [
        {
          task: "Calculate property tax: $450k × 0.5% ÷ 12 = $230/month (Denver rate)",
          completed: false,
        },
        {
          task: "Get homeowners insurance quotes: expect $100-150/month",
          completed: false,
        },
        {
          task: "Budget 1% of home value annually for maintenance: $450/month emergency fund",
          completed: false,
        },
        {
          task: "Research HOA fees in target neighborhoods ($50-350/month typical)",
          completed: false,
        },
        {
          task: "Add utilities (higher than renting): budget $250-350/month for house",
          completed: false,
        },
      ],
      estimatedCost: 5400,
      potentialSavings: 0,
    },
    {
      id: "moving-setup",
      title: "Plan Moving and Initial Setup Costs",
      description:
        "Moving, basic furniture, tools, lawn equipment, initial repairs - easily $5-8k. Don't drain your emergency fund for this. Budget separately.",
      category: "planning",
      timeframe: "Month 11-12",
      priority: "recommended",
      completed: false,
      tasks: [
        {
          task: "Get moving quotes: professional ($2,000-3,500) vs DIY truck rental ($500-800)",
          completed: false,
        },
        {
          task: "Budget for immediate needs: lawn mower, tools, ladder, etc ($800-1,200)",
          completed: false,
        },
        {
          task: "Plan furniture purchases: prioritize needs over wants ($2,000-4,000)",
          completed: false,
        },
        {
          task: "Keep 3-6 months emergency fund SEPARATE from house costs ($30,000 minimum)",
          completed: false,
        },
      ],
      estimatedCost: 6000,
      potentialSavings: 1000,
    },
  ],
  totalEstimatedCost: 118900,
  potentialSavings: 52000,
  keyInsights: [
    "With $120k combined income, you can afford a $450k home comfortably, but need aggressive savings: $6,400/month for next 10 months.",
    "Denver's market is competitive but not as crazy as coastal cities - you have time to find the right home in 12 months.",
    "Your 20% down payment goal will save you $200-300/month in PMI and give you better rates and negotiating power.",
    "Don't forget the hidden costs: property tax, insurance, maintenance add $800-1,000/month to your mortgage payment.",
  ],
  generatedAt: new Date(),
};

// Export all personas as a collection for easy access
export const samplePersonas = {
  sarah: {
    profile: sarahProfile,
    roadmap: sarahRoadmap,
  },
  marcus: {
    profile: marcusProfile,
    roadmap: marcusRoadmap,
  },
  emilyJames: {
    profile: emilyJamesProfile,
    roadmap: emilyJamesRoadmap,
  },
};

// Helper function to get sample roadmap by transition type
export function getSampleRoadmapByTransition(
  transition: string
): FinancialRoadmap | null {
  switch (transition) {
    case "first-baby":
      return sarahRoadmap;
    case "career-change":
      return marcusRoadmap;
    case "buying-home":
      return emilyJamesRoadmap;
    default:
      return null;
  }
}

