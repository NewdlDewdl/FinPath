import { UserProfile, LifeTransition } from "./types";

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

  return `You are a certified financial planner AI helping someone navigate a major life transition.

USER PROFILE:
- Name: ${userProfile.name}
- Age: ${userProfile.age}
- Annual Income: $${userProfile.income.toLocaleString()}
- Location: ${userProfile.location}
- Life Transition: ${context.title}
- Timeline: ${userProfile.timeline}
${userProfile.currentSavings ? `- Current Savings: $${userProfile.currentSavings.toLocaleString()}` : ""}
${userProfile.hasPartner ? "- Has Partner: Yes" : ""}
${userProfile.dependents ? `- Current Dependents: ${userProfile.dependents}` : ""}

CONTEXT:
${context.description}
Typical costs: ${context.averageCost}

Common mistakes people make:
${context.commonMistakes.map((m) => `- ${m}`).join("\n")}

YOUR TASK:
Generate a personalized financial roadmap with 5-8 milestones that are:
1. Specific to this person's situation (income, location, timeline)
2. Actionable with clear next steps
3. Prioritized by urgency and impact
4. Include estimated costs and potential savings where applicable

Return ONLY valid JSON (no markdown, no additional text) in this exact format:
{
  "milestones": [
    {
      "id": "unique-id",
      "title": "Clear milestone title",
      "description": "Detailed explanation of why this matters",
      "category": "savings|planning|action|protection|education",
      "timeframe": "Now|Month 1-2|Month 3-6|Month 6-12|Year 1+",
      "priority": "critical|important|recommended",
      "completed": false,
      "tasks": [
        {
          "task": "Specific actionable task",
          "completed": false
        }
      ],
      "estimatedCost": 1000,
      "potentialSavings": 500
    }
  ],
  "totalEstimatedCost": 50000,
  "potentialSavings": 10000,
  "keyInsights": [
    "3-5 personalized insights based on their specific situation"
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
