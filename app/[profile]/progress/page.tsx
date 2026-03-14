'use client';

import { useProfile } from '@/contexts/ProfileContext';
import { useToast } from '@/components/ui/Toast';
import { PatternBreaker } from '@/components/progress/PatternBreaker';
import { WeeklyVolume } from '@/components/progress/WeeklyVolume';
import { LongRunChart } from '@/components/progress/LongRunChart';
import { SecondaryGoals } from '@/components/progress/SecondaryGoals';
import { ReadingLog } from '@/components/progress/ReadingLog';
import { Heatmap } from '@/components/progress/Heatmap';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { totalKm, completionPct, plannedKmToDate, fmtKm } from '@/lib/helpers';
import { sectionLabels, buttonText, resetConfirmText } from '@/data/copy';
import { resetProfile, exportLogs } from '@/lib/queries';

export default function ProgressPage() {
  const { profileId, raceKm, plan, logs, setLogs } = useProfile();
  const { showToast } = useToast();

  const today = new Date().toISOString().split('T')[0];
  const km = totalKm(logs);
  const planned = plannedKmToDate(plan, today);
  const pct = completionPct(logs, plan, today);
  const totalPlanned = plan.reduce((s, d) => s + d.km, 0);
  const overallPct = totalPlanned > 0 ? Math.round((km / totalPlanned) * 100) : 0;

  async function handleExport() {
    try {
      const data = await exportLogs(profileId);
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${profileId}-bday-run.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Export complete.');
    } catch {
      showToast('Export failed.');
    }
  }

  async function handleReset() {
    if (!confirm(resetConfirmText)) return;
    const typed = prompt(`Type "${profileId}" to confirm`);
    if (typed !== profileId) {
      showToast('Reset cancelled.');
      return;
    }
    await resetProfile(profileId);
    setLogs([]);
    showToast('Reset.');
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Pattern Breaker hero */}
      <PatternBreaker logs={logs} raceKm={raceKm} />

      {/* Total distance */}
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
          {sectionLabels.totalDistance}
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
            <span
              style={{
                fontSize: '36px',
                fontWeight: 700,
                color: 'var(--c-accent)',
                fontFamily: '"JetBrains Mono", monospace',
                lineHeight: 1,
              }}
            >
              {fmtKm(km)}
            </span>
            <span style={{ fontSize: '14px', color: 'var(--c-text-3)', fontFamily: '"JetBrains Mono", monospace' }}>
              / {fmtKm(totalPlanned)}km
            </span>
          </div>
          <span
            style={{
              fontSize: '13px',
              color: 'var(--c-text-3)',
              fontFamily: '"JetBrains Mono", monospace',
            }}
          >
            {overallPct}%
          </span>
        </div>
        <ProgressBar value={overallPct} height={6} />
      </div>

      {/* Weekly volume chart */}
      <WeeklyVolume logs={logs} plan={plan} />

      {/* Long run build */}
      <LongRunChart logs={logs} plan={plan} raceKm={raceKm} />

      {/* Secondary goals */}
      <SecondaryGoals logs={logs} />

      {/* Reading log */}
      <ReadingLog logs={logs} />

      {/* Heatmap */}
      <Heatmap logs={logs} />

      {/* Export + Reset */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <button
          onClick={handleExport}
          style={{
            backgroundColor: 'var(--c-surface)',
            border: '1px solid var(--c-border-s)',
            borderRadius: '12px',
            padding: '14px',
            fontSize: '14px',
            fontWeight: 500,
            color: 'var(--c-text-2)',
            fontFamily: '"DM Sans", system-ui, sans-serif',
            cursor: 'pointer',
            minHeight: '44px',
          }}
        >
          {buttonText.export}
        </button>
        <button
          onClick={handleReset}
          style={{
            backgroundColor: 'var(--c-crimson-d)',
            border: '1px solid transparent',
            borderRadius: '12px',
            padding: '14px',
            fontSize: '14px',
            fontWeight: 500,
            color: 'var(--c-crimson)',
            fontFamily: '"DM Sans", system-ui, sans-serif',
            cursor: 'pointer',
            minHeight: '44px',
          }}
        >
          {buttonText.reset}
        </button>
      </div>
    </div>
  );
}
