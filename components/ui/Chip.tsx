'use client';

type ChipColor = 'sage' | 'crimson' | 'steel' | 'amber' | 'accent' | 'violet';

interface ChipProps {
  label: string;
  active: boolean;
  activeColor?: ChipColor;
  onClick: () => void;
  className?: string;
}

const activeColors: Record<ChipColor, { bg: string; color: string; border: string }> = {
  sage: { bg: 'var(--c-sage-d)', color: 'var(--c-sage)', border: 'var(--c-sage)' },
  crimson: { bg: 'var(--c-crimson-d)', color: 'var(--c-crimson)', border: 'var(--c-crimson)' },
  steel: { bg: 'var(--c-steel-d)', color: 'var(--c-steel)', border: 'var(--c-steel)' },
  amber: { bg: 'var(--c-amber-d)', color: 'var(--c-amber)', border: 'var(--c-amber)' },
  accent: { bg: 'var(--c-accent-d)', color: 'var(--c-accent)', border: 'var(--c-accent)' },
  violet: { bg: 'var(--c-violet-d)', color: 'var(--c-violet)', border: 'var(--c-violet)' },
};

export function Chip({ label, active, activeColor = 'accent', onClick, className = '' }: ChipProps) {
  const colors = activeColors[activeColor];

  return (
    <button
      onClick={onClick}
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '36px',
        padding: '6px 14px',
        borderRadius: '9999px',
        fontSize: '13px',
        fontWeight: 500,
        fontFamily: '"DM Sans", system-ui, sans-serif',
        cursor: 'pointer',
        transition: 'all 150ms ease',
        border: `1px solid ${active ? colors.border : 'var(--c-border-s)'}`,
        backgroundColor: active ? colors.bg : 'transparent',
        color: active ? colors.color : 'var(--c-text-3)',
      }}
    >
      {label}
    </button>
  );
}
