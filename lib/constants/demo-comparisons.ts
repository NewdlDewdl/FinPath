/**
 * Pre-built demo comparisons for sample personas
 * Extracted from dashboard to enable reusability and maintainability
 */
import { DecisionComparison } from '@/lib/types';

/**
 * Demo comparisons mapped by persona name
 * Each comparison includes realistic financial data and AI-powered recommendations
 */
export const DEMO_COMPARISONS: Record<string, DecisionComparison> = {
  // Sarah Thompson - First Baby persona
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

  // Marcus Johnson - Career Change persona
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

  // Emily & James Martinez - Buying Home persona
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
    aiRecommendation: "Buy Now (10% down)",
    factors: [
      "Your combined $120k income comfortably supports $2,950/month payment (29% of gross)",
      "Denver market is competitive with 5-7% annual appreciation - waiting costs you",
      "Current rates are favorable compared to 2023 highs - lock in now",
      "PMI is temporary and drops off automatically at 78% LTV (or request removal at 80%)",
      "You'll recover PMI costs through appreciation and rent savings within 18-24 months"
    ]
  }
};

/**
 * Default questions and options for different life transitions
 * Used when generating custom comparisons via AI
 */
export const DEFAULT_COMPARISON_QUESTIONS: Record<string, { question: string; options: string[] }> = {
  "first-baby": {
    question: "Should I hire a nanny, use daycare, or have a parent stay home?",
    options: ["Full-time nanny", "Daycare center", "Parent stays home"]
  },
  "buying-home": {
    question: "Should I buy now or wait to save a larger down payment?",
    options: ["Buy now with 10% down", "Wait and save 20% down"]
  },
  "career-change": {
    question: "Should I do a bootcamp, online courses, or self-study?",
    options: ["Coding bootcamp", "Online courses", "Self-study"]
  },
  "getting-married": {
    question: "Should we combine finances or keep them separate?",
    options: ["Fully combined", "Partially combined", "Separate accounts"]
  },
  "retirement": {
    question: "Should I prioritize 401k or Roth IRA?",
    options: ["Max out 401k first", "Max out Roth IRA first", "Split contributions"]
  },
  "starting-business": {
    question: "Should I quit my job or start as a side business?",
    options: ["Quit and go full-time", "Build as side business first"]
  }
};
