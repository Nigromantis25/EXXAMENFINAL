import { createClient } from '@supabase/supabase-js';

// Vite: define VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY en .env.local o similar
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const hasSupabase = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
export const supabase = hasSupabase ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
