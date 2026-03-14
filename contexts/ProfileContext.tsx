'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { DailyLog } from '@/lib/supabase';
import { PlanDay } from '@/data/plan';
import { ProfileId } from '@/lib/constants';

interface ProfileContextValue {
  profileId: ProfileId;
  raceKm: 30 | 34;
  profileName: string;
  partnerName: string;
  age: number;
  plan: PlanDay[];
  logs: DailyLog[];
  setLogs: (logs: DailyLog[]) => void;
  refreshLogs: () => Promise<void>;
}

const ProfileContext = createContext<ProfileContextValue | null>(null);

interface ProfileProviderProps {
  children: ReactNode;
  profileId: ProfileId;
  raceKm: 30 | 34;
  profileName: string;
  partnerName: string;
  age: number;
  plan: PlanDay[];
  initialLogs: DailyLog[];
  onRefresh: () => Promise<DailyLog[]>;
}

export function ProfileProvider({
  children,
  profileId,
  raceKm,
  profileName,
  partnerName,
  age,
  plan,
  initialLogs,
  onRefresh,
}: ProfileProviderProps) {
  const [logs, setLogs] = useState<DailyLog[]>(initialLogs);

  const refreshLogs = useCallback(async () => {
    const fresh = await onRefresh();
    setLogs(fresh);
  }, [onRefresh]);

  return (
    <ProfileContext.Provider value={{ profileId, raceKm, profileName, partnerName, age, plan, logs, setLogs, refreshLogs }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be used within ProfileProvider');
  return ctx;
}
