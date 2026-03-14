'use client';

import { useState } from 'react';
import { ChevronDown, AlertTriangle } from 'lucide-react';
import { PlanDay } from '@/data/plan';
import { DailyLog } from '@/lib/supabase';
import { DayRow } from './DayRow';
import { getWeekMotto, weekLabels } from '@/data/copy';
import { weekActual, fmtKm } from '@/lib/helpers';
import { DANGER_WEEKS } from '@/lib/constants';

interface WeekAccordionProps {
  week: number;
  days: PlanDay[];
  logs: DailyLog[];
  today: string;
  currentWeek: number;
  profileId: string;
  raceKm: 30 | 34;
  defaultOpen?: boolean;
}

export function WeekAccordion({ week, days, logs, today, currentWeek, profileId, raceKm, defaultOpen = false }: WeekAccordionProps) {
  const [open, setOpen] = useState(defaultOpen);

  const label = weekLabels[week] ?? '';
  const motto = getWeekMotto(week, raceKm);
  const isCurrentWeek = week === currentWeek;
  const isDangerWeek = DANGER_WEEKS.includes(week);
  const logMap = new Map(logs.map(l => [l.date, l]));

  const weekPlanned = days.reduce((s, d) => s + d.km, 0);
  const weekActualKm = days.reduce((s, d) => s + (logMap.get(d.date)?.run_distance ?? 0), 0);

  return (
    <div
      style={{
        backgroundColor: isCurrentWeek ? 'var(--c-elevated)' : 'var(--c-surface)',
        border: isCurrentWeek ? '1px solid var(--c-accent-m)' : '1px solid var(--c-border-s)',
        borderRadius: '16px',
        overflow: 'hidden',
      }}
    >
      {/* Week header */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          padding: '20px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          gap: '12px',
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span
              style={{
                fontSize: '14px',
                fontWeight: 700,
                color: 'var(--c-text-1)',
                fontFamily: '"DM Sans", system-ui, sans-serif',
              }}
            >
              Wk {week} — {label}
            </span>
            {isCurrentWeek && (
              <span
                style={{
                  fontSize: '9px',
                  fontWeight: 500,
                  color: 'var(--c-accent)',
                  backgroundColor: 'var(--c-accent-d)',
                  borderRadius: '9999px',
                  padding: '2px 8px',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  fontFamily: '"DM Sans", system-ui, sans-serif',
                }}
              >
                NOW
              </span>
            )}
            {isDangerWeek && (
              <AlertTriangle size={14} color="var(--c-crimson)" />
            )}
          </div>
          {motto && (
            <div
              style={{
                fontSize: '12px',
                fontStyle: 'italic',
                color: 'var(--c-text-3)',
                fontFamily: '"DM Sans", system-ui, sans-serif',
              }}
            >
              "{motto}"
            </div>
          )}
        </div>

        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div
            style={{
              fontSize: '13px',
              fontWeight: 700,
              color: 'var(--c-accent)',
              fontFamily: '"JetBrains Mono", monospace',
            }}
          >
            {fmtKm(weekPlanned)}km
          </div>
          <div
            style={{
              fontSize: '11px',
              color: 'var(--c-text-3)',
              fontFamily: '"JetBrains Mono", monospace',
              marginTop: '2px',
            }}
          >
            {fmtKm(weekActualKm)} done
          </div>
        </div>

        <ChevronDown
          size={16}
          color="var(--c-text-3)"
          style={{
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 150ms ease',
            flexShrink: 0,
            marginTop: '2px',
          }}
        />
      </button>

      {/* Day rows */}
      {open && (
        <div style={{ padding: '0 20px 16px' }}>
          <div style={{ borderTop: '1px solid var(--c-border-s)', paddingTop: '8px' }}>
            {days.map(day => (
              <DayRow
                key={day.date}
                day={day}
                log={logMap.get(day.date)}
                today={today}
                profileId={profileId}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
