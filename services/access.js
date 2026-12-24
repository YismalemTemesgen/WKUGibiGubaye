import { useState, useEffect, useCallback } from 'react';
import { AppState } from 'react-native';
import { supabase } from './reportsService';

const NONE = { isAdmin: false, assignments: [] };

async function fetchAccess() {
  const { data } = await supabase.auth.getSession();
  if (!data.session) return NONE;
  const id = data.session.user.id;
  const [profile, assigned] = await Promise.all([
    supabase.from('profiles').select('role').eq('user_id', id).maybeSingle(),
    supabase.from('exec_assignments').select('department, year_ec').eq('user_id', id).eq('active', true),
  ]);
  return { isAdmin: profile.data?.role === 'gibi_admin', assignments: assigned.data ?? [] };
}

// ለUI ብቻ ነው፤ ትክክለኛው ጥበቃ በዳታቤዙ ነው
export function useAccess() {
  const [access, setAccess] = useState(NONE);
  const refresh = useCallback(() => fetchAccess().then(setAccess).catch(() => setAccess(NONE)), []);

  useEffect(() => {
    refresh();
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') setAccess(NONE);
      else setTimeout(refresh, 0);
    });
    const app = AppState.addEventListener('change', (s) => s === 'active' && refresh());
    return () => {
      data.subscription.unsubscribe();
      app.remove();
    };
  }, [refresh]);

  const canEdit = (r) =>
    access.isAdmin ||
    (r.status === 'draft' && access.assignments.some((a) => a.department === r.department && a.year_ec === r.year_ec));

  return { ...access, canCreate: access.isAdmin || access.assignments.length > 0, canEdit, refresh };
}