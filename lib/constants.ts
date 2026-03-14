export const PROFILES = {
  aries: { name: 'Aries', raceKm: 30 as const, partnerName: 'Jonel', age: 30 },
  jonel: { name: 'Jonel', raceKm: 34 as const, partnerName: 'Aries', age: 34 },
} as const;

export type ProfileId = keyof typeof PROFILES;

// Use UTC dates with time set to noon to avoid timezone day-shift issues
export const RACE_DATE_STR = '2026-04-01';
export const START_DATE_STR = '2026-02-17';

export const TOTAL_DAYS = 44; // Feb 17 → Apr 1 inclusive

export const MILESTONES = [
  { km: 10, label: '10km' },
  { km: 30, label: 'Marathon of training' },
  { km: 50, label: '50km' },
  { km: 75, label: '75km' },
  { km: 100, label: '100km' },
  { km: 130, label: '130km' },
  { km: 160, label: 'All planned km' },
];

export const WEEK_LABELS = [
  'Foundation',
  'Building',
  'Climbing',
  'Peak',
  'Proof',
  'Taper',
  'Race',
];

export const DANGER_WEEKS = [5, 6];
