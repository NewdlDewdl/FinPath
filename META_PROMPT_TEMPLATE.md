# META-PROMPT: Generate Cursor Prompts for FinPath

**Copy this template, fill in your requirements, paste back to Claude Code**

---

## CONTEXT
I'm working on FinPath (Next.js 14 + TypeScript + OpenAI) for Capital One hackathon.
Time remaining: [X hours]
Current status: [brief description]

---

## PROBLEMS TO SOLVE

### Problem 1: [Short title]
**Why it matters:** [Impact on demo/judges]
**Current behavior:** [What happens now]
**Desired behavior:** [What should happen]
**Files involved:** [List files that need changes]
**Priority:** [Critical/Important/Nice-to-have]

### Problem 2: [Short title]
**Why it matters:** [Impact on demo/judges]
**Current behavior:** [What happens now]
**Desired behavior:** [What should happen]
**Files involved:** [List files that need changes]
**Priority:** [Critical/Important/Nice-to-have]

[Add more problems as needed]

---

## CONSTRAINTS
- Time budget: [X minutes per fix]
- Must work for demo in [X hours]
- Can't break existing features: [list critical features]
- Mobile responsive required: [Yes/No]

---

## TECHNICAL REQUIREMENTS
- Use existing tech stack: [Next.js 14, TypeScript, Tailwind, shadcn/ui, OpenAI API]
- Match current code style: [Any specific patterns]
- Error handling: [Required/Optional]
- Testing approach: [Manual/Automated]

---

## OUTPUT REQUEST

Generate **[number]** ready-to-paste Cursor prompts that:
1. Include complete code (no placeholders)
2. Have all necessary imports
3. Include testing steps
4. Take < [X] minutes each to implement
5. Are ordered by priority

Each prompt should follow this format:
- Clear context about the task
- Exact files to modify
- Complete code snippets with line numbers
- Testing checklist
- Success criteria

---

## EXAMPLE (FILL THIS OUT WITH YOUR ACTUAL NEEDS)

### Problem 1: Comparison tool only works for one persona
**Why it matters:** Demo fails for 2 out of 3 sample personas
**Current behavior:** Only Emily & James comparison works
**Desired behavior:** All 3 personas have working comparisons
**Files involved:** `app/dashboard/page.tsx`
**Priority:** Critical

### Problem 2: App feels hardcoded, not AI-powered
**Why it matters:** Judges may think it's fake/not using AI
**Current behavior:** Sample personas are pre-generated
**Desired behavior:** Emphasize AI generation, make samples less prominent
**Files involved:** `app/onboarding/page.tsx`, `app/dashboard/page.tsx`
**Priority:** Important

---

**After filling this out, paste it back to Claude Code (me) and I'll generate the Cursor prompts!**
