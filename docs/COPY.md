# COPY.md — Written Content

All text the app displays, separated from code. Every status message, label, toast, and motivational line lives here. When implementing, import from `data/copy.ts` — never hardcode strings in components.

---

## 1. Profile Select Screen

**Brand tagline:** "Discipline is evidence, not motivation."

**Prompt label:** "WHO'S TRAINING?"

**Profile cards:**
- Aries: "30km — April 1, 2026"
- Jonel: "34km — April 1, 2026"

**Footer:** "Each profile tracks independently."

---

## 2. Status Messages

Displayed on the dashboard. One message at a time based on priority.

### Priority 1: Danger Zone (currentWeek 5–6)

```
Week {week}. You know what usually happens here. {streak} days of evidence you're choosing differently.
```

### Priority 2: High Completion (≥90%)

```
{pct}% of plan completed. The work shows.
```

### Priority 3: On Track (≥70%)

```
{pct}%. Consistent. Keep logging.
```

### Priority 4: Behind (≥40%)

```
{pct}%. Behind schedule. One good day shifts momentum.
```

### Priority 5: No Streak (streak = 0)

```
No recent entries. Open the log.
```

### Default

```
Every logged day is evidence the pattern is breaking.
```

---

## 3. Pattern Breaker Stages

| Consecutive Weeks | Message |
|---|---|
| 0 | "Complete your first full week to begin." |
| 1–4 | "Your pattern breaks at Week 6–7. You're at {count}." |
| 5 | "You're exactly where you've always quit. Every day now is new ground." |
| 6+ | "Pattern broken. Six weeks. You've never done this before." |

---

## 4. Contract Card

### Aries sees:

```
THE CONTRACT
$300 penalty if you quit. Jonel is watching. {checkIns} check-ins.
```

### Jonel sees:

```
THE CONTRACT
$300 penalty if you quit. Aries is watching. {checkIns} check-ins.
```

---

## 5. Weekly Mottos

| Week | Label | Motto |
|---|---|---|
| 1 | Foundation | "Show up. Start the engine." |
| 2 | Building | "Already ahead of old you." |
| 3 | Climbing | "The mountain reveals the climber." |
| 4 | Peak | "Doing what you said you couldn't." |
| 5 | Proof | "This is where you prove it." |
| 6 | Taper | "The work is done. Trust it." |
| 7 (Aries) | Race | "30km. 30 years. Go." |
| 7 (Jonel) | Race | "34km. 34 years. Go." |

---

## 6. Daily Motivation Messages

Shared between both profiles unless marked (Aries) or (Jonel).

See PLAN.md for the full day-by-day listing. Key voice principles:

- No exclamation marks
- No emoji
- Present tense or imperative
- Short sentences (under 20 words when possible)
- Reference specific data when available (distances, week numbers, streak counts)
- Week 5–6: explicitly acknowledge the quit pattern
- Race day: factual and grounded, not hype

### Profile-Specific Lines

Where motivation differs by profile, it's because of distance or birthday references:

**Long run days:** Reference the specific distance for that profile.

**Race day:**
- Aries: "Happy 30th. 30 kilometres. You trained six weeks. You broke the pattern. Finish it."
- Jonel: "Happy 34th. 34 kilometres. You trained six weeks. You broke the pattern. Finish it."

**Pre-race:**
- Aries: "Tomorrow you turn 30 and run 30km. The voice that said 'you'll quit' was wrong."
- Jonel: "Tomorrow you turn 34 and run 34km. The voice that said 'you'll quit' was wrong."

**Race week motto:**
- Aries: "30km. 30 years. Go."
- Jonel: "34km. 34 years. Go."

---

## 7. Jonel-Specific Voice Additions

For moments where the motivational message can be personalised beyond distance:

**Week 1, rest days:** "Your body is a system. Rest is maintenance, not laziness."

**Week 3, tempo:** "An engineer tests under load. That's what a tempo is."

**Week 4, long run:** "20km. Your body is a machine you're upgrading. This is the stress test."

**Week 5 (danger zone):** "Week 5. The pattern is just data. Override it with discipline."

**Week 5, proof run:** "25km. The field test before deployment. If the system holds here, it holds on race day."

**Week 6, taper:** "Taper isn't weakness. It's strategic recovery. Trust the engineering."

**Race day notes (addition):** "You built the capacity. Now execute the plan."

*Note: These supplement the shared motivation lines. Use them as alternatives or additions where the plan marks Jonel-specific content.*

---

## 8. Labels & Section Headers

All uppercase. All use label styling (9–11px, weight 500, letter-spacing 0.08–0.1em, muted colour).

```
DAYS REMAINING
TODAY
DAILY DISCIPLINE
WEEK {N} — {LABEL}
NEXT MILESTONE
THE CONTRACT
PATTERN BREAKER
TOTAL DISTANCE
WEEKLY VOLUME
LONG RUN BUILD
SLEEP 7+
SCREEN <2.5H
READING
READING LOG
ACTIVITY
COACHING NOTES
{NAME}'S PLAN
```

---

## 9. Form Labels

```
Distance (km)
Duration (min)
Feel
Hours
Quality
Minutes
Book / article
Screen Time
Check-in with {partnerName}
Notes
```

**Targets displayed as helper text:**
```
Target: 7+ hrs
Target: <2.5 hrs
Replace screen time
```

**Chip options:**
- Run: "I ran" / "Rest day"
- Feel: "Strong" / "Good" / "Okay" / "Tough"
- Sleep quality: "Deep" / "Good" / "Light" / "Poor"
- Accountability: "Checked in" / "Skipped"

**Placeholders:**
- Distance: planned km for that day (or "0")
- Duration: "0"
- Sleep hours: "7.0"
- Reading minutes: "30"
- Reading title: "Title"
- Screen time: "2.0"
- Notes: "Wins. Struggles. Observations."

---

## 10. Toasts

| Action | Message |
|---|---|
| Save log | "Logged." |
| Update log | "Logged." |
| Reset data | "Reset." |
| Export data | "Export complete." |
| Save failed | "Save failed. Try again." |

---

## 11. Button Text

| Context | Text |
|---|---|
| Log (new entry) | "Log" |
| Log (existing entry) | "Update" |
| Log today (dashboard) | "Log today" |
| Logged state | "Logged." (with check icon) |
| Export | "Export" |
| Reset | "Reset" |
| Log from plan view | "Log this day →" |
| Saving state | "Saving..." |

---

## 12. Milestone Names

| km | Label |
|---|---|
| 10 | "10km" |
| 30 | "Marathon of training" |
| 50 | "50km" |
| 75 | "75km" |
| 100 | "100km" |
| 130 | "130km" |
| 160 | "All planned km" |

**Below milestone bar:** "{remaining}km to go"

---

## 13. Navigation

| Tab | Label |
|---|---|
| Dashboard | "Home" |
| Log | "Log" |
| Progress | "Progress" |
| Plan | "Plan" |

---

## 14. Countdown States

| State | Display |
|---|---|
| Before race (days > 0) | Number (e.g., "42") |
| Race day (days = 0) | "0" |
| After race | "COMPLETE" |

**Subtitle states:**
- Default: "April 1, 2026 — {raceKm}km"
- Race day: "Today. {raceKm}km. Go."
- After race: "April 1, 2026 — Finished."

---

## 15. Discipline Summary Labels

```
Sleep 7+ hrs — {pct}% — {hit}/{total}
Screen < 2.5 hrs — {pct}% — {hit}/{total}
Read 15+ min — {pct}% — {hit}/{total}
```

**Discipline days line (if > 0):**
```
{count} days where all targets hit.
```
```
{count} day where all targets hit.
```

---

## 16. Progress View Labels

**Timeline bar labels:**
```
Feb 17    Day {n}/{total}    Apr 1
```

**Week volume format:**
```
W{n}    [bar]    {actual}/{planned}
```

**Heatmap day headers:**
```
M  T  W  T  F  S  S
```

---

## 17. Post-Race Messages

For after April 1, 2026. These are not yet triggered but should be implemented:

**Dashboard status (after race, if race distance logged):**
```
{raceKm}km on your {age}th birthday. The pattern is broken.
```

**Dashboard status (after race, if race NOT logged):**
```
Race day has passed. Log your result.
```

**Pattern breaker (6+ weeks, after race):**
```
Six weeks. {raceKm} kilometres. The person who started this on February 17 would not recognise you.
```

---

## 18. Empty States

**Dashboard, no logs yet:**
- Stats all show "0" or "—"
- Discipline summary shows 0% on all bars
- Status message: default ("Every logged day is evidence the pattern is breaking.")
- Today's card shows with "Log today" CTA

**Progress, no logs:**
- Pattern breaker: 0 consecutive weeks, "Complete your first full week to begin."
- Total distance: 0.0 / {planned}km
- All charts empty but visible (shows the full structure waiting to be filled)

**Reading log, no entries:**
- Section hidden entirely (don't show an empty list)

---

## 19. Error & Confirmation

**Reset confirmation:**
```
Reset all data? Cannot be undone.
```

**Confirm buttons:** Browser native `confirm()` dialog.

---

## Voice Principles Summary

1. State facts. Don't hedge.
2. One sentence when possible. Two max.
3. No exclamation marks in system messages.
4. No emoji anywhere in system text.
5. Use names ("Jonel", "Aries") not roles ("your partner").
6. Reference specific numbers (distances, weeks, streaks) over vague encouragement.
7. Acknowledge difficulty. Don't pretend it's easy.
8. Celebrate with facts, not adjectives. "23km on tired legs" not "Amazing run!"
