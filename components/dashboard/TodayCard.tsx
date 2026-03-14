import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { PlanDay } from '@/data/plan';
import { DailyLog } from '@/lib/supabase';
import { sectionLabels, buttonText } from '@/data/copy';
import { fmtKm } from '@/lib/helpers';

interface TodayCardProps {
  planDay: PlanDay | null;
  todayLog: DailyLog | null;
  profileId: string;
  today: string;
}

export function TodayCard({ planDay, todayLog, profileId, today }: TodayCardProps) {
  if (!planDay) return null;

  const isLogged = todayLog !== null;
  const logLink = `/${profileId}/log?date=${today}`;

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
        {sectionLabels.today}
      </div>

      {/* Workout + Distance row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
        <div>
          <div
            style={{
              fontSize: '18px',
              fontWeight: 700,
              color: 'var(--c-text-1)',
              fontFamily: '"DM Sans", system-ui, sans-serif',
              lineHeight: 1.2,
            }}
          >
            {planDay.workout}
          </div>
          {planDay.pace !== '—' && (
            <div
              style={{
                fontSize: '11px',
                color: 'var(--c-accent-m)',
                fontFamily: '"JetBrains Mono", monospace',
                marginTop: '3px',
              }}
            >
              {planDay.pace}
            </div>
          )}
        </div>
        {planDay.km > 0 && (
          <div
            style={{
              fontSize: '32px',
              fontWeight: 900,
              fontFamily: '"Playfair Display", Georgia, serif',
              color: 'var(--c-accent)',
              lineHeight: 1,
            }}
          >
            {fmtKm(planDay.km)}
          </div>
        )}
      </div>

      {/* Motivation */}
      <div
        style={{
          borderLeft: '3px solid var(--c-accent-d)',
          paddingLeft: '12px',
          marginBottom: '12px',
          marginTop: '12px',
        }}
      >
        <p
          style={{
            fontSize: '13px',
            fontStyle: 'italic',
            color: 'var(--c-text-2)',
            fontFamily: '"DM Sans", system-ui, sans-serif',
            lineHeight: 1.6,
            margin: 0,
          }}
        >
          {planDay.motivation}
        </p>
      </div>

      {/* Coaching notes */}
      {planDay.notes && (
        <p
          style={{
            fontSize: '11px',
            color: 'var(--c-text-3)',
            fontFamily: '"DM Sans", system-ui, sans-serif',
            lineHeight: 1.6,
            margin: '0 0 16px',
          }}
        >
          {planDay.notes}
        </p>
      )}

      {/* CTA */}
      {isLogged ? (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: 'var(--c-sage)',
            fontSize: '14px',
            fontWeight: 500,
            fontFamily: '"DM Sans", system-ui, sans-serif',
          }}
        >
          <CheckCircle size={16} />
          {buttonText.logged}
        </div>
      ) : (
        <Link
          href={logLink}
          className="btn-magnetic btn-slide"
          style={{
            display: 'block',
            width: '100%',
            textAlign: 'center',
            backgroundColor: 'var(--c-accent)',
            color: 'var(--c-base)',
            fontWeight: 700,
            fontSize: '14px',
            fontFamily: '"DM Sans", system-ui, sans-serif',
            borderRadius: 'var(--r-lg)',
            padding: '16px',
            textDecoration: 'none',
            minHeight: '52px',
            letterSpacing: '0.02em',
          }}
        >
          {buttonText.logToday}
        </Link>
      )}
    </Card>
  );
}
