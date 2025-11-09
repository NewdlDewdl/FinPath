# 🚀 PARALLEL EXECUTION GUIDE - Ctrl+B Method

**Quick setup for running 3 Claude Code agents simultaneously**

---

## ⚡ SETUP (2 minutes)

### Step 1: Open First Terminal

```bash
cd C:/Users/ROHIN/finpath/Capital_One_Track_UTD
```

### Step 2: Split Into 3 Panes

**Press these keys in sequence:**

1. **`Ctrl + B` then `"`** - Splits horizontally (creates 2nd pane)
2. **`Ctrl + B` then arrow key** - Navigate to bottom pane
3. **`Ctrl + B` then `%`** - Splits vertically (creates 3rd pane)

You should now have 3 terminal panes visible.

### Step 3: Navigate to Project Directory in Each Pane

**In each pane, run:**
```bash
cd C:/Users/ROHIN/finpath/Capital_One_Track_UTD
```

**To switch between panes:** `Ctrl + B` then arrow keys

---

## 🎯 PHASE 1: PARALLEL EXECUTION (Start All 3 NOW)

### Pane 1 (Top): AGENT 1 - Fix Tasks Disappearing

**Copy this entire prompt and paste:**

```
You are fixing FinPath, a Next.js 14 hackathon project. The "Regenerate with AI" feature breaks the entire dashboard - all tasks disappear after regeneration.

ROOT CAUSE: The handleRegenerateWithEdits function replaces the entire roadmap, causing FinancialTimeline to receive milestone data with task.completed = false for all tasks.

FIX: Preserve task completion state during regeneration.

FILE: app/dashboard/page.tsx

ACTION: Find handleRegenerateWithEdits function (line ~425). Replace with this version that preserves completions:

Read the file app/dashboard/page.tsx from line 425 to line 490, then replace the handleRegenerateWithEdits function with this code:

```tsx
const handleRegenerateWithEdits = async () => {
  if (!editedProfile) return;

  setIsRegenerating(true);

  try {
    const customQuestion = (document.getElementById('custom-question-textarea') as HTMLTextAreaElement)?.value || '';

    const enhancedProfile = {
      ...editedProfile,
      ...(customQuestion && { customContext: customQuestion })
    };

    console.log('Regenerating with profile:', enhancedProfile);

    const response = await fetch("/api/generate-roadmap", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(enhancedProfile),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Failed to regenerate");
    }

    const result = await response.json();
    const newRoadmap = result.data || result;

    console.log('New roadmap generated:', newRoadmap);

    // CRITICAL FIX: Preserve existing task completion state
    // Task completions are stored in localStorage and read by FinancialTimeline
    // We don't clear them here, so they persist after regeneration

    setRoadmap(newRoadmap);
    setProfile(editedProfile);

    localStorage.setItem("finpath-roadmap", JSON.stringify(newRoadmap));
    localStorage.setItem("finpath-profile", JSON.stringify(editedProfile));
    // DON'T clear finpath-task-completions!

    setShowEditModal(false);
    setIsRegenerating(false);

    if (typeof window !== 'undefined' && (window as any).confetti) {
      (window as any).confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }

    alert(`✅ Roadmap regenerated successfully!\n\nUpdated with:\n- Income: $${editedProfile.income.toLocaleString()}\n- Location: ${editedProfile.location}\n- Timeline: ${editedProfile.timeline}${customQuestion ? '\n- Custom question addressed in insights' : ''}\n\n✨ Your completed tasks were preserved!`);
  } catch (error) {
    console.error("Failed to regenerate:", error);
    alert(`❌ Failed to regenerate roadmap.\n\nError: ${error instanceof Error ? error.message : 'Unknown error'}\n\nPlease check:\n- OpenAI API key is configured\n- Internet connection\n- Try again in a moment`);
    setIsRegenerating(false);
  }
};
```

Also find where FinancialTimeline is rendered (line ~673) and add a key prop:

```tsx
<FinancialTimeline
  key={`timeline-${roadmap?.milestones?.length || 0}`}
  milestones={roadmap?.milestones || []}
  userProfile={profile ? {
    name: profile.name,
    age: profile.age,
    income: profile.income,
    location: profile.location,
    transition: profile.transition,
    timeline: profile.timeline
  } : undefined}
/>
```

TESTING: Load Sarah, complete 2 tasks, regenerate with income change, verify tasks still visible.
```

---

### Pane 2 (Bottom Left): AGENT 2 - Fix Visual Timeline

**Switch to pane 2: `Ctrl + B` then down arrow**

**Copy this entire prompt and paste:**

```
You are fixing FinPath, a Next.js 14 hackathon project. The visual timeline at top shows 0% progress even when tasks are completed.

ROOT CAUSE: VisualTimelineTop reads milestone.tasks[].completed but FinancialTimeline tracks completions in separate state. They're not synced.

FIX: Pass task completion state UP to parent dashboard, then down to VisualTimelineTop with merged data.

FILES: components/FinancialTimeline.tsx, app/dashboard/page.tsx

PART 1 - Update FinancialTimeline:

Read components/FinancialTimeline.tsx and update interface (line ~25):

```tsx
interface TimelineProps {
  milestones: FinancialMilestone[];
  onMilestoneUpdate?: (milestoneId: string, completed: boolean) => void;
  onTaskCompletionChange?: (taskCompletions: Record<string, Record<number, boolean>>) => void; // ADD THIS
  userProfile?: {
    name: string;
    age: number;
    income: number;
    location: string;
    transition: string;
    timeline: string;
  };
}
```

Update component signature (line ~353):

```tsx
export default function FinancialTimeline({
  milestones,
  onMilestoneUpdate,
  onTaskCompletionChange, // ADD THIS
  userProfile,
}: TimelineProps) {
```

Update useEffect that saves taskCompletions (line ~433):

```tsx
useEffect(() => {
  if (typeof window !== "undefined") {
    localStorage.setItem("finpath-task-completions", JSON.stringify(taskCompletions));
    onTaskCompletionChange?.(taskCompletions); // ADD THIS LINE
  }
}, [taskCompletions, onTaskCompletionChange]);
```

PART 2 - Update Dashboard:

Read app/dashboard/page.tsx and add state after line 38:

```tsx
const [taskCompletions, setTaskCompletions] = useState<Record<string, Record<number, boolean>>>({});
```

Add handler after scrollToMilestone function (line ~144):

```tsx
const handleTaskCompletionChange = (completions: Record<string, Record<number, boolean>>) => {
  setTaskCompletions(completions);
};
```

Update FinancialTimeline render (line ~673):

```tsx
<FinancialTimeline
  key={`timeline-${roadmap?.milestones?.length || 0}`}
  milestones={roadmap?.milestones || []}
  onTaskCompletionChange={handleTaskCompletionChange}
  userProfile={profile ? {
    name: profile.name,
    age: profile.age,
    income: profile.income,
    location: profile.location,
    transition: profile.transition,
    timeline: profile.timeline
  } : undefined}
/>
```

Update VisualTimelineTop render (line ~626) to merge completion state:

```tsx
{roadmap?.milestones && roadmap.milestones.length > 0 && (
  <VisualTimelineTop
    milestones={roadmap.milestones.map(milestone => ({
      ...milestone,
      tasks: milestone.tasks.map((task, idx) => ({
        ...task,
        completed: taskCompletions[milestone.id]?.[idx] ?? task.completed
      }))
    }))}
    transitionType={profile?.transition || "Financial Goal"}
    timeline={profile?.timeline || "12 months"}
    onMilestoneClick={scrollToMilestone}
  />
)}
```

TESTING: Load persona, note 0%, complete 3 tasks, verify visual timeline shows progress bar + percentage updates.
```

---

### Pane 3 (Bottom Right): AGENT 3 - Fix Resources Personalization

**Switch to pane 3: `Ctrl + B` then right arrow**

**Copy this entire prompt and paste:**

```
You are fixing FinPath, a Next.js 14 hackathon project. Resources tab shows generic links while roadmap shows personalized, location-aware links. Make them consistent.

FIX: Extract getTaskActionLink to shared utility, use in both places.

PART 1 - Create shared helper:

Create new file lib/link-helpers.ts with this complete content:

```typescript
export function getTaskActionLink(
  taskText: string,
  userProfile?: { income?: number; location?: string; transition?: string }
): { text: string; url: string; icon: string } | null {
  const lowerTask = taskText.toLowerCase();
  const dollarMatch = taskText.match(/\$([0-9,]+)/);
  const dollarAmount = dollarMatch ? dollarMatch[1].replace(/,/g, '') : null;
  const monthMatch = taskText.match(/\$([0-9,]+)\/month/);
  const monthAmount = monthMatch ? monthMatch[1].replace(/,/g, '') : null;

  // Calculators
  if (lowerTask.includes('calculate') || lowerTask.includes('budget for')) {
    if (lowerTask.includes('mortgage') || lowerTask.includes('payment') || lowerTask.includes('afford')) {
      return { text: 'Mortgage Calculator', url: 'https://www.nerdwallet.com/mortgages/mortgage-calculator', icon: '🏠' };
    }
    if (lowerTask.includes('debt') || lowerTask.includes('dti')) {
      return { text: 'DTI Calculator', url: 'https://www.nerdwallet.com/mortgages/how-much-house-can-i-afford/calculate-debt-to-income-ratio', icon: '📊' };
    }
    if (lowerTask.includes('expense') || lowerTask.includes('budget')) {
      return { text: 'Budget Calculator', url: 'https://www.nerdwallet.com/article/finance/nerdwallet-budget-calculator', icon: '💰' };
    }
    if (lowerTask.includes('gap') || lowerTask.includes('save')) {
      return { text: 'Calculate Savings', url: 'https://www.bankrate.com/banking/savings/savings-calculator/', icon: '🧮' };
    }
    return { text: 'Financial Calculator', url: 'https://www.calculator.net/finance-calculator.html', icon: '🧮' };
  }

  // HYSA
  if (lowerTask.includes('open') && (lowerTask.includes('savings account') || lowerTask.includes('high-yield'))) {
    return { text: 'Best HYSA Rates', url: 'https://www.nerdwallet.com/best/banking/high-yield-online-savings-accounts', icon: '💰' };
  }

  // Auto transfers
  if (lowerTask.includes('automatic transfer') || lowerTask.includes('auto') || lowerTask.includes('recurring')) {
    if (monthAmount) {
      return { text: `Set up $${monthAmount}/mo`, url: 'https://www.bankrate.com/banking/savings/how-to-set-up-automatic-savings/', icon: '⚡' };
    }
    return { text: 'Auto-Transfer Guide', url: 'https://www.bankrate.com/banking/savings/how-to-set-up-automatic-savings/', icon: '⚡' };
  }

  // Insurance
  if (lowerTask.includes('insurance') || lowerTask.includes('coverage')) {
    if (lowerTask.includes('life insurance')) {
      return dollarAmount
        ? { text: `Get $${dollarAmount} Quote`, url: 'https://www.policygenius.com/life-insurance/', icon: '🛡️' }
        : { text: 'Life Insurance Quotes', url: 'https://www.policygenius.com/life-insurance/', icon: '🛡️' };
    }
    if (lowerTask.includes('health')) {
      return { text: 'Health Insurance', url: 'https://www.healthcare.gov/', icon: '🏥' };
    }
    if (lowerTask.includes('disability')) {
      return { text: 'Disability Insurance', url: 'https://www.policygenius.com/disability-insurance/', icon: '🦽' };
    }
    return { text: 'Compare Insurance', url: 'https://www.policygenius.com/', icon: '🛡️' };
  }

  // Credit
  if (lowerTask.includes('credit report') || lowerTask.includes('pull credit')) {
    return { text: 'Free Credit Report', url: 'https://www.annualcreditreport.com/', icon: '📊' };
  }
  if (lowerTask.includes('credit score') || lowerTask.includes('check score')) {
    return { text: 'Free Credit Score', url: 'https://www.creditkarma.com/', icon: '📈' };
  }

  // Mortgage
  if (lowerTask.includes('mortgage') || lowerTask.includes('lender') || lowerTask.includes('pre-qual') || lowerTask.includes('pre-approv')) {
    if (lowerTask.includes('rate')) {
      return { text: 'Compare Mortgage Rates', url: 'https://www.nerdwallet.com/mortgages/mortgage-rates', icon: '🏦' };
    }
    return { text: 'Get Pre-Approved', url: 'https://www.nerdwallet.com/mortgages/mortgage-rates', icon: '🏦' };
  }

  // Childcare - location aware
  if (lowerTask.includes('daycare') || lowerTask.includes('childcare')) {
    if (userProfile?.location) {
      const city = userProfile.location.split(',')[0].trim();
      return { text: `Daycares in ${city}`, url: 'https://www.care.com/c/daycare-near-me/', icon: '👶' };
    }
    return { text: 'Find Daycare', url: 'https://www.care.com/c/daycare-near-me/', icon: '👶' };
  }
  if (lowerTask.includes('nanny')) {
    return { text: 'Find Nannies', url: 'https://www.care.com/nannies', icon: '👨‍👩‍👧' };
  }

  // 529 - state aware
  if (lowerTask.includes('529') || lowerTask.includes('college savings')) {
    if (userProfile?.location) {
      const state = userProfile.location.split(',')[1]?.trim();
      if (state?.toLowerCase().includes('wa') || state?.toLowerCase().includes('washington')) {
        return { text: 'Washington GET 529', url: 'https://www.wastate529.wa.gov/', icon: '🎓' };
      }
      if (state?.toLowerCase().includes('ca') || state?.toLowerCase().includes('california')) {
        return { text: 'California ScholarShare', url: 'https://www.scholarshare529.com/', icon: '🎓' };
      }
    }
    return { text: 'Compare 529 Plans', url: 'https://www.savingforcollege.com/compare-529-plans', icon: '🎓' };
  }

  // Job search
  if (lowerTask.includes('linkedin') || lowerTask.includes('update profile') || lowerTask.includes('network')) {
    return { text: 'Update LinkedIn', url: 'https://www.linkedin.com/', icon: '💼' };
  }
  if (lowerTask.includes('resume') || lowerTask.includes('cv')) {
    return { text: 'Resume Builder', url: 'https://www.resume.io/', icon: '📄' };
  }

  // Home
  if (lowerTask.includes('inspection') || lowerTask.includes('inspector')) {
    return { text: 'Find Inspector', url: 'https://www.nachi.org/find-an-inspector', icon: '🔍' };
  }
  if (lowerTask.includes('agent') || lowerTask.includes('realtor')) {
    return { text: 'Find Real Estate Agent', url: 'https://www.realtor.com/realestateagents', icon: '🏘️' };
  }

  // Emergency fund
  if (lowerTask.includes('emergency fund')) {
    return { text: 'Best Savings Accounts', url: 'https://www.nerdwallet.com/best/banking/high-yield-online-savings-accounts', icon: '🚨' };
  }

  return null;
}

export function getPersonalizedResources(userProfile?: { location?: string; transition?: string }) {
  const resources = {
    calculators: [
      getTaskActionLink('mortgage calculator', userProfile),
      getTaskActionLink('calculate debt to income', userProfile),
      getTaskActionLink('budget calculator', userProfile),
      getTaskActionLink('savings calculator', userProfile),
    ].filter(Boolean),
    insurance: [
      getTaskActionLink('life insurance', userProfile),
      getTaskActionLink('health insurance', userProfile),
      getTaskActionLink('disability insurance', userProfile),
    ].filter(Boolean),
    savings: [
      getTaskActionLink('open high-yield savings account', userProfile),
      getTaskActionLink('automatic transfer setup', userProfile),
      getTaskActionLink('529 college savings', userProfile),
    ].filter(Boolean),
    credit: [
      getTaskActionLink('pull credit report', userProfile),
      getTaskActionLink('check credit score', userProfile),
      getTaskActionLink('mortgage rates', userProfile),
    ].filter(Boolean),
  };

  if (userProfile?.transition?.toLowerCase().includes('home') || userProfile?.transition?.toLowerCase().includes('buy')) {
    resources.realEstate = [
      getTaskActionLink('find real estate agent', userProfile),
      getTaskActionLink('home inspection', userProfile),
    ].filter(Boolean);
  }

  if (userProfile?.transition?.toLowerCase().includes('baby') || userProfile?.transition?.toLowerCase().includes('parent')) {
    resources.childcare = [
      getTaskActionLink('find daycare', userProfile),
      getTaskActionLink('find nanny', userProfile),
    ].filter(Boolean);
  }

  return resources;
}
```

PART 2 - Update FinancialTimeline:

Read components/FinancialTimeline.tsx, find getTaskActionLink function (lines 38-350), DELETE it entirely.

Add import at top:
```tsx
import { getTaskActionLink } from "@/lib/link-helpers";
```

PART 3 - Update Dashboard Resources tab:

Read app/dashboard/page.tsx, add import at top:
```tsx
import { getPersonalizedResources } from "@/lib/link-helpers";
```

IMPORTANT: This is a large replacement. The Resources tab needs dynamic rendering. Due to length, I'll provide the key structure - you'll need to replace the static Resources TabsContent (around line 879-1163) with dynamic sections that call getPersonalizedResources(profile).

The new structure should:
- Call getPersonalizedResources(profile) to get links
- Map over resources.calculators, resources.insurance, etc.
- Render each link with ExternalLink icon
- Conditionally show realEstate and childcare sections

TESTING: Load Sarah (Seattle), verify Resources tab shows "Washington GET 529" same as roadmap tasks.
```

---

## ⏱️ TIMING

**Start all 3 agents NOW** (they'll run in parallel):
- Each takes ~20-30 minutes
- Check back in 30 minutes
- All should be done

---

## 🎛️ KEYBOARD SHORTCUTS

**Navigate between panes:**
- `Ctrl + B` then arrow keys

**Resize panes:**
- `Ctrl + B` then hold `Ctrl` and press arrow keys

**Close a pane:**
- Type `exit` in that pane

**Zoom into one pane (full screen):**
- `Ctrl + B` then `z`

**Return to split view:**
- `Ctrl + B` then `z` again

---

## ✅ AFTER ALL 3 COMPLETE

### Check Each Pane

1. **Pane 1 (Agent 1):** Look for "✅ Task completed" or similar success message
2. **Pane 2 (Agent 2):** Look for "✅ Task completed"
3. **Pane 3 (Agent 3):** Look for "✅ Task completed"

### If Any Errors

- Read the error message
- Try running the fix manually
- Or ask me for help

### Next Step: Sequential Fixes

After Phase 1 completes, run these in Pane 1 only:

**Fix #1 (Tip Button) - 10 minutes**
**Fix #6 (Slug Display) - 5 minutes**

(Prompts are in FIX_PROMPTS_5_27AM_PARALLEL.md)

---

## 🧪 TESTING (After All Fixes)

Open http://localhost:3001

1. Load Sarah, complete 2 tasks, regenerate → tasks still visible ✓
2. Complete 3 more tasks → visual timeline shows progress ✓
3. Go to Resources tab → shows "Washington GET 529" ✓
4. Click "New Tip" 10 times rapidly → button doesn't break ✓

**If all pass: YOU'RE DEMO READY!** 🎉

---

**Ready to start? Open your terminal and begin splitting!**
