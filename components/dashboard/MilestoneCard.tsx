import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { MILESTONES } from '@/lib/constants';
import { sectionLabels } from '@/data/copy';
import { fmtKm } from '@/lib/helpers';

interface MilestoneCardProps {
  totalKm: number;
}

export function MilestoneCard({ totalKm }: MilestoneCardProps) {
  const next = MILESTONES.find(m => m.km > totalKm);
  if (!next) return null;

  const prev = MILESTONES.slice().reverse().find(m => m.km <= totalKm);
  const prevKm = prev?.km ?? 0;
  const range = next.km - prevKm;
  const progress = range > 0 ? Math.min(100, ((totalKm - prevKm) / range) * 100) : 100;
  const remaining = Math.max(0, next.km - totalKm);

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
        {sectionLabels.nextMilestone}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <span style={{ fontSize: '13px', color: 'var(--c-text-2)', fontFamily: '"DM Sans", system-ui, sans-serif' }}>
          {next.label}
        </span>
        <span
          style={{
            fontSize: '14px',
            fontWeight: 700,
            color: 'var(--c-accent)',
            fontFamily: '"JetBrains Mono", monospace',
          }}
        >
          {fmtKm(next.km)}km
        </span>
      </div>

      <ProgressBar value={progress} height={6} color="var(--c-accent-m)" />

      <div
        style={{
          marginTop: '8px',
          fontSize: '11px',
          color: 'var(--c-text-3)',
          fontFamily: '"JetBrains Mono", monospace',
          textAlign: 'right',
        }}
      >
        {fmtKm(remaining)}km to go
      </div>
    </Card>
  );
}
