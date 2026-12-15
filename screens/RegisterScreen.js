import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  Image,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import QRCode from 'react-native-qrcode-svg';
import { themedCreate, tc } from '../ThemeContext';

// Telegram Integration Keys from .env
const NEW_MEMBER_BOT_TOKEN = process.env.EXPO_PUBLIC_BOT_TOKEN_MEMBER;
const CHAT_ID = process.env.EXPO_PUBLIC_CHAT_ID;

const REG_KEY = '@is_member_registered';
const CARD_KEY = '@member_card';

// Telegram Markdown ውስጥ ችግር የሚፈጥሩ ምልክቶችን ማጽዳት
const clean = (s) => String(s).replace(/[*_`\[\]]/g, '');

// ልዩ የአባልነት መለያ ቁጥር (ምሳሌ፦ WKU-4F7K2Q)
const makeMemberId = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let id = '';
  for (let i = 0; i < 6; i++) id += chars[Math.floor(Math.random() * chars.length)];
  return `WKU-${id}`;
};

export default function RegisterScreen({ navigation }) {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [department, setDepartment] = useState('');
  const [year, setYear] = useState('');
  const [loading, setLoading] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);
  const [card, setCard] = useState(null); // { memberId, name, department, year, qr }

  useEffect(() => {
    loadStatus();
  }, []);

  const loadStatus = async () => {
    try {
      const status = await AsyncStorage.getItem(REG_KEY);
      if (status === 'true') setIsRegistered(true);

      const saved = await AsyncStorage.getItem(CARD_KEY);
      if (saved) setCard(JSON.parse(saved));
    } catch (e) {
      console.error('Error loading registration status', e);
    }
  };

  const handleRegister = async () => {
    if (isRegistered) {
      Alert.alert('ትኩረት ⚠️', 'እርስዎ አስቀድመው ተመዝግበዋል! ሁለተኛ ጊዜ መመዝገብ አይችሉም።');
      return;
    }
    if (!fullName.trim()) {
      Alert.alert('ትኩረት', 'እባክዎን ሙሉ ስምዎን ያስገቡ!');
      return;
    }
    if (!phoneNumber.trim()) {
      Alert.alert('ትኩረት', 'እባክዎን ስልክ ቁጥርዎን ያስገቡ!');
      return;
    }
    if (!NEW_MEMBER_BOT_TOKEN) {
      Alert.alert('ስህተት', 'የአባልነት ቦት ቶከን በ .env ፋይል ውስጥ አልተገኘም!');
      return;
    }

    setLoading(true);

    const memberId = makeMemberId();
    const name = fullName.trim();
    const phone = phoneNumber.trim();
    const dept = department.trim();
    const yr = year.trim();

    // QR ኮዱ የሚይዘው መረጃ (አስተዳዳሪው ስካን ሲያደርግ ይነበባል)
    const qrValue = `WKUGG|${memberId}|${name}|${phone}`;

    const message =
`👥 *አዲስ የኣባልነት መመዝገቢያ ፎርም*

🆔 *የአባልነት ቁጥር:* ${memberId}
👤 *ሙሉ ስም:* ${clean(name)}
📞 *ስልክ ቁጥር:* ${clean(phone)}
📚 *ትምህርት ክፍል:* ${clean(dept) || 'ያልተጠቀሰ'}
🎓 *የትምህርት ዘመን:* ${clean(yr) || 'ያልተጠቀሰ'}`;

    try {
      const response = await fetch(`https://api.telegram.org/bot${NEW_MEMBER_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message,
          parse_mode: 'Markdown',
        }),
      });

      const data = await response.json();

      if (response.ok && data.ok) {
        const newCard = { memberId, name, department: dept, year: yr, qr: qrValue };

        await AsyncStorage.setItem(REG_KEY, 'true');
        await AsyncStorage.setItem(CARD_KEY, JSON.stringify(newCard));

        setIsRegistered(true);
        setCard(newCard); // ወዲያውኑ የQR ካርዱን ያሳያል
      } else {
        Alert.alert(
          'ስህተት',
          `መረጃውን መላክ አልተቻለም፦ ${data.description || 'እባክዎን ቦቱን /start ማድረጎትን ያረጋግጡ።'}`
        );
      }
    } catch (error) {
      Alert.alert('ስህተት', 'የኔትወርክ ችግር አጋጥሟል። እባክዎን የኢንተርኔት ግንኙነትዎን ያረጋግጡ።');
    } finally {
      setLoading(false);
    }
  };

  /* ───────────── ከተመዘገቡ በኋላ የሚታይ የአባልነት ካርድ (QR) ───────────── */
  if (card) {
    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.successBox}>
          <Text style={styles.successText}>🎉 ምዝገባዎ ተሳክቷል! መረጃዎ ለአባላት ክፍል ተልኳል።</Text>
        </View>

        <View style={styles.cardWrap}>
          <View style={styles.cardHeader}>
            <Image
              source={require('../assets/wku-logo.jpg')}
              style={styles.cardLogo}
              resizeMode="contain"
            />
            <View>
              <Text style={styles.cardOrg}>የወልቂጤ ዩኒቨርሲቲ</Text>
              <Text style={styles.cardOrgSub}>GIBI GUBAYE • ግቢ ጉባኤ</Text>
            </View>
          </View>

          <Text style={styles.cardName}>{card.name}</Text>
          {!!card.department && <Text style={styles.cardDept}>{card.department}</Text>}
          {!!card.year && <Text style={styles.cardDept}>{card.year}</Text>}

          <View style={styles.qrBox}>
            <QRCode value={card.qr} size={190} color="#000" backgroundColor="#FFF" />
          </View>

          <Text style={styles.memberId}>{card.memberId}</Text>
          <Text style={styles.showCode}>SHOW THIS CODE AT EVERY GUBA'E</Text>
        </View>

        <TouchableOpacity style={styles.submitBtn} onPress={() => navigation.goBack()} activeOpacity={0.8}>
          <Text style={styles.submitBtnText}>ተመለስ</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  /* ───────────── የመመዝገቢያ ፎርም ───────────── */
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <Text style={styles.formTitle}>የአዲስ አባልነት መመዝገቢያ ፎርም</Text>

      {/* ቀድሞ የተመዘገበ ከሆነ (የQR ካርድ ከሌለው) የሚታይ ማስጠንቀቂያ */}
      {isRegistered && (
        <View style={styles.warningBox}>
          <Text style={styles.warningText}>⚠️ እርስዎ ቀድመው ተመዝግበዋል! መረጃዎ ለአስተዳዳሪው ደርሷል።</Text>
        </View>
      )}

      <View style={styles.inputGroup}>
        <Text style={styles.label}>ሙሉ ስም <Text style={styles.required}>*</Text></Text>
        <TextInput
          style={[styles.input, isRegistered && styles.disabledInput]}
          placeholder="ስም ከነ አያት ያስገቡ"
          placeholderTextColor="#999"
          value={fullName}
          onChangeText={setFullName}
          editable={!isRegistered}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>ስልክ ቁጥር <Text style={styles.required}>*</Text></Text>
        <TextInput
          style={[styles.input, isRegistered && styles.disabledInput]}
          placeholder="09..."
          placeholderTextColor="#999"
          keyboardType="phone-pad"
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          editable={!isRegistered}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>ትምህርት ክፍል (Department)</Text>
        <TextInput
          style={[styles.input, isRegistered && styles.disabledInput]}
          placeholder="ምሳሌ፦ Software Engineering"
          placeholderTextColor="#999"
          value={department}
          onChangeText={setDepartment}
          editable={!isRegistered}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>የትምህርት ዘመን (Year)</Text>
        <TextInput
          style={[styles.input, isRegistered && styles.disabledInput]}
          placeholder="ምሳሌ፦ 3ኛ ዓመት"
          placeholderTextColor="#999"
          value={year}
          onChangeText={setYear}
          editable={!isRegistered}
        />
      </View>

      <TouchableOpacity
        style={[styles.submitBtn, isRegistered && styles.disabledBtn]}
        onPress={handleRegister}
        disabled={loading || isRegistered}
        activeOpacity={0.8}
      >
        {loading ? (
          <ActivityIndicator color={tc('#FFF')} />
        ) : (
          <Text style={styles.submitBtnText}>{isRegistered ? 'ቀድሞ ተመዝግበዋል' : 'መዝግብ'}</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = themedCreate({
  container: { flex: 1, backgroundColor: '#FAF9F6' },
  scrollContent: { padding: 20 },
  formTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#004D40',
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 10,
  },
  warningBox: {
    backgroundColor: '#FFF3CD',
    borderColor: '#FFEEBA',
    borderWidth: 1,
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },
  warningText: { color: '#856404', fontSize: 13, fontWeight: 'bold', textAlign: 'center' },
  inputGroup: { marginBottom: 18 },
  label: { fontSize: 13, fontWeight: 'bold', color: '#333', marginBottom: 8 },
  required: { color: '#D32F2F' },
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: '#222',
  },
  disabledInput: { backgroundColor: '#F0F0F0', color: '#888' },
  submitBtn: {
    backgroundColor: '#004D40',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 15,
  },
  disabledBtn: { backgroundColor: '#9E9E9E' },
  submitBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },

  /* Member card */
  successBox: {
    backgroundColor: '#E0F2F1',
    borderColor: '#B2DFDB',
    borderWidth: 1,
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },
  successText: { color: '#004D40', fontSize: 13, fontWeight: 'bold', textAlign: 'center' },
  cardWrap: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E8DFC8',
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', marginBottom: 18 },
  cardLogo: { width: 44, height: 44, borderRadius: 22, marginRight: 10 },
  cardOrg: { fontSize: 15, fontWeight: '800', color: '#1B2A4A' },
  cardOrgSub: { fontSize: 10, color: '#8A8F98', letterSpacing: 0.5 },
  cardName: { fontSize: 20, fontWeight: '800', color: '#1B2A4A', textAlign: 'center', marginBottom: 4 },
  cardDept: { fontSize: 13, color: '#6B7280', textAlign: 'center', marginBottom: 2 },
  qrBox: {
    marginTop: 18,
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E8DFC8',
    backgroundColor: '#FFF',
  },
  memberId: { marginTop: 14, fontSize: 15, fontWeight: '800', color: '#004D40', letterSpacing: 1 },
  showCode: { marginTop: 8, fontSize: 10, color: '#6B7280', letterSpacing: 1 },
});