import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { themedCreate } from '../../ThemeContext';

const BOT_TOKEN = process.env.EXPO_PUBLIC_BOT_TOKEN_MEMBER;
const CHAT_ID = process.env.EXPO_PUBLIC_CHAT_ID_BEGENA;
const STORE_KEY = '@begena_registration';

const GENDERS = ['ወንድ', 'ሴት'];
const LEVELS = ['ጀማሪ', 'መካከለኛ', 'የላቀ'];
const OWNS = ['አለኝ', 'የለኝም'];
const SESSIONS = ['ጠዋት', 'ከሰዓት', 'ማታ', 'ቅዳሜና እሁድ']; // ትክክለኛ ሰዓቶችን ያስገቡ

const EMPTY = { fullName: '', phone: '', gender: '', department: '', level: '', owns: '', sessions: [], note: '' };

const validate = (v) => {
  const e = {};
  if (!v.fullName.trim()) e.fullName = 'ሙሉ ስም ያስገቡ';
  if (!/^(\+251|0)[79]\d{8}$/.test(v.phone.replace(/\s/g, ''))) e.phone = 'ትክክለኛ ስልክ ቁጥር ያስገቡ';
  if (!v.gender) e.gender = 'ጾታ ይምረጡ';
  if (!v.level) e.level = 'የበገና ልምድዎን ይምረጡ';
  if (!v.owns) e.owns = 'በገና እንዳለዎት ይምረጡ';
  if (!v.sessions.length) e.sessions = 'ቢያንስ አንድ ጊዜ ይምረጡ';
  return e;
};

const clean = (s) => String(s).replace(/[*_`\[\]]/g, '');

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
          const on = selected.includes(o);
          return (
            <TouchableOpacity key={o} style={[styles.chip, on && styles.chipOn]} onPress={() => onPress(o)} accessibilityState={{ selected: on }}>
              <Text style={[styles.chipText, on && styles.chipTextOn]}>{o}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

export default function BegenaForm({ navigation, onBusyChange }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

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
    if (!BOT_TOKEN || !CHAT_ID) {
      Alert.alert('ስህተት', 'የበገና ምዝገባ ቦት መረጃ በ .env ፋይል ውስጥ አልተገኘም!');
      return;
    }

    setLoading(true);
    const id = `BEG-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const text = [
      '🎵 *አዲስ የበገና ምዝገባ*',
      `መለያ: ${id}`,
      `ሙሉ ስም: ${clean(values.fullName.trim())}`,
      `ስልክ: ${clean(values.phone.trim())}`,
      `ጾታ: ${values.gender}`,
      `ትምህርት ክፍል: ${clean(values.department.trim()) || 'ያልተጠቀሰ'}`,
      `ልምድ: ${values.level}`,
      `በገና: ${values.owns}`,
      `የሚመች ጊዜ: ${values.sessions.join('፣ ')}`,
      `አስተያየት: ${clean(values.note.trim()) || 'የለም'}`,
    ].join('\n');

    try {
      const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: CHAT_ID, text, parse_mode: 'Markdown' }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        Alert.alert('ስህተት', `መረጃውን መላክ አልተቻለም፦ ${data.description || ''}`);
        return;
      }
      const saved = { id, name: values.fullName.trim() };
      setResult(saved);
      // መላኩ ተሳክቷል፤ የማስቀመጥ ችግር የኔትወርክ ስህተት ሆኖ አይታይም
      AsyncStorage.setItem(STORE_KEY, JSON.stringify(saved)).catch((e) => console.error(e));
    } catch (e) {
      Alert.alert('ስህተት', 'የኔትወርክ ችግር አጋጥሟል። የኢንተርኔት ግንኙነትዎን ያረጋግጡ።');
    } finally {
      setLoading(false);
    }
  };

  if (result) {
    return (
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>🎉 የበገና ምዝገባዎ ተሳክቷል!</Text>
          <Text style={styles.bannerSub}>{result.name}</Text>
          <Text style={styles.bannerSub}>{result.id}</Text>
        </View>
        <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
          <Text style={styles.buttonText}>ተመለስ</Text>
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
        <Chips label="የበገና ልምድ *" options={LEVELS} selected={[values.level]} onPress={(o) => setField('level', o)} error={errors.level} />
        <Chips label="በገና አለዎት? *" options={OWNS} selected={[values.owns]} onPress={(o) => setField('owns', o)} error={errors.owns} />
        <Chips label="የሚመችዎት ጊዜ *" options={SESSIONS} selected={values.sessions} onPress={toggleSession} error={errors.sessions} />
        <Field label="ተጨማሪ አስተያየት" value={values.note} onChangeText={(t) => setField('note', t)} multiline />
      </View>

      <TouchableOpacity style={styles.button} onPress={submit} disabled={loading}>
        {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.buttonText}>መዝግብ</Text>}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = themedCreate({
  content: { padding: 16, paddingBottom: 24 },
  banner: { backgroundColor: '#004D40', borderRadius: 22, borderWidth: 1.5, borderColor: '#D4A82C', padding: 22, marginBottom: 16, alignItems: 'center' },
  bannerTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginBottom: 8 },
  bannerSub: { color: '#CDE5E0', fontSize: 12, textAlign: 'center' },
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