'use client';

import { useProfile } from '@/contexts/ProfileContext';
import { Countdown } from '@/components/dashboard/Countdown';
import { StatusMessage } from '@/components/dashboard/StatusMessage';
import { StatCard } from '@/components/ui/StatCard';
import { TodayCard } from '@/components/dashboard/TodayCard';
import { DisciplineSummary } from '@/components/dashboard/DisciplineSummary';
import { WeekGrid } from '@/components/dashboard/WeekGrid';
import { MilestoneCard } from '@/components/dashboard/MilestoneCard';
import { ContractCard } from '@/components/dashboard/ContractCard';
import {
  totalKm,
  streak,
  longest,
  readingTotal,
  readingDays as getReadingDays,
  completionPct,
  currentWeekNum,
  checkInsCount,
  fmtKm,
  plannedKmToDate,
} from '@/lib/helpers';
import { sectionLabels } from '@/data/copy';

export default function DashboardPage() {
  const { profileId, raceKm, partnerName, age, plan, logs } = useProfile();

  const today = new Date().toISOString().split('T')[0];
  const todayLog = logs.find(l => l.date === today) ?? null;
  const todayPlan = plan.find(d => d.date === today) ?? null;

  const km = totalKm(logs);
  const str = streak(logs);
  const long = longest(logs);
  const rTotal = readingTotal(logs);
  const rDays = getReadingDays(logs);
  const pct = completionPct(logs, plan, today);
  const plannedKm = plannedKmToDate(plan, today);
  const weekNum = currentWeekNum(today);
  const checkIns = checkInsCount(logs);

  const isInTrainingPeriod = today >= '2026-02-17' && today <= '2026-04-01';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Countdown hero */}
      <Countdown raceKm={raceKm} />

      {/* Status message */}
      <StatusMessage
        logs={logs}
        completionPct={pct}
        streak={str}
        raceKm={raceKm}
        age={age}
      />

      {/* Stats 2×2 grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <StatCard
          label={sectionLabels.totalDistance.replace('TOTAL ', '')}
          value={fmtKm(km)}
          subtitle={`of ${fmtKm(plannedKm)}km planned`}
          valueColor="var(--c-accent)"
        />
        <StatCard
          label="STREAK"
          value={str}
          subtitle={str === 1 ? 'day logged' : 'days logged'}
          valueColor="var(--c-accent-m)"
        />
        <StatCard
          label="LONGEST RUN"
          value={fmtKm(long)}
          subtitle="km single run"
          valueColor="var(--c-sage)"
        />
        <StatCard
          label={sectionLabels.reading}
          value={Math.round(rTotal / 60 * 10) / 10 || 0}
          subtitle={`${rDays} day${rDays !== 1 ? 's' : ''} read`}
          valueColor="var(--c-violet)"
        />
      </div>

      {/* Today's plan card */}
      {isInTrainingPeriod && todayPlan && (
        <TodayCard
          planDay={todayPlan}
          todayLog={todayLog}
          profileId={profileId}
          today={today}
        />
      )}

      {/* Discipline summary */}
      <DisciplineSummary logs={logs} />

      {/* Current week grid */}
      {weekNum >= 1 && weekNum <= 7 && (
        <WeekGrid
          planDays={plan}
          logs={logs}
          currentWeek={weekNum}
          profileId={profileId}
          raceKm={raceKm}
        />
      )}

      {/* Milestone */}
      <MilestoneCard totalKm={km} />

      {/* Contract */}
      <ContractCard partnerName={partnerName} checkIns={checkIns} />
    </div>
  );
}
