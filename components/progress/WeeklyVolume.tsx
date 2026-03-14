import { Card } from '@/components/ui/Card';
import { DailyLog } from '@/lib/supabase';
import { PlanDay } from '@/data/plan';
import { sectionLabels } from '@/data/copy';
import { weekActual as getWeekActual, fmtKm } from '@/lib/helpers';

interface WeeklyVolumeProps {
  logs: DailyLog[];
  plan: PlanDay[];
}

export function WeeklyVolume({ logs, plan }: WeeklyVolumeProps) {
  const actual = getWeekActual(logs);

  const weekPlanned = [0, 0, 0, 0, 0, 0, 0];
  for (const day of plan) {
    if (day.week >= 1 && day.week <= 7) {
      weekPlanned[day.week - 1] += day.km;
    }
  }

  const maxKm = Math.max(...weekPlanned, ...actual, 1);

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
        {sectionLabels.weeklyVolume}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {[0, 1, 2, 3, 4, 5].map(i => {
          const w = i + 1;
          const act = actual[i];
          const plan = weekPlanned[i];
          const actPct = (act / maxKm) * 100;
          const planPct = (plan / maxKm) * 100;

          return (
            <div key={w} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span
                style={{
                  fontSize: '11px',
                  color: 'var(--c-text-3)',
                  fontFamily: '"JetBrains Mono", monospace',
                  width: '24px',
                  flexShrink: 0,
                }}
              >
                W{w}
              </span>

              {/* Bar */}
              <div style={{ flex: 1, position: 'relative', height: '12px' }}>
                {/* Planned bar (background) */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: `${planPct}%`,
                    height: '100%',
                    backgroundColor: 'var(--c-accent-d)',
                    borderRadius: '4px',
                  }}
                />
                {/* Actual bar (foreground) */}
                <div
                  className="progress-fill"
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: `${actPct}%`,
                    height: '100%',
                    backgroundColor: 'var(--c-accent)',
                    borderRadius: '4px',
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '4px', alignItems: 'center', flexShrink: 0 }}>
                <span
                  style={{
                    fontSize: '11px',
                    color: act > 0 ? 'var(--c-accent)' : 'var(--c-text-3)',
                    fontFamily: '"JetBrains Mono", monospace',
                    fontWeight: act > 0 ? 700 : 400,
                    minWidth: '28px',
                    textAlign: 'right',
                  }}
                >
                  {fmtKm(act)}
                </span>
                <span style={{ fontSize: '10px', color: 'var(--c-text-3)' }}>/</span>
                <span
                  style={{
                    fontSize: '11px',
                    color: 'var(--c-text-3)',
                    fontFamily: '"JetBrains Mono", monospace',
                    minWidth: '28px',
                  }}
                >
                  {fmtKm(plan)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
