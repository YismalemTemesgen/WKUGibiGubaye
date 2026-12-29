import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, Alert, StyleSheet } from 'react-native';
import { qaSupabase } from '../qaSupabase';

export default function EmailSignIn() {
  const [isNew, setIsNew] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!email.trim() || password.length < 8 || (isNew && !name.trim())) {
      Alert.alert('', 'ሁሉንም ይሙሉ። የይለፍ ቃል ቢያንስ 8 ፊደላት ይሁን።');
      return;
    }
    setBusy(true);
    const credentials = { email: email.trim().toLowerCase(), password };
    const { data, error } = isNew
      ? await qaSupabase.auth.signUp({
          ...credentials,
          options: { data: { full_name: name.trim(), name: name.trim() } },
        })
      : await qaSupabase.auth.signInWithPassword(credentials);
    setBusy(false);
    if (error) Alert.alert('አልተሳካም', error.message);
    else if (!data.session) Alert.alert('', 'ኢሜይልዎን ያረጋግጡ።');
  };

  return (
    <View style={styles.box}>
      {isNew && (
        <TextInput style={styles.input} placeholder="ሙሉ ስም" value={name} onChangeText={setName} />
      )}
      <TextInput style={styles.input} placeholder="ኢሜይል" value={email} onChangeText={setEmail}
        keyboardType="email-address" autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="የይለፍ ቃል" value={password}
        onChangeText={setPassword} secureTextEntry autoCapitalize="none" />
      <TouchableOpacity style={styles.button} onPress={submit} disabled={busy}>
        <Text style={styles.buttonText}>{busy ? '...' : isNew ? 'ይመዝገቡ' : 'ይግቡ'}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setIsNew(!isNew)}>
        <Text style={styles.link}>{isNew ? 'አካውንት አለኝ' : 'አዲስ አካውንት ይፍጠሩ'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignSelf: 'stretch', marginTop: 16 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 12, padding: 12, marginBottom: 10, color: '#111' },
  button: { backgroundColor: '#004D40', borderRadius: 30, padding: 14, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  link: { color: '#004D40', textAlign: 'center', marginTop: 12 },
});