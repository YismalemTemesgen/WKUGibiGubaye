import React, { useState } from 'react';
import { Text, View, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themedCreate, tc } from '../ThemeContext';

const TABS = [
  { key: 'tiyakewoch', label: 'ጥያቄዎች', icon: 'chat-question-outline' },
  { key: 'teyik', label: 'ጠይቅ', icon: 'plus-circle-outline' },
  { key: 'melis', label: 'መልስ', icon: 'account-check-outline' },
];

const INITIAL_QUESTIONS = [
  {
    id: '1',
    title: 'ቃልን በጸሎትና በስግደት እንዴት መጠበቅ እንችላለን?',
    author: 'ዮሐንስ ተስፋዬ',
    date: 'ጥቅምት 2017',
    answered: true,
    answer: 'ቃለ እግዚአብሔርን ሁልጊዜ በማንበብ፣ በመጸለይ እና በስግደት መጠበቅ ይቻላል።',
  },
  {
    id: '2',
    title: 'የግቢ ጉባኤው የሳምንት መርሃ ግብር ሰዓት ስንት ነው?',
    author: 'ማርታ አለሙ',
    date: 'ትናንት',
    answered: false,
    answer: '',
  },
  {
    id: '3',
    title: 'በካምፓስ ውስጥ የህይወት ፈተና ሲያጋጥመን የሚረዱ መጻሕፍት የትኞቹ ናቸው?',
    author: 'አቤል ከበደ',
    date: 'ከ 3 ቀን በፊት',
    answered: true,
    answer: 'የአባቶች ምክር እና የህይወት መመሪያዎችን የያዙ ኦርቶዶክሳዊ መጻሕፍትን ከግቢ ጉባኤው ቤተ መጻሕፍት ማግኘት ይችላሉ።',
  },
];

function QuestionCard({ item, children }) {
  return (
    <View style={[styles.card, !item.answered && styles.cardPending]}>
      <View style={styles.authorRow}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{item.author.charAt(0)}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.author}>{item.author}</Text>
          <Text style={styles.date}>{item.date}</Text>
        </View>
        <View style={[styles.status, item.answered ? styles.statusDone : styles.statusWait]}>
          <Text style={[styles.statusText, item.answered ? styles.statusTextDone : styles.statusTextWait]}>
            {item.answered ? 'ተመልሷል' : 'በመጠባበቅ'}
          </Text>
        </View>
      </View>
      <Text style={styles.qTitle}>{item.title}</Text>
      {children}
    </View>
  );
}

function LoginCard({ icon, title, text, onPress }) {
  return (
    <View style={styles.authCard}>
      <View style={styles.authIcon}>
        <MaterialCommunityIcons name={icon} size={38} color={tc('#004D40')} />
      </View>
      <Text style={styles.authTitle}>{title}</Text>
      <Text style={styles.authSub}>{text}</Text>
      <TouchableOpacity style={styles.primaryBtn} onPress={onPress}>
        <MaterialCommunityIcons name="google" size={20} color="#FFF" />
        <Text style={styles.primaryBtnText}>በ Google ይጠቀሙ</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function QuestionSupportScreen() {
  const [activeTab, setActiveTab] = useState('tiyakewoch');
  const [questionText, setQuestionText] = useState('');
  const [userProfile, setUserProfile] = useState(null);
  const [questions, setQuestions] = useState(INITIAL_QUESTIONS);

  const pending = questions.filter((q) => !q.answered);

  // ማስመሰያ መግቢያ (እውነተኛ የ Google Login አይደለም)
  const handleGoogleLogin = () => {
    setUserProfile({ name: 'ተማሪ/አባል', email: 'user@gmail.com' });
    Alert.alert('ተሳክቷል', 'በ Google አካውንትዎ በስኬት ገብተዋል!');
  };

  const handlePostQuestion = () => {
    if (!questionText.trim()) {
      Alert.alert('ትኩረት', 'እባክዎን ጥያቄዎን ያስገቡ!');
      return;
    }
    const newQ = {
      id: Date.now().toString(),
      title: questionText.trim(),
      author: userProfile?.name || 'የግቢ ጉባኤ አባል',
      date: 'አሁን',
      answered: false,
      answer: '',
    };
    setQuestions([newQ, ...questions]);
    setQuestionText('');
    Alert.alert('ተልኳል', 'ጥያቄዎ በስኬት ተመዝግቧል! እሁድ በመምህራን መልስ ይሰጥበታል።');
    setActiveTab('tiyakewoch');
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
      >
        <View style={styles.banner}>
          <View style={styles.bannerIcon}>
            <MaterialCommunityIcons name="comment-question-outline" size={32} color="#FFD76A" />
          </View>
          <Text style={styles.bannerTitle}>ጥያቄ ይጠይቁ - መልስ ያግኙ</Text>
          <View style={styles.bannerLine} />
          <Text style={styles.bannerSub}>ጥያቄዎች በመምህራን እሁድ እሁድ ይመለሳሉ!</Text>
        </View>

        {activeTab === 'tiyakewoch' &&
          questions.map((item) => (
            <QuestionCard key={item.id} item={item}>
              {item.answered ? (
                <View style={styles.answerBox}>
                  <Text style={styles.answerHeader}>💡 የመምህራን መልስ፦</Text>
                  <Text style={styles.answerBody}>{item.answer}</Text>
                </View>
              ) : (
                <Text style={styles.pendingText}>⏳ ጥያቄው ተመዝግቧል (እሁድ በመምህራን ይመለሳል)</Text>
              )}
            </QuestionCard>
          ))}

        {activeTab === 'teyik' &&
          (!userProfile ? (
            <LoginCard
              icon="account-question-outline"
              title="እባክዎን ይግቡ"
              text="ጥያቄ ለመጠየቅ አሊያም ለሌሎች መልስ ለመስጠት እባክዎን በ Google አካውንትዎ ይግቡ።"
              onPress={handleGoogleLogin}
            />
          ) : (
            <View style={styles.formCard}>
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
              <TouchableOpacity style={styles.primaryBtn} onPress={handlePostQuestion}>
                <MaterialCommunityIcons name="send" size={18} color="#FFF" />
                <Text style={styles.primaryBtnText}>ጥያቄውን ላክ</Text>
              </TouchableOpacity>
            </View>
          ))}

        {activeTab === 'melis' &&
          (!userProfile ? (
            <LoginCard
              icon="shield-account-outline"
              title="የመምህራን መግቢያ"
              text="ያልተመለሱ ጥያቄዎችን ለመመለስ በ Google አካውንትዎ ይግቡ።"
              onPress={handleGoogleLogin}
            />
          ) : (
            <>
              <Text style={styles.sectionTitle}>ያልተመለሱ ጥያቄዎች (እሁድ የሚመለሱ)</Text>
              {pending.length === 0 ? (
                <Text style={styles.emptyText}>ሁሉም ጥያቄዎች ተመልሰዋል!</Text>
              ) : (
                pending.map((item) => (
                  <QuestionCard key={item.id} item={item}>
                    <TouchableOpacity
                      style={styles.primaryBtn}
                      onPress={() => Alert.alert('መምህር', 'መልስ መስጫ ሳጥን እሁድ ይከፈታል')}
                    >
                      <Text style={styles.primaryBtnText}>መልስ ስጥ (እሁድ)</Text>
                    </TouchableOpacity>
                  </QuestionCard>
                ))
              )}
            </>
          ))}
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
  sectionTitle: { fontSize: 15, fontWeight: 'bold', color: '#004D40', marginBottom: 12 },
  emptyText: { textAlign: 'center', color: '#888', marginTop: 30 },

  tabBar: {
    flexDirection: 'row', backgroundColor: '#FFFFFF', paddingVertical: 8,
    borderTopWidth: 1, borderTopColor: '#ECECEC',
  },
  tabItem: { flex: 1, alignItems: 'center' },
  tabPill: { paddingHorizontal: 18, paddingVertical: 4, borderRadius: 18 },
  tabPillActive: { backgroundColor: '#004D40' },
  tabLabel: { fontSize: 11, color: '#888', marginTop: 3 },
  tabLabelActive: { color: '#004D40', fontWeight: 'bold' },
});