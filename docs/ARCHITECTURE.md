# ARCHITECTURE.md

## Technical Decisions

This document locks down every technical choice so Claude Code doesn't have to guess.

---

## Framework

**Next.js 14 with App Router, TypeScript strict mode.**

- Use `app/` directory routing (not `pages/`)
- Server components by default, `"use client"` only where needed (interactive components)
- Static generation where possible — the training plan never changes
- Dynamic data fetching for logs (Supabase)

---

## Styling

**Tailwind CSS + CSS custom properties.**

All brand colours are defined as CSS custom properties in `globals.css`. Tailwind is used for layout, spacing, and responsive utilities — NOT for colours.

```css
/* globals.css */
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,700;1,400&family=JetBrains+Mono:wght@400;500;700&display=swap');

:root {
  /* Foundation */
  --c-deep: #08090C;
  --c-base: #0F1117;
  --c-surface: #171A22;
  --c-elevated: #1E2129;
  --c-border-s: #252830;
  --c-border: #2F333D;

  /* Text */
  --c-text-1: #E8E3DA;
  --c-text-2: #8A857D;
  --c-text-3: #5C5850;

  /* Accent — overridden per profile */
  --c-accent: #C9A84C;
  --c-accent-m: #9E8440;
  --c-accent-d: #6B5A2E;

  /* Semantic */
  --c-sage: #5A8F6B;
  --c-sage-d: #2A3E30;
  --c-amber: #C4842E;
  --c-amber-d: #3D2E15;
  --c-crimson: #A83B3B;
  --c-crimson-d: #3A1A1A;
  --c-steel: #5A809B;
  --c-violet: #7B6B9E;
  --c-violet-d: #2A2438;
}

/* Profile-specific accents applied via data attribute on <html> or a wrapper */
[data-profile="aries"] {
  --c-accent: #C9A84C;
  --c-accent-m: #9E8440;
  --c-accent-d: #6B5A2E;
}

[data-profile="jonel"] {
  --c-accent: #C27D52;
  --c-accent-m: #9A6442;
  --c-accent-d: #4D3221;
}
```

**How profile theming works:** When a profile is selected, set `data-profile="aries"` or `data-profile="jonel"` on a wrapper div. All components use `var(--c-accent)` — they never reference gold or copper directly. The CSS does the switching.

**Tailwind config:** Extend the theme to reference CSS variables:

```js
// tailwind.config.ts
theme: {
  extend: {
    colors: {
      deep: 'var(--c-deep)',
      base: 'var(--c-base)',
      surface: 'var(--c-surface)',
      elevated: 'var(--c-elevated)',
      'border-s': 'var(--c-border-s)',
      accent: 'var(--c-accent)',
      'accent-m': 'var(--c-accent-m)',
      'accent-d': 'var(--c-accent-d)',
      sage: 'var(--c-sage)',
      // ... etc
    },
    fontFamily: {
      display: ['Playfair Display', 'Georgia', 'serif'],
      body: ['DM Sans', 'system-ui', 'sans-serif'],
      mono: ['JetBrains Mono', 'monospace'],
    },
  }
}
```

This allows usage like `text-accent`, `bg-surface`, `font-display` in Tailwind classes while keeping the CSS variable system intact.

---

## Database: Supabase

### Schema

```sql
-- Profiles are hardcoded (not a table). Just two known users.
-- profile_id is a text field: 'aries' or 'jonel'

CREATE TABLE daily_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  profile_id TEXT NOT NULL CHECK (profile_id IN ('aries', 'jonel')),
  date DATE NOT NULL,
  
  -- Running
  run_distance REAL,          -- km (null = no run / rest day)
  run_duration REAL,          -- minutes
  run_feeling TEXT CHECK (run_feeling IN ('great', 'good', 'okay', 'tough')),
  
  -- Sleep
  sleep_hours REAL,           -- hours (e.g. 7.25)
  sleep_quality TEXT CHECK (sleep_quality IN ('great', 'good', 'okay', 'poor')),
  
  -- Screen time
  screen_time REAL,           -- hours
  
  -- Reading
  reading_minutes REAL,       -- minutes
  reading_title TEXT,         -- book or article name
  
  -- Accountability
  check_in BOOLEAN,           -- checked in with partner
  
  -- Notes
  notes TEXT,
  
  -- Metadata
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  
  -- One entry per profile per date
  UNIQUE(profile_id, date)
);

-- Row Level Security
ALTER TABLE daily_logs ENABLE ROW LEVEL SECURITY;

-- Policy: anyone can read/write (no auth, two known users)
-- For a simple two-person app, we use anon key with open policies
CREATE POLICY "Allow all operations" ON daily_logs
  FOR ALL USING (true) WITH CHECK (true);

-- Index for fast lookups
CREATE INDEX idx_daily_logs_profile_date ON daily_logs(profile_id, date);

-- Updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER daily_logs_updated_at
  BEFORE UPDATE ON daily_logs
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
```

### Supabase Client

```typescript
// lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export type DailyLog = {
  id: string;
  profile_id: 'aries' | 'jonel';
  date: string;
  run_distance: number | null;
  run_duration: number | null;
  run_feeling: 'great' | 'good' | 'okay' | 'tough' | null;
  sleep_hours: number | null;
  sleep_quality: 'great' | 'good' | 'okay' | 'poor' | null;
  screen_time: number | null;
  reading_minutes: number | null;
  reading_title: string | null;
  check_in: boolean | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
};
```

### Data Operations

```typescript
// lib/queries.ts

// Fetch all logs for a profile
export async function getProfileLogs(profileId: string) {
  const { data, error } = await supabase
    .from('daily_logs')
    .select('*')
    .eq('profile_id', profileId)
    .order('date', { ascending: true });
  return { data, error };
}

// Upsert a daily log (insert or update based on profile_id + date)
export async function upsertLog(log: Partial<DailyLog>) {
  const { data, error } = await supabase
    .from('daily_logs')
    .upsert(log, { onConflict: 'profile_id,date' })
    .select()
    .single();
  return { data, error };
}

// Delete all logs for a profile (reset)
export async function resetProfile(profileId: string) {
  const { error } = await supabase
    .from('daily_logs')
    .delete()
    .eq('profile_id', profileId);
  return { error };
}
```

---

## State Management

Keep it simple. No Zustand, no Redux.

- **Profile selection:** URL-based. `/aries/` and `/jonel/` routes. Profile is derived from the URL param, not React state.
- **Log data:** Fetch on mount with `useEffect` + Supabase query. Store in local React state (`useState`). Optimistic updates — update state immediately on save, then sync to Supabase in the background.
- **Form state:** Local `useState` in the log form component. Reset when date changes.
- **Shared context (optional):** A `ProfileProvider` context that provides: `profileId`, `raceKm`, `accentTheme`, `plan` (the training plan for this profile).

---

## PWA Configuration

Use `next-pwa` (or `@ducanh2912/next-pwa` for Next.js 14 compatibility).

```js
// next.config.js
const withPWA = require('@ducanh2912/next-pwa')({
  dest: 'public',
  disable: process.env.NODE_ENV === 'development',
});

module.exports = withPWA({
  // Next.js config
});
```

**Manifest:**
```json
{
  "name": "BDAY RUN",
  "short_name": "BDAY RUN",
  "description": "Training tracker — April 1, 2026",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#08090C",
  "theme_color": "#C9A84C",
  "icons": [
    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```

**Offline:** Cache the app shell (HTML, CSS, JS). Logs are saved optimistically to local state and synced when back online.

---

## Deployment: Vercel

- Connect GitHub repo to Vercel
- Set environment variables:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Auto-deploy on push to `main`
- Preview deployments on PRs

---

## Performance

- Training plan data is static — generate at build time, not runtime
- Load logs on mount, not on every navigation between views
- Images: none (pure text/data UI)
- Bundle: keep under 100kb first-load JS (no heavy libraries)
- Font loading: `display=swap` to prevent FOIT

---

## Folder Structure (detailed)

```
bday-run/
├── app/
│   ├── layout.tsx              # Root layout: fonts, metadata, Supabase provider
│   ├── page.tsx                # Profile select screen (/)
│   ├── [profile]/
│   │   ├── layout.tsx          # Profile layout: sets data-profile, loads plan
│   │   ├── page.tsx            # Dashboard (/aries, /jonel)
│   │   ├── log/
│   │   │   └── page.tsx        # Log view (/aries/log)
│   │   ├── progress/
│   │   │   └── page.tsx        # Progress view (/aries/progress)
│   │   └── plan/
│   │       └── page.tsx        # Plan view (/aries/plan)
├── components/
│   ├── ui/
│   │   ├── Card.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── Chip.tsx
│   │   ├── StatCard.tsx
│   │   └── NavBar.tsx          # Bottom navigation
│   ├── dashboard/
│   │   ├── Countdown.tsx
│   │   ├── StatusMessage.tsx
│   │   ├── TodayCard.tsx
│   │   ├── DisciplineSummary.tsx
│   │   ├── WeekGrid.tsx
│   │   ├── MilestoneCard.tsx
│   │   └── ContractCard.tsx
│   ├── log/
│   │   ├── DateNav.tsx
│   │   ├── RunSection.tsx
│   │   ├── SleepSection.tsx
│   │   ├── ReadingSection.tsx
│   │   ├── ScreenSection.tsx
│   │   ├── AccountabilitySection.tsx
│   │   └── NotesSection.tsx
│   ├── progress/
│   │   ├── PatternBreaker.tsx
│   │   ├── WeeklyVolume.tsx
│   │   ├── LongRunChart.tsx
│   │   ├── SecondaryGoals.tsx
│   │   ├── ReadingLog.tsx
│   │   └── Heatmap.tsx
│   └── plan/
│       ├── WeekAccordion.tsx
│       └── DayRow.tsx
├── lib/
│   ├── supabase.ts             # Supabase client + types
│   ├── queries.ts              # Data operations
│   ├── helpers.ts              # Date utils, calculations, computed stats
│   └── constants.ts            # Profiles config, milestones
├── data/
│   ├── plan.ts                 # Training plan data (from PLAN.md)
│   └── copy.ts                 # All written content (from COPY.md)
├── styles/
│   └── globals.css             # CSS variables, font imports, resets
├── public/
│   ├── manifest.json
│   └── icons/
├── docs/                       # Reference docs (not deployed)
│   ├── SPEC.md
│   ├── BRAND.md
│   ├── PLAN.md
│   ├── COPY.md
│   └── ARCHITECTURE.md
├── CLAUDE.md                   # ← In project root, Claude Code reads this
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```
