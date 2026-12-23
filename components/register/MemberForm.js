import React, { useState, useEffect } from 'react';
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  Image,
  ImageBackground,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import QRCode from 'react-native-qrcode-svg';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themedCreate, tc } from '../../ThemeContext';

// Telegram Integration Keys from .env
const NEW_MEMBER_BOT_TOKEN = process.env.EXPO_PUBLIC_BOT_TOKEN_MEMBER;
const CHAT_ID = process.env.EXPO_PUBLIC_CHAT_ID;

const REG_KEY = '@is_member_registered';
const CARD_KEY = '@member_card';

const YEARS = ['1ኛ ዓመት', '2ኛ ዓመት', '3ኛ ዓመት', '4ኛ ዓመት', '5ኛ ዓመት', 'ሌላ'];

// Telegram Markdown ውስጥ ችግር የሚፈጥሩ ምልክቶችን ማጽዳት
const clean = (s) => String(s).replace(/[*_`\[\]]/g, '');

// ልዩ የአባልነት መለያ ቁጥር (ምሳሌ፦ WKU-4F7K2Q)
const makeMemberId = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let id = '';
  for (let i = 0; i < 6; i++) id += chars[Math.floor(Math.random() * chars.length)];
  return `WKU-${id}`;
};

/* Label + icon + text input */
function Field({ label, icon, required, ...inputProps }) {
  return (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>
        {label}
        {required && <Text style={styles.required}> *</Text>}
      </Text>
      <View style={[styles.inputBox, inputProps.editable === false && styles.disabledInput]}>
        <MaterialCommunityIcons name={icon} size={20} color={tc('#00796B')} />
        <TextInput style={styles.input} placeholderTextColor="#999" {...inputProps} />
      </View>
    </View>
  );
}

export default function MemberForm({ navigation, onBusyChange }) {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [department, setDepartment] = useState('');
  const [year, setYear] = useState('');
  const [loading, setLoading] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);
  const [card, setCard] = useState(null); // { memberId, name, department, year, qr }

  // በመላክ ላይ እያለ ታቡ እንዳይቀየር
  useEffect(() => {
    onBusyChange(loading);
  }, [loading]);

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
    if (!/^(\+251|0)[79]\d{8}$/.test(phoneNumber.replace(/\s/g, ''))) {
      Alert.alert('ትኩረት', 'ትክክለኛ ስልክ ቁጥር ያስገቡ (09... ወይም 07...)');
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
    const yr = year;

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
            <Image source={require('../../assets/wku-logo.jpg')} style={styles.cardLogo} resizeMode="contain" />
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
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <ImageBackground
        source={require('../../assets/abalat.jpg')}
        style={styles.banner}
        resizeMode="cover"
      >
        <View style={styles.bannerOverlay}>
          <View style={styles.bannerIcon}>
            <MaterialCommunityIcons name="account-plus-outline" size={32} color="#FFD76A" />
          </View>
          <Text style={styles.bannerTitle}>የአዲስ አባልነት መመዝገቢያ ፎርም</Text>
          <View style={styles.bannerLine} />
          <Text style={styles.bannerSub}>እባክዎ ትክክለኛ እና የተሟላ መረጃዎችን ያስገቡ</Text>
        </View>
      </ImageBackground>

      {/* ቀድሞ የተመዘገበ ከሆነ (የQR ካርድ ከሌለው) የሚታይ ማስጠንቀቂያ */}
      {isRegistered && (
        <View style={styles.warningBox}>
          <Text style={styles.warningText}>⚠️ እርስዎ ቀድመው ተመዝግበዋል! መረጃዎ ለአስተዳዳሪው ደርሷል።</Text>
        </View>
      )}

      <View style={styles.formCard}>
        <Field label="ሙሉ ስም" icon="account" required placeholder="ስም ከነ አያት ያስገቡ" value={fullName} onChangeText={setFullName} editable={!isRegistered} />
        <Field label="ስልክ ቁጥር" icon="phone" required placeholder="09..." keyboardType="phone-pad" value={phoneNumber} onChangeText={setPhoneNumber} editable={!isRegistered} />
        <Field label="ትምህርት ክፍል (Department)" icon="book-open-variant" placeholder="ምሳሌ፦ Software Engineering" value={department} onChangeText={setDepartment} editable={!isRegistered} />

        <Text style={styles.label}>የትምህርት ዘመን (Year)</Text>
        <View style={styles.yearGrid}>
          {YEARS.map((y) => {
            const selected = year === y;
            return (
              <TouchableOpacity
                key={y}
                style={[styles.chip, selected && styles.chipSelected]}
                onPress={() => setYear(selected ? '' : y)}
                disabled={isRegistered}
                accessibilityRole="button"
                accessibilityState={{ selected }}
              >
                <Text style={[styles.chipText, selected && styles.chipTextSelected]}>{y}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <TouchableOpacity
        style={[styles.submitBtn, isRegistered && styles.disabledBtn]}
        onPress={handleRegister}
        disabled={loading || isRegistered}
        activeOpacity={0.8}
      >
        {loading ? (
          <ActivityIndicator color="#FFF" />
        ) : (
          <>
            <MaterialCommunityIcons name="account-check" size={22} color="#FFF" />
            <Text style={styles.submitBtnText}>{isRegistered ? 'ቀድሞ ተመዝግበዋል' : 'መዝግብ'}</Text>
          </>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = themedCreate({
  container: { flex: 1, backgroundColor: '#FAF9F6' },
  scrollContent: { padding: 16, paddingBottom: 36 },

  banner: {
    backgroundColor: '#004D40', // ምስሉ እስኪጫን የሚታይ ቀለም
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: '#D4A82C',
    overflow: 'hidden', // ምስሉ ከክብ ጠርዙ እንዳይወጣ
    marginBottom: 16,
  },
  bannerOverlay: {
    backgroundColor: 'rgba(0, 45, 37, 0.68)', // ቁጥሩን 0.68 በመቀየር ምስሉን ማድመቅ/ማደብዘዝ ይቻላል
    alignItems: 'center',
    paddingVertical: 22,
    paddingHorizontal: 16,
  },
  bannerIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1.5,
    borderColor: '#FFD76A',
    backgroundColor: 'rgba(0, 45, 37, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold', marginTop: 12, textAlign: 'center' },
  bannerLine: { width: 50, height: 2, backgroundColor: '#D4A82C', marginVertical: 8 },
  bannerSub: { color: '#FFFFFF', fontSize: 12, textAlign: 'center' },

  warningBox: {
    backgroundColor: '#FFF3CD',
    borderColor: '#FFEEBA',
    borderWidth: 1,
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
  },
  warningText: { color: '#856404', fontSize: 13, fontWeight: 'bold', textAlign: 'center' },

  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 6,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 13, fontWeight: 'bold', color: '#333', marginBottom: 8 },
  required: { color: '#D32F2F' },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAF9F6',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 14,
    paddingHorizontal: 12,
  },
  input: { flex: 1, paddingVertical: 12, paddingHorizontal: 10, fontSize: 14, color: '#222' },
  disabledInput: { backgroundColor: '#F0F0F0' },

  yearGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  chip: {
    width: '31%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DDD',
    backgroundColor: '#FAF9F6',
    borderRadius: 14,
    paddingVertical: 12,
    marginBottom: 10,
  },
  chipSelected: { backgroundColor: '#004D40', borderColor: '#004D40' },
  chipText: { fontSize: 13, color: '#444' },
  chipTextSelected: { color: '#FFF', fontWeight: 'bold' },

  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#004D40',
    paddingVertical: 16,
    borderRadius: 28,
    marginTop: 14,
  },
  disabledBtn: { backgroundColor: '#9E9E9E' },
  submitBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16, marginLeft: 8 },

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