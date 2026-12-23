import React, { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { View, Text, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { themedCreate } from '../ThemeContext';
import { fetchReports, fetchProfile, MILESTONES, DEPARTMENTS, STATUS } from '../services/reportsService';

const TABS = ['ታሪክ', 'ሪፖርትና ርክክብ'];

function Chips({ options, value, onChange }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
      {[null, ...options].map((o) => (
        <TouchableOpacity key={String(o)} style={[styles.chip, value === o && styles.chipOn]} onPress={() => onChange(o)}>
          <Text style={[styles.chipText, value === o && styles.chipTextOn]}>{o ?? 'ሁሉም'}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

function Section({ title, body }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.body}>{body || 'አልተጻፈም'}</Text>
    </View>
  );
}

export default function HistoryScreen({ navigation }) {
  const [profile, setProfile] = useState(null);
  const [tab, setTab] = useState(0);
  const [state, setState] = useState({ loading: true, reports: [] });
  const [year, setYear] = useState(null);
  const [department, setDepartment] = useState(null);
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState(null);

  const load = async () => {
    setState((s) => ({ ...s, loading: true, failed: false }));
    try {
      setProfile(await fetchProfile());
      setState({ loading: false, ...(await fetchReports()) });
    } catch (e) {
      setState({ loading: false, reports: [], failed: true });
    }
  };

  // ከመግቢያ ገጽ ሲመለሱ ሪፖርቶቹ እንደገና ይጫናሉ
  useFocusEffect(
    useCallback(() => {
      load();
    }, [])
  );

  const years = [...new Set(state.reports.map((r) => r.year_ec))];
  const q = query.trim().toLowerCase();
  const shown = state.reports.filter(
    (r) =>
      (!year || r.year_ec === year) &&
      (!department || r.department === department) &&
      (!q ||
        [r.department, r.accomplishments, r.challenges, r.recommendations, ...r.team]
          .join(' ')
          .toLowerCase()
          .includes(q))
  );

  return (
    <View style={styles.screen}>
      <View style={styles.tabs}>
        {TABS.map((t, i) => (
          <TouchableOpacity key={t} style={[styles.tab, tab === i && styles.chipOn]} onPress={() => setTab(i)}>
            <Text style={[styles.chipText, tab === i && styles.chipTextOn]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {tab === 0 &&
          MILESTONES.map((m) => (
            <View key={m.id} style={styles.card}>
              <Text style={styles.sectionTitle}>{m.year}</Text>
              <Text style={styles.title}>{m.title}</Text>
              <Text style={styles.body}>{m.description}</Text>
            </View>
          ))}

        {tab === 1 && (
          <>
            <TextInput style={styles.search} placeholder="ፈልግ..." placeholderTextColor="#999" value={query} onChangeText={setQuery} />
            <Chips options={years} value={year} onChange={setYear} />
            <Chips options={DEPARTMENTS} value={department} onChange={setDepartment} />

            {(profile?.role === 'admin' || profile?.role === 'executive') && (
              <TouchableOpacity style={styles.action} onPress={() => navigation.navigate('ReportEditor')}>
                <Text style={styles.chipTextOn}>+ አዲስ ሪፖርት</Text>
              </TouchableOpacity>
            )}

            {state.loading && <ActivityIndicator color="#004D40" />}
            {state.offline && <Text style={styles.notice}>ከመስመር ውጭ፦ የተቀመጠ ቅጂ እየታየ ነው</Text>}
            {state.signedOut && <Text style={styles.notice}>ሪፖርቶችን ለማየት ይግቡ</Text>}
            {state.failed && (
              <TouchableOpacity onPress={load}>
                <Text style={styles.notice}>መጫን አልተቻለም። እንደገና ለመሞከር ይንኩ</Text>
              </TouchableOpacity>
            )}
            {!state.loading && !state.failed && !state.signedOut && !shown.length && (
              <Text style={styles.notice}>ምንም ሪፖርት አልተገኘም</Text>
            )}

            {shown.map((r) => {
              const s = STATUS[r.status];
              const open = openId === r.id;
              return (
                <TouchableOpacity key={r.id} style={styles.card} onPress={() => setOpenId(open ? null : r.id)} activeOpacity={0.85}>
                  <Text style={styles.title}>{r.department} • {r.year_ec} ዓ.ም</Text>
                  <Text style={[styles.badge, { color: s.color, backgroundColor: s.bg }]}>{s.label}</Text>
                  {open && (
                    <>
                      <Section title="ሥራ አስፈጻሚዎች" body={r.team.join('፣ ')} />
                      <Section title="የኃላፊነት ዘመን" body={r.period} />
                      <Section title="ዋና ዋና ክንውኖች" body={r.accomplishments} />
                      <Section title="ተግዳሮቶችና ትምህርቶች" body={r.challenges} />
                      <Section title="የሽግግር ምክረ ሀሳብ" body={r.recommendations} />
                      {(profile?.role === 'admin' ||
                        (profile?.role === 'executive' && profile.department === r.department && r.status !== 'handed_over')) && (
                        <TouchableOpacity style={styles.action} onPress={() => navigation.navigate('ReportEditor', { report: r })}>
                          <Text style={styles.chipTextOn}>አርትዕ</Text>
                        </TouchableOpacity>
                      )}
                    </>
                  )}
                </TouchableOpacity>
              );
            })}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = themedCreate({
  screen: { flex: 1, backgroundColor: '#FAF9F6' },
  tabs: { flexDirection: 'row', gap: 8, padding: 16, paddingBottom: 0 },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 12, borderRadius: 22, backgroundColor: '#F0F0F0' },
  content: { padding: 16, paddingBottom: 36 },
  search: { backgroundColor: '#FFFFFF', color: '#222', borderWidth: 1, borderColor: '#DDD', borderRadius: 14, padding: 12, marginBottom: 10 },
  chipRow: { marginBottom: 10 },
  chip: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 18, borderWidth: 1, borderColor: '#DDD', backgroundColor: '#FFFFFF', marginRight: 8 },
  chipOn: { backgroundColor: '#004D40', borderColor: '#004D40' },
  chipText: { fontSize: 13, color: '#444' },
  chipTextOn: { color: '#FFFFFF', fontWeight: 'bold' },
  action: { backgroundColor: '#004D40', borderRadius: 24, paddingVertical: 12, alignItems: 'center', marginTop: 8, marginBottom: 12 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 16, marginBottom: 12, elevation: 3 },
  title: { fontSize: 16, fontWeight: 'bold', color: '#222', marginBottom: 6 },
  badge: { alignSelf: 'flex-start', fontSize: 12, fontWeight: 'bold', paddingVertical: 3, paddingHorizontal: 10, borderRadius: 10 },
  section: { marginTop: 12 },
  sectionTitle: { fontSize: 13, fontWeight: 'bold', color: '#004D40', marginBottom: 4 },
  body: { fontSize: 14, lineHeight: 22, color: '#333' },
  notice: { textAlign: 'center', color: '#6B7280', marginVertical: 12 },
});