import { DailyLog } from '@/lib/supabase';
import { sectionLabels } from '@/data/copy';
import { sleepHitRate, screenHitRate, readingTotal, readingDays, fmtKm } from '@/lib/helpers';
import { formatReadingTime } from '@/lib/helpers';

interface SecondaryGoalsProps {
  logs: DailyLog[];
}

export function SecondaryGoals({ logs }: SecondaryGoalsProps) {
  const sleep = sleepHitRate(logs);
  const screen = screenHitRate(logs);
  const rTotal = readingTotal(logs);
  const rDays = readingDays(logs);

  const cards = [
    {
      label: sectionLabels.sleep7,
      value: `${sleep.pct}%`,
      sub: `${sleep.hit}/${sleep.total}`,
      color: 'var(--c-steel)',
    },
    {
      label: sectionLabels.screenTime,
      value: `${screen.pct}%`,
      sub: `${screen.hit}/${screen.total}`,
      color: 'var(--c-amber)',
    },
    {
      label: sectionLabels.reading,
      value: formatReadingTime(rTotal),
      sub: `${rDays} days`,
      color: 'var(--c-violet)',
    },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
      {cards.map(({ label, value, sub, color }) => (
        <div
          key={label}
          style={{
            backgroundColor: 'var(--c-surface)',
            border: '1px solid var(--c-border-s)',
            borderRadius: '16px',
            padding: '14px 12px',
          }}
        >
          <div
            style={{
              fontSize: '8px',
              fontWeight: 500,
              letterSpacing: '0.08em',
              color: 'var(--c-text-3)',
              textTransform: 'uppercase',
              marginBottom: '8px',
              fontFamily: '"DM Sans", system-ui, sans-serif',
            }}
          >
            {label}
          </div>
          <div
            style={{
              fontSize: '20px',
              fontWeight: 700,
              color,
              fontFamily: '"JetBrains Mono", monospace',
              lineHeight: 1,
              marginBottom: '4px',
            }}
          >
            {value}
          </div>
          <div
            style={{
              fontSize: '10px',
              color: 'var(--c-text-3)',
              fontFamily: '"JetBrains Mono", monospace',
            }}
          >
            {sub}
          </div>
        </div>
      ))}
    </div>
  );
}
