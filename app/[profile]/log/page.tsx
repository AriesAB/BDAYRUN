'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  ChevronLeft, ChevronRight, Activity, Moon, BookOpen,
  Smartphone, Users, Heart
} from 'lucide-react';
import { Chip } from '@/components/ui/Chip';
import { useProfile } from '@/contexts/ProfileContext';
import { useToast } from '@/components/ui/Toast';
import { upsertLog } from '@/lib/queries';
import { DailyLog } from '@/lib/supabase';
import { formatDate, todayStr, daysBetween } from '@/lib/helpers';
import { buttonText, chipOptions, formLabels, sectionLabels } from '@/data/copy';
import { START_DATE_STR, RACE_DATE_STR } from '@/lib/constants';

type RunChoice = 'ran' | 'rest' | null;
type Feel = 'great' | 'good' | 'okay' | 'tough' | null;
type SleepQuality = 'great' | 'good' | 'okay' | 'poor' | null;
type CheckInChoice = 'in' | 'skipped' | null;

function addDays(dateStr: string, n: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() + n);
  return date.toISOString().split('T')[0];
}

function dayOfWeek(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-CA', { weekday: 'long' });
}

export default function LogPage() {
  const { profileId, plan, logs, setLogs, refreshLogs, partnerName } = useProfile();
  const { showToast } = useToast();
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialDate = searchParams.get('date') || todayStr();
  const [date, setDate] = useState(initialDate);

  // Form state
  const [runChoice, setRunChoice] = useState<RunChoice>(null);
  const [distance, setDistance] = useState('');
  const [duration, setDuration] = useState('');
  const [feel, setFeel] = useState<Feel>(null);
  const [sleepHours, setSleepHours] = useState('');
  const [sleepQuality, setSleepQuality] = useState<SleepQuality>(null);
  const [readingMin, setReadingMin] = useState('');
  const [readingTitle, setReadingTitle] = useState('');
  const [screenTime, setScreenTime] = useState('');
  const [checkIn, setCheckIn] = useState<CheckInChoice>(null);
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const planDay = plan.find(d => d.date === date) ?? null;
  const existingLog = logs.find(l => l.date === date) ?? null;
  const today = todayStr();

  // Pre-fill form when date changes or existing log loaded
  const fillForm = useCallback((log: DailyLog | null) => {
    if (!log) {
      setRunChoice(null);
      setDistance('');
      setDuration('');
      setFeel(null);
      setSleepHours('');
      setSleepQuality(null);
      setReadingMin('');
      setReadingTitle('');
      setScreenTime('');
      setCheckIn(null);
      setNotes('');
      return;
    }
    setRunChoice(log.run_distance !== null ? 'ran' : log.run_feeling === null && log.run_duration === null ? 'rest' : null);
    setDistance(log.run_distance !== null ? String(log.run_distance) : '');
    setDuration(log.run_duration !== null ? String(log.run_duration) : '');
    setFeel((log.run_feeling as Feel) ?? null);
    setSleepHours(log.sleep_hours !== null ? String(log.sleep_hours) : '');
    setSleepQuality((log.sleep_quality as SleepQuality) ?? null);
    setReadingMin(log.reading_minutes !== null ? String(log.reading_minutes) : '');
    setReadingTitle(log.reading_title ?? '');
    setScreenTime(log.screen_time !== null ? String(log.screen_time) : '');
    setCheckIn(log.check_in === true ? 'in' : log.check_in === false ? 'skipped' : null);
    setNotes(log.notes ?? '');
  }, []);

  useEffect(() => {
    fillForm(existingLog);
  }, [date, existingLog, fillForm]);

  function navigate(dir: -1 | 1) {
    const next = addDays(date, dir);
    if (next < START_DATE_STR || next > addDays(RACE_DATE_STR, 1)) return;
    setDate(next);
    router.replace(`/${profileId}/log?date=${next}`, { scroll: false });
  }

  async function handleSave() {
    setSaving(true);

    const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

    const logData: Partial<DailyLog> & { profile_id: string; date: string } = {
      profile_id: profileId,
      date,
      run_distance: runChoice === 'ran' && distance ? clamp(parseFloat(distance), 0, 100) : null,
      run_duration: runChoice === 'ran' && duration ? clamp(parseFloat(duration), 0, 600) : null,
      run_feeling: runChoice === 'ran' ? (feel as DailyLog['run_feeling']) : null,
      sleep_hours: sleepHours ? clamp(parseFloat(sleepHours), 0, 24) : null,
      sleep_quality: (sleepQuality as DailyLog['sleep_quality']) ?? null,
      reading_minutes: readingMin ? clamp(parseFloat(readingMin), 0, 1440) : null,
      reading_title: readingTitle ? readingTitle.slice(0, 200) : null,
      screen_time: screenTime ? clamp(parseFloat(screenTime), 0, 24) : null,
      check_in: checkIn === 'in' ? true : checkIn === 'skipped' ? false : null,
      notes: notes ? notes.slice(0, 1000) : null,
    };

    // Optimistic update
    const updatedLogs = existingLog
      ? logs.map(l => (l.date === date && l.profile_id === profileId ? { ...l, ...logData } as DailyLog : l))
      : [...logs, { ...logData, id: `temp-${date}`, created_at: '', updated_at: '' } as DailyLog];
    setLogs(updatedLogs);

    const { error } = await upsertLog(logData);
    setSaving(false);

    if (error) {
      showToast('Save failed. Try again.');
    } else {
      showToast('Logged.');
      // Refresh from Supabase to replace temp IDs with real data
      await refreshLogs();
    }
  }

  const isBeforeTraining = date < START_DATE_STR;
  const isAfterRace = date > RACE_DATE_STR;
  const canNavPrev = date > START_DATE_STR;
  const canNavNext = date <= RACE_DATE_STR;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

      {/* Date navigation */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button
          onClick={() => navigate(-1)}
          disabled={!canNavPrev}
          aria-label="Previous day"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            backgroundColor: 'var(--c-surface)',
            border: '1px solid var(--c-border-s)',
            color: canNavPrev ? 'var(--c-text-2)' : 'var(--c-text-3)',
            cursor: canNavPrev ? 'pointer' : 'not-allowed',
            opacity: canNavPrev ? 1 : 0.4,
          }}
        >
          <ChevronLeft size={18} />
        </button>

        <div style={{ textAlign: 'center' }}>
          <div
            style={{
              fontSize: '28px',
              fontWeight: 900,
              fontFamily: '"Playfair Display", Georgia, serif',
              color: 'var(--c-text-1)',
              lineHeight: 1,
            }}
          >
            {formatDate(date)}
          </div>
          <div
            style={{
              fontSize: '12px',
              color: 'var(--c-text-3)',
              fontFamily: '"DM Sans", system-ui, sans-serif',
              marginTop: '3px',
            }}
          >
            {dayOfWeek(date)}{date === today ? ' — Today' : ''}
          </div>
          {planDay && planDay.km > 0 && (
            <div
              style={{
                fontSize: '11px',
                color: 'var(--c-accent-m)',
                fontFamily: '"JetBrains Mono", monospace',
                marginTop: '3px',
              }}
            >
              {planDay.workout} · {planDay.km}km
            </div>
          )}
        </div>

        <button
          onClick={() => navigate(1)}
          disabled={!canNavNext}
          aria-label="Next day"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            backgroundColor: 'var(--c-surface)',
            border: '1px solid var(--c-border-s)',
            color: canNavNext ? 'var(--c-text-2)' : 'var(--c-text-3)',
            cursor: canNavNext ? 'pointer' : 'not-allowed',
            opacity: canNavNext ? 1 : 0.4,
          }}
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Motivation quote */}
      {planDay?.motivation && (
        <div
          style={{
            borderLeft: '3px solid var(--c-accent-d)',
            paddingLeft: '14px',
            backgroundColor: 'var(--c-surface)',
            borderRadius: '0 12px 12px 0',
            padding: '12px 14px',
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
              borderLeft: '3px solid var(--c-accent-d)',
              paddingLeft: '12px',
            }}
          >
            {planDay.motivation}
          </p>
        </div>
      )}

      {/* ── Running Section ─────────────────────────────────────────────── */}
      <Section icon={<Activity size={15} color="var(--c-accent)" />} title="Running">
        <ChipRow>
          <Chip label={chipOptions.run[0]} active={runChoice === 'ran'} activeColor="sage" onClick={() => setRunChoice('ran')} />
          <Chip label={chipOptions.run[1]} active={runChoice === 'rest'} activeColor="crimson" onClick={() => setRunChoice('rest')} />
        </ChipRow>

        {runChoice === 'ran' && (
          <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <InputRow>
              <InputField
                label={formLabels.distance}
                type="number"
                value={distance}
                onChange={setDistance}
                placeholder={planDay?.km ? String(planDay.km) : '0'}
                step="0.1"
              />
              <InputField
                label={formLabels.duration}
                type="number"
                value={duration}
                onChange={setDuration}
                placeholder={formLabels.placeholders.duration}
                step="1"
              />
            </InputRow>
            <div>
              <Label>{formLabels.feel}</Label>
              <ChipRow>
                {chipOptions.feel.map(f => (
                  <Chip
                    key={f}
                    label={f}
                    active={feel === f.toLowerCase()}
                    activeColor="accent"
                    onClick={() => setFeel(f.toLowerCase() as Feel)}
                  />
                ))}
              </ChipRow>
            </div>
          </div>
        )}
      </Section>

      {/* ── Sleep Section ────────────────────────────────────────────────── */}
      <Section
        icon={<Moon size={15} color="var(--c-steel)" />}
        title="Sleep"
        rightLabel={formLabels.targets.sleep}
      >
        <InputField
          label={formLabels.hours}
          type="number"
          value={sleepHours}
          onChange={setSleepHours}
          placeholder={formLabels.placeholders.sleep}
          step="0.25"
        />
        <div style={{ marginTop: '12px' }}>
          <Label>{formLabels.quality}</Label>
          <ChipRow>
            {chipOptions.sleepQuality.map(q => (
              <Chip
                key={q}
                label={q}
                active={sleepQuality === q.toLowerCase()}
                activeColor="steel"
                onClick={() => setSleepQuality(q.toLowerCase() as SleepQuality)}
              />
            ))}
          </ChipRow>
        </div>
      </Section>

      {/* ── Reading Section ──────────────────────────────────────────────── */}
      <Section
        icon={<BookOpen size={15} color="var(--c-violet)" />}
        title="Reading"
        rightLabel={formLabels.targets.reading}
      >
        <InputRow>
          <InputField
            label={formLabels.minutes}
            type="number"
            value={readingMin}
            onChange={setReadingMin}
            placeholder={formLabels.placeholders.readingMinutes}
            step="5"
          />
          <InputField
            label={formLabels.bookArticle}
            type="text"
            value={readingTitle}
            onChange={setReadingTitle}
            placeholder={formLabels.placeholders.readingTitle}
          />
        </InputRow>
      </Section>

      {/* ── Screen Time Section ──────────────────────────────────────────── */}
      <Section
        icon={<Smartphone size={15} color="var(--c-amber)" />}
        title="Screen Time"
        rightLabel={formLabels.targets.screen}
      >
        <InputField
          label={formLabels.hours}
          type="number"
          value={screenTime}
          onChange={setScreenTime}
          placeholder={formLabels.placeholders.screenTime}
          step="0.25"
        />
      </Section>

      {/* ── Accountability Section ───────────────────────────────────────── */}
      <Section
        icon={<Users size={15} color="var(--c-text-2)" />}
        title={`Check-in with ${partnerName}`}
      >
        <ChipRow>
          <Chip label={chipOptions.accountability[0]} active={checkIn === 'in'} activeColor="sage" onClick={() => setCheckIn('in')} />
          <Chip label={chipOptions.accountability[1]} active={checkIn === 'skipped'} activeColor="crimson" onClick={() => setCheckIn('skipped')} />
        </ChipRow>
      </Section>

      {/* ── Notes Section ────────────────────────────────────────────────── */}
      <Section icon={<Heart size={15} color="var(--c-text-3)" />} title="Notes">
        <textarea
          value={notes}
          onChange={e => setNotes(e.target.value)}
          placeholder={formLabels.placeholders.notes}
          rows={3}
          style={{
            width: '100%',
            backgroundColor: 'var(--c-base)',
            border: '1px solid var(--c-border-s)',
            borderRadius: '12px',
            padding: '12px 14px',
            fontSize: '13px',
            color: 'var(--c-text-1)',
            fontFamily: '"DM Sans", system-ui, sans-serif',
            resize: 'none',
            outline: 'none',
            lineHeight: 1.6,
          }}
          onFocus={e => (e.currentTarget.style.borderColor = 'var(--c-accent-m)')}
          onBlur={e => (e.currentTarget.style.borderColor = 'var(--c-border-s)')}
        />
      </Section>

      {/* Coaching notes */}
      {planDay?.notes && (
        <div
          style={{
            backgroundColor: 'var(--c-elevated)',
            border: '1px solid var(--c-border-s)',
            borderRadius: '16px',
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
            {sectionLabels.coachingNotes}
          </div>
          <p
            style={{
              fontSize: '12px',
              color: 'var(--c-text-3)',
              fontFamily: '"DM Sans", system-ui, sans-serif',
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            {planDay.notes}
          </p>
        </div>
      )}

      {/* Save button */}
      <button
        onClick={handleSave}
        disabled={saving}
        style={{
          width: '100%',
          backgroundColor: saving ? 'var(--c-elevated)' : 'var(--c-accent)',
          color: saving ? 'var(--c-text-3)' : 'var(--c-base)',
          fontWeight: 700,
          fontSize: '15px',
          fontFamily: '"DM Sans", system-ui, sans-serif',
          borderRadius: '12px',
          padding: '14px',
          border: 'none',
          cursor: saving ? 'not-allowed' : 'pointer',
          minHeight: '52px',
          opacity: saving ? 0.7 : 1,
          transition: 'opacity 150ms ease',
        }}
      >
        {saving ? buttonText.saving : existingLog ? buttonText.logUpdate : buttonText.logNew}
      </button>
    </div>
  );
}

// ─── Internal helper components ───────────────────────────────────────────────

function Section({
  icon,
  title,
  rightLabel,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  rightLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: 'var(--c-surface)',
        border: '1px solid var(--c-border-s)',
        borderRadius: '16px',
        padding: '20px',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {icon}
          <span
            style={{
              fontSize: '15px',
              fontWeight: 700,
              color: 'var(--c-text-1)',
              fontFamily: '"DM Sans", system-ui, sans-serif',
            }}
          >
            {title}
          </span>
        </div>
        {rightLabel && (
          <span
            style={{
              fontSize: '11px',
              color: 'var(--c-text-3)',
              fontFamily: '"DM Sans", system-ui, sans-serif',
            }}
          >
            {rightLabel}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}

function ChipRow({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
      {children}
    </div>
  );
}

function InputRow({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
      {children}
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        fontSize: '10px',
        fontWeight: 500,
        letterSpacing: '0.08em',
        color: 'var(--c-text-3)',
        textTransform: 'uppercase',
        marginBottom: '8px',
        fontFamily: '"DM Sans", system-ui, sans-serif',
      }}
    >
      {children}
    </div>
  );
}

function InputField({
  label,
  type,
  value,
  onChange,
  placeholder,
  step,
}: {
  label: string;
  type: 'number' | 'text';
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  step?: string;
}) {
  return (
    <div>
      <Label>{label}</Label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        step={step}
        {...(type === 'number' ? { min: '0' } : {})}
        style={{
          width: '100%',
          backgroundColor: 'var(--c-base)',
          border: '1px solid var(--c-border-s)',
          borderRadius: '12px',
          padding: '12px 14px',
          fontSize: '14px',
          color: 'var(--c-text-1)',
          fontFamily: type === 'number' ? '"JetBrains Mono", monospace' : '"DM Sans", system-ui, sans-serif',
          outline: 'none',
          minHeight: '44px',
        }}
        onFocus={e => (e.currentTarget.style.borderColor = 'var(--c-accent-m)')}
        onBlur={e => (e.currentTarget.style.borderColor = 'var(--c-border-s)')}
      />
    </div>
  );
}
