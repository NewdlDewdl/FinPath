# META-PROMPT: Generate Cursor AI Prompts for FinPath Feature Completion

**Feed this entire prompt to Claude Code to generate optimized Cursor prompts**

---

## CONTEXT

I'm 5 hours into a 12-hour hackathon building FinPath (AI financial navigator). I have 10 more hours and need to add critical features + fix bugs efficiently. I want Claude Code to generate **ready-to-paste Cursor prompts** that will implement these features with minimal back-and-forth.

**Project:** Next.js 14 + TypeScript + Tailwind + shadcn/ui + OpenAI API
**Current Status:** Foundation built, animations working, sample personas functional
**Goal:** Add features that maximize demo impact for judges

---

## REQUIRED FEATURES (Priority Order)

### 1. TASK-SPECIFIC ACTION LINKS IN TIMELINE
**Location:** `components/FinancialTimeline.tsx`

**Problem:** Tasks under each milestone are plain text. Need contextual action links.

**Requirements:**
- Identify task type from text (e.g., "Calculate gap", "Open savings account", "Set up automatic transfer")
- Add inline action buttons/links next to relevant tasks
- Link types needed:
  - Calculator tasks → Link to free calculator (NerdWallet, Bankrate, or embed simple calc)
  - "Open account" tasks → Link to high-yield savings comparison page
  - "Set up transfer" tasks → Link to guide or tool
  - "Research" tasks → Link to relevant article/guide
  - "Compare" tasks → Link to comparison tool

**Example Output:**
```
✓ Calculate gap: $102k - $25k current = $77k to save [🧮 Use Calculator]
☐ Open dedicated home savings account [💰 Compare Accounts]
☐ Set up automatic transfer of $6,400/month [⚡ Setup Guide]
```

**Technical Approach:**
- Use pattern matching or simple keyword detection
- External links (open in new tab)
- Consider embedding a simple calculator modal for "Calculate" tasks

---

### 2. FIX EMILY & JAMES COMPARISON DATA
**Location:** `app/dashboard/page.tsx` lines 46-153

**Problem:** After clicking "Generate Comparison", still shows "No comparison data available"

**Current Code:** Demo comparison hardcoded for profile name "Emily & James Martinez"

**Debug Steps:**
1. Verify `profile.name` matches exactly "Emily & James Martinez"
2. Check `comparison` state is being set correctly
3. Verify `DecisionComparison` component receives props
4. Add console.logs to trace data flow

**Likely Issue:** Name mismatch between sample-data.ts and dashboard check

**Fix:** Either fix name matching logic OR add comparison data to sample-data.ts directly

---

### 3. HOMEPAGE INTERACTIVE BUTTONS
**Location:** `app/page.tsx`

**Problem:** Buttons hover but don't do anything

**Requirements:**
- "Get Started" → Navigate to `/onboarding`
- "See How It Works" → Smooth scroll to "How It Works" section
- "Try Sample Demo" → Navigate to `/onboarding` with query param to auto-show sample personas
- Transition cards → Click to navigate to `/onboarding?transition=first-baby` (pre-select transition)

**Technical Approach:**
- Use Next.js `useRouter` for navigation
- Use smooth scroll behavior for anchor links
- Add hover + click animations (scale, color shift)

---

### 4. LOGIN & DATABASE FOR PROGRESS SAVING
**Location:** New files needed

**Problem:** Currently uses localStorage. Need persistent backend.

**Requirements (10 hours remaining - feasible!):**
- Simple auth: Email + password (no OAuth needed for demo)
- Database: Supabase (already in package.json)
- Save:
  - User profile data
  - Generated roadmap
  - Task completion state (checkboxes)
  - Comparison results
- Allow profile editing after initial generation

**Implementation Plan:**
1. Set up Supabase project (5 min)
2. Create tables: `users`, `profiles`, `roadmaps`, `task_completions`
3. Add Supabase auth UI component (10 min)
4. Create API routes: `/api/save-roadmap`, `/api/update-tasks`, `/api/get-user-data`
5. Replace localStorage with Supabase calls (30 min)
6. Add "Save Progress" button in dashboard
7. Add login/signup modal (shadcn Dialog component)

**Auth Flow:**
- Landing page → "Get Started" → Show login/signup modal
- After auth → Onboarding (if new) or Dashboard (if returning)
- Dashboard → Always synced with database
- Logout button in header

**DB Schema:**
```sql
-- users table (Supabase Auth handles this)

-- profiles table
id uuid PRIMARY KEY
user_id uuid REFERENCES auth.users
name text
age int
income numeric
location text
transition text
timeline text
created_at timestamp

-- roadmaps table
id uuid PRIMARY KEY
user_id uuid REFERENCES auth.users
profile_id uuid REFERENCES profiles
roadmap_data jsonb
generated_at timestamp

-- task_completions table
id uuid PRIMARY KEY
roadmap_id uuid REFERENCES roadmaps
milestone_id text
task_id text
completed boolean
completed_at timestamp
```

**Priority:** Start this ASAP (most time-consuming feature)

---

### 5. ADD GITHUB LINKS
**Location:** `app/page.tsx` footer section

**Requirements:**
- Add footer with:
  - GitHub repo link: [TBD - user will provide]
  - GitHub profile: [TBD - user will provide]
  - "Built with Claude AI" badge
  - Hackathon info: "Built for Capital One Best Financial Hack"
- Style: Subtle, doesn't distract from main content

**Technical Approach:**
- Create Footer component
- Add to layout.tsx (appears on all pages)
- Include social icons from lucide-react

---

### 6. DISPLAY BUG FIXES
**Location:** `components/FinancialTimeline.tsx`

**Problem:** Shows "Now00" instead of proper values

**Fix:**
- Timeframe: `{milestone.timeframe || "Timeline TBD"}`
- Costs: Only show if > 0
```jsx
{milestone.estimatedCost && milestone.estimatedCost > 0 && (
  <p className="text-sm">Cost: ${milestone.estimatedCost.toLocaleString()}</p>
)}
```

---

## OUTPUT FORMAT REQUEST

For each feature above, generate a **single, complete Cursor prompt** that:

1. **Starts with clear context:** "You are working on FinPath, a Next.js 14 hackathon project..."
2. **Specifies exact files to modify:** "Modify `components/FinancialTimeline.tsx`..."
3. **Provides complete code snippets:** Not just "add a button" but actual JSX/TS code
4. **Includes import statements:** All necessary imports at top
5. **Handles edge cases:** Null checks, loading states, error handling
6. **Follows existing patterns:** Match current code style, use existing components
7. **Is ready to paste:** No placeholders like `[YOUR_CODE_HERE]`

**Example Format:**
```markdown
## CURSOR PROMPT: Add Task-Specific Action Links

You are working on FinPath, a Next.js 14 + TypeScript hackathon project for financial planning.

**Task:** Add contextual action links next to tasks in the FinancialTimeline component.

**File to modify:** `components/FinancialTimeline.tsx`

**Implementation:**

1. Create a helper function to detect task type and return appropriate link:

[Complete code here]

2. Modify the task rendering section (around line 85):

[Complete code here]

3. Add these imports at the top:

[Complete imports]

**Testing:**
- Load Sarah persona
- Expand "Build Your Emergency Fund" milestone
- Verify "Calculate gap" task has calculator link
- Click link, verify it opens in new tab

**Edge cases handled:**
- Tasks without detectable keywords show no link
- External links use `target="_blank" rel="noopener noreferrer"`
- Links styled to not overwhelm text
```

---

## PRIORITIZATION

**Generate prompts in this order:**

1. **Display Bug Fixes** (5 min) - Quick win
2. **Emily & James Comparison Fix** (10 min) - Demo blocker
3. **Homepage Interactive Buttons** (15 min) - First impression
4. **Task-Specific Action Links** (30 min) - Wow factor
5. **GitHub Links** (10 min) - Credibility
6. **Login & Database** (2-3 hours) - Major feature, start early

---

## CONSTRAINTS

- **Time:** 10 hours remaining total
- **Context:** Minimize back-and-forth with Cursor
- **Demo-first:** Features must work in 3-minute demo
- **Quality over quantity:** Working > partially implemented
- **Mobile:** Must work on mobile (judges will check)

---

## SUCCESS CRITERIA

Each generated Cursor prompt should:
✓ Be paste-ready (no placeholders)
✓ Include all imports/dependencies
✓ Handle edge cases
✓ Match existing code style
✓ Include testing steps
✓ Take <30 min for Cursor to implement

---

**Generate all 6 Cursor prompts now. Start with #1 (Display Bug Fixes).**
