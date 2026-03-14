import { Card } from '@/components/ui/Card';
import { DailyLog } from '@/lib/supabase';
import { sectionLabels } from '@/data/copy';
import { readingLog as getReadingLog, formatReadingTime } from '@/lib/helpers';

interface ReadingLogProps {
  logs: DailyLog[];
}

export function ReadingLog({ logs }: ReadingLogProps) {
  const entries = getReadingLog(logs);
  if (entries.length === 0) return null;

  return (
    <Card>
      <div
        style={{
          fontSize: '10px',
          fontWeight: 500,
          letterSpacing: '0.1em',
          color: 'var(--c-text-3)',
          textTransform: 'uppercase',
          marginBottom: '16px',
          fontFamily: '"DM Sans", system-ui, sans-serif',
        }}
      >
        {sectionLabels.readingLog}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {entries.map(({ title, totalMinutes }) => (
          <div
            key={title}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <span
              style={{
                fontSize: '13px',
                color: 'var(--c-text-2)',
                fontFamily: '"DM Sans", system-ui, sans-serif',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                flex: 1,
              }}
            >
              {title}
            </span>
            <span
              style={{
                fontSize: '12px',
                color: 'var(--c-violet)',
                fontFamily: '"JetBrains Mono", monospace',
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              {formatReadingTime(totalMinutes)}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}
