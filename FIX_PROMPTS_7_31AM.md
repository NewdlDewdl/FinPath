# FIX PROMPTS - 7:31 AM UX Issues

**Context:** FinPath hackathon project, ~3 hours to demo
**Found:** 3 UX issues during testing at 7:31 AM
**Priority:** HIGH - these are blockers for demo quality

---

## PROMPT 1: Fix Welcome Message Logic (5 min)

### Problem
"it says welcome back when it is a guest logging in for the first time"

### Context
- Guest users use localStorage, not Supabase auth
- Current logic at `app/dashboard/page.tsx:529-536` is broken
- Sets `finpath-has-visited` flag the SAME time it checks it
- Doesn't distinguish between guest mode and authenticated users

### Fix Prompt
```
Fix the welcome message logic in app/dashboard/page.tsx at lines 529-536.

PROBLEM: Currently says "Welcome back" for first-time guests.

ROOT CAUSE:
- Doesn't check if user is in guest mode
- Sets 'finpath-has-visited' flag while checking it in same render
- No differentiation between guest and authenticated users

FIX:
1. Check if user is guest using localStorage.getItem('finpath-guest-mode')
2. For guests: ALWAYS show "Welcome, {name}!" (never "Welcome back")
3. For authenticated users: Use 'finpath-has-visited' flag properly
4. Fix the IIFE logic to check flag BEFORE setting it

Replace lines 529-536 with:
{(() => {
  const isGuest = localStorage.getItem('finpath-guest-mode') === 'true';
  if (isGuest) {
    return `Welcome, ${profile.name}!`;
  }
  const hasVisited = localStorage.getItem('finpath-has-visited');
  if (!hasVisited) {
    localStorage.setItem('finpath-has-visited', 'true');
    return `Welcome, ${profile.name}!`;
  }
  return `Welcome back, ${profile.name}!`;
})()}

TEST:
1. As guest: Should always see "Welcome, {name}!"
2. As authenticated user (first visit): "Welcome, {name}!"
3. As authenticated user (return visit): "Welcome back, {name}!"
```

**Priority:** HIGH
**Time:** 5 minutes
**File:** `app/dashboard/page.tsx:529-536`

---

## PROMPT 2: Fix Bottom Card Stars Alignment (10 min)

### Problem
"bottom card still has old stars alignment"

### Context
- Already fixed FinancialTimeline.tsx at line 519 with `ml-auto`
- User reports another card still has centered stars
- Need to find ALL star/pin buttons in codebase

### Fix Prompt
```
Find and fix the "bottom card" that still has misaligned stars.

PROBLEM: User reports "bottom card still has old stars alignment"

ALREADY FIXED:
- FinancialTimeline.tsx:519 has `ml-auto` on action buttons

TODO:
1. Search the ENTIRE codebase for all instances of:
   - <Star className=
   - Pin/favorite/star buttons
   - Action button containers in cards

2. Check these components for star buttons:
   - VisualTimelineTop.tsx (celebration toast)
   - Any card components in dashboard
   - Resources/comparison cards
   - Milestone cards

3. For each star/action button container found:
   - Add `ml-auto` class to the container div
   - This right-aligns buttons to the edge

4. Look for flex containers with stars that DON'T have ml-auto

EXAMPLE FIX:
Before: <div className="flex items-center gap-1">
After:  <div className="flex items-center gap-1 ml-auto">

TEST:
- All star/pin buttons should be flush right
- No centered star icons in any cards
```

**Priority:** MEDIUM
**Time:** 10 minutes
**Files:** Search all components

---

## PROMPT 3: Add Sign-In Access Throughout App (20 min)

### Problem
"i think there is only one point where the user can sign up/sign in. they should be able to do it at any point."

### Context
- Currently can ONLY sign in from landing page
- Header shows "Get Started" that goes to onboarding, NOT sign-in
- Guest users on dashboard have NO way to sign in to save progress
- AuthModal exists but only accessible from landing page

### Fix Prompt (Part A - Header)
```
Add "Sign In" button to Header component for unauthenticated users.

PROBLEM: Users can only sign in from landing page, not from header/dashboard

CURRENT STATE:
- Header.tsx:80-84 only shows "Get Started" button
- "Get Started" goes to onboarding, not sign-in
- No way to sign in from other pages

FIX HEADER (components/Header.tsx):

1. Import AuthModal and useState at top:
   import AuthModal from "@/components/AuthModal";
   import { useState } from "react";

2. Add state to control modal:
   const [showAuthModal, setShowAuthModal] = useState(false);

3. Replace lines 80-84 with TWO buttons when not authenticated:
   {user ? (
     <DropdownMenu>
       {/* Existing user menu */}
     </DropdownMenu>
   ) : (
     <div className="flex gap-2">
       <Button
         variant="outline"
         onClick={() => setShowAuthModal(true)}
       >
         Sign In
       </Button>
       <Button onClick={() => router.push("/onboarding")}>
         Get Started
       </Button>
     </div>
   )}

4. Add AuthModal at end of component (before closing tag):
   {showAuthModal && (
     <AuthModal onClose={() => setShowAuthModal(false)} />
   )}

TEST:
- Header should show "Sign In" + "Get Started" when logged out
- Clicking "Sign In" opens AuthModal
- Modal should work from any page
```

**Priority:** HIGH
**Time:** 10 minutes
**File:** `components/Header.tsx`

---

### Fix Prompt (Part B - Dashboard Banner)
```
Add "Sign in to save progress" banner for guest users on dashboard.

PROBLEM: Guest users on dashboard can't sign in to save their roadmap

CURRENT STATE:
- Dashboard only accessible to guests via localStorage
- No sign-in option once on dashboard
- Users lose progress if they close browser

FIX DASHBOARD (app/dashboard/page.tsx):

1. Import AuthModal and useState if not already:
   import AuthModal from "@/components/AuthModal";

2. Add state for auth modal:
   const [showAuthModal, setShowAuthModal] = useState(false);

3. Add banner AFTER welcome section (around line 548, after closing </div> of welcome section):
   {/* Guest Sign-In Banner */}
   {(() => {
     const isGuest = localStorage.getItem('finpath-guest-mode') === 'true';
     return isGuest ? (
       <motion.div
         initial={{ opacity: 0, y: -20 }}
         animate={{ opacity: 1, y: 0 }}
         className="border-b bg-primary/5"
       >
         <div className="container mx-auto px-4 py-3">
           <div className="flex items-center justify-between">
             <div className="flex items-center gap-2">
               <AlertCircle className="w-4 h-4 text-primary" />
               <p className="text-sm font-medium">
                 You're in guest mode. Sign in to save your progress permanently.
               </p>
             </div>
             <Button
               size="sm"
               onClick={() => setShowAuthModal(true)}
             >
               Sign In
             </Button>
           </div>
         </div>
       </motion.div>
     ) : null;
   })()}

4. Add AuthModal at end of component (before closing </div>):
   {showAuthModal && (
     <AuthModal onClose={() => setShowAuthModal(false)} />
   )}

5. Import AlertCircle icon at top:
   import { ..., AlertCircle } from "lucide-react";

TEST:
- Guest users see banner with "Sign In" button
- Authenticated users don't see banner
- Clicking "Sign In" opens AuthModal
```

**Priority:** HIGH
**Time:** 10 minutes
**File:** `app/dashboard/page.tsx`

---

## EXECUTION PLAN

### Step 1: Fix Welcome Message (5 min)
- Edit `app/dashboard/page.tsx:529-536`
- Test: Guest mode, first visit, return visit

### Step 2: Add Sign-In to Header (10 min)
- Edit `components/Header.tsx`
- Add AuthModal import and state
- Add "Sign In" button for unauthenticated users
- Test from all pages

### Step 3: Add Dashboard Banner (10 min)
- Edit `app/dashboard/page.tsx`
- Add guest detection banner
- Add AuthModal integration
- Test guest vs authenticated

### Step 4: Fix Star Alignment (10 min)
- Search codebase for star buttons
- Fix any cards missing `ml-auto`
- Test all cards

### Total Time: ~35 minutes
### Remaining to Demo: ~2 hours 45 minutes

---

## TESTING CHECKLIST

After all fixes:
- [ ] Guest user sees "Welcome, {name}!" (not "Welcome back")
- [ ] Authenticated user sees correct welcome message
- [ ] "Sign In" button appears in header when logged out
- [ ] Guest users see banner on dashboard
- [ ] AuthModal opens from header
- [ ] AuthModal opens from dashboard banner
- [ ] All star/pin buttons are right-aligned
- [ ] No visual alignment issues in cards

---

## PRIORITY

1. **CRITICAL**: Prompt 1 (Welcome message) - 5 min
2. **CRITICAL**: Prompt 3 (Sign-in access) - 20 min
3. **MEDIUM**: Prompt 2 (Star alignment) - 10 min

**Execute in order: 1 → 3 → 2**
