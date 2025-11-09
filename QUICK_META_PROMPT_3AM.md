# QUICK META-PROMPT: Fix Current Issues (3:07 AM)

**Paste this back to Claude Code to generate Cursor prompts**

---

## CONTEXT
I'm working on FinPath (Next.js 14 + TypeScript + OpenAI) for Capital One hackathon.
Time remaining: ~9 hours
Current status: Foundation built, animations working, but comparison tool broken and app feels too hardcoded

---

## PROBLEMS TO SOLVE

### Problem 1: Comparison tool only works for buying-home transition
**Why it matters:** Demo completely fails for Sarah and Marcus personas - shows "No comparison data available"
**Current behavior:** Only Emily & James Martinez get working comparison
**Desired behavior:** All 3 sample personas (Sarah, Marcus, Emily) have pre-built comparison data that loads
**Files involved:** `app/dashboard/page.tsx` (handleGenerateComparison function, lines 46-154)
**Priority:** Critical - blocking demo

### Problem 2: App feels too hardcoded / not AI-powered enough
**Why it matters:** Judges may think we faked it or aren't using AI meaningfully
**Current behavior:**
- Sample personas are prominently displayed at top
- No way to see AI actually working
- Pre-generated data makes it feel static
**Desired behavior:**
- Quiz form is primary, sample personas are secondary (bottom of page, smaller)
- Add "Regenerate with AI" buttons to show live AI usage
- Add loading states that say "AI is analyzing..." to show it's real
- In demo, emphasize custom generation capability
**Files involved:** `app/onboarding/page.tsx`, `app/dashboard/page.tsx`
**Priority:** Important - affects judge perception

### Problem 3: Need to update GitHub links to real repo
**Why it matters:** Judges will want to see source code
**Current behavior:** Placeholder GitHub URLs in footer
**Desired behavior:**
- Repo: https://github.com/santib12/Capital_One_Track_UTD
- Rohin's profile: https://github.com/NewdlDewdl
- Santiago's profile: https://github.com/santib12
**Files involved:** `app/page.tsx` (footer section)
**Priority:** Important - credibility

### Problem 4: Git commits showing wrong author
**Why it matters:** Want commits attributed to NewdlDewdl, not other account
**Current behavior:** Using default git config
**Desired behavior:** All future commits from NewdlDewdl account
**Files involved:** Git config
**Priority:** Nice-to-have

---

## CONSTRAINTS
- Time budget: 30-45 minutes total for all fixes
- Must work for demo in 9 hours
- Can't break existing features: sample personas, timeline, animations
- Mobile responsive required: Yes

---

## TECHNICAL REQUIREMENTS
- Use existing tech stack: Next.js 14, TypeScript, Tailwind, shadcn/ui, OpenAI API
- Match current code style: async/await, TypeScript types, framer-motion animations
- Error handling: Required for API calls
- Testing approach: Manual testing with sample personas

---

## OUTPUT REQUEST

Generate **3 ready-to-paste Cursor prompts** (skip git config, I'll do manually) that:
1. Include complete code (no placeholders)
2. Have all necessary imports
3. Include testing steps with specific personas to test
4. Take < 15 minutes each to implement
5. Are ordered by priority (comparison fix first)

Each prompt should:
- Start with clear context about FinPath
- Specify exact files and line numbers to modify
- Provide complete replacement code
- Include "How to test" section with specific steps
- List success criteria

---

**Paste this back to Claude Code now to get 3 Cursor prompts!**
