# CLAUDE.md

## Project: BDAY RUN Training Tracker

Personal accountability app for two users (Aries and Jonel) training to run long distances on their 30th/34th birthdays — April 1, 2026.

## Hard Rules

- Read `docs/SPEC.md` before building any feature
- Read `docs/BRAND.md` before writing any UI code
- Read `docs/ARCHITECTURE.md` before making technical decisions
- Read `docs/PLAN.md` for all training data
- Read `docs/COPY.md` for all written content — never invent motivational copy

## Tech Stack

- **Framework:** Next.js 14 (App Router), TypeScript (strict)
- **Styling:** Tailwind CSS + CSS custom properties (see BRAND.md for palette)
- **Database:** Supabase (Postgres + Row Level Security)
- **Deployment:** Vercel
- **PWA:** next-pwa for installable home screen app

## Two Profiles

| | Aries | Jonel |
|---|---|---|
| Distance | 30km | 34km |
| Birthday | 30th | 34th |
| Brand | "30 km @ 30 yrs" | "34 km @ 34 yrs" |
| Accent | Gold `#C9A84C` | Copper `#C27D52` |
| Contract | "Jonel is watching." | "Aries is watching." |

Both profiles share: dark foundation colours, typography, layout, component structure, semantic colours (sage/crimson/amber/steel/violet). Only the primary accent colour changes per profile.

## Design Constraints

- Mobile-first. Max content width: 448px, centred
- All colours via CSS custom properties (never hardcoded hex in components)
- Typography: Playfair Display (display/brand only), DM Sans (body/UI), JetBrains Mono (data/numbers)
- No emoji in system-generated text
- No exclamation marks in status messages
- No gradients, no box-shadows, no decorative animation
- Elevation via background colour steps only (deep → base → surface → elevated)

## Voice

Stoic. Direct. Honest. Concise.

- Good: "Week 5. Your pattern says quit here. Your data says otherwise."
- Bad: "Amazing job!! You're doing SO great! 🔥🔥🔥"

See `docs/COPY.md` for all written content.

## File Structure

```
/app                → Next.js App Router pages
  /layout.tsx       → Root layout, fonts, global providers
  /page.tsx         → Profile select screen
  /[profile]/       → Profile-specific pages
    /page.tsx       → Dashboard
    /log/page.tsx   → Daily log
    /progress/page.tsx → Progress view
    /plan/page.tsx  → Training plan view
/components         → Reusable UI components
  /ui/              → Primitives (Card, Bar, Chip, StatCard, etc.)
  /dashboard/       → Dashboard-specific components
  /log/             → Log form components
  /progress/        → Progress view components
  /plan/            → Plan view components
/lib
  /supabase.ts      → Supabase client
  /helpers.ts       → Date formatting, calculations
  /constants.ts     → Profiles, milestones, config
/data
  /plan.ts          → Training plan data (generated from PLAN.md)
  /copy.ts          → All written content (generated from COPY.md)
/styles
  /globals.css      → CSS custom properties, font imports, resets
/public
  /manifest.json    → PWA manifest
  /icons/           → PWA icons
```

## Supabase

- Table: `daily_logs` — one row per profile per date
- Row Level Security: filter by `profile_id`
- No auth — two known users, not a public app
- Optimistic updates on save, sync on load
- See `docs/ARCHITECTURE.md` for full schema

## Commands

```bash
npm run dev          # Local development
npm run build        # Production build
npx supabase init    # Init Supabase locally (if needed)
```

## Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```
