import { ReactNode } from 'react';

type CardVariant = 'default' | 'compact' | 'alert';
type AlertColor = 'crimson' | 'sage' | 'amber' | 'accent';

interface CardProps {
  children: ReactNode;
  variant?: CardVariant;
  alertColor?: AlertColor;
  className?: string;
}

const alertBorderColors: Record<AlertColor, string> = {
  crimson: 'var(--c-crimson)',
  sage: 'var(--c-sage)',
  amber: 'var(--c-amber)',
  accent: 'var(--c-accent)',
};

const alertBgColors: Record<AlertColor, string> = {
  crimson: 'var(--c-crimson-d)',
  sage: 'var(--c-sage-d)',
  amber: 'var(--c-amber-d)',
  accent: 'var(--c-accent-d)',
};

export function Card({ children, variant = 'default', alertColor = 'accent', className = '' }: CardProps) {
  const padding = variant === 'compact' ? '16px' : '24px';

  if (variant === 'alert') {
    return (
      <div
        className={className}
        style={{
          backgroundColor: alertBgColors[alertColor],
          borderRadius: 'var(--r-md)',
          borderLeft: `3px solid ${alertBorderColors[alertColor]}`,
          padding,
        }}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      className={className}
      style={{
        backgroundColor: 'var(--c-surface)',
        border: '1px solid var(--c-border-s)',
        borderRadius: 'var(--r-md)',
        padding,
      }}
    >
      {children}
    </div>
  );
}
