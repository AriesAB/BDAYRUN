'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { profileSelect } from '@/data/copy';

export default function ProfileSelectPage() {
  const router = useRouter();

  // Auto-redirect if last profile is stored
  useEffect(() => {
    const last = localStorage.getItem('lastProfile');
    if (last === 'aries' || last === 'jonel') {
      router.replace(`/${last}`);
    }
  }, [router]);

  function selectProfile(id: 'aries' | 'jonel') {
    localStorage.setItem('lastProfile', id);
    router.push(`/${id}`);
  }

  const profiles = [
    { id: 'aries' as const, name: 'Aries', subtitle: profileSelect.ariesSubtitle },
    { id: 'jonel' as const, name: 'Jonel', subtitle: profileSelect.jonelSubtitle },
  ];

  return (
    <div
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '0 20px',
        paddingTop: 'max(10vh, 60px)',
        backgroundColor: 'var(--c-deep)',
      }}
    >
      <div style={{ width: '100%', maxWidth: '360px' }}>
        {/* Brand mark */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div
            style={{
              fontSize: '120px',
              fontWeight: 900,
              fontFamily: '"Playfair Display", Georgia, serif',
              color: 'var(--c-accent)',
              lineHeight: 0.9,
              letterSpacing: '-0.04em',
            }}
          >
            BDAY
          </div>
          <div
            style={{
              fontSize: '13px',
              color: 'var(--c-text-3)',
              fontFamily: '"DM Sans", system-ui, sans-serif',
              marginTop: '8px',
              letterSpacing: '0.04em',
            }}
          >
            RUN
          </div>
          {/* Rule */}
          <div
            style={{
              width: '64px',
              height: '1px',
              backgroundColor: 'var(--c-accent-d)',
              margin: '28px auto',
            }}
          />
          {/* Tagline */}
          <div
            style={{
              fontSize: '13px',
              fontStyle: 'italic',
              color: 'var(--c-text-2)',
              fontFamily: '"DM Sans", system-ui, sans-serif',
            }}
          >
            {profileSelect.tagline}
          </div>
        </div>

        {/* WHO'S TRAINING label */}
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
          {profileSelect.prompt}
        </div>

        {/* Profile cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {profiles.map(({ id, name, subtitle }) => (
            <button
              key={id}
              onClick={() => selectProfile(id)}
              className="btn-magnetic"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: 'var(--c-surface)',
                border: '1px solid var(--c-border)',
                borderRadius: 'var(--r-lg)',
                padding: '24px 20px',
                cursor: 'pointer',
                textAlign: 'left',
                minHeight: '80px',
                width: '100%',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.backgroundColor = 'var(--c-elevated)';
                e.currentTarget.style.borderColor = 'var(--c-accent-d)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.backgroundColor = 'var(--c-surface)';
                e.currentTarget.style.borderColor = 'var(--c-border)';
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '18px',
                    fontWeight: 700,
                    color: 'var(--c-text-1)',
                    fontFamily: '"DM Sans", system-ui, sans-serif',
                    marginBottom: '3px',
                  }}
                >
                  {name}
                </div>
                <div
                  style={{
                    fontSize: '12px',
                    color: 'var(--c-text-3)',
                    fontFamily: '"DM Sans", system-ui, sans-serif',
                  }}
                >
                  {subtitle}
                </div>
              </div>
              <ChevronRight size={18} color="var(--c-text-3)" />
            </button>
          ))}
        </div>

        {/* Footer */}
        <div
          style={{
            textAlign: 'center',
            marginTop: '36px',
            fontSize: '11px',
            color: 'var(--c-text-3)',
            fontFamily: '"DM Sans", system-ui, sans-serif',
          }}
        >
          {profileSelect.footer}
        </div>
      </div>
    </div>
  );
}
