import React, { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { View, Text, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themedCreate, tc } from '../ThemeContext';
import Banner from '../components/Banner';
import { fetchReports, MILESTONES, DEPARTMENTS, STATUS } from '../services/reportsService';
import { useAccess } from '../services/access';

const TABS = [{ label: 'ታሪክ', icon: 'history' }, { label: 'ሪፖርትና ርክክብ', icon: 'file-document-outline' }];

function Chips({ label, options, value, onChange }) {
  return (
    <>
      <Text style={styles.filterLabel}>{label}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
        {[null, ...options].map((o) => (
          <TouchableOpacity key={String(o)} style={[styles.chip, value === o && styles.on]} onPress={() => onChange(o)}>
            <Text style={[styles.chipText, value === o && styles.onText]}>{o ?? 'ሁሉም'}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </>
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
  const access = useAccess();
  const [tab, setTab] = useState(0);
  const [state, setState] = useState({ loading: true, reports: [] });
  const [year, setYear] = useState(null);
  const [department, setDepartment] = useState(null);
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState(null);

  const load = async () => {
    setState((s) => ({ ...s, loading: true, failed: false }));
    access.refresh(); // ፈቃዱ እንደገና ይረጋገጣል
    try {
      setState({ loading: false, ...(await fetchReports()) });
    } catch (e) {
      setState({ loading: false, reports: [], failed: true });
    }
  };

  // ከመግቢያ ገጽ ሲመለሱ ሪፖርቶቹ እንደገና ይጫናሉ
  useFocusEffect(useCallback(() => { load(); }, []));

  const years = [...new Set(state.reports.map((r) => r.year_ec))];
  const q = query.trim().toLowerCase();
  const shown = state.reports.filter(
    (r) =>
      (!year || r.year_ec === year) &&
      (!department || r.department === department) &&
      (!q || [r.department, r.accomplishments, r.challenges, r.recommendations, ...r.team].join(' ').toLowerCase().includes(q))
  );

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Banner
          icon={TABS[tab].icon}
          title={tab === 0 ? 'የግቢ ጉባኤያችን ታሪክ' : 'ሪፖርትና ርክክብ'}
          subtitle={tab === 0 ? 'ከምሥረታ እስከ ዛሬ' : 'የየክፍሉ ዓመታዊ ሪፖርቶች'}
        />
        <View style={styles.tabs}>
          {TABS.map((t, i) => (
            <TouchableOpacity key={t.label} style={[styles.tab, tab === i && styles.on]} onPress={() => setTab(i)}>
              <Text style={[styles.chipText, tab === i && styles.onText]}>{t.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {tab === 0 &&
          MILESTONES.map((m, i) => (
            <View key={m.id} style={styles.timelineRow}>
              <View style={styles.rail}>
                <View style={styles.dot} />
                {i < MILESTONES.length - 1 && <View style={styles.railLine} />}
              </View>
              <View style={[styles.card, styles.flex]}>
                <Text style={styles.year}>{m.year}</Text>
                <Text style={styles.title}>{m.title}</Text>
                <Text style={styles.body}>{m.description}</Text>
              </View>
            </View>
          ))}

        {tab === 1 && (
          <>
            <View style={styles.searchBox}>
              <MaterialCommunityIcons name="magnify" size={22} color={tc('#004D40')} />
              <TextInput style={styles.search} placeholder="ፈልግ..." placeholderTextColor="#999" value={query} onChangeText={setQuery} />
            </View>
            <Chips label="ዓመት" options={years} value={year} onChange={setYear} />
            <Chips label="ክፍል" options={DEPARTMENTS} value={department} onChange={setDepartment} />

            {access.canCreate && (
              <TouchableOpacity style={styles.action} onPress={() => navigation.navigate('ReportEditor')}>
                <Text style={styles.onText}>+ አዲስ ሪፖርት</Text>
              </TouchableOpacity>
            )}

            {state.loading && <ActivityIndicator color="#004D40" />}
            {state.offline && <Text style={styles.notice}>ከመስመር ውጭ፦ የተቀመጠ ቅጂ እየታየ ነው</Text>}
            {!access.canCreate && (
              <Text style={styles.notice}>
                ሪፖርት ማስገባት የሚችሉት የተፈቀደላቸው የክፍል ሥራ አስፈጻሚዎች ብቻ ናቸው። ፈቃድ ለማግኘት የግቢ ጉባኤ አስተዳዳሪውን ይጠይቁ።
              </Text>
            )}
            {state.signedOut && (
              <TouchableOpacity
                style={styles.loginButton}
                onPress={() => navigation.navigate('Login')}
                activeOpacity={0.8}
                accessibilityRole="button"
              >
                <Text style={styles.loginButtonText}>ሥራ አስፈጻሚ ከሆኑ ይግቡ</Text>
              </TouchableOpacity>
            )}
            {state.failed && (
              <TouchableOpacity onPress={load}>
                <Text style={styles.notice}>መጫን አልተቻለም። እንደገና ለመሞከር ይንኩ</Text>
              </TouchableOpacity>
            )}
            {!state.loading && !state.failed && !shown.length && (
              <Text style={styles.notice}>ምንም ሪፖርት አልተገኘም</Text>
            )}

            {shown.map((r) => {
              const s = STATUS[r.status];
              const open = openId === r.id;
              return (
                <TouchableOpacity key={r.id} style={[styles.card, styles.reportCard]} onPress={() => setOpenId(open ? null : r.id)} activeOpacity={0.85}>
                  <View style={styles.row}>
                    <View style={styles.flex}>
                      <Text style={styles.title}>{r.department}</Text>
                      <Text style={styles.year}>{r.year_ec} ዓ.ም</Text>
                      <Text style={[styles.badge, { color: s.color, backgroundColor: s.bg }]}>{s.label}</Text>
                    </View>
                    <MaterialCommunityIcons name={open ? 'chevron-up' : 'chevron-down'} size={26} color={tc('#004D40')} />
                  </View>
                  {open && (
                    <>
                      <Section title="ሥራ አስፈጻሚዎች" body={r.team.join('፣ ')} />
                      <Section title="የኃላፊነት ዘመን" body={r.period} />
                      <Section title="ዋና ዋና ክንውኖች" body={r.accomplishments} />
                      <Section title="ተግዳሮቶችና ትምህርቶች" body={r.challenges} />
                      <Section title="የሽግግር ምክረ ሀሳብ" body={r.recommendations} />
                      {access.canEdit(r) && (
                        <TouchableOpacity style={styles.action} onPress={() => navigation.navigate('ReportEditor', { report: r })}>
                          <Text style={styles.onText}>አርትዕ(Edit)</Text>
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
  content: { padding: 16, paddingBottom: 36 },
  flex: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center' },
  tabs: { flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: 28, padding: 5, marginBottom: 16, elevation: 2 },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 11, borderRadius: 23 },
  on: { backgroundColor: '#004D40', borderColor: '#004D40' },
  onText: { color: '#FFFFFF', fontWeight: 'bold' },
  timelineRow: { flexDirection: 'row' },
  rail: { width: 24, alignItems: 'center' },
  dot: { width: 14, height: 14, borderRadius: 7, backgroundColor: '#D4A82C', marginTop: 20 },
  railLine: { flex: 1, width: 2, backgroundColor: '#D4A82C' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 16, marginBottom: 14, elevation: 3 },
  reportCard: { borderLeftWidth: 5, borderLeftColor: '#D4A82C' },
  year: { fontSize: 13, fontWeight: 'bold', color: '#00796B', marginBottom: 6 },
  title: { fontSize: 16, fontWeight: '800', color: '#111111', lineHeight: 25, marginBottom: 4 },
  body: { fontSize: 14, lineHeight: 23, color: '#333' },
  searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 28, paddingHorizontal: 16, marginBottom: 12, elevation: 2 },
  search: { flex: 1, color: '#222', padding: 12 },
  filterLabel: { fontSize: 12, fontWeight: 'bold', color: '#004D40', marginBottom: 6 },
  chipRow: { marginBottom: 12 },
  chip: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 18, borderWidth: 1, borderColor: '#DDD', backgroundColor: '#FFFFFF', marginRight: 8 },
  chipText: { fontSize: 13, color: '#444' },
  action: { backgroundColor: '#004D40', borderRadius: 26, paddingVertical: 14, alignItems: 'center', marginTop: 8, marginBottom: 12 },
  badge: { alignSelf: 'flex-start', fontSize: 12, fontWeight: 'bold', paddingVertical: 3, paddingHorizontal: 10, borderRadius: 10 },
  section: { marginTop: 14, borderTopWidth: 1, borderTopColor: '#ECECEC', paddingTop: 10 },
  sectionTitle: { fontSize: 13, fontWeight: 'bold', color: '#004D40', marginBottom: 4 },
  notice: { textAlign: 'center', color: '#6B7280', marginVertical: 14 },
  loginButton: { backgroundColor: '#004D40', borderRadius: 28, paddingVertical: 15, alignItems: 'center', marginTop: 8 },
  loginButtonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 16 },
});