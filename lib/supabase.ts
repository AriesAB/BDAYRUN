import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl) throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL');
if (!supabaseAnonKey) throw new Error('Missing NEXT_PUBLIC_SUPABASE_ANON_KEY');

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type DailyLog = {
  id: string;
  profile_id: 'aries' | 'jonel';
  date: string; // 'YYYY-MM-DD'
  run_distance: number | null;
  run_duration: number | null;
  run_feeling: 'great' | 'good' | 'okay' | 'tough' | null;
  sleep_hours: number | null;
  sleep_quality: 'great' | 'good' | 'okay' | 'poor' | null;
  screen_time: number | null;
  reading_minutes: number | null;
  reading_title: string | null;
  check_in: boolean | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
};
