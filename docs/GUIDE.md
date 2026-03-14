# How to Build BDAY RUN with Claude Code

## Setup (do this once)

### 1. Create the project

```bash
mkdir bday-run
cd bday-run
npx create-next-app@latest . --typescript --tailwind --app --src=false --import-alias "@/*"
```

### 2. Place your files

```
bday-run/
├── CLAUDE.md          ← ROOT of project (Claude Code reads this automatically)
├── docs/
│   ├── SPEC.md
│   ├── BRAND.md
│   ├── PLAN.md
│   ├── COPY.md
│   └── ARCHITECTURE.md
├── app/
├── ...
```

**Critical:** `CLAUDE.md` goes in the project root. Not in `/docs`. Claude Code automatically reads any `CLAUDE.md` file at the root of your working directory on every prompt. The other docs go in `/docs` — Claude Code will read them when CLAUDE.md tells it to.

### 3. Set up Supabase

1. Go to supabase.com → New Project
2. Copy the SQL from ARCHITECTURE.md (the `CREATE TABLE daily_logs` block) → run it in the SQL Editor
3. Copy your project URL and anon key
4. Create `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=your-url-here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Install dependencies

```bash
npm install @supabase/supabase-js lucide-react
npm install @ducanh2912/next-pwa  # for PWA support
```

---

## Building with Claude Code

### The Prompt Sequence

Claude Code works best with focused, sequential prompts. Don't ask it to build the entire app in one message. Use this sequence:

---

**Prompt 1: Scaffold**

```
Read CLAUDE.md and docs/ARCHITECTURE.md. Set up the project structure:
- Create the folder structure defined in ARCHITECTURE.md
- Set up globals.css with all CSS custom properties including profile theming
- Configure tailwind.config.ts to reference CSS variables
- Set up the Supabase client in lib/supabase.ts
- Create lib/constants.ts with profile definitions
- Create the root layout with font imports
Don't build any pages yet.
```

*Why this first:* Gets the foundation right. Every subsequent prompt builds on this structure.

---

**Prompt 2: Data Layer**

```
Read docs/PLAN.md and docs/COPY.md. Create:
- data/plan.ts — training plan data for both profiles (Aries 30km, Jonel 34km) with all daily details (workout, km, pace, motivation, notes). Use a buildPlan(raceKm) function that returns the full plan.
- data/copy.ts — all written content: status messages, pattern breaker stages, contract text, labels, toasts, milestones, button text. Export as typed constants.
- lib/queries.ts — Supabase data operations (getProfileLogs, upsertLog, resetProfile)
- lib/helpers.ts — date formatting, computed stats calculations (totalKm, streak, consecutiveWeeks, etc.)
```

*Why second:* Data before UI. Components need to import from these files.

---

**Prompt 3: UI Primitives**

```
Read docs/BRAND.md. Create reusable UI components in components/ui/:
- Card.tsx (default, compact, alert variants)
- ProgressBar.tsx (configurable height, colour)
- Chip.tsx (toggle chip with active/inactive states)
- StatCard.tsx (label, value, subtitle, colour)
- NavBar.tsx (bottom navigation, 4 tabs)
All components must use CSS custom properties (var(--c-accent), etc.), never hardcoded colours.
```

*Why third:* Build the atoms before the pages.

---

**Prompt 4: Profile Select + Layout**

```
Read docs/SPEC.md sections 1 and 2.1 (Profile Select and Header). Build:
- app/page.tsx — profile select screen with brand mark, tagline, two profile cards
- app/[profile]/layout.tsx — sets data-profile attribute on wrapper, loads profile data, provides ProfileContext
- Header component (sticky, brand mark with profile-specific number, danger zone dot, profile switch button)
- NavBar integration at the layout level
```

---

**Prompt 5: Dashboard**

```
Read docs/SPEC.md section 2 (Dashboard). Build app/[profile]/page.tsx with these components:
- Countdown (hero section with days remaining)
- StatusMessage (priority-based, references data/copy.ts)
- Stats grid (2×2: total km, streak, longest run, reading)
- TodayCard (today's plan with motivation, coaching notes, log CTA)
- DisciplineSummary (sleep/screen/reading bars with percentages)
- WeekGrid (7-day grid with colour-coded states)
- MilestoneCard (next milestone with progress bar)
- ContractCard (crimson treatment, partner name)
All data comes from Supabase via the queries + helpers from Prompt 2.
```

---

**Prompt 6: Log View**

```
Read docs/SPEC.md section 3 (Log View). Build app/[profile]/log/page.tsx:
- Date navigation (left/right arrows, date display)
- Motivation quote for selected date
- Six input sections: Running, Sleep, Reading, Screen Time, Accountability, Notes
- Coaching notes display
- Save button with optimistic update → Supabase upsert
- Pre-fill behaviour when navigating to dates with existing entries
Use Chip components for all toggle selections. Form must take <2 minutes to complete.
```

---

**Prompt 7: Progress View**

```
Read docs/SPEC.md section 4 (Progress View). Build app/[profile]/progress/page.tsx:
- PatternBreaker (hero card, consecutive weeks, 5-stage messaging)
- Total distance with progress bar
- Weekly volume chart (6 horizontal bars)
- Long run build chart (vertical bars)
- Secondary goals grid (sleep, screen, reading)
- Reading log (sorted by time spent)
- Activity heatmap (Feb 17 – Apr 1)
- Export + Reset buttons
```

---

**Prompt 8: Plan View**

```
Read docs/SPEC.md section 5 (Plan View). Build app/[profile]/plan/page.tsx:
- Week accordions with header info (week label, motto, NOW pill, danger icon)
- Day rows with status indicators (check/x/future)
- Expandable day details (motivation, coaching notes)
- "Log this day" link per day
- Current week highlighted with accent border
```

---

**Prompt 9: PWA + Polish**

```
Set up PWA:
- Configure next-pwa in next.config.js
- Create public/manifest.json (name: "BDAY RUN", background: #08090C, theme: #C9A84C)
- Add meta tags to root layout (viewport, theme-color, apple-mobile-web-app-capable)
Then review all pages for:
- Consistent use of CSS variables (no hardcoded colours)
- BRAND.md compliance (typography, spacing, voice)
- Mobile responsiveness (max-width 448px, 44px touch targets)
- Toast notifications working
```

---

**Prompt 10: Deploy**

```
Prepare for Vercel deployment:
- Verify .env.local variables are set
- Run npm run build and fix any errors
- Test both profiles (aries and jonel) end to end
- Verify profile accent colours switch correctly
- Check danger zone visual changes (set date to week 5 to test)
```

---

## Tips for Claude Code

### If something breaks:

```
There's a bug in [component]. The [specific behaviour] isn't working.
Check docs/SPEC.md section [N] for the expected behaviour.
```

Always reference the spec. Claude Code works better when you point it at a document rather than re-explaining what you want.

### If the design looks off:

```
The [component] doesn't match BRAND.md. Specifically:
- [what's wrong]
- [what it should be]
Re-read docs/BRAND.md section [N] and fix it.
```

### If you want to change something:

Edit the relevant doc file first, then tell Claude Code:

```
I've updated docs/PLAN.md — Jonel's week 3 long run is now 15km instead of 16km.
Update data/plan.ts to match.
```

### How to test profile theming:

```
Open /aries — accent should be gold (#C9A84C)
Open /jonel — accent should be copper (#C27D52)
All accent-coloured elements (brand mark, buttons, progress bars, active tabs)
should change. Foundation and semantic colours should NOT change.
```

---

## After the Build

### Adding features later

If you want to add something (e.g., a race day countdown timer, shared leaderboard, weight tracking), follow this process:

1. Add the feature to `docs/SPEC.md`
2. If it needs new copy, add to `docs/COPY.md`
3. If it needs new data, add to `docs/PLAN.md`
4. Tell Claude Code: "Read the updated docs/SPEC.md. I've added section [X]. Build it."

### Maintaining brand consistency

Any new component should:
- Use `var(--c-accent)` never `#C9A84C` or `#C27D52`
- Follow the typography rules in BRAND.md
- Use labels in uppercase 9–11px weight 500
- Use monospace for any measurement
- Follow the voice principles in COPY.md

### Adjusting the training plan

Edit `docs/PLAN.md`, then:

```
I've updated the training plan in docs/PLAN.md. 
Regenerate data/plan.ts to match the new plan exactly.
```

---

## File Reference

| File | Location | Purpose | Claude Code reads it... |
|---|---|---|---|
| CLAUDE.md | Project root `/` | Hard rules, stack, structure | Automatically every prompt |
| SPEC.md | `/docs` | Feature requirements | When told to |
| BRAND.md | `/docs` | Visual design system | When told to |
| PLAN.md | `/docs` | Training data | When told to |
| COPY.md | `/docs` | All written content | When told to |
| ARCHITECTURE.md | `/docs` | Technical decisions | When told to |
