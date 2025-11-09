# CURSOR MEGA-FIX PROMPT - FinPath Hackathon

**Copy-paste this entire prompt into Cursor Sonnet 4.5 to fix all bugs and add missing features**

---

## EMERGENCY HACKATHON FIX - Make FinPath Demo-Ready

CONTEXT: 4 hours into 12-hour hackathon. Need working demo NOW. Switch to sample data mode.

---

## PRIORITY 1: FIX CRITICAL BUGS (10 min)

### 1. Fix API Response in `app/onboarding/page.tsx` line 35

**CHANGE:**
```javascript
const roadmap = await response.json();
```

**TO:**
```javascript
const result = await response.json();
const roadmap = result.data || result;
```

---

### 2. Fix Dashboard Safety in `app/dashboard/page.tsx`

**Line 101:**
```javascript
const transitionContext = roadmap?.transition ? LIFE_TRANSITION_CONTEXTS[roadmap.transition] : null;
```

**Line 123:**
```javascript
{transitionContext?.title || "Your Financial Journey"}
```

**Line 144:**
```javascript
${roadmap?.totalEstimatedCost?.toLocaleString() || "0"}
```

**Line 154 (and all roadmap accesses):**
```javascript
${roadmap?.potentialSavings?.toLocaleString() || "0"}
```

**Pattern:** Change `roadmap.X` to `roadmap?.X` everywhere

---

### 3. Fix DecisionComparison in `components/DecisionComparison.tsx`

**Add at top of component (line 10):**
```javascript
if (!comparison || !comparison.options) {
  return (
    <div className="text-center py-8 text-muted-foreground">
      No comparison data available. Generate a comparison to see analysis.
    </div>
  );
}
```

---

## PRIORITY 2: ADD SAMPLE DATA BYPASS (15 min)

### 4. Add Sample Persona Buttons in `app/onboarding/page.tsx`

**Import at top:**
```javascript
import { SAMPLE_PERSONAS } from "@/lib/sample-data";
```

**Add BEFORE the LifeTransitionQuiz component:**
```jsx
<div className="mb-8 p-6 border-2 border-primary/20 rounded-lg bg-gradient-to-br from-primary/5 to-primary/10">
  <h3 className="text-xl font-semibold mb-2">🚀 Quick Demo - Use Sample Persona</h3>
  <p className="text-sm text-muted-foreground mb-4">
    Skip the form and see FinPath in action with pre-generated roadmaps
  </p>
  <div className="flex flex-wrap gap-3">
    <Button
      onClick={() => loadSamplePersona('sarah')}
      variant="default"
      size="lg"
    >
      👶 Sarah - New Parent
    </Button>
    <Button
      onClick={() => loadSamplePersona('marcus')}
      variant="outline"
      size="lg"
    >
      💼 Marcus - Career Change
    </Button>
    <Button
      onClick={() => loadSamplePersona('emily')}
      variant="outline"
      size="lg"
    >
      🏠 Emily & James - Homebuyers
    </Button>
  </div>
</div>
```

**Add function above the return statement:**
```javascript
const loadSamplePersona = (name: 'sarah' | 'marcus' | 'emily') => {
  const persona = SAMPLE_PERSONAS[name];
  if (persona) {
    localStorage.setItem("finpath-roadmap", JSON.stringify(persona.roadmap));
    localStorage.setItem("finpath-profile", JSON.stringify(persona.profile));
    router.push("/dashboard");
  }
};
```

---

## PRIORITY 3: ADD MISSING FEATURES (10 min)

### 5. Add "How It Works" Section in `app/page.tsx`

**Find existing "How It Works" section or add after transition cards:**
```jsx
<section className="py-20 px-4 bg-muted/50">
  <div className="container mx-auto max-w-6xl">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="text-center mb-12"
    >
      <h2 className="text-4xl font-bold mb-4">How It Works</h2>
      <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
        Get personalized financial guidance in three simple steps
      </p>
    </motion.div>

    <div className="grid md:grid-cols-3 gap-8">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-center"
      >
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-3xl font-bold text-primary">1</span>
        </div>
        <h3 className="text-2xl font-semibold mb-3">Tell Us Your Situation</h3>
        <p className="text-muted-foreground text-lg">
          Answer 6 quick questions about your life transition, income, location, and financial goals.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-center"
      >
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-3xl font-bold text-primary">2</span>
        </div>
        <h3 className="text-2xl font-semibold mb-3">Get Your AI Roadmap</h3>
        <p className="text-muted-foreground text-lg">
          Our AI generates a personalized financial timeline with realistic milestones, costs, and deadlines.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="text-center"
      >
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-3xl font-bold text-primary">3</span>
        </div>
        <h3 className="text-2xl font-semibold mb-3">Take Action with Confidence</h3>
        <p className="text-muted-foreground text-lg">
          Follow your roadmap step-by-step with AI-powered decision comparisons and educational content.
        </p>
      </motion.div>
    </div>
  </div>
</section>
```

---

### 6. Improve Quiz UX in `components/LifeTransitionQuiz.tsx`

**Add location dropdown (replace text input):**
```jsx
<div className="space-y-2">
  <Label>Location</Label>
  <Select
    value={formData.location}
    onValueChange={(value) => {
      if (value === 'Other') {
        setShowCustomLocation(true);
      } else {
        setShowCustomLocation(false);
        setFormData({ ...formData, location: value });
      }
    }}
  >
    <SelectTrigger>
      <SelectValue placeholder="Select your location" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="New York, NY">New York, NY</SelectItem>
      <SelectItem value="Los Angeles, CA">Los Angeles, CA</SelectItem>
      <SelectItem value="Chicago, IL">Chicago, IL</SelectItem>
      <SelectItem value="Houston, TX">Houston, TX</SelectItem>
      <SelectItem value="Phoenix, AZ">Phoenix, AZ</SelectItem>
      <SelectItem value="Philadelphia, PA">Philadelphia, PA</SelectItem>
      <SelectItem value="San Diego, CA">San Diego, CA</SelectItem>
      <SelectItem value="Seattle, WA">Seattle, WA</SelectItem>
      <SelectItem value="Boston, MA">Boston, MA</SelectItem>
      <SelectItem value="San Francisco, CA">San Francisco, CA</SelectItem>
      <SelectItem value="Denver, CO">Denver, CO</SelectItem>
      <SelectItem value="Austin, TX">Austin, TX</SelectItem>
      <SelectItem value="Other">Other (specify)</SelectItem>
    </SelectContent>
  </Select>
</div>

{showCustomLocation && (
  <div className="space-y-2">
    <Label>Custom Location</Label>
    <Input
      value={formData.location}
      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
      placeholder="Enter your city and state"
    />
  </div>
)}
```

**Add validation:**
```javascript
// Add to state
const [showCustomLocation, setShowCustomLocation] = useState(false);

// Add validation before submission
if (!formData.location || formData.location === 'Other') {
  alert("Please select or enter your location");
  return;
}

if (formData.age < 18 || formData.age > 100) {
  alert("Please enter a valid age (18-100)");
  return;
}

if (formData.income < 0 || formData.income > 10000000) {
  alert("Please enter a valid income");
  return;
}
```

---

### 7. Add Educational Content in `app/dashboard/page.tsx`

**Below the timeline component:**
```jsx
<Card className="p-6 mt-8 border-primary/20">
  <div className="flex items-start gap-4">
    <div className="p-3 bg-primary/10 rounded-lg">
      <Lightbulb className="w-6 h-6 text-primary" />
    </div>
    <div>
      <h3 className="text-xl font-semibold mb-2">💡 Financial Tip: Emergency Funds</h3>
      <p className="text-muted-foreground leading-relaxed">
        An emergency fund isn't about being paranoid—it's about sleeping well at night.
        Life happens: job losses, medical bills, car repairs. Having cash set aside means
        you won't go into debt when it does. Aim for 3-6 months of essential expenses in
        a high-yield savings account, separate from your checking so you're not tempted to dip in.
      </p>
      <p className="text-sm text-primary mt-3">
        ✓ Start with $1,000, then build to 3 months, then 6 months
      </p>
    </div>
  </div>
</Card>
```

---

## PRIORITY 4: POLISH LANDING PAGE

### 8. Better Hero Copy in `app/page.tsx`

**Update hero section:**
```jsx
<h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
  Navigate Life's Biggest Moments with{" "}
  <span className="text-primary">Financial Confidence</span>
</h1>

<p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
  AI-powered financial roadmaps for your most important transitions.
  No expensive advisors. No generic advice. Just clarity when you need it most.
</p>

<p className="text-sm text-muted-foreground mb-8">
  Join 10,000+ people planning their financial future
</p>
```

---

## TESTING CHECKLIST

After implementing all fixes:

1. **Clear localStorage:**
   - Open browser console (F12)
   - Run: `localStorage.clear()`

2. **Test Sample Persona Flow:**
   - Visit `/onboarding`
   - Click "Sarah - New Parent" button
   - Verify dashboard loads without errors
   - Check all roadmap data displays
   - Expand/collapse timeline milestones
   - Check all tasks in a milestone → confetti should trigger

3. **Test Manual Quiz Flow:**
   - Clear localStorage again
   - Fill out quiz manually
   - Select location from dropdown
   - Generate roadmap (if API works)
   - Verify flow

4. **Test Animations:**
   - Scroll landing page → animations trigger
   - Navigate between pages → smooth transitions
   - Hover over cards → lift effect

---

## SUCCESS CRITERIA

✅ Sample persona loads instantly
✅ Dashboard displays without errors
✅ Timeline expands/collapses smoothly
✅ Confetti triggers on task completion
✅ All animations work
✅ No console errors
✅ Mobile responsive

---

## RULES

- **Fix bugs FIRST** before adding features
- **Use sample data** to bypass API issues
- **Focus on demo flow** working smoothly
- **Don't over-engineer** - this is a hackathon
- **Make it WORK**, then make it pretty

---

**START WITH PRIORITY 1 NOW. Work fast. Time is critical.**

