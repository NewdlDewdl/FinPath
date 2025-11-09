import { UserProfile, LifeTransition } from "./types";

// Few-shot examples for each transition type
function getTransitionExamples(transition: LifeTransition): string {
  const examples: Record<LifeTransition, string> = {
    "first-baby": `
Example milestones for expecting a baby:
1. "Build Baby Emergency Fund" - Save 3-6 months of expenses before birth (category: savings, timeframe: Now, priority: critical)
2. "Review and Update Insurance" - Add/increase life insurance, review health insurance coverage (category: protection, timeframe: Month 1-2, priority: critical)
3. "Plan for Childcare Costs" - Research daycare vs nanny, calculate costs, get on waitlists (category: planning, timeframe: Month 1-3, priority: important)
4. "Start 529 College Savings" - Open account and set up automatic contributions (category: savings, timeframe: Month 3-6, priority: recommended)
5. "Adjust Budget for New Expenses" - Account for diapers, formula, gear ($300-500/month) (category: planning, timeframe: Month 1-2, priority: important)
`,
    "buying-home": `
Example milestones for buying a home:
1. "Calculate True Affordability" - Determine budget based on 28/36 rule, not just pre-approval (category: planning, timeframe: Now, priority: critical)
2. "Save for Down Payment + Closing" - Target 20% down + 2-5% closing costs to avoid PMI (category: savings, timeframe: Month 1-6, priority: critical)
3. "Improve Credit Score" - Get above 740 for best rates, dispute errors, pay down debt (category: action, timeframe: Month 1-3, priority: important)
4. "Shop for Mortgage Rates" - Get quotes from 3-5 lenders, compare APR not just rate (category: action, timeframe: Month 4-6, priority: critical)
5. "Budget for Hidden Costs" - Property tax, HOA, maintenance (1-4% of home value/year) (category: planning, timeframe: Month 3-4, priority: important)
`,
    "career-change": `
Example milestones for career change:
1. "Build Income Bridge Fund" - Save 3-6 months expenses before transition (category: savings, timeframe: Now, priority: critical)
2. "Calculate Skill-Building Costs" - Bootcamp, certification, or courses needed (category: planning, timeframe: Month 1-2, priority: important)
3. "Negotiate Exit Strategy" - Part-time transition, consulting, or clean break (category: planning, timeframe: Month 2-3, priority: important)
4. "Plan for Benefit Changes" - COBRA vs Marketplace, 401k rollover decisions (category: planning, timeframe: Month 1-2, priority: critical)
5. "Network and Build Side Income" - Freelance in new field before full transition (category: action, timeframe: Month 1-6, priority: recommended)
`,
    "getting-married": `
Example milestones for getting married:
1. "Set Realistic Wedding Budget" - Average is $30k but aim for what you can afford without debt (category: planning, timeframe: Now, priority: critical)
2. "Align Financial Values" - Discuss money goals, debt, spending styles with partner (category: planning, timeframe: Now, priority: critical)
3. "Update Legal Documents" - Beneficiaries, will, power of attorney (category: action, timeframe: Month 1-2, priority: important)
4. "Decide Joint vs Separate Accounts" - Consider hybrid approach (joint for shared, separate for personal) (category: planning, timeframe: Month 1-3, priority: important)
5. "Plan for Tax Changes" - Understand marriage bonus/penalty for your income levels (category: planning, timeframe: Month 2-3, priority: recommended)
`,
    "retirement": `
Example milestones for retirement:
1. "Calculate Retirement Number" - Use 25x annual expenses rule (4% withdrawal rate) (category: planning, timeframe: Now, priority: critical)
2. "Optimize Social Security" - Analyze best claiming age (62 vs FRA vs 70) (category: planning, timeframe: Month 1-2, priority: critical)
3. "Plan Healthcare Until Medicare" - COBRA, ACA marketplace, or partner's insurance (category: protection, timeframe: Now, priority: critical)
4. "Create Withdrawal Strategy" - Tax-efficient order: taxable -> traditional -> Roth (category: planning, timeframe: Month 1-3, priority: important)
5. "Reduce Fixed Expenses" - Consider downsizing, relocating to lower cost area (category: action, timeframe: Month 3-12, priority: recommended)
`,
    "starting-business": `
Example milestones for starting a business:
1. "Separate Personal and Business Finances" - LLC, EIN, business bank account, credit card (category: action, timeframe: Now, priority: critical)
2. "Build 12-Month Runway" - Personal expenses + business costs before profitability (category: savings, timeframe: Now, priority: critical)
3. "Set Up Accounting System" - QuickBooks, separate books, hire bookkeeper or CPA (category: action, timeframe: Month 1, priority: critical)
4. "Get Business Insurance" - Liability, professional, property as needed (category: protection, timeframe: Month 1-2, priority: important)
5. "Plan for Quarterly Taxes" - Set aside 25-30% of revenue for federal + state + self-employment tax (category: planning, timeframe: Month 1, priority: critical)
`,
  };
  
  return examples[transition] || "";
}


export const LIFE_TRANSITION_CONTEXTS: Record<
  LifeTransition,
  {
    title: string;
    description: string;
    averageCost: string;
    commonMistakes: string[];
  }
> = {
  "first-baby": {
    title: "Expecting Your First Child",
    description:
      "Preparing financially for your growing family requires planning for immediate costs and long-term financial security.",
    averageCost: "$15,000-$25,000 first year",
    commonMistakes: [
      "Underestimating childcare costs",
      "Not updating insurance coverage soon enough",
      "Overlooking tax benefits (Child Tax Credit, FSA)",
      "Not building emergency fund for medical expenses",
    ],
  },
  "buying-home": {
    title: "Buying Your First Home",
    description:
      "Homeownership is a major financial commitment that requires careful planning and understanding of all associated costs.",
    averageCost: "20% down payment + 2-5% closing costs",
    commonMistakes: [
      "Only considering mortgage payment, not total costs",
      "Not shopping around for better mortgage rates",
      "Draining emergency fund for down payment",
      "Overlooking property taxes and maintenance",
    ],
  },
  "career-change": {
    title: "Making a Career Change",
    description:
      "Career transitions can impact your income and require strategic financial planning to navigate successfully.",
    averageCost: "Varies - potential income gap of 3-6 months",
    commonMistakes: [
      "Not building income bridge during transition",
      "Underestimating retraining costs",
      "Forgetting to account for benefit changes",
      "Not negotiating salary in new field",
    ],
  },
  "getting-married": {
    title: "Getting Married",
    description:
      "Combining finances and planning a wedding requires coordination, budgeting, and long-term financial alignment.",
    averageCost: "$30,000 average wedding (US)",
    commonMistakes: [
      "Going into debt for the wedding",
      "Not discussing money values with partner",
      "Forgetting to update beneficiaries and accounts",
      "Not planning for tax implications",
    ],
  },
  retirement: {
    title: "Planning for Retirement",
    description:
      "Retirement planning requires understanding income sources, healthcare costs, and creating a sustainable withdrawal strategy.",
    averageCost: "70-80% of pre-retirement income needed",
    commonMistakes: [
      "Underestimating healthcare costs",
      "Taking Social Security too early",
      "Not accounting for inflation",
      "Withdrawing too much too soon",
    ],
  },
  "starting-business": {
    title: "Starting a Business",
    description:
      "Entrepreneurship requires careful financial planning, separating personal and business finances, and managing cash flow.",
    averageCost: "$10,000-$50,000 startup costs (varies widely)",
    commonMistakes: [
      "Mixing personal and business finances",
      "Underestimating time to profitability",
      "Not maintaining personal emergency fund",
      "Overlooking tax obligations and quarterly payments",
    ],
  },
};

export function generateRoadmapPrompt(userProfile: UserProfile): string {
  const context = LIFE_TRANSITION_CONTEXTS[userProfile.transition];
  
  // Determine if location is high-cost-of-living
  const hcolCities = ['Seattle', 'San Francisco', 'New York', 'Boston', 'Los Angeles', 'San Jose', 'Washington DC'];
  const isHCOL = hcolCities.some(city => userProfile.location.includes(city));
  const locationContext = isHCOL 
    ? `${userProfile.location} is a high-cost-of-living area. Adjust estimates upward by 20-30%.` 
    : `Consider ${userProfile.location}'s cost of living in your estimates.`;
  
  // Calculate recommended emergency fund
  const monthlyIncome = userProfile.income / 12;
  const emergencyFundTarget = monthlyIncome * (userProfile.hasPartner ? 6 : 3);

  // Get transition-specific examples
  const examples = getTransitionExamples(userProfile.transition);

  return `You are a certified financial planner AI helping someone navigate a major life transition.

USER PROFILE:
- Name: ${userProfile.name}
- Age: ${userProfile.age}
- Annual Income: $${userProfile.income.toLocaleString()} (${Math.round(monthlyIncome).toLocaleString()}/month)
- Location: ${userProfile.location}
- Life Transition: ${context.title}
- Timeline: ${userProfile.timeline}
${userProfile.currentSavings ? `- Current Savings: $${userProfile.currentSavings.toLocaleString()}` : "- Current Savings: Not specified"}
${userProfile.hasPartner ? "- Has Partner: Yes (consider dual-income stability)" : "- Has Partner: No (single income source)"}
${userProfile.dependents ? `- Current Dependents: ${userProfile.dependents}` : "- Current Dependents: 0"}

LOCATION CONTEXT:
${locationContext}

TRANSITION CONTEXT:
${context.description}
Typical costs: ${context.averageCost}

Common mistakes people make:
${context.commonMistakes.map((m) => `- ${m}`).join("\n")}

FINANCIAL BASELINE:
- Recommended emergency fund: $${Math.round(emergencyFundTarget).toLocaleString()} (${userProfile.hasPartner ? '6' : '3'} months expenses)
- Monthly budget capacity: Approximately $${Math.round(monthlyIncome * 0.3).toLocaleString()} for new expenses/savings

EXAMPLE MILESTONES FOR THIS TRANSITION:
${examples}

YOUR TASK:
Generate a personalized financial roadmap with 5-8 milestones that are:
1. Specific to this person's situation (income, location, timeline)
2. Actionable with clear next steps (3-5 tasks per milestone)
3. Prioritized by urgency and impact
4. Include realistic estimated costs based on their location
5. Consider dependencies (e.g., emergency fund before investing)
6. Include potential savings opportunities

CRITICAL REQUIREMENTS:
- Use realistic costs for ${userProfile.location}
- Set timeframes relative to their "${userProfile.timeline}" timeline
- Each milestone must have 3-5 specific, actionable tasks
- Prioritize critical items first (emergency fund, insurance, immediate needs)
- Include at least one milestone in each category if relevant: savings, planning, action, protection

Return ONLY valid JSON (no markdown, no additional text) in this exact format:
{
  "milestones": [
    {
      "id": "emergency-fund-1",
      "title": "Build Emergency Fund Foundation",
      "description": "Establish a safety net to cover unexpected expenses and provide peace of mind during this transition.",
      "category": "savings",
      "timeframe": "Now",
      "priority": "critical",
      "completed": false,
      "tasks": [
        {
          "task": "Open a high-yield savings account (compare rates at Ally, Marcus, CIT)",
          "completed": false
        },
        {
          "task": "Set up automatic transfer of $500/month from checking to savings",
          "completed": false
        },
        {
          "task": "Save first $1,000 within 2 months for immediate emergencies",
          "completed": false
        }
      ],
      "estimatedCost": 3000,
      "potentialSavings": 0
    }
  ],
  "totalEstimatedCost": 50000,
  "potentialSavings": 5000,
  "keyInsights": [
    "Based on your $${userProfile.income.toLocaleString()} income, you can allocate approximately $${Math.round(monthlyIncome * 0.3).toLocaleString()}/month toward this transition.",
    "Your location in ${userProfile.location} means costs may be ${isHCOL ? 'higher' : 'moderate'} compared to national averages.",
    "With ${userProfile.timeline}, you have a ${userProfile.timeline.includes('month') ? 'short' : 'reasonable'} timeframe to prepare financially."
  ]
}

Make the advice practical, empathetic, and focused on avoiding common mistakes.`;
}

export function generateComparisonPrompt(
  question: string,
  userProfile: UserProfile,
  optionNames: string[]
): string {
  return `You are a financial advisor AI helping someone compare options for a major financial decision.

USER CONTEXT:
- Annual Income: $${userProfile.income.toLocaleString()}
- Location: ${userProfile.location}
- Life Transition: ${userProfile.transition}
- Timeline: ${userProfile.timeline}

DECISION QUESTION:
${question}

OPTIONS TO COMPARE:
${optionNames.join(" vs ")}

YOUR TASK:
Compare these options with realistic cost estimates and provide a balanced analysis.

Return ONLY valid JSON (no markdown, no additional text) in this format:
{
  "question": "${question}",
  "options": [
    {
      "name": "Option name",
      "upfrontCost": 5000,
      "monthlyCost": 200,
      "firstYearTotal": 7400,
      "fiveYearTotal": 17000,
      "pros": ["List of advantages"],
      "cons": ["List of disadvantages"]
    }
  ],
  "aiRecommendation": "Personalized recommendation based on their profile",
  "factors": ["Key factors they should consider in their decision"]
}

Be realistic with costs for ${userProfile.location}. Focus on total cost of ownership, not just sticker price.`;
}

export function generateEducationalContent(
  topic: string,
  userProfile: UserProfile
): string {
  return `Explain ${topic} in simple terms for someone who is ${userProfile.age} years old and going through ${userProfile.transition}.

Keep it:
- Under 200 words
- Actionable
- Relevant to their specific situation
- Conversational and empathetic

Focus on practical next steps they can take immediately.`;
}
