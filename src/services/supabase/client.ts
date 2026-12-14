import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const env = typeof import.meta !== 'undefined' ? ((import.meta as any).env as Record<string, string | undefined>) || {} : {};
const procEnv: Record<string, string | undefined> = typeof process !== 'undefined' ? (process.env as any) || {} : {};

const supabaseUrl =
  env.EXPO_PUBLIC_SUPABASE_URL ||
  env.VITE_SUPABASE_URL ||
  procEnv.EXPO_PUBLIC_SUPABASE_URL ||
  'https://qkfymkhckbwufdbbwzcj.supabase.co';
const supabaseKey =
  env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  env.EXPO_PUBLIC_SUPABASE_ANON_KEY ||
  env.VITE_SUPABASE_ANON_KEY ||
  procEnv.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  procEnv.EXPO_PUBLIC_SUPABASE_ANON_KEY ||
  'sb_publishable_xe0Z2hfv_5gMRn-eX7fSKA_tXp8J273';

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseKey &&
  !supabaseUrl.includes('placeholder') &&
  supabaseUrl.startsWith('https://')
);

export const supabase = createClient(
  supabaseUrl || 'https://unconfigured.supabase.co',
  supabaseKey || 'unconfigured-key',
  {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: Platform.OS === 'web',
    },
  }
);
