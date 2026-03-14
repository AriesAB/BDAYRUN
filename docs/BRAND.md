# BDAY RUN — Brand Guidelines

**Version:** 2.0  
**Last updated:** February 2026  
**Purpose:** Design system and brand identity for the BDAY RUN training tracker

---

## 1. Brand Philosophy

### Brand Essence

BDAY RUN is not a fitness app. It is a personal accountability system built for two people breaking a documented 6–7 week failure pattern by running long distances on their birthdays — April 1, 2026.

The product believes that **discipline is evidence, not motivation.** Every logged day is proof. Every skipped day is data. The interface exists to surface truth — not to cheerlead, not to comfort, not to entertain.

### Two Users, One Mission

| | Aries | Jonel |
|---|---|---|
| Birthday | 30th | 34th |
| Distance | 30km | 34km |
| Brand | "30 km @ 30 yrs" | "34 km @ 34 yrs" |
| Accent | Gold — the Stoic's coin | Copper — the Engineer's conductor |
| Voice | Philosophical, introspective | Systematic, capacity-building |

Both profiles share the same app, the same dark foundation, the same design system. The accent colour is the primary differentiator — when Aries opens the app, it feels like his space. When Jonel opens it, it feels like his.

### Brand Personality

If BDAY RUN were a person, it would be a Stoic training partner: someone who has read Marcus Aurelius, shows up at 5 AM regardless of weather, speaks in short sentences, and says "good" when you finish a hard run instead of "amazing." Honest. Calm. Direct. Present.

Not a drill sergeant. Not a therapist. A mirror.

### Emotional Target

| Feeling | Description |
|---|---|
| **Gravity** | This matters. The countdown is real. The stakes are real. |
| **Clarity** | No noise. Every element earns its place. Data is honest. |
| **Quiet confidence** | Not hype. The confidence of someone who has put in the work. |
| **Personal ownership** | This is *yours.* Not a template. Not generic. Yours. |

### Core Values → Design Principles

| Stoic Principle | Value | Design Principle |
|---|---|---|
| **Virtue Ethics** | Restraint | Minimal palette, no decoration without function, typography carries the design |
| **Memento Mori** | Urgency | Countdown is dominant. Time is always visible. Deadlines feel weighty. |
| **Premeditatio Malorum** | Honesty | Missed days are visible. Warning states are prominent. Data isn't hidden. |
| **Focus on Process** | Consistency | Daily logging is the hero action. Streaks matter more than totals. |
| **Amor Fati** | Acceptance | No sugar-coating. Acknowledge difficulty. Earned celebrations only. |

---

## 2. Visual Identity

### 2.1 Colour Palette

The palette is intentionally narrow. Most of the interface is greyscale. Colour is used sparingly — when something appears in colour, it carries weight because nothing else competes with it.

#### Foundation (shared by both profiles)

| Name | Hex | RGB | CSS Variable | Usage |
|---|---|---|---|---|
| Deep | `#08090C` | 8, 9, 12 | `--c-deep` | Page background, deepest layer |
| Base | `#0F1117` | 15, 17, 23 | `--c-base` | Input backgrounds, inset areas |
| Surface | `#171A22` | 23, 26, 34 | `--c-surface` | Cards, containers, elevated content |
| Elevated | `#1E2129` | 30, 33, 41 | `--c-elevated` | Hover states, active backgrounds |
| Border Subtle | `#252830` | 37, 40, 48 | `--c-border-s` | Card borders, dividers |
| Border | `#2F333D` | 47, 51, 61 | `--c-border` | Stronger dividers, focused inputs |

#### Text (shared by both profiles)

| Name | Hex | RGB | CSS Variable | Usage |
|---|---|---|---|---|
| Primary | `#E8E3DA` | 232, 227, 218 | `--c-text-1` | Headings, key information |
| Secondary | `#8A857D` | 138, 133, 125 | `--c-text-2` | Body copy, descriptions |
| Muted | `#5C5850` | 92, 88, 80 | `--c-text-3` | Labels, metadata, disabled |

#### Accent: Aries — Gold

| Name | Hex | RGB | CSS Variable | Usage |
|---|---|---|---|---|
| Gold | `#C9A84C` | 201, 168, 76 | `--c-accent` | Primary accent. Brand mark. CTA buttons. Progress. |
| Gold Mid | `#9E8440` | 158, 132, 64 | `--c-accent-m` | Borders. Subdued emphasis. |
| Gold Dark | `#6B5A2E` | 107, 90, 46 | `--c-accent-d` | Background tints. Quote borders. |

**Rationale:** Gold represents something earned — discipline, not motivation. It recalls Roman coins, not neon signs. For Aries the philosopher, gold is the colour of Stoic wisdom.

#### Accent: Jonel — Copper

| Name | Hex | RGB | CSS Variable | Usage |
|---|---|---|---|---|
| Copper | `#C27D52` | 194, 125, 82 | `--c-accent` | Primary accent. Brand mark. CTA buttons. Progress. |
| Copper Mid | `#9A6442` | 154, 100, 66 | `--c-accent-m` | Borders. Subdued emphasis. |
| Copper Dark | `#4D3221` | 77, 50, 33 | `--c-accent-d` | Background tints. Quote borders. |

**Rationale:** Copper is *the* electrical conductor — fitting for an Electrical Engineer in Training. It's warm like gold but red-shifted, industrial, grounded. On dark backgrounds it reads as earned and solid. Distinct from gold at a glance, but part of the same warm family.

#### How Profile Theming Works

Components never reference gold or copper directly. They use `var(--c-accent)`, `var(--c-accent-m)`, `var(--c-accent-d)`. A `data-profile` attribute on a wrapper element triggers the correct palette:

```css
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

**Rule:** Every instance of `gold` in the original design is now `accent`. This single abstraction handles all profile theming.

#### Semantic Colours (shared by both profiles)

| Name | Hex | Dark Variant | CSS Variables | Usage |
|---|---|---|---|---|
| Sage | `#5A8F6B` | `#2A3E30` | `--c-sage`, `--c-sage-d` | Success, completion, positive |
| Amber | `#C4842E` | `#3D2E15` | `--c-amber`, `--c-amber-d` | Warning, behind schedule |
| Crimson | `#A83B3B` | `#3A1A1A` | `--c-crimson`, `--c-crimson-d` | Danger, missed, $300 contract |
| Steel | `#5A809B` | — | `--c-steel` | Sleep data |
| Violet | `#7B6B9E` | `#2A2438` | `--c-violet`, `--c-violet-d` | Reading data |

#### Colour Usage Rules

1. **No colour without meaning.** Every coloured element maps to a semantic purpose.
2. **Accent is singular.** One warm accent per profile. No secondary accents.
3. **Semantic colours stay in their lanes.** Sage = success. Steel = sleep. Violet = reading. Amber = screen time / warnings. Crimson = danger / penalty.
4. **Dark variants for backgrounds.** Never place semantic colours as solid fills at full saturation.
5. **Contrast minimum.** Primary text on Deep: 11.8:1. Secondary: 4.5:1. All pass WCAG AA.

### 2.2 Typography

#### Font Stack

| Role | Family | Source | Fallback |
|---|---|---|---|
| Display / Brand | Playfair Display | Google Fonts CDN | Georgia, serif |
| Body / UI | DM Sans | Google Fonts CDN | system-ui, sans-serif |
| Data / Numbers | JetBrains Mono | Google Fonts CDN | monospace |

**CSS / Tailwind mapping:**
- `font-display` → Playfair Display
- `font-body` → DM Sans (default)
- `font-mono` → JetBrains Mono

**Rationale:**
- **Playfair Display** has authority and gravitas. Makes countdown and brand mark feel carved, not displayed. Display purposes only — never body text.
- **DM Sans** is geometric and warm but neutral. Professional, readable at small sizes, does heavy lifting invisibly.
- **JetBrains Mono** brings precision. When you see monospace, you know it's a measurement. Separates opinion from fact.

#### Type Scale

| Element | Font | Size | Weight | Tracking | Use |
|---|---|---|---|---|---|
| Brand mark | Playfair | 22px | 900 | — | Header |
| Countdown | Playfair | 80px | 900 | -0.02em | Dashboard hero |
| Hero value | Playfair | 48px | 900 | — | Pattern breaker count |
| Stat value | Playfair/Mono | 24–36px | 700 | — | Stat cards |
| Card heading | DM Sans | 13–18px | 700 | — | Section titles |
| Body | DM Sans | 13px | 400 | — | Descriptions |
| Labels | DM Sans | 9–11px | 500 | 0.08–0.1em | Uppercase labels |
| Motivation | DM Sans | 13px | 400i | — | Italic, with left border |
| Data value | JetBrains Mono | 12–36px | 700 | — | Numbers |
| Data label | JetBrains Mono | 10–12px | 400 | — | Secondary numbers |
| Input | JetBrains Mono | 14px | 400 | — | Numeric inputs |

#### Typography Rules

1. **Playfair is reserved** for: brand mark number, countdown number, hero stat values. Never body text.
2. **JetBrains Mono signals data.** Distances, times, percentages. If it's a measurement, it's monospace.
3. **Labels are always uppercase.** 9–11px, weight 500, letter-spacing 0.08–0.1em, colour `--c-text-3`.
4. **Motivational text is always italic.** DM Sans 400 italic, `--c-text-2`, with `--c-accent-d` left border.
5. **No bold for emphasis in body text.** Use colour or a different type role.

### 2.3 Layout

#### Spacing (8px grid)

| Token | Value | Usage |
|---|---|---|
| 4px | xs | Tight gaps (icon-text, chip groups) |
| 8px | sm | Component internal padding |
| 12px | md | Grid gaps, form spacing |
| 16px | lg | Compact card padding |
| 20px | xl | Content horizontal padding |
| 24px | 2xl | Card padding, section gaps |
| 32px | 3xl | Major section separation |
| 48px | 4xl | Hero section padding |

#### Rules

- Max width: 448px. Content never exceeds this.
- Horizontal padding: 20px always.
- Section gap: 24px vertical.
- Card padding: 24px (standard), 16px (compact).
- Card border-radius: 16px.
- No full-bleed colour blocks.

#### Information Hierarchy

1. Countdown → 2. Status message → 3. Stats → 4. Today's plan → 5. Discipline → 6. Week → 7. Milestone → 8. Contract

---

## 3. UI Components

### Cards

```css
background: var(--c-surface);
border: 1px solid var(--c-border-s);
border-radius: 16px;
padding: 24px; /* or 16px compact */
```

Variants: Default, Compact (16px padding), Alert (3px semantic left border).

No shadows. No gradients. Elevation through background steps.

### Buttons

**Primary:** `background: var(--c-accent); color: var(--c-base); font-weight: 700; border-radius: 12px; padding: 14px;`  
**Secondary:** `background: var(--c-surface); border: 1px solid var(--c-border-s); color: var(--c-text-2);`  
**Danger:** `background: var(--c-crimson-d); color: var(--c-crimson);`  
**Chip:** Pill-shaped toggles. Active: semantic colour fill. Inactive: transparent, subtle border.

### Progress Bars

Track: `var(--c-border-s)`, 4–8px height, full-round radius.  
Fill: semantic or accent colour, `transition: width 0.5s ease-out`.

### Form Inputs

`background: var(--c-base); border: 1px solid var(--c-border-s); border-radius: 12px; padding: 12px 14px;`  
Focus: `border-color: var(--c-accent-m)`  
Numeric inputs: JetBrains Mono. Text inputs: DM Sans.

### Icons (Lucide React)

Navigation: 18px. Card headers: 15px. Inline: 12–14px.  
Colour matches semantic context. Never decorative.

---

## 4. Voice & Tone

### Principles

| Principle | Description |
|---|---|
| **Concise** | Fewer words. Then cut more. |
| **Direct** | State facts. No hedging. |
| **Honest** | Show missed days. Don't hide failure. |
| **Earned** | Celebrations only after real achievement. |
| **Personal** | Use names: "Jonel", "Aries" — never "your partner" or "the user". |

### Good vs Bad

- Good: "Week 5. Your pattern says quit here. Your data says otherwise."
- Bad: "Amazing job!! You're doing SO great! 🔥🔥🔥"
- Good: "14km on a Saturday. Most people were still asleep."
- Bad: "Keep it up, champ! You've got this!"
- Good: "Logged."
- Bad: "Great work logging your day! 💪"

### Emoji Policy

Never in system-generated text. Never in labels, toasts, status messages, or motivational copy.

---

## 5. Brand Expressions

### The Brand Marks

**Aries:** "30" in Playfair 22px 900 accent + "km @ / 30 yrs" in DM Sans 10px muted  
**Jonel:** "34" in Playfair 22px 900 accent + "km @ / 34 yrs" in DM Sans 10px muted

The number changes, the structure is identical. Always in the sticky header.

### Countdown

Playfair 80px 900 accent. Centred. No container. Just the number on the void.  
Subtitle: "April 1, 2026 — [X]km"

### Danger Zone (Weeks 5–6)

Subtle atmospheric shift:
- Small crimson dot in header
- Status message switches to crimson
- Pattern breaker gets crimson border at week 5
- Plan view shows AlertTriangle icons

### The Contract

Always visible on dashboard. Crimson treatment.
- Aries sees: "$300 penalty if you quit. Jonel is watching."
- Jonel sees: "$300 penalty if you quit. Aries is watching."

### The Pattern Breaker

Psychological centrepiece. Consecutive weeks in Playfair 48px 900. Same visual weight as countdown — because it IS the same importance.

### Personal Touches

| Element | Aries | Jonel |
|---|---|---|
| Accent | Gold (#C9A84C) | Copper (#C27D52) |
| Brand mark | "30 km @ 30 yrs" | "34 km @ 34 yrs" |
| Contract partner | "Jonel is watching." | "Aries is watching." |
| Localisation | Kilometres, Celsius, Canadian dates | Same |

---

## 6. Design System Specs

### Border Radius

Cards: 16px. Buttons/inputs: 12px. Chips/pills: 9999px. Progress bars: 9999px. Heatmap cells: 4px. Circles: 50%.

### Elevation (no shadows)

Deep (`--c-deep`) → Base (`--c-base`) → Surface (`--c-surface`) → Elevated (`--c-elevated`)

### Animation

| Property | Duration | Easing |
|---|---|---|
| Colour/opacity | 150ms | ease |
| Progress bar width | 500ms | ease-out |
| Chart bar height | 400ms | ease-out |
| Chevron rotation | 150ms | ease |

No entrance animations. No bouncing. No pulsing. Only functional transitions.

### Accessibility

- WCAG AA contrast on all text
- 44px minimum touch targets
- Visible focus states (accent border)
- No colour-only information
- Labels on all form inputs

---

## 7. Implementation

### CSS Custom Properties (globals.css)

```css
:root {
  --c-deep: #08090C;
  --c-base: #0F1117;
  --c-surface: #171A22;
  --c-elevated: #1E2129;
  --c-border-s: #252830;
  --c-border: #2F333D;
  --c-text-1: #E8E3DA;
  --c-text-2: #8A857D;
  --c-text-3: #5C5850;
  --c-accent: #C9A84C;
  --c-accent-m: #9E8440;
  --c-accent-d: #6B5A2E;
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

### Do's

- Use `var(--c-accent)` for all accent references — never hardcode gold or copper
- Let dark backgrounds breathe with generous padding
- Show missed days in crimson — honesty is the brand
- Monospace for every measurement
- Italic + left border for motivational text

### Don'ts

- Gradients, shadows, decorative backgrounds
- Emoji in system text
- Exclamation marks in status messages
- "Positive-only" views hiding failure data
- Multiple accent colours per profile
- Animation for aesthetics

---

*This document is the source of truth for all visual and voice decisions. When in doubt: discipline is evidence, not motivation.*
