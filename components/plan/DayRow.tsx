'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, Check, X } from 'lucide-react';
import { PlanDay } from '@/data/plan';
import { DailyLog } from '@/lib/supabase';
import { buttonText, sectionLabels } from '@/data/copy';
import { fmtKm } from '@/lib/helpers';

interface DayRowProps {
  day: PlanDay;
  log: DailyLog | undefined;
  today: string;
  profileId: string;
}

export function DayRow({ day, log, today, profileId }: DayRowProps) {
  const [open, setOpen] = useState(false);
  const isPast = day.date < today;
  const isToday = day.date === today;
  const isFuture = day.date > today;
  const hasLog = !!log;
  const hitTarget = hasLog && (day.km === 0 || (log.run_distance ?? 0) >= day.km);
  const isLong = day.type === 'long' || day.type === 'race';

  // Status circle
  function StatusCircle() {
    if (isPast || isToday) {
      if (hitTarget) {
        return (
          <div style={{
            width: 22, height: 22, borderRadius: '50%',
            backgroundColor: 'var(--c-sage-d)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <Check size={12} color="var(--c-sage)" strokeWidth={2.5} />
          </div>
        );
      }
      if (isPast && !hasLog) {
        return (
          <div style={{
            width: 22, height: 22, borderRadius: '50%',
            backgroundColor: 'var(--c-crimson-d)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <X size={12} color="var(--c-crimson)" strokeWidth={2.5} />
          </div>
        );
      }
    }
    // Future or today-not-logged
    return (
      <div style={{
        width: 22, height: 22, borderRadius: '50%',
        backgroundColor: 'var(--c-elevated)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
        fontSize: '9px',
        color: 'var(--c-text-3)',
        fontFamily: '"DM Sans", system-ui, sans-serif',
        fontWeight: 500,
      }}>
        {day.dayOfWeek.slice(0, 1)}
      </div>
    );
  }

  return (
    <div>
      {/* Row */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '10px 0',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          minHeight: '44px',
        }}
      >
        <StatusCircle />

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              style={{
                fontSize: '13px',
                fontWeight: isLong ? 700 : 400,
                color: 'var(--c-text-1)',
                fontFamily: '"DM Sans", system-ui, sans-serif',
              }}
            >
              {day.workout}
            </span>
            {isToday && (
              <span
                style={{
                  fontSize: '9px',
                  fontWeight: 500,
                  color: 'var(--c-accent)',
                  fontFamily: '"DM Sans", system-ui, sans-serif',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                }}
              >
                today
              </span>
            )}
          </div>
          {day.pace !== '—' && (
            <div
              style={{
                fontSize: '11px',
                color: 'var(--c-text-3)',
                fontFamily: '"JetBrains Mono", monospace',
                marginTop: '2px',
              }}
            >
              {day.pace}
            </div>
          )}
        </div>

        {/* km display */}
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          {day.km > 0 && (
            <div
              style={{
                fontSize: '12px',
                color: 'var(--c-text-3)',
                fontFamily: '"JetBrains Mono", monospace',
              }}
            >
              {fmtKm(day.km)}km
            </div>
          )}
          {log?.run_distance != null && log.run_distance > 0 && (
            <div
              style={{
                fontSize: '12px',
                color: 'var(--c-sage)',
                fontFamily: '"JetBrains Mono", monospace',
                fontWeight: 700,
              }}
            >
              {fmtKm(log.run_distance)}km
            </div>
          )}
        </div>

        {/* Chevron */}
        <ChevronRight
          size={14}
          color="var(--c-text-3)"
          className={open ? 'chevron-open' : 'chevron-closed'}
        />
      </button>

      {/* Expanded detail */}
      {open && (
        <div
          style={{
            backgroundColor: 'var(--c-deep)',
            borderRadius: '12px',
            padding: '16px',
            marginBottom: '8px',
          }}
        >
          {day.motivation && (
            <p
              style={{
                fontSize: '13px',
                fontStyle: 'italic',
                color: 'var(--c-text-2)',
                fontFamily: '"DM Sans", system-ui, sans-serif',
                lineHeight: 1.6,
                margin: '0 0 12px',
                borderLeft: '3px solid var(--c-accent-d)',
                paddingLeft: '12px',
              }}
            >
              {day.motivation}
            </p>
          )}
          {day.notes && (
            <p
              style={{
                fontSize: '11px',
                color: 'var(--c-text-3)',
                fontFamily: '"DM Sans", system-ui, sans-serif',
                lineHeight: 1.7,
                margin: '0 0 12px',
              }}
            >
              {day.notes}
            </p>
          )}
          <Link
            href={`/${profileId}/log?date=${day.date}`}
            style={{
              fontSize: '13px',
              color: 'var(--c-accent)',
              fontFamily: '"DM Sans", system-ui, sans-serif',
              fontWeight: 500,
              textDecoration: 'none',
            }}
          >
            {buttonText.logThisDay}
          </Link>
        </div>
      )}
    </div>
  );
}
