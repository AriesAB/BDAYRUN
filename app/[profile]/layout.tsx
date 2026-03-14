'use client';

import { use, useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeftRight } from 'lucide-react';
import { NavBar } from '@/components/ui/NavBar';
import { ToastProvider } from '@/components/ui/Toast';
import { ProfileProvider } from '@/contexts/ProfileContext';
import { PROFILES, ProfileId } from '@/lib/constants';
import { buildPlan } from '@/data/plan';
import { getProfileLogs } from '@/lib/queries';
import { DailyLog } from '@/lib/supabase';
import { currentWeekNum, inDangerZone } from '@/lib/helpers';

interface ProfileLayoutProps {
  children: React.ReactNode;
  params: Promise<{ profile: string }>;
}

export default function ProfileLayout({ children, params }: ProfileLayoutProps) {
  const { profile } = use(params);
  const router = useRouter();
  const [logs, setLogs] = useState<DailyLog[]>([]);

  const isValidProfile = profile === 'aries' || profile === 'jonel';
  // Use a safe fallback so hooks never receive an invalid key
  const profileId = (isValidProfile ? profile : 'aries') as ProfileId;
  const profileConfig = PROFILES[profileId];
  const plan = buildPlan(profileConfig.raceKm);

  const [fetchError, setFetchError] = useState(false);

  const fetchLogs = useCallback(async () => {
    try {
      setFetchError(false);
      const data = await getProfileLogs(profileId);
      setLogs(data);
      return data;
    } catch {
      setFetchError(true);
      return [];
    }
  }, [profileId]);

  useEffect(() => {
    if (isValidProfile) fetchLogs();
  }, [fetchLogs, isValidProfile]);

  useEffect(() => {
    if (!isValidProfile) router.replace('/');
  }, [isValidProfile, router]);

  const weekNum = currentWeekNum();
  const dangerZone = inDangerZone(weekNum);

  if (!isValidProfile) return null;

  return (
    <div data-profile={profileId} style={{ minHeight: '100dvh', backgroundColor: 'var(--c-deep)' }}>
      {/* Sticky header */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
          backgroundColor: 'rgba(8, 9, 12, 0.92)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--c-border-s)',
        }}
      >
        <div
          style={{
            maxWidth: '448px',
            margin: '0 auto',
            padding: '0 20px',
            height: '56px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Brand mark */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span
              style={{
                fontSize: '26px',
                fontWeight: 900,
                fontFamily: '"Playfair Display", Georgia, serif',
                color: 'var(--c-accent)',
                lineHeight: 1,
                letterSpacing: '-0.03em',
              }}
            >
              {profileConfig.raceKm}
            </span>
            <span
              style={{
                fontSize: '10px',
                color: 'var(--c-text-3)',
                fontFamily: '"DM Sans", system-ui, sans-serif',
                lineHeight: 1.2,
              }}
            >
              km @ /{' '}
              {profileConfig.raceKm === 30 ? '30' : '34'} yrs
            </span>
            {dangerZone && (
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--c-crimson)',
                  display: 'inline-block',
                  marginLeft: '4px',
                  flexShrink: 0,
                }}
              />
            )}
          </div>

          {/* Profile switch */}
          <Link
            href="/"
            onClick={() => localStorage.removeItem('lastProfile')}
            className="header-switch"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: 'var(--c-surface)',
              border: '1px solid var(--c-border-s)',
              borderRadius: '9999px',
              padding: '6px 12px',
              fontSize: '12px',
              fontWeight: 500,
              color: 'var(--c-text-2)',
              fontFamily: '"DM Sans", system-ui, sans-serif',
              textDecoration: 'none',
              minHeight: '32px',
            }}
          >
            <ArrowLeftRight size={12} />
            {profileConfig.name}
          </Link>
        </div>
      </header>

      {/* Content area */}
      <ToastProvider>
        <ProfileProvider
          profileId={profileId}
          raceKm={profileConfig.raceKm}
          profileName={profileConfig.name}
          partnerName={profileConfig.partnerName}
          age={profileConfig.age}
          plan={plan}
          initialLogs={logs}
          onRefresh={fetchLogs}
        >
          <main
            style={{
              maxWidth: '448px',
              margin: '0 auto',
              padding: '24px 20px 96px',
              minHeight: 'calc(100dvh - 56px)',
            }}
          >
            {fetchError && (
              <div
                style={{
                  backgroundColor: 'var(--c-crimson-d)',
                  border: '1px solid var(--c-crimson)',
                  borderRadius: '12px',
                  padding: '12px 16px',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span style={{ fontSize: '13px', color: 'var(--c-crimson)', fontFamily: '"DM Sans", system-ui, sans-serif' }}>
                  Failed to load data. Check your connection.
                </span>
                <button
                  onClick={() => fetchLogs()}
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: 'var(--c-crimson)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: '"DM Sans", system-ui, sans-serif',
                    padding: '4px 8px',
                  }}
                >
                  Retry
                </button>
              </div>
            )}
            {children}
          </main>
        </ProfileProvider>
      </ToastProvider>

      {/* Bottom nav */}
      <NavBar profileId={profileId} />
    </div>
  );
}
