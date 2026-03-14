import { DailyLog } from '@/lib/supabase';
import { sectionLabels } from '@/data/copy';
import { START_DATE_STR, RACE_DATE_STR } from '@/lib/constants';

interface HeatmapProps {
  logs: DailyLog[];
}

function getColor(log: DailyLog | undefined, isRaceDay: boolean): string {
  if (isRaceDay && !log) return 'var(--c-border-s)';
  if (!log) return 'var(--c-surface)';
  const km = log.run_distance ?? 0;
  if (km >= 15) return 'var(--c-sage)';
  if (km >= 5) return 'var(--c-sage-d)';
  if (km > 0) return 'var(--c-sage-dd)';
  return 'var(--c-elevated)';
}

// Generate all dates from Feb 17 to Apr 1 (inclusive)
function generateDates(): string[] {
  const dates: string[] = [];
  const start = new Date(START_DATE_STR + 'T12:00:00');
  const end = new Date(RACE_DATE_STR + 'T12:00:00');
  const current = new Date(start);
  while (current <= end) {
    dates.push(current.toISOString().split('T')[0]);
    current.setDate(current.getDate() + 1);
  }
  return dates;
}

// Feb 17 is a Tuesday (dayIndex 1 in Mon-first week)
const START_OFFSET = 1; // Mon=0, Tue=1, …

export function Heatmap({ logs }: HeatmapProps) {
  const today = new Date().toISOString().split('T')[0];
  const allDates = generateDates();
  const logMap = new Map(logs.map(l => [l.date, l]));
  const dayLabels = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  // Build grid: pad start with empties so Feb 17 (Tue) is in col 1
  const paddedDates: (string | null)[] = [
    ...Array(START_OFFSET).fill(null),
    ...allDates,
  ];
  // Pad to full weeks
  while (paddedDates.length % 7 !== 0) paddedDates.push(null);

  return (
    <div
      style={{
        backgroundColor: 'var(--c-surface)',
        border: '1px solid var(--c-border-s)',
        borderRadius: '16px',
        padding: '20px',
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
        {sectionLabels.activity}
      </div>

      {/* Day headers */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '3px', marginBottom: '3px' }}>
        {dayLabels.map((d, i) => (
          <div
            key={i}
            style={{
              textAlign: 'center',
              fontSize: '9px',
              color: 'var(--c-text-3)',
              fontFamily: '"DM Sans", system-ui, sans-serif',
              fontWeight: 500,
              padding: '2px 0',
            }}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '3px' }}>
        {paddedDates.map((dateStr, idx) => {
          if (!dateStr) {
            return <div key={`pad-${idx}`} style={{ aspectRatio: '1' }} />;
          }
          const log = logMap.get(dateStr);
          const isRaceDay = dateStr === RACE_DATE_STR;
          const isToday = dateStr === today;
          const dayNum = parseInt(dateStr.split('-')[2]);
          const bg = isRaceDay && (log?.run_distance ?? 0) > 0
            ? 'var(--c-accent)'
            : isRaceDay
              ? 'var(--c-accent-d)'
              : getColor(log, isRaceDay);
          const textColor = isRaceDay && (log?.run_distance ?? 0) > 0
            ? 'var(--c-base)'
            : 'var(--c-text-3)';

          return (
            <div
              key={dateStr}
              title={dateStr}
              style={{
                aspectRatio: '1',
                backgroundColor: bg,
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '9px',
                color: textColor,
                fontFamily: '"JetBrains Mono", monospace',
                fontWeight: isRaceDay ? 700 : 400,
                border: isToday ? '1px solid var(--c-accent-m)' : '1px solid transparent',
              }}
            >
              {dayNum}
            </div>
          );
        })}
      </div>
    </div>
  );
}
