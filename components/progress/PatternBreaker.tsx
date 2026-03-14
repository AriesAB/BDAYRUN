import { Card } from '@/components/ui/Card';
import { getPatternBreakerMessage, sectionLabels, postRacePatternBreaker } from '@/data/copy';
import { DailyLog } from '@/lib/supabase';
import { consecutiveWeeks } from '@/lib/helpers';
import { START_DATE_STR, RACE_DATE_STR } from '@/lib/constants';

interface PatternBreakerProps {
  logs: DailyLog[];
  raceKm: 30 | 34;
}

function getWeekColor(weeks: number): string {
  if (weeks >= 6) return 'var(--c-sage)';
  if (weeks === 5) return 'var(--c-crimson)';
  if (weeks >= 3) return 'var(--c-amber)';
  return 'var(--c-border-s)';
}

function weekHasEnoughLogs(weekNum: number, logs: DailyLog[]): 'complete' | 'partial' | 'empty' {
  const base = new Date(START_DATE_STR + 'T12:00:00');
  base.setDate(base.getDate() + (weekNum - 1) * 7);
  let count = 0;
  for (let d = 0; d < 7; d++) {
    const day = new Date(base);
    day.setDate(day.getDate() + d);
    const dateStr = day.toISOString().split('T')[0];
    if (logs.some(l => l.date === dateStr)) count++;
  }
  if (count >= 4) return 'complete';
  if (count > 0) return 'partial';
  return 'empty';
}

export function PatternBreaker({ logs, raceKm }: PatternBreakerProps) {
  const weeks = consecutiveWeeks(logs);
  const borderColor = getWeekColor(weeks);
  const today = new Date().toISOString().split('T')[0];
  const isAfterRace = today > RACE_DATE_STR;

  const message = isAfterRace && weeks >= 6
    ? postRacePatternBreaker(raceKm)
    : getPatternBreakerMessage(weeks);

  return (
    <div
      style={{
        backgroundColor: 'var(--c-surface)',
        border: '1px solid var(--c-border-s)',
        borderLeft: `6px solid ${borderColor}`,
        borderRadius: '16px',
        padding: '24px',
      }}
    >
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
        {sectionLabels.patternBreaker}
      </div>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginBottom: '12px' }}>
        <span
          style={{
            fontSize: '48px',
            fontWeight: 900,
            fontFamily: '"Playfair Display", Georgia, serif',
            color: 'var(--c-text-1)',
            lineHeight: 1,
          }}
        >
          {weeks}
        </span>
        <span
          style={{
            fontSize: '15px',
            color: 'var(--c-text-2)',
            fontFamily: '"DM Sans", system-ui, sans-serif',
          }}
        >
          consecutive weeks
        </span>
      </div>

      <p
        style={{
          fontSize: '13px',
          color: 'var(--c-text-2)',
          fontFamily: '"DM Sans", system-ui, sans-serif',
          lineHeight: 1.6,
          margin: '0 0 16px',
        }}
      >
        {message}
      </p>

      {/* 6-segment week bar */}
      <div style={{ display: 'flex', gap: '4px' }}>
        {[1, 2, 3, 4, 5, 6].map(w => {
          const status = weekHasEnoughLogs(w, logs);
          const bg = status === 'complete' ? 'var(--c-sage)' : status === 'partial' ? 'var(--c-amber-d)' : 'var(--c-border-s)';
          return (
            <div
              key={w}
              style={{
                flex: 1,
                height: '8px',
                backgroundColor: bg,
                borderRadius: '4px',
              }}
            />
          );
        })}
      </div>
      <div style={{ display: 'flex', gap: '4px', marginTop: '4px' }}>
        {[1, 2, 3, 4, 5, 6].map(w => (
          <div
            key={w}
            style={{
              flex: 1,
              textAlign: 'center',
              fontSize: '9px',
              color: 'var(--c-text-3)',
              fontFamily: '"JetBrains Mono", monospace',
            }}
          >
            W{w}
          </div>
        ))}
      </div>
    </div>
  );
}
