import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  process.env.EXPO_PUBLIC_SUPABASE_URL,
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
  { auth: { storage: AsyncStorage, persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } }
);

export const DEPARTMENTS = [
  'የሥራ አስፈጻሚ ጽ/ቤት',
  'የትምህርትና ሐዋርያዊ አገልግሎት ክፍል',
  'የቋንቋዎችና ልዩ ፍላጎቶች አገልግሎት ክፍል',
  'የአባላት እንክብካቤ፣ ምክክርና አቅም ማጎልበቻ ክፍል',
  'የባችና መርሐ ግብራት ማስተባበሪያ ክፍል',
  'የመዝሙርና ሥነ ጥበባት ክፍል',
  'የልማትና ገቢ አሰባሰብ ክፍል',
  'ሒሳብና ንብረት ክፍል',
  'የሞያና በጎ አድራጎት ማስተባበሪያ ክፍል',
  'የዕቅድ ክትትል፥ ሪፖርትና መረጃ ማደራጃ ክፍል',
  'የኦዲት አገልግሎት ክፍል',
];

export const STATUS = {
  draft: { label: 'ረቂቅ', color: '#856404', bg: '#FFF3CD' },
  completed: { label: 'ተጠናቋል', color: '#1B4F8A', bg: '#E3EEFA' },
  handed_over: { label: 'ተረክቧል', color: '#004D40', bg: '#E0F2F1' },
};

/** @typedef {{id:string, year:string, title:string, description:string}} HistoryMilestone */
/**
 * @typedef {{id?:string, department:string, year_ec:number, team:string[], period:string,
 *   accomplishments:string, challenges:string, recommendations:string,
 *   status:'draft'|'completed'|'handed_over'}} DepartmentReport
 */

/** @type {HistoryMilestone[]} እውነተኛውን ታሪክ ከክፍሉ አግኝተው ይተኩ */
export const MILESTONES = [
  { id: '1', year: '—', title: 'ምሥረታ', description: 'የግቢ ጉባኤው ምሥረታ ታሪክ እዚህ ይጻፋል።' },
  { id: '2', year: '—', title: 'ዋና ዋና ክንውኖች', description: 'ቀጣይ ክንውኖች እዚህ ይጨመራሉ።' },
];

const CACHE_KEY = '@reports_cache';

export async function fetchReports() {
  const { data: auth } = await supabase.auth.getSession();
  if (!auth.session) {
    await AsyncStorage.removeItem(CACHE_KEY);
    return { reports: [], signedOut: true };
  }
  const { data, error } = await supabase.from('reports').select('*').order('year_ec', { ascending: false });
  if (error) {
    const cached = await AsyncStorage.getItem(CACHE_KEY);
    if (!cached) throw error;
    return { reports: JSON.parse(cached), offline: true };
  }
  // ረቂቆች በስልኩ ላይ አይቀመጡም
  await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(data.filter((r) => r.status !== 'draft')));
  return { reports: data };
}

export async function fetchProfile() {
  const { data: auth } = await supabase.auth.getSession();
  if (!auth.session) return null;
  const { data } = await supabase
    .from('profiles')
    .select('role, department')
    .eq('user_id', auth.session.user.id)
    .maybeSingle();
  return data;
}

const check = ({ data, error }) => {
  if (error?.code === '23505') throw new Error('የዚህ ክፍል የዚህ ዓመት ሪፖርት አስቀድሞ አለ።');
  if (error) throw error;
  if (!data.length) throw new Error('ይህን ሪፖርት ለመቀየር ፈቃድ የለዎትም።');
  return data[0];
};

/** @param {DepartmentReport} report */
export async function saveReport(report) {
  const { id, status, ...fields } = report;
  const changes = { ...fields, status, updated_at: new Date().toISOString() };
  let reportId = id;
  if (!reportId) {
    // አዲስ ሪፖርት መጀመሪያ እንደ ረቂቅ ይገባል
    const row = check(await supabase.from('reports').insert({ ...changes, status: 'draft' }).select());
    if (status === 'draft') return row;
    reportId = row.id;
  }
  return check(await supabase.from('reports').update(changes).eq('id', reportId).select());
}