'use client';

import { useProfile } from '@/contexts/ProfileContext';
import { WeekAccordion } from '@/components/plan/WeekAccordion';
import { currentWeekNum, fmtKm } from '@/lib/helpers';
import { sectionLabels } from '@/data/copy';
import { START_DATE_STR, RACE_DATE_STR } from '@/lib/constants';

export default function PlanPage() {
  const { profileId, raceKm, profileName, plan, logs } = useProfile();
  const today = new Date().toISOString().split('T')[0];
  const weekNum = currentWeekNum(today);

  const totalPlanned = plan.reduce((s, d) => s + d.km, 0);

  // Group plan days by week
  const weeks = [1, 2, 3, 4, 5, 6, 7];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Header */}
      <div style={{ marginBottom: '4px' }}>
        <div
          style={{
            fontSize: '10px',
            fontWeight: 500,
            letterSpacing: '0.1em',
            color: 'var(--c-text-3)',
            textTransform: 'uppercase',
            marginBottom: '4px',
            fontFamily: '"DM Sans", system-ui, sans-serif',
          }}
        >
          {sectionLabels.planHeader(profileName)}
        </div>
        <div
          style={{
            fontSize: '12px',
            color: 'var(--c-text-3)',
            fontFamily: '"DM Sans", system-ui, sans-serif',
          }}
        >
          Feb 17 → Apr 1 · {fmtKm(totalPlanned)}km
        </div>
      </div>

      {/* Week accordions */}
      {weeks.map(w => {
        const days = plan.filter(d => d.week === w);
        if (days.length === 0) return null;
        return (
          <WeekAccordion
            key={w}
            week={w}
            days={days}
            logs={logs}
            today={today}
            currentWeek={weekNum}
            profileId={profileId}
            raceKm={raceKm}
            defaultOpen={w === weekNum}
          />
        );
      })}
    </div>
  );
}
