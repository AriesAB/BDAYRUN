import { sectionLabels, contractText } from '@/data/copy';

interface ContractCardProps {
  partnerName: string;
  checkIns: number;
}

export function ContractCard({ partnerName, checkIns }: ContractCardProps) {
  const text = contractText(partnerName, checkIns);

  return (
    <div
      style={{
        backgroundColor: 'var(--c-crimson-d)',
        borderLeft: '3px solid var(--c-crimson)',
        borderRadius: '16px',
        padding: '20px',
      }}
    >
      <div
        style={{
          fontSize: '10px',
          fontWeight: 500,
          letterSpacing: '0.1em',
          color: 'var(--c-crimson)',
          textTransform: 'uppercase',
          marginBottom: '10px',
          fontFamily: '"DM Sans", system-ui, sans-serif',
        }}
      >
        {sectionLabels.theContract}
      </div>
      <p
        style={{
          fontSize: '13px',
          color: 'var(--c-text-2)',
          fontFamily: '"DM Sans", system-ui, sans-serif',
          lineHeight: 1.6,
          margin: 0,
        }}
      >
        <strong style={{ color: 'var(--c-crimson)', fontWeight: 700 }}>$300 penalty</strong>
        {' '}if you quit.{' '}
        <strong style={{ color: 'var(--c-text-1)', fontWeight: 600 }}>{partnerName}</strong>
        {' '}is watching.{' '}
        {checkIns > 0 && (
          <span>
            <strong style={{ color: 'var(--c-sage)', fontFamily: '"JetBrains Mono", monospace' }}>
              {checkIns}
            </strong>
            {' '}check-in{checkIns !== 1 ? 's' : ''}.
          </span>
        )}
        {checkIns === 0 && '0 check-ins.'}
      </p>
    </div>
  );
}
