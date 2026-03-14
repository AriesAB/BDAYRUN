import { Card } from '@/components/ui/Card';
import { statusMessages } from '@/data/copy';
import { currentWeekNum, daysUntilRace } from '@/lib/helpers';
import { RACE_DATE_STR } from '@/lib/constants';
import { DailyLog } from '@/lib/supabase';

interface StatusMessageProps {
  logs: DailyLog[];
  completionPct: number;
  streak: number;
  raceKm: 30 | 34;
  age: number;
}

export function StatusMessage({ logs, completionPct, streak, raceKm, age }: StatusMessageProps) {
  const today = new Date().toISOString().split('T')[0];
  const weekNum = currentWeekNum(today);
  const daysLeft = daysUntilRace(today);
  const isAfterRace = daysLeft < 0;
  const isRaceDay = daysLeft === 0;

  let message: string;
  let alertColor: 'crimson' | 'sage' | 'amber' | 'accent' = 'accent';

  if (isAfterRace) {
    // Check if race was logged
    const raceLogged = logs.some(l => l.date === RACE_DATE_STR && (l.run_distance ?? 0) > 0);
    if (raceLogged) {
      message = statusMessages.postRaceLogged(raceKm, age);
      alertColor = 'sage';
    } else {
      message = statusMessages.postRaceUnlogged;
      alertColor = 'amber';
    }
  } else if (isRaceDay) {
    message = statusMessages.raceDay(raceKm);
    alertColor = 'accent';
  } else if ((weekNum === 5 || weekNum === 6) && logs.length > 0) {
    message = statusMessages.dangerZone(weekNum, streak);
    alertColor = 'crimson';
  } else if (completionPct >= 90) {
    message = statusMessages.highCompletion(completionPct);
    alertColor = 'sage';
  } else if (completionPct >= 70) {
    message = statusMessages.onTrack(completionPct);
    alertColor = 'accent';
  } else if (completionPct >= 40) {
    message = statusMessages.behind(completionPct);
    alertColor = 'amber';
  } else if (streak === 0 && logs.length > 0) {
    message = statusMessages.noStreak;
    alertColor = 'amber';
  } else {
    message = statusMessages.default;
    alertColor = 'accent';
  }

  return (
    <Card variant="alert" alertColor={alertColor}>
      <p
        style={{
          fontSize: '13px',
          color: 'var(--c-text-1)',
          fontFamily: '"DM Sans", system-ui, sans-serif',
          lineHeight: 1.6,
          margin: 0,
        }}
      >
        {message}
      </p>
    </Card>
  );
}
