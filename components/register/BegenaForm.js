import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import QRCode from 'react-native-qrcode-svg';
import { themedCreate } from '../../ThemeContext';
import { registerBegena, newRequestId } from './registerBegena';

const STORE_KEY = '@begena_registration_v2';

// label: በስክሪኑ የሚታየው፣ value: ወደ ሰርቨር የሚላከው
const GENDERS = [{ label: 'ወንድ', value: 'male' }, { label: 'ሴት', value: 'female' }];
const LEVELS = [
  { label: 'ጀማሪ', value: 'beginner' },
  { label: 'መካከለኛ', value: 'intermediate' },
  { label: 'የላቀ', value: 'advanced' },
];
const OWNS = [{ label: 'አለኝ', value: true }, { label: 'የለኝም', value: false }];
const SESSIONS = [
  { label: 'ጠዋት', value: 'morning' },
  { label: 'ከሰዓት', value: 'afternoon' },
  { label: 'ማታ', value: 'evening' },
  { label: 'ቅዳሜና እሁድ', value: 'weekend' },
];
const YEARS = ['1ኛ', '2ኛ', '3ኛ', '4ኛ', '5ኛ'].map((y) => ({ label: y, value: `${y} ዓመት` }));

const EMPTY = { fullName: '', phone: '', gender: '', department: '', year: '', level: '', owns: null, sessions: [], note: '' };

const validate = (v) => {
  const e = {};
  if (!v.fullName.trim()) e.fullName = 'ሙሉ ስም ያስገቡ';
  if (!/^(\+251|0)[79]\d{8}$/.test(v.phone.replace(/\s/g, ''))) e.phone = 'ትክክለኛ ስልክ ቁጥር ያስገቡ';
  if (!v.gender) e.gender = 'ጾታ ይምረጡ';
  if (!v.level) e.level = 'የበገና ልምድዎን ይምረጡ';
  if (v.owns === null) e.owns = 'በገና እንዳለዎት ይምረጡ';
  if (!v.sessions.length) e.sessions = 'ቢያንስ አንድ ጊዜ ይምረጡ';
  return e;
};

function Field({ label, error, ...props }) {
  return (
    <View style={styles.group}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, props.multiline && styles.multiline, error && styles.inputError]}
        placeholderTextColor="#999"
        {...props}
      />
      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

function Chips({ label, options, selected, onPress, error }) {
  return (
    <View style={styles.group}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.chips}>
        {options.map((o) => {
          const on = selected.includes(o.value);
          return (
            <TouchableOpacity key={o.label} style={[styles.chip, on && styles.chipOn]} onPress={() => onPress(o.value)} accessibilityState={{ selected: on }}>
              <Text style={[styles.chipText, on && styles.chipTextOn]}>{o.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

function ConfirmationCard({ registration: r }) {
  return (
    <View style={styles.idCard}>
      <Text style={styles.org}>የወልቂጤ ዩኒቨርሲቲ ግቢ ጉባኤ</Text>
      <Text style={styles.orgSub}>የበገና ትምህርት</Text>
      <Text style={styles.number}>#{r.reg_number}</Text>
      <Text style={styles.meta}>ተመዝጋቢ ቁጥር</Text>
      <Text style={styles.name}>{r.full_name}</Text>
      {!!r.department && <Text style={styles.meta}>{r.department}</Text>}
      {!!r.year && <Text style={styles.meta}>{r.year}</Text>}
      <View style={styles.qr}>
        <QRCode value={r.member_code} size={170} />
      </View>
      <Text style={styles.code}>{r.member_code}</Text>
    </View>
  );
}

export default function BegenaForm({ navigation, onBusyChange }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  // የኔትወርክ ችግር ሲኖር እንደገና መሞከር ሁለት ጊዜ እንዳይመዘግብ
  const requestId = useRef(newRequestId());

  useEffect(() => {
    AsyncStorage.getItem(STORE_KEY)
      .then((saved) => saved && setResult(JSON.parse(saved)))
      .catch((e) => console.error('Error loading begena registration', e));
  }, []);

  useEffect(() => {
    onBusyChange(loading);
  }, [loading]);

  const setField = (key, value) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const toggleSession = (s) =>
    setField('sessions', values.sessions.includes(s) ? values.sessions.filter((x) => x !== s) : [...values.sessions, s]);

  const submit = async () => {
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      Alert.alert('ትኩረት', 'እባክዎን በቀይ የተመለከቱትን ቦታዎች ያስተካክሉ።');
      return;
    }

    setLoading(true);
    try {
      const response = await registerBegena(
        {
          fullName: values.fullName.trim(),
          phone: values.phone.replace(/\s/g, ''),
          gender: values.gender,
          department: values.department.trim(),
          year: values.year,
          level: values.level,
          hasBegena: values.owns,
          preferredTimes: values.sessions,
          comment: values.note.trim(),
        },
        requestId.current,
      );
      if (!response.ok) {
        Alert.alert('ማሳሰቢያ', response.message);
        return;
      }
      const r = response.registration;
      setResult(r);
      AsyncStorage.setItem(STORE_KEY, JSON.stringify(r)).catch((e) => console.error(e));
    } finally {
      setLoading(false);
    }
  };

  const registerAnother = () => {
    AsyncStorage.removeItem(STORE_KEY).catch((e) => console.error(e));
    requestId.current = newRequestId();
    setValues(EMPTY);
    setResult(null);
  };

  if (result) {
    return (
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>🎉 የበገና ምዝገባዎ ተሳክቷል!</Text>
        </View>
        <ConfirmationCard registration={result} />
        <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
          <Text style={styles.buttonText}>ተመለስ</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.link} onPress={registerAnother}>
          <Text style={styles.linkText}>ሌላ ሰው መዝግብ</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
      <View style={styles.photoBanner}>
        <Image source={require('../../assets/begena.jpg')} style={styles.bannerImage} resizeMode="cover" />
        <View style={styles.bannerOverlay}>
          <View style={styles.bannerIcon}>
            <MaterialCommunityIcons name="music" size={32} color="#FFD76A" />
          </View>
          <Text style={styles.photoTitle}>የበገና ትምህርት መመዝገቢያ ፎርም</Text>
          <View style={styles.bannerLine} />
          <Text style={styles.photoSub}>እባክዎ ትክክለኛ እና የተሟላ መረጃዎችን ያስገቡ</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Field label="ሙሉ ስም *" value={values.fullName} onChangeText={(t) => setField('fullName', t)} error={errors.fullName} placeholder="ስም ከነ አያት ያስገቡ" />
        <Field label="ስልክ ቁጥር *" value={values.phone} onChangeText={(t) => setField('phone', t)} error={errors.phone} placeholder="09..." keyboardType="phone-pad" />
        <Chips label="ጾታ *" options={GENDERS} selected={[values.gender]} onPress={(o) => setField('gender', o)} error={errors.gender} />
        <Field label="ትምህርት ክፍል" value={values.department} onChangeText={(t) => setField('department', t)} />
        <Chips label="ዓመት" options={YEARS} selected={[values.year]} onPress={(o) => setField('year', o)} />
        <Chips label="የበገና ልምድ *" options={LEVELS} selected={[values.level]} onPress={(o) => setField('level', o)} error={errors.level} />
        <Chips label="በገና አለዎት? *" options={OWNS} selected={[values.owns]} onPress={(o) => setField('owns', o)} error={errors.owns} />
        <Chips label="የሚመችዎት ጊዜ *" options={SESSIONS} selected={values.sessions} onPress={toggleSession} error={errors.sessions} />
        <Field label="ተጨማሪ አስተያየት" value={values.note} onChangeText={(t) => setField('note', t)} multiline />
      </View>

      <TouchableOpacity style={styles.button} onPress={submit} disabled={loading}>
        {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.buttonText}>መዝግብ</Text>}
      </TouchableOpacity>
      <TouchableOpacity style={styles.link} onPress={() => navigation.navigate('BegenaAdmin')}>
  <Text style={styles.linkText}>Admin ከሆኑ ይግቡ</Text>
</TouchableOpacity>
    </ScrollView>
  );
}

const styles = themedCreate({
  content: { padding: 16, paddingBottom: 24 },
  banner: { backgroundColor: '#004D40', borderRadius: 22, borderWidth: 1.5, borderColor: '#D4A82C', padding: 18, marginBottom: 16, alignItems: 'center' },
  bannerTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
  idCard: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 20, elevation: 3, alignItems: 'center' },
  org: { fontSize: 15, fontWeight: 'bold', color: '#222', textAlign: 'center' },
  orgSub: { fontSize: 12, color: '#666', marginTop: 2 },
  number: { fontSize: 40, fontWeight: 'bold', color: '#004D40', marginTop: 12 },
  name: { fontSize: 20, fontWeight: 'bold', color: '#222', marginTop: 12, textAlign: 'center' },
  meta: { fontSize: 13, color: '#666', marginTop: 2 },
  qr: { backgroundColor: '#FFFFFF', padding: 16, borderRadius: 16, borderWidth: 1, borderColor: '#E8DFC8', marginTop: 16 },
  code: { fontSize: 16, fontWeight: 'bold', color: '#004D40', marginTop: 12 },
  link: { alignItems: 'center', paddingVertical: 14 },
  linkText: { color: '#004D40', fontWeight: 'bold', fontSize: 14 },
  photoBanner: { backgroundColor: '#004D40', borderRadius: 22, borderWidth: 1.5, borderColor: '#D4A82C', overflow: 'hidden', marginBottom: 16 },
  bannerImage: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' },
  bannerOverlay: { backgroundColor: 'rgba(0, 45, 37, 0.68)', alignItems: 'center', paddingVertical: 22, paddingHorizontal: 16 },
  bannerIcon: { width: 60, height: 60, borderRadius: 30, borderWidth: 1.5, borderColor: '#FFD76A', backgroundColor: 'rgba(0, 45, 37, 0.6)', alignItems: 'center', justifyContent: 'center' },
  photoTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginTop: 12 },
  bannerLine: { width: 50, height: 2, backgroundColor: '#D4A82C', marginVertical: 8 },
  photoSub: { color: '#FFFFFF', fontSize: 12, textAlign: 'center' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 16, elevation: 3 },
  group: { marginBottom: 16 },
  label: { fontSize: 13, fontWeight: 'bold', color: '#333', marginBottom: 8 },
  input: { backgroundColor: '#FAF9F6', borderWidth: 1, borderColor: '#DDD', borderRadius: 14, padding: 12, fontSize: 14, color: '#222' },
  multiline: { minHeight: 80, textAlignVertical: 'top' },
  inputError: { borderColor: '#D32F2F' },
  error: { color: '#D32F2F', fontSize: 12, marginTop: 4 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { borderWidth: 1, borderColor: '#DDD', backgroundColor: '#FAF9F6', borderRadius: 14, paddingVertical: 11, paddingHorizontal: 18 },
  chipOn: { backgroundColor: '#004D40', borderColor: '#004D40' },
  chipText: { fontSize: 13, color: '#444' },
  chipTextOn: { color: '#FFF', fontWeight: 'bold' },
  button: { backgroundColor: '#004D40', borderRadius: 28, paddingVertical: 16, alignItems: 'center', marginTop: 14 },
  buttonText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
});