import { ProgressBar } from '@/components/ui/ProgressBar';
import { daysUntilRace, dayInPlan, formatDate } from '@/lib/helpers';
import { countdownStates, sectionLabels } from '@/data/copy';
import { START_DATE_STR, RACE_DATE_STR, TOTAL_DAYS } from '@/lib/constants';

interface CountdownProps {
  raceKm: 30 | 34;
}

export function Countdown({ raceKm }: CountdownProps) {
  const today = new Date().toISOString().split('T')[0];
  const daysLeft = daysUntilRace(today);
  const dayNum = dayInPlan(today);
  const isRaceDay = daysLeft === 0;
  const isAfterRace = daysLeft < 0;
  const dayProgress = Math.max(0, Math.min(100, ((dayNum - 1) / (TOTAL_DAYS - 1)) * 100));

  let displayNumber: string;
  let subtitle: string;

  if (isAfterRace) {
    displayNumber = countdownStates.complete;
    subtitle = countdownStates.afterRace;
  } else if (isRaceDay) {
    displayNumber = '0';
    subtitle = countdownStates.raceDay(raceKm);
  } else {
    displayNumber = String(daysLeft);
    subtitle = countdownStates.subtitle(raceKm);
  }

  return (
    <div style={{ textAlign: 'center', paddingTop: '8px', paddingBottom: '8px' }}>
      <div
        style={{
          fontSize: '10px',
          fontWeight: 500,
          letterSpacing: '0.1em',
          color: 'var(--c-text-3)',
          textTransform: 'uppercase',
          marginBottom: '12px',
          fontFamily: '"DM Sans", system-ui, sans-serif',
        }}
      >
        {sectionLabels.daysRemaining}
      </div>

      <div
        style={{
          fontSize: isAfterRace ? '48px' : '80px',
          fontWeight: 900,
          fontFamily: '"Playfair Display", Georgia, serif',
          color: 'var(--c-accent)',
          lineHeight: 1,
          letterSpacing: '-0.02em',
        }}
      >
        {displayNumber}
      </div>

      <div
        style={{
          fontSize: '13px',
          color: 'var(--c-text-2)',
          marginTop: '8px',
          marginBottom: '20px',
          fontFamily: '"DM Sans", system-ui, sans-serif',
        }}
      >
        {subtitle}
      </div>

      <ProgressBar
        value={dayProgress}
        height={4}
        color="var(--c-accent-m)"
      />

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '8px',
        }}
      >
        <span style={{ fontSize: '11px', color: 'var(--c-text-3)', fontFamily: '"DM Sans", system-ui, sans-serif' }}>
          {formatDate(START_DATE_STR)}
        </span>
        <span style={{ fontSize: '11px', color: 'var(--c-text-3)', fontFamily: '"JetBrains Mono", monospace' }}>
          Day {Math.max(1, dayNum)}/{TOTAL_DAYS}
        </span>
        <span style={{ fontSize: '11px', color: 'var(--c-text-3)', fontFamily: '"DM Sans", system-ui, sans-serif' }}>
          {formatDate(RACE_DATE_STR)}
        </span>
      </div>
    </div>
  );
}
