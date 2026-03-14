// All written content from COPY.md. Never invent strings in components — import from here.

// ─── Status Messages (templates with {tokens}) ───────────────────────────────
export const statusMessages = {
  dangerZone: (week: number, streak: number) =>
    `Week ${week}. You know what usually happens here. ${streak} days of evidence you're choosing differently.`,
  highCompletion: (pct: number) => `${pct}% of plan completed. The work shows.`,
  onTrack: (pct: number) => `${pct}%. Consistent. Keep logging.`,
  behind: (pct: number) => `${pct}%. Behind schedule. One good day shifts momentum.`,
  noStreak: 'No recent entries. Open the log.',
  default: 'Every logged day is evidence the pattern is breaking.',
  raceDay: (raceKm: number) => `Today. ${raceKm}km. Go.`,
  postRaceLogged: (raceKm: number, age: number) =>
    `${raceKm}km on your ${age}th birthday. The pattern is broken.`,
  postRaceUnlogged: 'Race day has passed. Log your result.',
};

// ─── Pattern Breaker Stages ───────────────────────────────────────────────────
export const patternBreakerStages = [
  'Complete your first full week to begin.',                                           // 0
  (count: number) => `Your pattern breaks at Week 6–7. You're at ${count}.`,          // 1–4
  "You're exactly where you've always quit. Every day now is new ground.",            // 5
  "Pattern broken. Six weeks. You've never done this before.",                        // 6+
];

export function getPatternBreakerMessage(weeks: number): string {
  if (weeks === 0) return patternBreakerStages[0] as string;
  if (weeks >= 1 && weeks <= 4) return (patternBreakerStages[1] as (n: number) => string)(weeks);
  if (weeks === 5) return patternBreakerStages[2] as string;
  return patternBreakerStages[3] as string;
}

// ─── Post-Race Pattern Breaker ────────────────────────────────────────────────
export const postRacePatternBreaker = (raceKm: number) =>
  `Six weeks. ${raceKm} kilometres. The person who started this on February 17 would not recognise you.`;

// ─── Weekly Mottos ────────────────────────────────────────────────────────────
export const weeklyMottos: Record<number, string | ((raceKm: number) => string)> = {
  1: 'Show up. Start the engine.',
  2: 'Already ahead of old you.',
  3: 'The mountain reveals the climber.',
  4: "Doing what you said you couldn't.",
  5: 'This is where you prove it.',
  6: 'The work is done. Trust it.',
  7: (raceKm: number) => `${raceKm}km. ${raceKm === 30 ? '30' : '34'} years. Go.`,
};

export function getWeekMotto(week: number, raceKm: 30 | 34): string {
  const motto = weeklyMottos[week];
  if (!motto) return '';
  if (typeof motto === 'function') return motto(raceKm);
  return motto;
}

// ─── Week Labels ──────────────────────────────────────────────────────────────
export const weekLabels: Record<number, string> = {
  1: 'Foundation',
  2: 'Building',
  3: 'Climbing',
  4: 'Peak',
  5: 'Proof',
  6: 'Taper',
  7: 'Race',
};

// ─── Milestones ───────────────────────────────────────────────────────────────
export const milestoneLabels: Record<number, string> = {
  10: '10km',
  30: 'Marathon of training',
  50: '50km',
  75: '75km',
  100: '100km',
  130: '130km',
  160: 'All planned km',
};

// ─── Toasts ───────────────────────────────────────────────────────────────────
export const toasts = {
  saved: 'Logged.',
  reset: 'Reset.',
  exported: 'Export complete.',
  saveFailed: 'Save failed. Try again.',
};

// ─── Button Text ──────────────────────────────────────────────────────────────
export const buttonText = {
  logNew: 'Log',
  logUpdate: 'Update',
  logToday: 'Log today',
  logged: 'Logged.',
  export: 'Export',
  reset: 'Reset',
  logThisDay: 'Log this day →',
  saving: 'Saving...',
};

// ─── Countdown States ─────────────────────────────────────────────────────────
export const countdownStates = {
  subtitle: (raceKm: number) => `April 1, 2026 — ${raceKm}km`,
  raceDay: (raceKm: number) => `Today. ${raceKm}km. Go.`,
  afterRace: 'April 1, 2026 — Finished.',
  complete: 'COMPLETE',
};

// ─── Contract ─────────────────────────────────────────────────────────────────
export function contractText(partnerName: string, checkIns: number): string {
  return `$300 penalty if you quit. ${partnerName} is watching. ${checkIns} check-in${checkIns !== 1 ? 's' : ''}.`;
}

// ─── Discipline Labels ────────────────────────────────────────────────────────
export const disciplineLabels = {
  sleep: 'Sleep 7+ hrs',
  screen: 'Screen < 2.5 hrs',
  reading: 'Read 15+ min',
  disciplineDays: (count: number) =>
    `${count} day${count !== 1 ? 's' : ''} where all targets hit.`,
};

// ─── Navigation Labels ────────────────────────────────────────────────────────
export const navLabels = {
  home: 'Home',
  log: 'Log',
  progress: 'Progress',
  plan: 'Plan',
};

// ─── Profile Select ───────────────────────────────────────────────────────────
export const profileSelect = {
  tagline: 'Discipline is evidence, not motivation.',
  prompt: "WHO'S TRAINING?",
  footer: 'Each profile tracks independently.',
  ariesSubtitle: '30km — April 1, 2026',
  jonelSubtitle: '34km — April 1, 2026',
};

// ─── Chip Options ─────────────────────────────────────────────────────────────
export const chipOptions = {
  run: ['I ran', 'Rest day'],
  feel: ['Strong', 'Good', 'Okay', 'Tough'],
  sleepQuality: ['Deep', 'Good', 'Light', 'Poor'],
  accountability: ['Checked in', 'Skipped'],
};

// ─── Form Labels & Placeholders ───────────────────────────────────────────────
export const formLabels = {
  distance: 'Distance (km)',
  duration: 'Duration (min)',
  feel: 'Feel',
  hours: 'Hours',
  quality: 'Quality',
  minutes: 'Minutes',
  bookArticle: 'Book / article',
  screenTime: 'Screen Time',
  notes: 'Notes',
  targets: {
    sleep: 'Target: 7+ hrs',
    screen: 'Target: <2.5 hrs',
    reading: 'Replace screen time',
  },
  placeholders: {
    duration: '0',
    sleep: '7.0',
    readingMinutes: '30',
    readingTitle: 'Title',
    screenTime: '2.0',
    notes: 'Wins. Struggles. Observations.',
  },
};

// ─── Section Headers ──────────────────────────────────────────────────────────
export const sectionLabels = {
  daysRemaining: 'DAYS REMAINING',
  today: 'TODAY',
  dailyDiscipline: 'DAILY DISCIPLINE',
  nextMilestone: 'NEXT MILESTONE',
  theContract: 'THE CONTRACT',
  patternBreaker: 'PATTERN BREAKER',
  totalDistance: 'TOTAL DISTANCE',
  weeklyVolume: 'WEEKLY VOLUME',
  longRunBuild: 'LONG RUN BUILD',
  sleep7: 'SLEEP 7+',
  screenTime: 'SCREEN <2.5H',
  reading: 'READING',
  readingLog: 'READING LOG',
  activity: 'ACTIVITY',
  coachingNotes: 'COACHING NOTES',
  planHeader: (name: string) => `${name.toUpperCase()}'S PLAN`,
};

// ─── Reset Confirmation ───────────────────────────────────────────────────────
export const resetConfirmText = 'Reset all data? Cannot be undone.';
