import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { PlanDay } from '@/data/plan';
import { DailyLog } from '@/lib/supabase';
import { getWeekMotto, weekLabels } from '@/data/copy';
import { fmtKm } from '@/lib/helpers';

interface WeekGridProps {
  planDays: PlanDay[];
  logs: DailyLog[];
  currentWeek: number;
  profileId: string;
  raceKm: 30 | 34;
}

export function WeekGrid({ planDays, logs, currentWeek, profileId, raceKm }: WeekGridProps) {
  const today = new Date().toISOString().split('T')[0];
  const weekDays = planDays.filter(d => d.week === currentWeek);
  const logMap = new Map(logs.map(l => [l.date, l]));

  const weekActualKm = weekDays.reduce((sum, d) => {
    const log = logMap.get(d.date);
    return sum + (log?.run_distance ?? 0);
  }, 0);
  const weekPlannedKm = weekDays.reduce((sum, d) => sum + d.km, 0);
  const weekPct = weekPlannedKm > 0 ? Math.min(100, (weekActualKm / weekPlannedKm) * 100) : 0;
  const motto = getWeekMotto(currentWeek, raceKm);
  const weekLabel = weekLabels[currentWeek] ?? '';

  function cellState(day: PlanDay): 'hit' | 'under' | 'missed' | 'future' | 'rest-logged' | 'rest-future' {
    const log = logMap.get(day.date);
    const isPast = day.date < today;
    const isToday = day.date === today;

    if (day.km === 0) {
      if (log) return 'rest-logged';
      if (isPast) return 'missed';
      return 'rest-future';
    }

    if (!log) {
      if (isPast || isToday) return 'missed';
      return 'future';
    }

    if ((log.run_distance ?? 0) >= day.km) return 'hit';
    return 'under';
  }

  const cellBg: Record<string, string> = {
    hit: 'var(--c-sage-d)',
    under: 'var(--c-amber-d)',
    missed: 'var(--c-crimson-d)',
    future: 'var(--c-elevated)',
    'rest-logged': 'var(--c-sage-d)',
    'rest-future': 'var(--c-elevated)',
  };

  const dayAbbrs = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  return (
    <Card>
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
        WEEK {currentWeek} — {weekLabel}
      </div>

      {/* Progress */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '6px',
        }}
      >
        <span
          style={{
            fontSize: '14px',
            fontWeight: 700,
            color: 'var(--c-text-1)',
            fontFamily: '"JetBrains Mono", monospace',
          }}
        >
          {fmtKm(weekActualKm)}km
        </span>
        <span
          style={{
            fontSize: '12px',
            color: 'var(--c-text-3)',
            fontFamily: '"JetBrains Mono", monospace',
          }}
        >
          / {fmtKm(weekPlannedKm)}km planned
        </span>
      </div>

      {motto && (
        <p
          style={{
            fontSize: '12px',
            fontStyle: 'italic',
            color: 'var(--c-text-3)',
            fontFamily: '"DM Sans", system-ui, sans-serif',
            margin: '0 0 10px',
          }}
        >
          "{motto}"
        </p>
      )}

      <ProgressBar value={weekPct} height={4} className="mb-3" />

      {/* Day grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: '4px',
          marginTop: '12px',
        }}
      >
        {weekDays.map((day, i) => {
          const state = cellState(day);
          const isToday = day.date === today;
          return (
            <Link
              key={day.date}
              href={`/${profileId}/log?date=${day.date}`}
              className="link-lift"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: cellBg[state],
                borderRadius: '8px',
                padding: '6px 2px',
                gap: '2px',
                textDecoration: 'none',
                border: isToday ? '1px solid var(--c-accent-m)' : '1px solid transparent',
                minHeight: '44px',
              }}
            >
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: 500,
                  color: 'var(--c-text-3)',
                  fontFamily: '"DM Sans", system-ui, sans-serif',
                }}
              >
                {dayAbbrs[i]}
              </span>
              <span
                style={{
                  fontSize: '10px',
                  color: 'var(--c-text-2)',
                  fontFamily: '"JetBrains Mono", monospace',
                }}
              >
                {day.km > 0 ? fmtKm(day.km) : '—'}
              </span>
            </Link>
          );
        })}
      </div>
    </Card>
  );
}
