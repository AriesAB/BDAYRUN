import { Moon, Smartphone, BookOpen } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { DailyLog } from '@/lib/supabase';
import { sectionLabels, disciplineLabels } from '@/data/copy';
import { sleepHitRate, screenHitRate, readingDays, disciplineDays } from '@/lib/helpers';

interface DisciplineSummaryProps {
  logs: DailyLog[];
}

export function DisciplineSummary({ logs }: DisciplineSummaryProps) {
  const sleep = sleepHitRate(logs);
  const screen = screenHitRate(logs);
  const totalReadingDays = readingDays(logs);
  const totalWithData = logs.filter(l => l.reading_minutes !== null).length;
  const readingPct = totalWithData > 0
    ? Math.round((logs.filter(l => (l.reading_minutes ?? 0) >= 15).length / totalWithData) * 100)
    : 0;
  const readingHit = logs.filter(l => (l.reading_minutes ?? 0) >= 15).length;
  const discDays = disciplineDays(logs);

  const rows = [
    {
      Icon: Moon,
      label: disciplineLabels.sleep,
      pct: sleep.pct,
      ratio: `${sleep.hit}/${sleep.total}`,
      color: 'var(--c-steel)',
    },
    {
      Icon: Smartphone,
      label: disciplineLabels.screen,
      pct: screen.pct,
      ratio: `${screen.hit}/${screen.total}`,
      color: 'var(--c-amber)',
    },
    {
      Icon: BookOpen,
      label: disciplineLabels.reading,
      pct: readingPct,
      ratio: `${readingHit}/${totalWithData}`,
      color: 'var(--c-violet)',
    },
  ];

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
        {sectionLabels.dailyDiscipline}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {rows.map(({ Icon, label, pct, ratio, color }) => (
          <div key={label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Icon size={14} color={color} />
                <span
                  style={{
                    fontSize: '12px',
                    color: 'var(--c-text-2)',
                    fontFamily: '"DM Sans", system-ui, sans-serif',
                  }}
                >
                  {label}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    color,
                    fontFamily: '"JetBrains Mono", monospace',
                  }}
                >
                  {pct}%
                </span>
                <span
                  style={{
                    fontSize: '11px',
                    color: 'var(--c-text-3)',
                    fontFamily: '"JetBrains Mono", monospace',
                  }}
                >
                  {ratio}
                </span>
              </div>
            </div>
            <ProgressBar value={pct} height={4} color={color} />
          </div>
        ))}
      </div>

      {discDays > 0 && (
        <div
          style={{
            marginTop: '16px',
            paddingTop: '12px',
            borderTop: '1px solid var(--c-border-s)',
            fontSize: '12px',
            color: 'var(--c-text-3)',
            fontFamily: '"DM Sans", system-ui, sans-serif',
          }}
        >
          <span style={{ color: 'var(--c-accent-m)', fontFamily: '"JetBrains Mono", monospace', fontWeight: 700 }}>
            {discDays}
          </span>{' '}
          {disciplineLabels.disciplineDays(discDays)}
        </div>
      )}
    </Card>
  );
}
