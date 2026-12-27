import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { createClient } from '@supabase/supabase-js';
import { themedCreate } from '../ThemeContext';

// የዚህ ገጽ መግቢያ ከሌላው የአፑ login ጋር እንዳይጋጭ የራሱ client አለው
const supabase = createClient(
  process.env.EXPO_PUBLIC_SUPABASE_URL,
  process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  { auth: { persistSession: false, storageKey: 'begena-admin' } },
);

function Input({ icon, secure, ...props }) {
  const [hidden, setHidden] = useState(!!secure);
  return (
    <View style={styles.inputRow}>
      <MaterialCommunityIcons name={icon} size={22} color="#00796B" />
      <TextInput style={styles.input} placeholderTextColor="#999" autoCapitalize="none" autoCorrect={false} secureTextEntry={hidden} {...props} />
      {secure && (
        <TouchableOpacity onPress={() => setHidden(!hidden)} accessibilityLabel="አሳይ ወይም ደብቅ">
          <MaterialCommunityIcons name={hidden ? 'eye-outline' : 'eye-off-outline'} size={22} color="#777" />
        </TouchableOpacity>
      )}
    </View>
  );
}

export default function BegenaAdminScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [cohort, setCohort] = useState(null);
  const [max, setMax] = useState('');

  const showCohort = (c) => {
    setCohort(c);
    setMax(c ? String(c.max_beginners) : '');
  };

  const run = async (task) => {
    setBusy(true);
    try {
      await task();
    } catch (e) {
      console.log('ADMIN', e.message);
      Alert.alert('ስህተት', e.message);
    } finally {
      setBusy(false);
    }
  };

  const login = () => {
    if (!email.trim() || password.length < 6 || !code) {
      Alert.alert('ትኩረት', 'ኢሜይል፣ የይለፍ ቃል (ቢያንስ 6 ፊደል) እና የማረጋገጫ ኮድ ያስገቡ።');
      return;
    }
    run(async () => {
      const account = { email: email.trim(), password };
      const signIn = await supabase.auth.signInWithPassword(account);
      if (signIn.error) {
        // አዲስ ኢሜይል ከሆነ አካውንት ይፈጠራል
        const signUp = await supabase.auth.signUp(account);
        if (signUp.error || !signUp.data.session) throw new Error('ኢሜይል ወይም የይለፍ ቃል ትክክል አይደለም።');
      }
      const claim = await supabase.rpc('claim_admin', { p_code: code });
      if (claim.error) throw claim.error;
      if (!claim.data) {
        await supabase.auth.signOut();
        throw new Error('የማረጋገጫ ኮዱ ትክክል አይደለም።');
      }
      const current = await supabase.rpc('admin_get_cohort');
      if (current.error) throw current.error;
      showCohort(current.data);
      setLoggedIn(true);
      setCode('');
    });
  };

  const save = (open) => {
    if (!/^\d{1,4}$/.test(max)) {
      Alert.alert('ትኩረት', 'የተማሪዎችን ብዛት በቁጥር ያስገቡ።');
      return;
    }
    run(async () => {
      const { data, error } = await supabase.rpc('admin_save_cohort', { p_max: Number(max), p_open: open });
      if (error) throw error;
      showCohort(data);
      Alert.alert('ተሳክቷል', open ? 'ምዝገባ ተከፍቷል።' : 'ምዝገባ ተዘግቷል።');
    });
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setLoggedIn(false);
    setPassword('');
  };

  const button = (label, onPress, outline) => (
    <TouchableOpacity style={[styles.button, outline && styles.outline]} onPress={onPress} disabled={busy}>
      <Text style={[styles.buttonText, outline && styles.outlineText]}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
      <View style={styles.banner}>
        <View style={styles.bannerIcon}>
          <MaterialCommunityIcons name="shield-account-outline" size={34} color="#FFD76A" />
        </View>
        <Text style={styles.title}>የበገና ምዝገባ አስተዳዳሪ</Text>
        <View style={styles.line} />
        <Text style={styles.sub}>{loggedIn ? 'የጀማሪ ተማሪዎችን ብዛት ይወስኑ' : 'በኢሜይል እና በማረጋገጫ ኮድ ይግቡ'}</Text>
      </View>

      <View style={styles.card}>
        {!loggedIn ? (
          <>
            <Input icon="email-outline" placeholder="ኢሜይል" value={email} onChangeText={setEmail} keyboardType="email-address" />
            <Input icon="lock-outline" placeholder="የይለፍ ቃል" value={password} onChangeText={setPassword} secure />
            <Input icon="shield-key-outline" placeholder="የማረጋገጫ ኮድ" value={code} onChangeText={setCode} secure />
            {button('ግባ', login)}
          </>
        ) : (
          <>
            <Text style={styles.info}>ሁኔታ: {cohort?.status === 'open' ? 'ክፍት' : 'ዝግ'}</Text>
            <Text style={styles.info}>የተመዘገቡ ጀማሪዎች: {cohort?.beginner_count ?? 0}</Text>
            <Input icon="account-group-outline" placeholder="የጀማሪዎች ብዛት" value={max} onChangeText={setMax} keyboardType="number-pad" />
            {button('አስቀምጥና ምዝገባ ክፈት', () => save(true))}
            {button('ምዝገባ ዝጋ', () => save(false), true)}
            {button('ውጣ', logout, true)}
          </>
        )}
        {busy && <ActivityIndicator color="#004D40" style={{ marginTop: 12 }} />}
      </View>
    </ScrollView>
  );
}

const styles = themedCreate({
  content: { padding: 16, paddingBottom: 24 },
  banner: { backgroundColor: '#004D40', borderRadius: 22, borderWidth: 1.5, borderColor: '#D4A82C', padding: 22, marginBottom: 16, alignItems: 'center' },
  bannerIcon: { width: 60, height: 60, borderRadius: 30, borderWidth: 1.5, borderColor: '#FFD76A', alignItems: 'center', justifyContent: 'center' },
  title: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginTop: 12 },
  line: { width: 50, height: 2, backgroundColor: '#D4A82C', marginVertical: 8 },
  sub: { color: '#FFFFFF', fontSize: 12, textAlign: 'center' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 16, elevation: 3 },
  inputRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FAF9F6', borderWidth: 1, borderColor: '#DDD', borderRadius: 14, paddingHorizontal: 14, marginBottom: 12 },
  input: { flex: 1, paddingVertical: 13, marginLeft: 10, fontSize: 14, color: '#222' },
  info: { fontSize: 14, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  button: { backgroundColor: '#004D40', borderRadius: 28, paddingVertical: 15, alignItems: 'center', marginTop: 8 },
  buttonText: { color: '#FFF', fontWeight: 'bold', fontSize: 15 },
  outline: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#004D40' },
  outlineText: { color: '#004D40' },
});