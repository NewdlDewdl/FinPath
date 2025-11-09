# META-PROMPT: Issues Found at 4:47 AM

**Paste this back to Claude Code to generate Cursor prompts**

---

## CONTEXT
I'm working on FinPath (Next.js 14 + TypeScript + OpenAI + Supabase) for Capital One hackathon.
Time remaining: ~7 hours
Current status: Major features working but found new bugs and missing features during testing

---

## PROBLEMS TO SOLVE

### Problem 1: Financial Tip Button Buggy on Repeated Clicks
**Why it matters:** Breaks when users click multiple times quickly
**Current behavior:** Clicking "New Tip" button repeatedly causes issues (race conditions, wrong tips showing, or errors)
**Desired behavior:**
- Disable button during loading
- Show clear loading state
- Handle rapid clicks gracefully
- Don't allow concurrent API calls
**Files involved:** `app/dashboard/page.tsx`
**Priority:** Important - UX quality

### Problem 2: Circle Still Visible on Card Top-Left
**Why it matters:** Looks unfinished, visual bug
**Current behavior:** Half a circle shows at top-left of milestone cards on timeline
**Desired behavior:** Either remove completely or fix positioning so it's fully on the timeline line
**Files involved:** `components/FinancialTimeline.tsx`
**Priority:** Important - visual polish
**Note:** This was supposedly fixed in previous prompt but still showing

### Problem 3: Star/Pin Individual Tasks
**Why it matters:** Users want to prioritize specific tasks
**Current behavior:** All tasks show in milestone order, can't prioritize
**Desired behavior:**
- Star icon next to each task (empty star = unpinned, filled star = pinned)
- Click to toggle pin status
- Pinned tasks move to top of task list (within milestone)
- Pin status saves to Supabase (new table or column)
- Visual indicator for pinned tasks (star icon + maybe background color)
**Files involved:** `components/FinancialTimeline.tsx`, new API route, Supabase migration
**Priority:** Important - feature differentiation

### Problem 4: Ask AI Button Next to Each Task
**Why it matters:** Users want task-specific guidance without leaving context
**Current behavior:** No way to ask questions about specific tasks
**Desired behavior:**
- "Ask AI" button/icon next to each task
- Click opens inline chat UI (expands below task)
- Can ask questions like "How do I do this?" "What if I can't afford this?"
- AI responds with context (knows which task, milestone, user profile)
- Can have multi-turn conversation
- Saves chat history to Supabase
- Collapsible/expandable chat interface
**Files involved:** `components/FinancialTimeline.tsx`, new `TaskAIChat.tsx` component, new API route
**Priority:** Critical - major differentiator, shows live AI

### Problem 5: Need More Task-Specific Links
**Why it matters:** Links are still too generic even with specific tasks
**Current behavior:** "Calculate gap" might link to generic calculator
**Desired behavior:**
- Parse task text more intelligently
- Link to EXACT tools needed
- Examples:
  - "Save $6,400/month" → Link to automatic transfer setup with $6,400 pre-filled
  - "Get quotes for $800k life insurance" → Link to PolicyGenius with $800k coverage pre-selected
  - "Open 529 in Washington" → Link to Washington GET program, not generic 529 info
  - "Calculate debt-to-income for $120k income" → Calculator with income pre-filled
**Files involved:** `components/FinancialTimeline.tsx` (enhance link detection function)
**Priority:** Important - wow factor

### Problem 6: Centralized Links/Resources Section
**Why it matters:** Users want to see all helpful resources in one place
**Current behavior:** Links scattered across tasks, hard to find
**Desired behavior:**
- New "Resources" tab in dashboard (alongside Roadmap and Compare Options)
- Shows all relevant links categorized:
  - Calculators (mortgage, budget, debt-to-income, etc.)
  - Insurance (life, health, disability)
  - Accounts (HYSA, 529, brokerage)
  - Education (articles, guides, videos)
- Links personalized to user's transition type
- One-click access to frequently needed tools
**Files involved:** `app/dashboard/page.tsx`, new `ResourcesTab.tsx` component
**Priority:** Important - usability

### Problem 7: Edit Stats Modal Doesn't Actually Work
**Why it matters:** Core feature for demonstrating AI regeneration
**Current behavior:**
- Modal shows and looks good
- Custom questions textbox doesn't do anything
- Not sure if regeneration actually uses new values
**Desired behavior:**
- Verify all form fields update the profile state
- Custom questions textbox should:
  - Send questions to OpenAI along with profile
  - AI incorporates answers into insights
  - Show loading state while processing
- After regeneration:
  - Clear confirmation that it worked
  - Visual diff showing what changed (optional)
**Files involved:** `app/dashboard/page.tsx` (edit modal already exists from previous prompt)
**Priority:** Critical - already built but broken

### Problem 8: Beautiful Visual Timeline at Top
**Why it matters:** Timeline is core feature, should be visually stunning
**Current behavior:** List of cards with text, functional but not impressive
**Desired behavior:**
- Add visual timeline component at TOP of dashboard (above current list)
- Shows journey from "now" to "goal achieved"
- Visual representations:
  - Horizontal or curved timeline
  - Milestones as nodes on timeline
  - Current position indicator
  - Progress bar showing % complete
  - Estimated time to completion
- Interactive:
  - Click milestone to jump to it in list below
  - Hover shows quick preview
  - Animations as milestones complete
- Inspiration: Duolingo progress paths, GitHub contribution graphs
**Files involved:** New `VisualTimelineTop.tsx` component, `app/dashboard/page.tsx`
**Priority:** Important - visual wow factor, demo impact

---

## CONSTRAINTS
- Time budget: 2-3 hours total for all fixes
- Must work for demo in ~7 hours
- Can't break existing features
- Mobile responsive required
- Supabase features should degrade gracefully if not authenticated (guest mode)

---

## TECHNICAL REQUIREMENTS
- Use existing tech stack: Next.js 14, TypeScript, Tailwind, shadcn/ui, OpenAI API, Supabase
- Match current code style: async/await, TypeScript types, framer-motion animations
- Error handling: Required for all API calls
- Testing approach: Manual testing with all 3 personas + custom roadmap
- Database: Use Supabase for pin status and chat history (with guest mode fallback)

---

## SPECIAL CONSIDERATIONS

### For Problem 4 (Ask AI Chat):
- Chat should be inline (expands within task, not full page)
- Keep it simple - single input box, shows conversation history
- Limit to 5-10 exchanges per task (prevent API abuse)
- Include user profile context in API call (so AI knows their situation)
- Example conversation:
  ```
  User: "How do I calculate this gap?"
  AI: "Based on your $120k income and Denver location, here's how to calculate your down payment gap: Take your target home price ($450k) × 20% down payment = $90k needed. You currently have $25k saved. Gap = $90k - $25k = $65k to save over your 12-month timeline. That's about $5,417/month. Given your income, this is tight but doable with budgeting."
  ```

### For Problem 8 (Visual Timeline):
- Should be impressive but not cluttered
- Max height: 200-300px
- Think: macOS Time Machine visualization or Slack onboarding progress
- Could use libraries: react-chrono, react-vertical-timeline-component
- Or custom with framer-motion for animations

### For Problem 3 (Star/Pin):
- Database schema:
  ```sql
  CREATE TABLE task_pins (
    id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id uuid REFERENCES auth.users(id),
    roadmap_id text,
    milestone_id text,
    task_index integer,
    pinned boolean DEFAULT false,
    created_at timestamp DEFAULT NOW()
  );
  ```
- Guest mode: Save to localStorage as fallback

---

## OUTPUT REQUEST

Generate **prioritized Cursor prompts** with parallel execution workflow that:
1. Include complete code (no placeholders)
2. Have all necessary imports and dependencies
3. Include testing steps
4. Take < 45 minutes each to implement
5. Are grouped by file/component for parallel execution
6. Include database migrations where needed (Supabase SQL)

**Priority Groups:**
- **P0 Critical (must fix):** #4 (Ask AI), #7 (Edit modal broken)
- **P1 Important (should fix):** #1 (Tip button), #3 (Star/pin), #5 (Better links), #8 (Visual timeline)
- **P2 Nice-to-have (if time):** #2 (Circle bug), #6 (Resources tab)

Each prompt should:
- Start with clear context about FinPath
- Specify exact files and line numbers if editing existing code
- Provide complete replacement code for new features
- Include "How to test" section with specific user flows
- List success criteria
- **Include parallel execution matrix showing which can run simultaneously**

---

## DESIRED OUTPUT FORMAT

For each prompt group, provide:

1. **Parallel Execution Plan**
   - Which prompts can run simultaneously
   - Estimated time for each
   - File conflict analysis

2. **Complete Cursor Prompts**
   - Ready to copy-paste
   - No placeholders
   - All imports included
   - Testing steps
   - Success criteria

3. **Database Migrations** (if applicable)
   - SQL to run in Supabase
   - Rollback instructions
   - Testing queries

4. **Quick Reference**
   - Summary of what changed
   - Files modified/created
   - New API routes
   - New components

---

**Paste this back to Claude Code now to get prioritized Cursor prompts!**
