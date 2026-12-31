import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

// Dashboard > Project Settings > API. Use the anon / publishable key ONLY.
const SUPABASE_URL = 'https://jehgveoxqylckymombym.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_6sWvoa3fjNBLdDBhynw6BQ__QsuXhy-';

export const qaSupabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    storageKey: 'qa-auth',
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});