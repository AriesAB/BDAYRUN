import { Card } from '@/components/ui/Card';
import { DailyLog } from '@/lib/supabase';
import { PlanDay } from '@/data/plan';
import { sectionLabels } from '@/data/copy';
import { formatDate, fmtKm } from '@/lib/helpers';

interface LongRunChartProps {
  logs: DailyLog[];
  plan: PlanDay[];
  raceKm: 30 | 34;
}

export function LongRunChart({ logs, plan, raceKm }: LongRunChartProps) {
  const longDays = plan.filter(d => d.type === 'long' || d.type === 'race');
  const logMap = new Map(logs.map(l => [l.date, l]));
  const maxKm = raceKm;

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
        {sectionLabels.longRunBuild}
      </div>

      <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-end', height: '120px' }}>
        {longDays.map(day => {
          const log = logMap.get(day.date);
          const actual = log?.run_distance ?? 0;
          const planned = day.km;
          const planHeight = (planned / maxKm) * 100;
          const actualHeight = actual > 0 ? (actual / maxKm) * 100 : 0;
          const isRace = day.type === 'race';

          return (
            <div
              key={day.date}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                height: '100%',
                justifyContent: 'flex-end',
              }}
            >
              {/* Actual km label above bar */}
              {actual > 0 && (
                <div
                  style={{
                    fontSize: '9px',
                    color: 'var(--c-accent)',
                    fontFamily: '"JetBrains Mono", monospace',
                    fontWeight: 700,
                  }}
                >
                  {fmtKm(actual)}
                </div>
              )}

              {/* Bar container */}
              <div
                style={{
                  width: '100%',
                  position: 'relative',
                  height: `${planHeight}%`,
                  backgroundColor: 'var(--c-elevated)',
                  borderRadius: '4px 4px 0 0',
                  overflow: 'hidden',
                }}
              >
                {/* Actual fill */}
                {actual > 0 && (
                  <div
                    className="chart-bar"
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: `${(actual / planned) * 100}%`,
                      backgroundColor: isRace ? 'var(--c-accent)' : 'var(--c-accent)',
                      borderRadius: '4px 4px 0 0',
                    }}
                  />
                )}
              </div>

              {/* Date label */}
              <div
                style={{
                  fontSize: '9px',
                  color: isRace ? 'var(--c-accent)' : 'var(--c-text-3)',
                  fontFamily: isRace ? '"DM Sans", system-ui, sans-serif' : '"JetBrains Mono", monospace',
                  fontWeight: isRace ? 700 : 400,
                  textAlign: 'center',
                  textTransform: isRace ? 'uppercase' : 'none',
                }}
              >
                {isRace ? 'RACE' : formatDate(day.date).replace(' ', '\n')}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
