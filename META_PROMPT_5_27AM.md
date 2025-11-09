# META-PROMPT: Critical Bugs Found at 5:27 AM

**Paste this back to Claude Code to generate fix prompts for parallel execution**

---

## CONTEXT
I'm working on FinPath (Next.js 14 + TypeScript + OpenAI + Supabase) for Capital One hackathon.
Time remaining: ~6 hours
Current status: All features implemented but found critical bugs during final testing

---

## PROBLEMS TO SOLVE

### Problem 1: Tip Button Still Buggy
**Why it matters:** Breaks on repeated clicks despite debouncing code
**Current behavior:** Button shows debouncing logic but still has issues when clicked multiple times
**Suspected issue:**
- Might be race condition with state updates
- setTimeout delays might not be sufficient
- Error handling might not be resetting state properly
**Desired behavior:**
- Completely bulletproof against rapid clicks
- If API call fails, should reset immediately
- Should show clear error state
- Never leave button in disabled state permanently
**Files involved:** `app/dashboard/page.tsx` (lines 693-778)
**Priority:** CRITICAL - user-facing bug
**Testing:** Click "New Tip" button 10 times rapidly, verify no permanent disable

---

### Problem 2: Tasks Disappear After Regenerating
**Why it matters:** Core feature completely breaks the app
**Current behavior:**
- Click "Regenerate with AI"
- Submit with edited profile
- All milestone task boxes disappear
- Timeline becomes empty
**Suspected issue:**
- State update race condition
- Roadmap format mismatch between old and new data
- Tasks array not being preserved
- Component not re-rendering properly
**Desired behavior:**
- Tasks persist after regeneration
- New roadmap merges with existing task completion state
- Visual timeline updates with new data
- No flash of empty content
**Files involved:**
- `app/dashboard/page.tsx` (handleRegenerateWithEdits function, lines 425-490)
- `components/FinancialTimeline.tsx`
**Priority:** CRITICAL - breaks main feature
**Testing:**
1. Load Sarah persona
2. Complete 2 tasks
3. Regenerate with income change
4. Verify tasks still visible

---

### Problem 3: Visual Timeline Doesn't Update Progress
**Why it matters:** Core visual feature doesn't respond to user actions
**Current behavior:**
- Complete tasks in detailed timeline
- Visual timeline at top shows 0% progress
- Milestone nodes don't change to "in progress" or "completed"
- Progress bar stays at 0
**Suspected issue:**
- VisualTimelineTop component not receiving updated milestone data
- Task completion state not triggering re-render
- Props not being passed correctly
- Missing useEffect to watch for changes
**Desired behavior:**
- Complete task → visual timeline updates instantly
- Progress bar animates to new percentage
- Milestone nodes change color (gray → blue → green)
- Shows "X/Y" task count on in-progress milestones
**Files involved:**
- `components/VisualTimelineTop.tsx`
- `app/dashboard/page.tsx` (how props are passed)
- `components/FinancialTimeline.tsx` (task completion logic)
**Priority:** CRITICAL - flagship visual feature
**Testing:**
1. Load any persona
2. Note 0% progress
3. Complete 3 tasks
4. Verify visual timeline shows progress

---

### Problem 4: "Planning Solo vs With Others" Question Feels Pointless
**Why it matters:** User experience - question doesn't impact output
**Current behavior:**
- Onboarding asks "Are you planning solo or with a partner?"
- Answer doesn't seem to affect roadmap or insights
- Feels like busywork
**Suspected issue:**
- Field collected but not used in AI prompt
- Or not mapped to profile correctly
- Or AI prompt doesn't utilize this field
**Desired behavior:**
- EITHER: Use the field meaningfully in AI generation
  - "Planning with partner" → insights mention joint decisions, combining finances
  - "Solo planning" → insights focus on individual responsibility
- OR: Remove the question entirely if not useful
**Files involved:**
- Onboarding form (wherever hasPartner is collected)
- `app/api/generate-roadmap/route.ts` (AI prompt generation)
**Priority:** MEDIUM - UX polish
**Recommendation:** If can't use meaningfully in 30 min, just remove the question

---

### Problem 5: Resources Tab Links Don't Match Roadmap Task Links
**Why it matters:** Inconsistency confuses users
**Current behavior:**
- Roadmap tasks show specific links (DTI calc, daycare in Seattle, etc.)
- Resources tab shows generic links
- Example: Task says "Washington GET 529" but Resources tab shows generic "Compare 529 Plans"
**Suspected issue:**
- Resources tab is static HTML
- Doesn't use the same `getTaskActionLink` function
- Not personalized to user's location/transition
**Desired behavior:**
- Resources tab uses SAME smart link detection
- Shows personalized links based on user profile
- "Resources for your getting-married transition" → shows relevant subset
- Links match what appears in roadmap tasks
**Files involved:**
- `app/dashboard/page.tsx` (Resources tab content, lines 879-1163)
- `components/FinancialTimeline.tsx` (getTaskActionLink function to reuse)
**Priority:** MEDIUM - consistency issue
**Approach:** Extract link generation to shared utility, use in both places

---

### Problem 6: Transition Type Shows as Slug in Resources Tab
**Why it matters:** Looks unprofessional, hard to read
**Current behavior:**
- Resources tab says: "All the calculators, guides, and tools you need for your getting-married."
- Should say: "All the calculators, guides, and tools you need for your Getting Married transition."
**Suspected issue:**
- Using `profile.transition` directly which is a slug ("getting-married", "first-baby", etc.)
- Need to map slug to display name
**Desired behavior:**
- "first-baby" → "First Baby"
- "getting-married" → "Getting Married"
- "career-change" → "Career Change"
- "buying-home" → "Buying Your First Home"
- "retirement" → "Retirement Planning"
- "starting-business" → "Starting a Business"
**Files involved:** `app/dashboard/page.tsx` (line 884)
**Priority:** LOW - cosmetic issue
**Fix:** Simple mapping object

---

## CONSTRAINTS
- Time budget: 2 hours total for all fixes
- Must work for demo in ~6 hours
- Can't introduce new bugs
- Mobile responsive must still work
- Sample personas must work (don't require API for basic testing)

---

## TECHNICAL REQUIREMENTS
- Use existing tech stack: Next.js 14, TypeScript, Tailwind, shadcn/ui
- Match current code style: async/await, TypeScript types, framer-motion animations
- Error handling: Critical for all API calls and state updates
- Testing approach: Must test with all 3 sample personas
- State management: Careful with React state updates and re-renders

---

## DEBUGGING NOTES

### For Problem 1 (Tip Button):
Look for:
- Multiple setTimeout calls that might conflict
- State not being reset in error catch block
- Button disabled state not controlled by isGeneratingTip everywhere
- Missing finally block cleanup

### For Problem 2 (Tasks Disappearing):
Look for:
- How new roadmap data is merged with old
- Whether task completion state is preserved
- Component key changes causing remounts
- Array reference changes breaking memoization

### For Problem 3 (Visual Timeline):
Check:
- Are task completions triggering parent state updates?
- Is VisualTimelineTop receiving fresh data?
- Does it have a useEffect watching milestone changes?
- Is data being passed by reference or value?

### For Problem 5 (Resources Links):
Recommendation:
- Extract `getTaskActionLink` to `lib/link-helpers.ts`
- Import in both FinancialTimeline and dashboard
- Create `getResourceLinksForProfile(profile)` helper
- Returns personalized link list based on transition + location

---

## OUTPUT REQUEST

Generate **prioritized fix prompts** that can be executed in parallel as separate Claude Code agents or CLI windows.

**Priority Groups:**
- **P0 CRITICAL (must fix):** #2 (Tasks disappearing), #3 (Visual timeline not updating), #1 (Tip button)
- **P1 IMPORTANT (should fix):** #5 (Resources consistency)
- **P2 NICE-TO-HAVE (if time):** #4 (Solo vs partner), #6 (Slug display)

Each prompt should:
- Be a **complete standalone fix** that can run in its own Claude Code agent/window
- Start with clear context about FinPath
- Specify exact files and line numbers
- Provide complete code replacements (no placeholders)
- Include "How to test" section with specific steps
- List which other prompts it conflicts with (can't run in parallel if same file)
- Estimate time to implement

---

## DESIRED OUTPUT FORMAT

For each fix, provide:

### 1. Parallel Execution Matrix
```
Prompt 1 (Tasks Disappearing) - dashboard/page.tsx - 30 min - Run in Agent 1
Prompt 2 (Visual Timeline) - VisualTimelineTop.tsx - 20 min - Run in Agent 2 (PARALLEL)
Prompt 3 (Tip Button) - dashboard/page.tsx - 15 min - Run in Agent 1 AFTER Prompt 1
Prompt 4 (Resources Links) - Multiple files - 30 min - Run in Agent 3 (PARALLEL)
Prompt 5 (Slug Display) - dashboard/page.tsx - 5 min - Run in Agent 1 AFTER Prompt 3
Prompt 6 (Solo vs Partner) - SKIP or remove question - 5 min - Run in Agent 2 AFTER Prompt 2

TOTAL TIME: ~1 hour (with 3 parallel agents)
```

### 2. Complete Prompts
Ready to copy-paste to separate Claude Code instances

### 3. Testing Checklist
Specific steps to verify each fix works

---

## SPECIAL NOTES

### For Parallel Execution:
- Identify which prompts edit the same files
- Same file = must run sequentially
- Different files = can run in parallel
- Provide clear dependency graph

### For State Management Issues:
- Be explicit about React state update patterns
- Show before/after state flow
- Explain re-render triggers
- Handle race conditions properly

### For User Profile:
Current sample personas (for testing):
- Sarah Thompson: First baby, $80k, Seattle, WA
- Marcus Johnson: Career change, $65k, Austin, TX
- Emily & James Martinez: Buying home, $120k, Denver, CO

---

**Paste this back to Claude Code now to get prioritized fix prompts for parallel execution!**
