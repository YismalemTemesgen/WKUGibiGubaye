import React, { useState, useEffect, useCallback } from 'react';
import { Text, View, TextInput, TouchableOpacity, ScrollView, Alert, RefreshControl, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import { themedCreate, tc } from '../ThemeContext';
import { qaSupabase } from '../qaSupabase';
import EmailSignIn from './EmailSignIn';

// Google Cloud Console > Credentials > the "Web application" client ID
const WEB_CLIENT_ID = 'PASTE_WEB_CLIENT_ID.apps.googleusercontent.com';

const TABS = [
  { key: 'tiyakewoch', label: 'ጥያቄዎች', icon: 'chat-question-outline' },
  { key: 'teyik', label: 'ጠይቅ', icon: 'plus-circle-outline' },
];

const WAIT_MESSAGE =
  'ቀደም ብለው የላኩት ጥያቄ ገና መልስ እየጠበቀ ነው። መምህራን እስኪመልሱ ድረስ በትዕግሥት ይጠብቁ። እናመሰግናለን!';

// Native modules are loaded inside functions so Expo Go does not crash on start
async function registerPushToken(userId) {
  try {
    const Notifications = require('expo-notifications');
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.HIGH,
      });
    }
    let { status } = await Notifications.getPermissionsAsync();
    if (status !== 'granted') ({ status } = await Notifications.requestPermissionsAsync());
    if (status !== 'granted') return;
    const projectId = Constants.expoConfig?.extra?.eas?.projectId;
    const { data } = await Notifications.getExpoPushTokenAsync({ projectId });
    const { error } = await qaSupabase.from('users').update({ push_token: data }).eq('id', userId);
    if (error) console.warn(error.message);
  } catch (e) {
    console.warn('Push registration failed:', e.message);
  }
}

function QuestionCard({ item }) {
  const answered = item.status === 'answered';
  return (
    <View style={[styles.card, !answered && styles.cardPending]}>
      <View style={styles.authorRow}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{item.author_name.charAt(0)}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.author}>{item.author_name}</Text>
          <Text style={styles.date}>{new Date(item.created_at).toLocaleDateString()}</Text>
        </View>
        <View style={[styles.status, answered ? styles.statusDone : styles.statusWait]}>
          <Text style={[styles.statusText, answered ? styles.statusTextDone : styles.statusTextWait]}>
            {answered ? 'ተመልሷል' : 'በመጠባበቅ'}
          </Text>
        </View>
      </View>
      <Text style={styles.qTitle}>{item.body}</Text>
      {answered ? (
        <View style={styles.answerBox}>
          <Text style={styles.answerHeader}>💡 የመምህራን መልስ፦</Text>
          <Text style={styles.answerBody}>{item.answer}</Text>
        </View>
      ) : (
        <Text style={styles.pendingText}>⏳ ጥያቄው ተመዝግቧል (እሁድ በመምህራን ይመለሳል)</Text>
      )}
    </View>
  );
}

export default function QuestionSupportScreen() {
  const [activeTab, setActiveTab] = useState('tiyakewoch');
  const [questionText, setQuestionText] = useState('');
  const [session, setSession] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [hasPending, setHasPending] = useState(false);
  const [busy, setBusy] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const userId = session?.user?.id;

  useEffect(() => {
    qaSupabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = qaSupabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  const load = useCallback(async () => {
    const feed = await qaSupabase
      .from('public_questions').select('*')
      .order('created_at', { ascending: false }).limit(50);
    setLoadError(!!feed.error);
    if (!feed.error) setQuestions(feed.data);
    if (!userId) return setHasPending(false);
    // RLS returns only this user's rows
    const mine = await qaSupabase.from('questions').select('ref_no').eq('status', 'pending');
    if (!mine.error) setHasPending(mine.data.length > 0);
  }, [userId]);

  useEffect(() => { load(); }, [load, activeTab]);
  useEffect(() => { if (userId) registerPushToken(userId); }, [userId]);

  const onRefresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  const signInWithGoogle = async () => {
    setBusy(true);
    try {
      const { GoogleSignin } = require('@react-native-google-signin/google-signin');
      GoogleSignin.configure({ webClientId: WEB_CLIENT_ID });
      await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
      const response = await GoogleSignin.signIn(); // opens the account picker
      if (response.type === 'cancelled') return;
      const { error } = await qaSupabase.auth.signInWithIdToken({
        provider: 'google',
        token: response.data.idToken,
      });
      if (error) throw error;
    } catch (e) {
      Alert.alert('መግባት አልተቻለም', e.message);
    } finally {
      setBusy(false);
    }
  };

  const signOut = async () => {
    // Stop this phone receiving the old account's notifications
    await qaSupabase.from('users').update({ push_token: null }).eq('id', userId);
    await qaSupabase.auth.signOut();
    try {
      const { GoogleSignin } = require('@react-native-google-signin/google-signin');
      await GoogleSignin.signOut();
    } catch (e) {
      console.warn(e.message);
    }
  };

  const handlePostQuestion = async () => {
    if (!questionText.trim()) return Alert.alert('ትኩረት', 'እባክዎን ጥያቄዎን ያስገቡ!');
    setBusy(true);
    const { error } = await qaSupabase.rpc('ask_question', { p_body: questionText });
    setBusy(false);
    if (error) {
      if (error.message.includes('pending_exists')) {
        setHasPending(true);
        return Alert.alert('እባክዎ ይጠብቁ', WAIT_MESSAGE);
      }
      return Alert.alert('አልተላከም', 'ኢንተርኔትዎን አረጋግጠው እንደገና ይሞክሩ።');
    }
    setQuestionText('');
    setHasPending(true);
    Alert.alert('ተልኳል', 'ጥያቄዎ ተመዝግቧል! እሁድ በመምህራን መልስ ይሰጥበታል።');
    setActiveTab('tiyakewoch');
  };

  const renderAsk = () => {
    if (!session) {
      return (
        <View style={styles.authCard}>
          <View style={styles.authIcon}>
            <MaterialCommunityIcons name="account-question-outline" size={38} color={tc('#004D40')} />
          </View>
          <Text style={styles.authTitle}>እባክዎን ይግቡ</Text>
          <Text style={styles.authSub}>ጥያቄ ለመጠየቅ እባክዎን በ Google አካውንትዎ ይግቡ።</Text>
          <TouchableOpacity style={[styles.primaryBtn, busy && styles.disabled]} disabled={busy} onPress={signInWithGoogle}>
            <MaterialCommunityIcons name="google" size={20} color="#FFF" />
            <Text style={styles.primaryBtnText}>በ Google ይጠቀሙ</Text>
          </TouchableOpacity>
          <EmailSignIn />
        </View>
      );
    }
    return (
      <View style={styles.formCard}>
        {hasPending ? (
          <Text style={styles.answerBody}>⏳ {WAIT_MESSAGE}</Text>
        ) : (
          <>
            <Text style={styles.formTitle}>ጥያቄዎን እዚህ ይጻፉ...</Text>
            <TextInput
              style={styles.textArea}
              multiline
              maxLength={500}
              placeholder="ጥያቄዎትን በግልጽ ያስገቡ..."
              placeholderTextColor="#999"
              value={questionText}
              onChangeText={setQuestionText}
            />
            <Text style={styles.counter}>{questionText.length} / 500</Text>
            <Text style={styles.date}>ስምዎና ጥያቄዎ ለሁሉም ይታያል።</Text>
            <TouchableOpacity style={[styles.primaryBtn, busy && styles.disabled]} disabled={busy} onPress={handlePostQuestion}>
              <MaterialCommunityIcons name="send" size={18} color="#FFF" />
              <Text style={styles.primaryBtnText}>ጥያቄውን ላክ</Text>
            </TouchableOpacity>
          </>
        )}
        <TouchableOpacity onPress={signOut}>
          <Text style={styles.signOut}>ከአካውንት ውጣ</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <View style={styles.banner}>
          <View style={styles.bannerIcon}>
            <MaterialCommunityIcons name="comment-question-outline" size={32} color="#FFD76A" />
          </View>
          <Text style={styles.bannerTitle}>ጥያቄ ይጠይቁ - መልስ ያግኙ</Text>
          <View style={styles.bannerLine} />
          <Text style={styles.bannerSub}>ጥያቄዎች በመምህራን እሁድ እሁድ ይመለሳሉ!</Text>
        </View>

        {activeTab === 'teyik' ? (
          renderAsk()
        ) : loadError ? (
          <Text style={styles.emptyText}>ጥያቄዎችን ማምጣት አልተቻለም። ለመድገም ወደ ታች ይጎትቱ።</Text>
        ) : questions.length === 0 ? (
          <Text style={styles.emptyText}>እስካሁን ጥያቄ የለም።</Text>
        ) : (
          questions.map((item) => <QuestionCard key={item.ref_no} item={item} />)
        )}
      </ScrollView>

      <View style={styles.tabBar}>
        {TABS.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              style={styles.tabItem}
              onPress={() => setActiveTab(tab.key)}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
            >
              <View style={[styles.tabPill, active && styles.tabPillActive]}>
                <MaterialCommunityIcons name={tab.icon} size={22} color={active ? '#FFD76A' : '#888'} />
              </View>
              <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>{tab.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = themedCreate({
  container: { flex: 1, backgroundColor: '#FAF9F6' },
  content: { padding: 16, paddingBottom: 24 },
  banner: {
    backgroundColor: '#004D40', borderRadius: 22, borderWidth: 1.5, borderColor: '#D4A82C',
    alignItems: 'center', padding: 20, marginBottom: 16,
  },
  bannerIcon: {
    width: 60, height: 60, borderRadius: 30, borderWidth: 1.5, borderColor: '#FFD76A',
    alignItems: 'center', justifyContent: 'center',
  },
  bannerTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold', marginTop: 10, textAlign: 'center' },
  bannerLine: { width: 50, height: 2, backgroundColor: '#D4A82C', marginVertical: 8 },
  bannerSub: { color: '#CDE5E0', fontSize: 13, textAlign: 'center' },
  card: {
    backgroundColor: '#FFFFFF', borderRadius: 18, padding: 16, marginBottom: 14,
    borderLeftWidth: 5, borderLeftColor: '#004D40', elevation: 3,
  },
  cardPending: { borderLeftColor: '#D4A82C' },
  authorRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  avatar: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: '#E4F2F1',
    alignItems: 'center', justifyContent: 'center', marginRight: 10,
  },
  avatarText: { color: '#004D40', fontSize: 16, fontWeight: 'bold' },
  author: { fontSize: 13, fontWeight: 'bold', color: '#222' },
  date: { fontSize: 11, color: '#777', marginTop: 2 },
  status: { borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  statusDone: { backgroundColor: '#E4F2F1' },
  statusWait: { backgroundColor: '#FFF3CD' },
  statusText: { fontSize: 11, fontWeight: 'bold' },
  statusTextDone: { color: '#004D40' },
  statusTextWait: { color: '#856404' },
  qTitle: { fontSize: 16, fontWeight: '800', color: '#111111', lineHeight: 25 },
  answerBox: { marginTop: 12, backgroundColor: '#F0F7F4', borderRadius: 14, padding: 14 },
  answerHeader: { fontSize: 13, fontWeight: 'bold', color: '#004D40' },
  answerBody: { fontSize: 14, color: '#333', lineHeight: 23, marginTop: 6 },
  pendingText: { fontSize: 12, color: '#856404', marginTop: 10 },
  authCard: { backgroundColor: '#FFFFFF', borderRadius: 22, padding: 24, alignItems: 'center', elevation: 3 },
  authIcon: {
    width: 76, height: 76, borderRadius: 38, backgroundColor: '#E4F2F1',
    alignItems: 'center', justifyContent: 'center',
  },
  authTitle: { fontSize: 19, fontWeight: 'bold', color: '#111111', marginTop: 14 },
  authSub: { fontSize: 13, color: '#4F6661', textAlign: 'center', lineHeight: 21, marginTop: 8 },
  formCard: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 16, elevation: 3 },
  formTitle: { fontSize: 16, fontWeight: 'bold', color: '#004D40', marginBottom: 12 },
  textArea: {
    borderWidth: 1, borderColor: '#DDD', borderRadius: 14, padding: 12, minHeight: 150,
    textAlignVertical: 'top', backgroundColor: '#FAF9F6', color: '#222', fontSize: 15,
  },
  counter: { alignSelf: 'flex-end', fontSize: 11, color: '#777', marginTop: 6 },
  primaryBtn: {
    flexDirection: 'row', alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#004D40', borderRadius: 26, paddingVertical: 13, marginTop: 14,
  },
  primaryBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 14, marginLeft: 8 },
  disabled: { opacity: 0.6 },
  signOut: { textAlign: 'center', color: '#777', fontSize: 12, marginTop: 16 },
  emptyText: { textAlign: 'center', color: '#888', marginTop: 30 },
  tabBar: {
    flexDirection: 'row', backgroundColor: '#FFFFFF', paddingVertical: 8,
    borderTopWidth: 1, borderTopColor: '#ECECEC',
  },
  tabItem: { flex: 1, alignItems: 'center' },
  tabPill: { paddingHorizontal: 18, paddingVertical: 4, borderRadius: 18, backgroundColor: 'transparent' },
  tabPillActive: { backgroundColor: '#004D40' },
  tabLabel: { fontSize: 11, color: '#888', marginTop: 3 },
  tabLabelActive: { color: '#004D40', fontWeight: 'bold' },
});