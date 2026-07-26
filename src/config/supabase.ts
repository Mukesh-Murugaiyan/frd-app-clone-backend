import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { config } from './env.js';

export const isSupabaseConfigured = Boolean(
  config.supabaseUrl &&
  config.supabaseKey &&
  config.supabaseUrl.includes('supabase.co')
);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(config.supabaseUrl, config.supabaseKey)
  : null;

if (isSupabaseConfigured) {
  console.log('⚡ [SUPABASE] Client initialized successfully with URL:', config.supabaseUrl);
} else {
  console.log('ℹ️ [SUPABASE] Credentials not set in .env. Operating in fallback MemoryStore mode until SUPABASE_URL & SUPABASE_ANON_KEY are added.');
}
