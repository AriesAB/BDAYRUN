interface ProgressBarProps {
  value: number;       // 0–100
  height?: 4 | 6 | 8;
  color?: string;      // CSS color value
  trackColor?: string;
  className?: string;
}

export function ProgressBar({
  value,
  height = 4,
  color = 'var(--c-accent)',
  trackColor = 'var(--c-border-s)',
  className = '',
}: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, value));

  return (
    <div
      className={className}
      style={{
        width: '100%',
        height: `${height}px`,
        backgroundColor: trackColor,
        borderRadius: '9999px',
        overflow: 'hidden',
      }}
    >
      <div
        className="progress-fill"
        style={{
          height: '100%',
          width: `${pct}%`,
          backgroundColor: color,
          borderRadius: '9999px',
        }}
      />
    </div>
  );
}
