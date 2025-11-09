# META-PROMPT: UX Polish Issues Found at 7:04 AM

**Paste this back to Claude Code for immediate fixes**

---

## CONTEXT
FinPath hackathon project, ~4 hours to demo
Found UX polish issues during testing

---

## PROBLEMS TO SOLVE

### Problem 1: Star Icons Not Aligned
**Current behavior:** Star icons next to tasks are centered, looks messy
**Desired behavior:** Stars should be either:
- Completely right-aligned (flush with right edge), OR
- Completely left-aligned (flush with left edge)
**Files involved:** `components/FinancialTimeline.tsx`
**Priority:** MEDIUM - visual polish
**Fix:** Adjust flex/alignment classes on star button container

---

### Problem 2: "New Tip" Button Just Copies Insights
**Current behavior:** Clicking "New Tip" button doesn't generate new content, just pastes from existing insights
**Issue:** Not actually calling AI, or reusing cached data
**Desired behavior:** Either:
- Actually call AI for new tip (uses API credits), OR
- Rotate through existing insights randomly (free)
**Files involved:** `app/dashboard/page.tsx` (lines ~693-778)
**Priority:** LOW - feature works but not as expected
**Question:** Do you want to use OpenAI API (costs credits) or just rotate existing insights?

---

### Problem 3: Timeline Not Centered When Short
**Current behavior:** Visual timeline is left-aligned, looks off-center when fewer milestones
**Desired behavior:** Timeline should be centered in the container
**Files involved:** `components/VisualTimelineTop.tsx`
**Priority:** MEDIUM - visual polish
**Fix:** Add `justify-center` to flex container

---

### Problem 4: "Welcome Back" for First-Time Guests
**Current behavior:** Dashboard says "Welcome back, [Name]!" even for guest users on first visit
**Desired behavior:**
- First visit: "Welcome, [Name]!"
- Return visit: "Welcome back, [Name]!"
**Files involved:** `app/dashboard/page.tsx`
**Priority:** LOW - cosmetic
**Fix:** Check if user has visited before (localStorage flag)

---

### Problem 5: Unique Short URLs Feature Missing
**Current behavior:** No shareable URLs functionality
**Desired behavior:** Users can share their roadmap with a unique short URL
**What happened:** This was in Alex's recommendations but never implemented
**Priority:** LOW - nice-to-have viral feature
**Time estimate:** 30-45 minutes (requires API route + database)
**Question:** Worth implementing with 4 hours left? Or skip for demo?

---

## OUTPUT REQUEST

Generate quick fixes for Problems 1-4 (under 30 minutes total).
For Problem 5: Recommend whether to skip or implement based on time.

---

**Priority: Fix 1, 3, 4 immediately (10-15 min). Evaluate 2 and 5 based on time.**
