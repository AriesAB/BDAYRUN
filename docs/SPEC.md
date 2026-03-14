# SPEC.md — Product Requirements

## Overview

**BDAY RUN** is a personal training tracker for two users (Aries and Jonel) preparing to run long distances on their birthdays — April 1, 2026.

| | Aries | Jonel |
|---|---|---|
| Race distance | 30km | 34km |
| Birthday | 30th | 34th |
| Training period | Feb 17 – Apr 1, 2026 (44 days) |
| Financial penalty | $300 if quit before April 1 |

Both users share a documented 6–7 week failure pattern. This app exists to break that pattern through daily logging, honest data, and mutual accountability.

---

## 1. Profile Select Screen

**Route:** `/`

**Purpose:** First screen. Choose who's training.

**Layout:**
- Centred on screen, max-width 360px
- Brand mark: "BDAY" in large display font, accent colour + "RUN" subtitle in muted text
- Horizontal rule (64px wide, accent-dark colour)
- Brand tagline: "Discipline is evidence, not motivation." in italic muted text
- Label: "WHO'S TRAINING?" in uppercase muted
- Two profile cards stacked vertically

**Profile cards:**
- Left: Name (bold, primary text), subtitle ("[X]km — April 1, 2026" in muted)
- Right: Arrow icon
- Surface background, subtle border, 16px radius
- 12px gap between cards

**Behaviour:**
- Tap a profile → navigate to `/aries` or `/jonel`
- Store last selected profile in localStorage for convenience (not Supabase — this is device-level)
- On return visit: if localStorage has a profile, skip to their dashboard automatically
- Bottom text: "Each profile tracks independently."

**No auth.** Two known users, not a public app.

---

## 2. Dashboard

**Route:** `/[profile]` (e.g., `/aries`, `/jonel`)

**Purpose:** Daily home screen. See countdown, today's task, key stats, discipline metrics.

### 2.1 Header (sticky, all views)

- Sticky top, backdrop blur, semi-transparent deep background
- Left: Brand mark — display font number (30 or 34 depending on profile) in accent colour + "km @ / 30 yrs" or "km @ / 34 yrs" in muted text
- If in danger zone (week 5–6): small crimson dot (6px circle) next to brand mark
- Right: Profile switch button — pill shape, surface background, icon + name, tap to return to profile select

### 2.2 Countdown (hero section)

- Label: "DAYS REMAINING" in uppercase muted
- Number: days until April 1, in display font, 80px, weight 900, accent colour
- Subtitle: "April 1, 2026 — [X]km" in secondary text
- Progress bar: thin (4px), accent-mid colour, showing days elapsed / total days
- Below bar: "Feb 17" (left), "Day X/44" in mono (centre), "Apr 1" (right)
- If race day: number shows "0" and subtitle changes to "Today. [X]km. Go."
- If after race day: show "COMPLETE" instead of number, accent colour

### 2.3 Status Message

- Full-width card with left border (3px) and tinted background
- Colour and message based on completion percentage:

| Condition | Colour | Example message |
|---|---|---|
| In danger zone (week 5–6) | Crimson | "Week 5. You know what usually happens here. [streak] days of evidence you're choosing differently." |
| ≥90% of plan | Sage | "92% of plan completed. The work shows." |
| ≥70% | Gold/Accent | "78%. Consistent. Keep logging." |
| ≥40% | Amber | "54%. Behind schedule. One good day shifts momentum." |
| Streak = 0 | Amber | "No recent entries. Open the log." |
| Default | Gold/Accent | "Every logged day is evidence the pattern is breaking." |

### 2.4 Stats Grid (2×2)

Four stat cards in a 2-column grid:

| Card | Value | Subtitle |
|---|---|---|
| TOTAL KM | total distance (mono, accent) | "of [planned]km planned" |
| STREAK | consecutive logged days (mono, accent-mid) | "days logged" / "day logged" |
| LONGEST RUN | longest single run distance (mono, sage) | "km single run" |
| READING | total reading time (mono, violet) | "[X] days read" |

Each card: compact padding (16px), surface background, subtle border.

### 2.5 Today's Plan Card

- Visible only if today falls within the training period (Feb 17 – Apr 1)
- Label: "TODAY" uppercase muted
- Workout name: bold, 18px, primary text
- Pace: mono, 12px, accent-mid (if applicable)
- Distance: display font, 32px, accent colour (right-aligned, if > 0km)
- Motivational quote: italic, secondary text, with left border in accent-dark
- Coaching notes: small muted text below motivation
- CTA: If not logged → full-width accent button "Log today". If logged → sage check mark + "Logged."

### 2.6 Discipline Summary Card

- Label: "DAILY DISCIPLINE" uppercase muted
- Three rows, each with:
  - Icon (colour-coded: Moon/steel for sleep, Smartphone/amber for screen, BookOpen/violet for reading)
  - Label ("Sleep 7+ hrs", "Screen < 2.5 hrs", "Read 15+ min")
  - Progress bar (4px height, semantic colour)
  - Percentage (mono, semantic colour)
  - Ratio (mono, muted, e.g., "5/8")
- Below: if any "discipline days" (days where ALL targets were hit): "[X] days where all targets hit." with accent-mid number

### 2.7 Current Week Card

- Label: "WEEK [N] — [LABEL]" uppercase muted
- Progress: "[actual]km / [planned]km" in mono
- Motto: italic, muted, in quotes
- Progress bar: accent colour
- 7-column day grid:
  - Each cell: day abbreviation + planned km
  - Background colour by state:
    - Hit target (ran ≥ planned, or rest day logged): sage-dark
    - Logged but under target: amber-dark
    - Past and not logged: crimson-dark
    - Future: elevated
  - Today's cell: accent-mid border
  - Tap any cell → navigate to log view for that date

### 2.8 Milestone Card

- Label: "NEXT MILESTONE" uppercase muted
- Milestone name in mono, accent colour (right-aligned)
- Progress bar: accent-mid
- Distance remaining: "[X]km to go" in mono muted

Milestones: 10km, 30km ("Marathon of training"), 50km, 75km, 100km, 130km, 160km ("All planned km")

### 2.9 Contract Card

- Crimson left border, crimson-dark background
- Label: "THE CONTRACT" in crimson uppercase
- Body: "$300 penalty if you quit. [Partner name] is watching. [X] check-ins."
- "$300 penalty" in crimson bold
- Partner name: "Jonel" for Aries, "Aries" for Jonel
- Check-in count in sage if > 0

---

## 3. Log View

**Route:** `/[profile]/log` (or navigate via tab, passing date as query param)

**Purpose:** Daily entry form. Must take <2 minutes to complete.

### 3.1 Date Navigation

- Left/right arrow buttons to shift date
- Centre: date in display font (e.g., "Feb 19"), day of week below, "— Today" suffix if current date
- If date has a planned workout: workout name + distance in mono accent-mid below date

### 3.2 Motivation Quote

- If the selected date has a planned workout with motivation text
- Surface background, accent-dark left border
- Italic, secondary text

### 3.3 Running Section

- Icon: Activity in accent colour
- Header: "Running" bold
- Binary choice chips: "I ran" (sage when active) / "Rest day" (crimson when active)
- If "I ran" selected, expand:
  - Distance (km): number input, mono font, placeholder = planned km
  - Duration (min): number input, mono font
  - Feel: chip group — Strong, Good, Okay, Tough

### 3.4 Sleep Section

- Icon: Moon in steel colour
- Header: "Sleep" bold, right side: "Target: 7+ hrs" muted
- Hours: number input (step 0.25), mono font, placeholder "7.0"
- Quality: chip group — Deep, Good, Light, Poor (steel colour when active)

### 3.5 Reading Section

- Icon: BookOpen in violet colour
- Header: "Reading" bold, right side: "Replace screen time" muted
- Minutes: number input (step 5), mono font, placeholder "30"
- Book / article: text input, placeholder "Title"

### 3.6 Screen Time Section

- Icon: Smartphone in amber colour
- Header: "Screen Time" bold, right side: "Target: <2.5 hrs" muted
- Hours: number input (step 0.25), mono font, placeholder "2.0"

### 3.7 Accountability Section

- Icon: Users in secondary text colour
- Header: "Check-in with [Partner Name]" bold
- Binary chips: "Checked in" (sage) / "Skipped" (crimson)

### 3.8 Notes Section

- Icon: Heart in muted colour
- Header: "Notes" bold
- Textarea, 3 rows, placeholder: "Wins. Struggles. Observations."

### 3.9 Coaching Notes

- Only visible if the selected date has coaching notes in the plan
- Elevated background, subtle border
- Label: "COACHING NOTES" uppercase muted
- Notes text in small muted font, generous line height

### 3.10 Save Button

- Full-width accent button at bottom
- Text: "Log" (new entry) or "Update" (existing entry)
- Disabled state with reduced opacity while saving
- On save: optimistic update to local state, then upsert to Supabase
- Toast on success: "Logged." (sage background, sage border)

### 3.11 Pre-fill Behaviour

- When navigating to a date that already has a log entry, pre-fill all form fields
- When changing date, reset form if no existing entry, pre-fill if entry exists

---

## 4. Progress View

**Route:** `/[profile]/progress`

**Purpose:** Full picture of training progress, pattern breaking, and secondary goals.

### 4.1 Pattern Breaker (hero)

- Most important card on this view
- Left border colour: sage (6+ weeks), crimson (5 weeks), amber (3–4 weeks), default border (0–2 weeks)
- Label: "PATTERN BREAKER" uppercase muted
- Number: consecutive weeks completed, display font 48px, weight 900, primary text
- "consecutive weeks" in regular text beside it
- Message by stage:
  - 0: "Complete your first full week to begin."
  - 1–4: "Your pattern breaks at Week 6–7. You're at [X]."
  - 5: "You're exactly where you've always quit. Every day now is new ground."
  - 6+: "Pattern broken. Six weeks. You've never done this before."
- 6-segment bar (one per training week): sage = completed (4+ logged days), amber-dark = partial, border-subtle = empty
- Week labels below: W1 W2 W3 W4 W5 W6

### 4.2 Total Distance

- Label: "TOTAL DISTANCE" uppercase muted
- Large mono number (36px, accent) + "/ [planned]km"
- Progress bar: accent
- Percentage: mono, muted, right-aligned

### 4.3 Weekly Volume Chart

- Label: "WEEKLY VOLUME" uppercase muted
- 6 rows (one per training week), each showing:
  - Week label: "W1" – "W6" in mono muted
  - Horizontal bar: planned distance (accent-dark, behind) + actual distance (accent, foreground)
  - Numbers: actual (accent) / planned (muted)

### 4.4 Long Run Build Chart

- Label: "LONG RUN BUILD" uppercase muted
- Vertical bar chart, one bar per long run + race day
- Each bar:
  - Planned height proportional to race distance
  - Actual filled portion proportional to logged distance
  - Actual km value above bar if completed
  - Date label below (or "RACE" for race day in accent bold)

### 4.5 Secondary Goals Grid (3 columns)

| Card | Value | Subtitle |
|---|---|---|
| SLEEP 7+ | percentage (steel) | "X/Y" hit/total |
| SCREEN <2.5H | percentage (amber) | "X/Y" |
| READING | total time (violet) | "X days" |

### 4.6 Reading Log

- Only visible if any reading entries exist
- Label: "READING LOG" uppercase muted
- List of books/articles sorted by most time spent
- Each row: title (secondary text, truncated) + time (mono, violet)
- Time format: "Xh Ym" or "Xm"

### 4.7 Activity Heatmap

- Label: "ACTIVITY" uppercase muted
- 7-column grid (M T W T F S S)
- One cell per date from Feb 17 to Apr 1
- Cell colour by km:
  - 15+ km: sage
  - 5+ km: sage-dark
  - >0 km: very dark green
  - Logged (no run): elevated
  - Not logged: surface
  - Race day: accent background, dark text, bold
- Today: accent-mid border
- Each cell shows date number

### 4.8 Export & Reset

- Two buttons side by side
- Export (secondary): downloads JSON file named "[profile]-bday-run.json"
- Reset (danger): crimson-dark background, crimson text. Requires `confirm()` dialog. Deletes all Supabase rows for profile.

---

## 5. Plan View

**Route:** `/[profile]/plan`

**Purpose:** See the full 7-week training plan with completion status.

### 5.1 Header

- Profile name + "'S PLAN" uppercase muted
- "Feb 17 → Apr 1 · [X]km" in muted text

### 5.2 Week Accordions

One card per week (7 total), each containing:

**Week header:**
- Left: "Wk [N] — [Label]" bold + "NOW" pill (if current week) + AlertTriangle icon (if danger week)
- Motto in italic muted below
- Right: planned km (mono, accent) + actual km below (mono, muted)
- Current week: elevated background, accent-mid border

**Day rows (7 per week):**
- Status circle (22px): Check (sage-dark) if hit target, X (crimson-dark) if past and missed, day initial (elevated) if future
- Workout name: bold for long runs and race day, regular for others
- "today" tag in accent if current date
- Pace in mono muted below workout name
- Planned km (mono, muted)
- Actual km (mono, sage) if logged
- Chevron right (rotates down when expanded)

**Expanded day (tap to toggle):**
- Deep background
- Motivation quote: italic, secondary text, accent-dark left border
- Coaching notes: small muted text
- "Log this day →" link in accent

---

## 6. Bottom Navigation

- Fixed to bottom of viewport, all views
- Backdrop blur, semi-transparent deep background, top border
- Max-width 448px centred
- 4 tabs:
  - Home (Target icon) → dashboard
  - Log (Zap icon) → log view (resets to today)
  - Progress (TrendingUp icon) → progress view
  - Plan (Calendar icon) → plan view
- Active tab: accent colour. Inactive: muted text.
- Label below icon: 10px, weight 500

---

## 7. Toast Notifications

- Fixed position, top 64px, centred horizontally
- Sage-dark background, sage border, sage text
- Content: short phrase ("Logged.", "Reset.", "Saved.", "Export complete.")
- Auto-dismiss after 2500ms
- z-index above everything

---

## 8. Edge Cases & States

### First-time user (no logs)
- Dashboard: countdown shows, stats all show 0/—, today's card shows with "Log today" button, discipline summary shows all 0%, week grid shows all future/empty states
- Progress: pattern breaker at 0, all charts empty
- Plan: all days show future state

### Race day (April 1, 2026)
- Countdown: "0" 
- Status message: special race day message (from COPY.md)
- Today's plan: shows race workout with full motivation

### After race day (April 2+)
- Countdown: shows "COMPLETE" instead of number
- Status message: post-race message (check COPY.md)
- All other views still functional for reviewing data

### No internet
- App shell loads from PWA cache
- Log saves fail silently — store in localStorage as queue
- Sync queue on next successful connection
- No error toast (user shouldn't worry about sync during a run)

### Both users viewing simultaneously
- No conflicts — separate profile_id rows. Supabase handles concurrent writes fine for different rows.

### Data reset
- `confirm()` dialog: "Reset all data? Cannot be undone."
- Deletes all Supabase rows for that profile
- Clears local state
- Toast: "Reset."

---

## 9. Computed Values

These are calculated from log data and used across views:

| Stat | Calculation |
|---|---|
| totalKm | Sum of all run_distance |
| streak | Consecutive days with any log entry, counting back from today |
| plannedKm | Sum of planned km for all days up to and including today |
| completionPct | totalKm / plannedKm × 100 |
| longest | Max run_distance across all entries |
| weekActual | Array of actual km per week (6 training weeks) |
| consecutiveWeeks | Count of training weeks (1–6) where ≥4 days have log entries, counting from week 1 with no gaps |
| sleepHitRate | Days with sleep ≥ 7hrs / days with sleep data |
| screenHitRate | Days with screen ≤ 2.5hrs / days with screen data |
| readingTotal | Sum of all reading_minutes |
| readingDays | Count of days with reading_minutes > 0 |
| checkIns | Count of days with check_in = true |
| disciplineDays | Days where ALL tracked secondary goals hit targets (sleep 7+, screen <2.5, reading 15+) |
| inDangerZone | currentWeek ≥ 5 && currentWeek ≤ 6 |
| currentWeek | Week number (1–7) based on today's date relative to plan |

---

## 10. Responsive & Accessibility

- **Max width:** 448px content column, centred
- **Min touch target:** 44px for all interactive elements
- **Focus states:** accent border on focused inputs
- **Contrast:** all text meets WCAG AA (4.5:1 body, 3:1 large text)
- **No information by colour alone:** always paired with text/icons
- **Semantic HTML:** use button for actions, link for navigation
- **Screen reader:** labels on all form inputs, aria-label on icon-only buttons
