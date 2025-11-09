# FinPath - AI-Powered Financial Navigator

Navigate life's big moments with financial confidence. FinPath provides personalized AI-powered roadmaps for major life transitions.

## The Problem

Major life transitions (first child, homebuying, career change, etc.) are when people:
- Need financial guidance the most
- Make the costliest mistakes
- Face the steepest learning curves
- Have the least clarity on what to do next

Current solutions are either too generic (blog posts) or too expensive ($200+/hr financial advisors).

## The Solution

FinPath is an AI-powered platform that provides:

1. **Personalized Financial Roadmaps** - AI-generated timelines tailored to your income, location, and timeline
2. **Just-in-Time Guidance** - The right information at exactly the right moment
3. **Decision Comparison Tools** - AI-powered comparisons for major financial decisions
4. **Educational Content** - Bite-sized learning contextualized to your situation

## Tech Stack

- **Frontend**: Next.js 14 + React + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **AI**: OpenAI GPT-4o API
- **State**: Local storage (demo) / Supabase (production)
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Deployment**: Vercel

## Quick Start

### Prerequisites

- Node.js 18+ installed
- OpenAI API key

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd finpath
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Add your OpenAI API key to `.env.local`:
```
OPENAI_API_KEY=sk-your-key-here
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000)

## Features

### ✨ Core Features

- **Life Transition Assessment** - 2-minute quiz to understand your situation
- **AI-Generated Roadmap** - Personalized financial milestones and action items
- **Interactive Timeline** - Visual representation of your financial journey
- **Decision Comparison** - Compare major financial options with AI insights
- **Progress Tracking** - Mark milestones and tasks as complete

### 🎯 Supported Life Transitions

- Having your first baby
- Buying your first home
- Making a career change
- Getting married
- Planning for retirement
- Starting a business

## Project Structure

```
finpath/
├── app/
│   ├── api/
│   │   ├── generate-roadmap/     # AI roadmap generation endpoint
│   │   └── compare-options/      # Decision comparison endpoint
│   ├── onboarding/                # Quiz flow
│   ├── dashboard/                 # Main dashboard with roadmap
│   ├── layout.tsx
│   └── page.tsx                   # Landing page
├── components/
│   ├── ui/                        # shadcn/ui components
│   ├── LifeTransitionQuiz.tsx     # Multi-step assessment
│   ├── FinancialTimeline.tsx      # Timeline visualization
│   └── DecisionComparison.tsx     # Comparison tool
├── lib/
│   ├── types.ts                   # TypeScript types
│   ├── ai-prompts.ts              # AI prompt engineering
│   └── openai.ts                  # OpenAI client wrapper
└── public/
```

## Demo Script

### For Judges/Demo

1. **Landing Page** (30 seconds)
   - Show the value prop: AI-powered financial navigation
   - Highlight supported life transitions
   - Click "Get Your Free Roadmap"

2. **Onboarding Quiz** (1 minute)
   - Select "Expecting Your First Child"
   - Fill in: Name (Sarah), Age (30), Income ($85,000), Location (San Francisco)
   - Timeline: "3-6 months"
   - Click "Generate My Roadmap"

3. **AI Generation** (15 seconds)
   - Show loading state with messaging
   - Emphasize AI is analyzing the specific situation

4. **Dashboard** (2 minutes)
   - Overview cards: Total cost, potential savings, milestones
   - Key AI-generated insights personalized to Sarah's situation
   - Interactive timeline with expandable milestones
   - Show task breakdown within milestones
   - Demo priority levels and categories

5. **Decision Comparison** (1 minute)
   - Click "Compare Options" tab
   - Generate comparison: Nanny vs Daycare vs Stay-at-home
   - Show detailed cost analysis (upfront, monthly, 1-year, 5-year)
   - Highlight pros/cons and AI recommendation
   - Emphasize personalization to SF cost of living

## Why FinPath Wins

### Market Gap
- Unique focus on life transitions (not general budgeting)
- Fills gap between free content and expensive advisors
- Timing is everything - just-in-time guidance when it matters

### Technical Innovation
- Advanced prompt engineering for personalized advice
- Context-aware AI that considers income, location, timeline
- Scalable architecture using serverless APIs

### Impact & Scalability
- **Democratizes financial planning** - $5/mo vs $200/hr advisor
- **Massive addressable market** - Everyone goes through life transitions
- **Proven monetization** - Freemium, premium features, affiliate partnerships

### Demo-ability
- Complete user journey in 4 minutes
- Visible AI value (personalization, insights, comparisons)
- Polished UI that looks production-ready

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Run production server
npm start

# Lint code
npm run lint
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables:
   - `OPENAI_API_KEY`
4. Deploy!

```bash
# Or use Vercel CLI
npm i -g vercel
vercel
```

## Future Roadmap

- [ ] User authentication and data persistence
- [ ] Email/SMS reminders for time-sensitive milestones
- [ ] Integration with financial accounts (Plaid)
- [ ] Community features (share roadmaps, discuss strategies)
- [ ] Mobile app (React Native)
- [ ] Financial product recommendations (vetted partners)
- [ ] Export roadmap as PDF

## Contributing

This is a hackathon project. Future contributions welcome!

## License

MIT License - Feel free to use for learning or building upon

---

**Built with ❤️ using AI • Designed to empower financial decisions during life's biggest moments**
