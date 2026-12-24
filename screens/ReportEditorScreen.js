import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themedCreate, tc } from '../ThemeContext';
import Banner from '../components/Banner';
import { DEPARTMENTS, STATUS, saveReport, setStatus } from '../services/reportsService';
import { useAccess } from '../services/access';

function Field({ label, ...props }) {
  return (
    <View style={styles.group}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, props.multiline && styles.multiline, props.editable === false && styles.readOnly]}
        placeholderTextColor="#999"
        {...props}
      />
    </View>
  );
}

export default function ReportEditorScreen({ navigation, route }) {
  const report = route.params?.report;
  const access = useAccess();
  const [saving, setSaving] = useState(false);
  const [open, setOpen] = useState(false);
  const [department, setDepartment] = useState(report?.department ?? '');
  const [year, setYear] = useState(report ? String(report.year_ec) : '');
  const [team, setTeam] = useState(report?.team.join('፣ ') ?? '');
  const [period, setPeriod] = useState(report?.period ?? '');
  const [accomplishments, setAccomplishments] = useState(report?.accomplishments ?? '');
  const [challenges, setChallenges] = useState(report?.challenges ?? '');
  const [recommendations, setRecommendations] = useState(report?.recommendations ?? '');

  const locked = report?.status === 'locked';
  const editable = !locked;
  const status = report && STATUS[report.status];
  const departments = DEPARTMENTS.filter((d) => access.isAdmin || access.assignments.some((a) => a.department === d));

  useEffect(() => {
    const first = access.assignments[0];
    if (!report && !access.isAdmin && first) {
      setDepartment(first.department);
      setYear(String(first.year_ec));
    }
  }, [access.isAdmin, access.assignments]);

  const save = async (nextStatus) => {
    const yearNumber = Number(year);
    if (!department || !Number.isInteger(yearNumber) || yearNumber < 1980 || yearNumber > 2100) {
      Alert.alert('ትኩረት', 'ክፍል ይምረጡ እና ትክክለኛ ዓመት ያስገቡ (ምሳሌ፦ 2018)።');
      return;
    }
    if (nextStatus === 'submitted' && (!accomplishments.trim() || !recommendations.trim())) {
      Alert.alert('ትኩረት', 'ለማጠናቀቅ ክንውኖችንና ምክረ ሀሳብን ይሙሉ።');
      return;
    }
    setSaving(true);
    try {
      await saveReport({
        id: report?.id,
        status: nextStatus,
        department,
        year_ec: yearNumber,
        team: team.split(/[,፣\n]/).map((n) => n.trim()).filter(Boolean),
        period: period.trim(),
        accomplishments: accomplishments.trim(),
        challenges: challenges.trim(),
        recommendations: recommendations.trim(),
      });
      navigation.goBack();
    } catch (e) {
      Alert.alert('ማስቀመጥ አልተቻለም', e.message);
    } finally {
      setSaving(false);
    }
  };

  const changeStatus = async (nextStatus) => {
    setSaving(true);
    try {
      await setStatus(report.id, nextStatus);
      navigation.goBack();
    } catch (e) {
      Alert.alert('አልተቻለም', e.message);
    } finally {
      setSaving(false);
    }
  };

  const confirmSave = (nextStatus, message) =>
    Alert.alert('ማረጋገጫ', message, [
      { text: 'ተመለስ', style: 'cancel' },
      { text: 'አዎ', onPress: () => save(nextStatus) },
    ]);

  const button = (label, icon, onPress, outline) => (
    <TouchableOpacity style={[styles.button, outline && styles.outline]} onPress={onPress}>
      <MaterialCommunityIcons name={icon} size={20} color={outline ? tc('#004D40') : '#FFF'} />
      <Text style={[styles.buttonText, outline && styles.outlineText]}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
      <Banner
        icon={locked ? 'file-lock-outline' : 'file-document-edit-outline'}
        title="የዓመት ሪፖርት"
        subtitle={locked ? 'ይህ ሪፖርት ተቆልፏል' : 'እባክዎ ትክክለኛ እና የተሟላ መረጃዎችን ያስገቡ'}
      />
      {status && <Text style={[styles.badge, { color: status.color, backgroundColor: status.bg }]}>{status.label}</Text>}

      <View style={styles.card}>
        <Text style={styles.label}>ክፍል *</Text>
        <TouchableOpacity style={[styles.input, styles.select, locked && styles.readOnly]} onPress={() => setOpen(!open)} disabled={locked}>
          <Text style={[styles.value, styles.flex]}>{department || 'ክፍል ይምረጡ'}</Text>
          <MaterialCommunityIcons name={open ? 'chevron-up' : 'chevron-down'} size={22} color={tc('#004D40')} />
        </TouchableOpacity>
        {open &&
          departments.map((d) => (
            <TouchableOpacity key={d} style={[styles.option, department === d && styles.optionOn]} onPress={() => { setDepartment(d); setOpen(false); }}>
              <Text style={[styles.value, department === d && styles.optionText]}>{d}</Text>
            </TouchableOpacity>
          ))}
        <View style={styles.gap} />
        <Field label="ዓመት (ዓ.ም) *" value={year} onChangeText={setYear} keyboardType="number-pad" placeholder="2018" editable={editable} />
        <Field label="የኃላፊነት ዘመን" value={period} onChangeText={setPeriod} editable={editable} />
        <Field label="ሥራ አስፈጻሚዎች (በኮማ ይለዩ)" value={team} onChangeText={setTeam} multiline editable={editable} />
      </View>

      <View style={styles.card}>
        <Field label="ዋና ዋና ክንውኖች" value={accomplishments} onChangeText={setAccomplishments} multiline editable={editable} />
        <Field label="ተግዳሮቶችና ትምህርቶች" value={challenges} onChangeText={setChallenges} multiline editable={editable} />
        <Field label="የሽግግር ምክረ ሀሳብ" value={recommendations} onChangeText={setRecommendations} multiline editable={editable} />
      </View>

      {saving ? (
        <ActivityIndicator color="#004D40" />
      ) : (
        <>
          {(!report || report.status === 'draft' || (access.isAdmin && report.status === 'submitted')) &&
            button('ረቂቅ አስቀምጥ', 'content-save-outline', () => save('draft'), true)}
          {(!report || report.status === 'draft') &&
            button('ሪፖርት አስገባ', 'send', () => confirmSave('submitted', 'ካስገቡ በኋላ መቀየር አይችሉም። ይቀጥሉ?'))}
          {access.isAdmin && report?.status === 'submitted' &&
            button('አረጋግጠህ ቆልፍ', 'lock-check-outline', () => confirmSave('locked', 'ርክክቡን አረጋግጠው ይቆልፉ?'))}
          {access.isAdmin && locked && button('ለእርማት ክፈት', 'lock-open-outline', () => changeStatus('submitted'))}
        </>
      )}
    </ScrollView>
  );
}

const styles = themedCreate({
  screen: { flex: 1, backgroundColor: '#FAF9F6' },
  content: { padding: 16, paddingBottom: 40 },
  flex: { flex: 1 },
  badge: { alignSelf: 'center', fontSize: 13, fontWeight: 'bold', paddingVertical: 5, paddingHorizontal: 16, borderRadius: 16, marginBottom: 14 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 16, marginBottom: 16, elevation: 3 },
  group: { marginBottom: 14 },
  gap: { height: 14 },
  label: { fontSize: 13, fontWeight: 'bold', color: '#004D40', marginBottom: 8 },
  input: { backgroundColor: '#FAF9F6', borderWidth: 1, borderColor: '#DDD', borderRadius: 14, padding: 13, fontSize: 14, color: '#222' },
  multiline: { minHeight: 96, textAlignVertical: 'top' },
  readOnly: { backgroundColor: '#F0F0F0' },
  select: { flexDirection: 'row', alignItems: 'center' },
  value: { fontSize: 14, color: '#222' },
  option: { padding: 13, borderBottomWidth: 1, borderBottomColor: '#ECECEC' },
  optionOn: { backgroundColor: '#004D40', borderRadius: 12 },
  optionText: { color: '#FFFFFF', fontWeight: 'bold' },
  button: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#004D40', borderRadius: 28, paddingVertical: 15, marginBottom: 10 },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 15, marginLeft: 8 },
  outline: { backgroundColor: '#FFFFFF', borderWidth: 1.5, borderColor: '#D4A82C' },
  outlineText: { color: '#004D40' },
});