import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { themedCreate } from '../ThemeContext';
import { DEPARTMENTS, fetchProfile, saveReport } from '../services/reportsService';

function Field({ label, ...props }) {
  return (
    <View style={styles.group}>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={[styles.input, props.multiline && styles.multiline]} placeholderTextColor="#999" {...props} />
    </View>
  );
}

export default function ReportEditorScreen({ navigation, route }) {
  const report = route.params?.report;
  const [profile, setProfile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [department, setDepartment] = useState(report?.department ?? '');
  const [year, setYear] = useState(report ? String(report.year_ec) : '');
  const [team, setTeam] = useState(report?.team.join('፣ ') ?? '');
  const [period, setPeriod] = useState(report?.period ?? '');
  const [accomplishments, setAccomplishments] = useState(report?.accomplishments ?? '');
  const [challenges, setChallenges] = useState(report?.challenges ?? '');
  const [recommendations, setRecommendations] = useState(report?.recommendations ?? '');

  useEffect(() => {
    fetchProfile().then((p) => {
      setProfile(p);
      if (p?.role === 'executive') setDepartment(p.department);
    });
  }, []);

  const save = async (status) => {
    const yearNumber = Number(year);
    if (!department || !Number.isInteger(yearNumber) || yearNumber < 1980 || yearNumber > 2100) {
      Alert.alert('ትኩረት', 'ክፍል ይምረጡ እና ትክክለኛ ዓመት ያስገቡ (ምሳሌ፦ 2018)።');
      return;
    }
    if (status !== 'draft' && (!accomplishments.trim() || !recommendations.trim())) {
      Alert.alert('ትኩረት', 'ለማጠናቀቅ ክንውኖችንና ምክረ ሀሳብን ይሙሉ።');
      return;
    }
    setSaving(true);
    try {
      await saveReport({
        id: report?.id,
        status,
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

  const confirmSave = (status, message) =>
    Alert.alert('ማረጋገጫ', message, [
      { text: 'ተመለስ', style: 'cancel' },
      { text: 'አዎ', onPress: () => save(status) },
    ]);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
      <Text style={styles.label}>ክፍል *</Text>
      <View style={styles.chips}>
        {DEPARTMENTS.filter((d) => profile?.role === 'admin' || d === department).map((d) => (
          <TouchableOpacity key={d} style={[styles.chip, department === d && styles.chipOn]} onPress={() => setDepartment(d)}>
            <Text style={[styles.chipText, department === d && styles.chipTextOn]}>{d}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Field label="ዓመት (ዓ.ም) *" value={year} onChangeText={setYear} keyboardType="number-pad" placeholder="2018" />
      <Field label="ሥራ አስፈጻሚዎች (በኮማ ይለዩ)" value={team} onChangeText={setTeam} multiline />
      <Field label="የኃላፊነት ዘመን" value={period} onChangeText={setPeriod} />
      <Field label="ዋና ዋና ክንውኖች" value={accomplishments} onChangeText={setAccomplishments} multiline />
      <Field label="ተግዳሮቶችና ትምህርቶች" value={challenges} onChangeText={setChallenges} multiline />
      <Field label="የሽግግር ምክረ ሀሳብ" value={recommendations} onChangeText={setRecommendations} multiline />

      {saving ? (
        <ActivityIndicator color="#004D40" />
      ) : (
        <>
          {report?.status !== 'handed_over' && (
            <>
              <TouchableOpacity style={styles.secondary} onPress={() => save('draft')}>
                <Text style={styles.chipText}>ረቂቅ አስቀምጥ</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={() => confirmSave('completed', 'ሪፖርቱ ተጠናቋል?')}>
                <Text style={styles.chipTextOn}>አጠናቅ</Text>
              </TouchableOpacity>
            </>
          )}
          {profile?.role === 'admin' && report && report.status !== 'draft' && (
            <TouchableOpacity style={styles.button} onPress={() => confirmSave('handed_over', 'አዲሱ ቡድን መረከቡን አረጋግጠዋል?')}>
              <Text style={styles.chipTextOn}>ተረክቧል</Text>
            </TouchableOpacity>
          )}
        </>
      )}
    </ScrollView>
  );
}

const styles = themedCreate({
  screen: { flex: 1, backgroundColor: '#FAF9F6' },
  content: { padding: 16, paddingBottom: 40 },
  group: { marginBottom: 14 },
  label: { fontSize: 13, fontWeight: 'bold', color: '#333', marginBottom: 8 },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 14, padding: 12, fontSize: 14, color: '#222' },
  multiline: { minHeight: 90, textAlignVertical: 'top' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  chip: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 18, borderWidth: 1, borderColor: '#DDD', backgroundColor: '#FFFFFF' },
  chipOn: { backgroundColor: '#004D40', borderColor: '#004D40' },
  chipText: { fontSize: 13, color: '#444' },
  chipTextOn: { color: '#FFFFFF', fontWeight: 'bold' },
  secondary: { borderWidth: 1, borderColor: '#DDD', backgroundColor: '#FFFFFF', borderRadius: 26, paddingVertical: 14, alignItems: 'center', marginBottom: 10 },
  button: { backgroundColor: '#004D40', borderRadius: 26, paddingVertical: 15, alignItems: 'center', marginBottom: 10 },
});