import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { themedCreate } from '../ThemeContext';
import { supabase } from '../services/reportsService';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
  }, []);

  const signIn = async () => {
    if (!email.trim() || !password) {
      Alert.alert('ትኩረት', 'ኢሜይል እና የይለፍ ቃል ያስገቡ!');
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setLoading(false);
    if (error) {
      Alert.alert('መግባት አልተቻለም', error.message);
      return;
    }
    navigation.goBack();
  };

  const signOut = async () => {
    setLoading(true);
    const { error } = await supabase.auth.signOut({ scope: 'local' });
    await AsyncStorage.removeItem('@reports_cache');
    setLoading(false);
    if (error) {
      Alert.alert('ስህተት', error.message);
      return;
    }
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <View style={styles.card}>
        {user ? (
          <Text style={styles.title}>በ {user.email} ገብተዋል</Text>
        ) : (
          <>
            <Text style={styles.title}>የሥራ አስፈጻሚ መግቢያ</Text>
            <TextInput
              style={styles.input}
              placeholder="ኢሜይል"
              placeholderTextColor="#999"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
            <TextInput
              style={styles.input}
              placeholder="የይለፍ ቃል"
              placeholderTextColor="#999"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
            />
          </>
        )}
        <TouchableOpacity style={styles.button} onPress={user ? signOut : signIn} disabled={loading}>
          {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.buttonText}>{user ? 'ውጣ' : 'ግባ'}</Text>}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = themedCreate({
  screen: { flex: 1, backgroundColor: '#FAF9F6' },
  content: { padding: 16 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 18, elevation: 3 },
  title: { fontSize: 17, fontWeight: 'bold', color: '#222', textAlign: 'center', marginBottom: 16 },
  input: { backgroundColor: '#FAF9F6', borderWidth: 1, borderColor: '#DDD', borderRadius: 14, padding: 12, marginBottom: 12, color: '#222' },
  button: { backgroundColor: '#004D40', borderRadius: 28, paddingVertical: 15, alignItems: 'center', marginTop: 4 },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 16 },
});