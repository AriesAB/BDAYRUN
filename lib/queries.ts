import { supabase, DailyLog } from './supabase';

export async function getProfileLogs(profileId: string): Promise<DailyLog[]> {
  const { data, error } = await supabase
    .from('daily_logs')
    .select('*')
    .eq('profile_id', profileId)
    .order('date', { ascending: true });

  if (error) {
    throw new Error(`Failed to fetch logs: ${error.message}`);
  }
  return data ?? [];
}

export async function upsertLog(log: Partial<DailyLog> & { profile_id: string; date: string }) {
  const { data, error } = await supabase
    .from('daily_logs')
    .upsert(log, { onConflict: 'profile_id,date' })
    .select()
    .single();
  return { data, error };
}

export async function resetProfile(profileId: string) {
  const { error } = await supabase
    .from('daily_logs')
    .delete()
    .eq('profile_id', profileId);
  return { error };
}

export async function exportLogs(profileId: string): Promise<DailyLog[]> {
  const { data, error } = await supabase
    .from('daily_logs')
    .select('*')
    .eq('profile_id', profileId)
    .order('date', { ascending: true });

  if (error) {
    throw new Error(`Failed to export logs: ${error.message}`);
  }
  return data ?? [];
}
