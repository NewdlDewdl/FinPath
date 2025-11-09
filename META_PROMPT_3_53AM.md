# META-PROMPT: Fix Issues Found at 3:53 AM

**Paste this back to Claude Code to generate Cursor prompts**

---

## CONTEXT
I'm working on FinPath (Next.js 14 + TypeScript + OpenAI + Supabase) for Capital One hackathon.
Time remaining: ~8 hours
Current status: Core features working but many UX issues and bugs found during testing

---

## PROBLEMS TO SOLVE

### Problem 1: Broken Links in Timeline
**Why it matters:** Dead links break user trust and demo flow
**Current behavior:**
- https://www.nerdwallet.com/calculator/debt-to-income-calculator → 404
- https://www.realtor.com/realtor-directory/ → 404
**Desired behavior:** All links work and point to actual resources
**Files involved:** `components/FinancialTimeline.tsx`, `CURSOR_PROMPTS_GENERATED.md`
**Priority:** Critical - breaks demo

**Additional requirement:** Create a centralized document listing ALL generated links for easy verification

### Problem 2: Auth Session Error in Console
**Why it matters:** Console errors look unprofessional during demo
**Current behavior:** Console shows "Auth session missing!" error
**Desired behavior:** Graceful handling, no errors when user not authenticated
**Files involved:** `lib/supabase.ts`, `app/dashboard/page.tsx`, `app/page.tsx`
**Priority:** Important - demo quality

### Problem 3: "Regenerate with AI" Button Broken
**Why it matters:** This is a key feature to show live AI usage
**Current behavior:**
- Loading indicator flashes for millisecond
- Insights don't actually change
- No point regenerating without changing inputs
**Desired behavior:**
- Show modal/form to edit user inputs (income, location, timeline, etc.)
- Allow adding custom text questions like "What if I get laid off?"
- Actually call OpenAI API with modified inputs
- Show proper loading state (2-3 seconds)
- Update insights with new AI response
**Files involved:** `app/dashboard/page.tsx`
**Priority:** Critical - demonstrates AI capabilities

### Problem 4: Email Verification UX
**Why it matters:** Users get confused when signin fails after signup
**Current behavior:** Signup succeeds → Signin says "email not verified" with no warning
**Desired behavior:**
- After signup, show banner: "Check your email to verify your account"
- On signin, if unverified: "Please verify your email. Didn't get it? Resend verification"
- Add "Resend verification email" button
**Files involved:** `components/AuthModal.tsx`
**Priority:** Important - UX polish

### Problem 5: Guest Mode + Shareable Links
**Why it matters:** Lower barrier to entry, viral potential
**Current behavior:** Must sign up to use app
**Desired behavior:**
- "Continue as Guest" button on auth modal
- Guests can use app normally (localStorage)
- Banner: "Sign in to save your progress across devices"
- "Generate Shareable Link" button → Creates short URL (requires database)
- Short link loads roadmap without auth
- Option to "Claim this roadmap" (converts guest → user)
**Files involved:** `components/AuthModal.tsx`, `app/dashboard/page.tsx`, new API route `api/share-link`
**Priority:** Important - increases accessibility

### Problem 6: Remember Me Checkbox
**Why it matters:** Standard auth UX expectation
**Current behavior:** No remember me option
**Desired behavior:** Checkbox to persist session longer (30 days vs 7 days default)
**Files involved:** `components/AuthModal.tsx`
**Priority:** Nice-to-have

### Problem 7: Generic Links Need Specificity
**Why it matters:** Generic links feel less valuable
**Current behavior:** "529 college savings" links to generic article
**Desired behavior:**
- 529 → Link to specific state plans (e.g., Washington GET, Vanguard 529)
- Insurance → Link to PolicyGenius quote form (pre-filled if possible)
- Calculator → Link to specific calculator (e.g., NerdWallet mortgage calculator)
**Files involved:** `components/FinancialTimeline.tsx`
**Priority:** Important - demo polish

### Problem 8: Visual Bug - Circle in Roadmap Squares
**Why it matters:** Looks unfinished
**Current behavior:** Circle showing at top left of milestone cards
**Desired behavior:** Remove or fix positioning
**Files involved:** `components/FinancialTimeline.tsx`
**Priority:** Important - visual polish

### Problem 9: Legend Shows Unused Categories
**Why it matters:** Confusing to show categories not in current roadmap
**Current behavior:** Shows all 5 categories even if roadmap only uses 2-3
**Desired behavior:** Only show categories that exist in current roadmap milestones
**Files involved:** `app/dashboard/page.tsx` (legend section)
**Priority:** Nice-to-have

### Problem 10: Git Commits Attribution Issue
**Why it matters:** Proper credit for team members
**Current behavior:** Commits from rohin-sudo not showing for NewdlDewdl
**Desired behavior:** All commits attributed to correct accounts
**Files involved:** Git config
**Priority:** Nice-to-have - can fix post-hackathon

### Problem 11: Research Previous Winners
**Why it matters:** Learn from successful projects to improve our chances
**Current behavior:** Don't know what wins
**Desired behavior:**
- Research past Capital One Best Financial Hack winners
- Identify common patterns (features, pitch style, tech used)
- Generate suggestions for improvements
**Files involved:** New research document
**Priority:** Important - strategic

### Problem 12: Footer Year Shows 2024
**Why it matters:** Looks outdated
**Current behavior:** "© 2024 FinPath"
**Desired behavior:** "© 2025 FinPath"
**Files involved:** `app/page.tsx`
**Priority:** Trivial - quick fix

### Problem 13: Generate Financial Tip Button
**Why it matters:** Another place to show live AI
**Current behavior:** Static tip, no way to get new one
**Desired behavior:**
- "Generate New Tip" button
- Calls OpenAI API with user's profile
- Shows loading state
- Updates tip with new AI-generated content
**Files involved:** `app/dashboard/page.tsx`
**Priority:** Nice-to-have - extra AI demo

### Problem 14: Sign-in/Sign-out Buttons Missing
**Why it matters:** Basic auth UX
**Current behavior:** No way to sign out, no persistent auth UI
**Desired behavior:**
- Header shows: "Sign In" button (if logged out) or user avatar + "Sign Out" (if logged in)
- Dashboard has "Sign Out" in corner
- Onboarding has "Already have an account? Sign In" link
**Files involved:** `app/page.tsx`, `app/dashboard/page.tsx`, `app/onboarding/page.tsx`, new `components/Header.tsx`
**Priority:** Critical - basic functionality

---

## CONSTRAINTS
- Time budget: 2-3 hours total for all fixes
- Must work for demo in 8 hours
- Can't break existing features: sample personas, timeline, animations, comparison tool
- Mobile responsive required: Yes
- Guest mode must work offline (localStorage) before signin

---

## TECHNICAL REQUIREMENTS
- Use existing tech stack: Next.js 14, TypeScript, Tailwind, shadcn/ui, OpenAI API, Supabase
- Match current code style: async/await, TypeScript types, framer-motion animations
- Error handling: Required for all API calls
- Testing approach: Manual testing with all 3 personas + custom roadmap
- Supabase: Use for shareable links (new table), not required for guest mode

---

## OUTPUT REQUEST

Generate **prioritized Cursor prompts** with parallel execution workflow that:
1. Include complete code (no placeholders)
2. Have all necessary imports
3. Include testing steps
4. Take < 30 minutes each to implement
5. Are grouped by file/component for parallel execution
6. Include a "QUICK FIXES" bundle for trivial issues

**Priority Groups:**
- **P0 Critical (must fix for demo):** #1, #3, #14
- **P1 Important (should fix):** #2, #4, #5, #7, #8
- **P2 Nice-to-have (if time):** #6, #9, #11, #13
- **P3 Trivial (1-line fixes):** #12

Each prompt should:
- Start with clear context about FinPath
- Specify exact files and line numbers
- Provide complete replacement code
- Include "How to test" section
- List success criteria
- **Include parallel execution matrix**

---

## SPECIAL REQUESTS

1. **Link Verification Document:**
   - Create `LINKS_REFERENCE.md`
   - List ALL links in app with status (✅ verified, ❌ broken, ⚠️ needs update)
   - Include replacement suggestions for broken links

2. **Previous Winners Research:**
   - Create `CAPITAL_ONE_WINNERS_RESEARCH.md`
   - Find 3-5 past Best Financial Hack winners
   - Analyze what made them win
   - Generate improvement suggestions for FinPath

3. **Guest Mode Architecture:**
   - Must work without database first (localStorage)
   - Shareable links are bonus feature (requires database)
   - Clear migration path: Guest → Sign In → Data preserved

4. **Auth UX Best Practices:**
   - Follow standard patterns (Remember Me, Forgot Password, Email Verification)
   - Graceful error messages
   - Clear CTAs everywhere

---

**Paste this back to Claude Code now to get prioritized Cursor prompts with parallel workflow!**
