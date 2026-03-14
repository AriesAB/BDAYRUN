import { ReactNode } from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  subtitle?: string;
  valueColor?: string;
  children?: ReactNode;
}

export function StatCard({ label, value, subtitle, valueColor = 'var(--c-accent)', children }: StatCardProps) {
  return (
    <div
      style={{
        backgroundColor: 'var(--c-surface)',
        border: '1px solid var(--c-border-s)',
        borderRadius: 'var(--r-md)',
        padding: '16px',
      }}
    >
      <div
        style={{
          fontSize: '9px',
          fontWeight: 500,
          letterSpacing: '0.1em',
          color: 'var(--c-text-3)',
          textTransform: 'uppercase',
          marginBottom: '8px',
          fontFamily: '"DM Sans", system-ui, sans-serif',
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: '28px',
          fontWeight: 700,
          color: valueColor,
          fontFamily: '"JetBrains Mono", monospace',
          lineHeight: 1,
          marginBottom: subtitle ? '6px' : 0,
        }}
      >
        {value}
      </div>
      {subtitle && (
        <div
          style={{
            fontSize: '11px',
            color: 'var(--c-text-3)',
            fontFamily: '"DM Sans", system-ui, sans-serif',
          }}
        >
          {subtitle}
        </div>
      )}
      {children}
    </div>
  );
}
