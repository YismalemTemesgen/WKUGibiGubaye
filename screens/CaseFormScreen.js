import React, { useState } from 'react';
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  Image,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import QRCode from 'react-native-qrcode-svg';
import { themedCreate, tc } from '../ThemeContext';

// Telegram Integration Keys from .env
const BOT_TOKEN = process.env.EXPO_PUBLIC_BOT_TOKEN_CASE;
const CHAT_ID = process.env.EXPO_PUBLIC_CHAT_ID;

const batches = [
  'First Year',
  'Second Year',
  'Third Year',
  'Fourth Year',
  'Fifth Year',
  'Other',
];

// Telegram Markdown ውስጥ ችግር የሚፈጥሩ ምልክቶችን ማጽዳት
const clean = (s) => String(s).replace(/[*_`\[\]]/g, '');

// ልዩ የኬዝ መለያ ቁጥር (ምሳሌ፦ CASE-4F7K2Q)
const makeCaseId = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let id = '';
  for (let i = 0; i < 6; i++) id += chars[Math.floor(Math.random() * chars.length)];
  return `CASE-${id}`;
};

/* A white card that groups related inputs */
function Section({ icon, title, children }) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionIcon}>
          <MaterialCommunityIcons name={icon} size={20} color={tc('#004D40')} />
        </View>
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

/* Label + icon + text input */
function Field({ label, icon, required, multiline, style, ...inputProps }) {
  return (
    <View style={[styles.inputGroup, style]}>
      <Text style={styles.label}>
        {label}
        {required && <Text style={styles.required}> *</Text>}
      </Text>
      <View style={[styles.inputBox, multiline && styles.inputBoxMultiline]}>
        <MaterialCommunityIcons name={icon} size={20} color={tc('#00796B')} />
        <TextInput
          style={[styles.input, multiline && styles.textArea]}
          placeholderTextColor="#999"
          multiline={multiline}
          textAlignVertical={multiline ? 'top' : 'center'}
          {...inputProps}
        />
      </View>
    </View>
  );
}

export default function CaseFormScreen({ navigation }) {
  const [fullName, setFullName] = useState('');
  const [selectedBatch, setSelectedBatch] = useState('First Year');
  const [department, setDepartment] = useState('');
  const [section, setSection] = useState('');
  const [dormitory, setDormitory] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [telegramUsername, setTelegramUsername] = useState('');
  const [caseDetail, setCaseDetail] = useState('');
  const [loading, setLoading] = useState(false);
  const [receipt, setReceipt] = useState(null); // { caseId, name, batch, department, qr }

  const resetForm = () => {
    setFullName('');
    setSelectedBatch('First Year');
    setDepartment('');
    setSection('');
    setDormitory('');
    setPhoneNumber('');
    setTelegramUsername('');
    setCaseDetail('');
  };

  const handleSubmit = async () => {
    if (!fullName.trim()) {
      Alert.alert('ትኩረት', 'እባክዎን ሙሉ ስምዎን ያስገቡ!');
      return;
    }
    if (!caseDetail.trim()) {
      Alert.alert('ትኩረት', 'እባክዎን የኬዙን ዝርዝር መረጃ ያስገቡ!');
      return;
    }
    if (!BOT_TOKEN) {
      Alert.alert('ስህተት', 'የቦት ቶከን (Bot Token) በ .env ፋይል ውስጥ አልተገኘም!');
      return;
    }
    if (!CHAT_ID) {
      Alert.alert('ስህተት', 'Chat ID በ .env ፋይል ውስጥ አልተገኘም!');
      return;
    }

    setLoading(true);

    const caseId = makeCaseId();
    const name = fullName.trim();
    const phone = phoneNumber.trim();
    const dept = department.trim();

    // QR ኮዱ የሚይዘው መረጃ (የኬዝ ዝርዝር አይካተትም - ግላዊነት ለመጠበቅ)
    const qrValue = `WKUGG-CASE|${caseId}|${name}|${phone}`;

    const message =
`📌 *አዲስ የኬዝ መመዝገቢያ ፎርም*

🆔 *የኬዝ ቁጥር:* ${caseId}
👤 *ስም:* ${clean(name)}
🎓 *Batch:* ${selectedBatch}
📚 *Department:* ${clean(dept) || 'ያልተጠቀሰ'}
🏢 *Section:* ${clean(section.trim()) || 'ያልተጠቀሰ'}
🏠 *Dormitory:* ${clean(dormitory.trim()) || 'ያልተጠቀሰ'}
📞 *Phone:* ${clean(phone) || 'ያልተጠቀሰ'}
✈️ *Telegram:* ${clean(telegramUsername.trim()) || 'ያልተጠቀሰ'}

📝 *የኬዝ ዝርዝር:*
${clean(caseDetail.trim()).slice(0, 3000)}`;

    try {
      const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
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
        setReceipt({
          caseId,
          name,
          batch: selectedBatch,
          department: dept,
          qr: qrValue,
        });
        resetForm();
      } else {
        Alert.alert(
          'Telegram Error',
          `Error Code: ${data.error_code || 'Unknown'}\nDescription: ${data.description || 'ያልታወቀ ስህተት አጋጥሟል'}`
        );
      }
    } catch (error) {
      console.log('Network Error:', error.message);
      Alert.alert('Network Error', 'የኔትወርክ ችግር አጋጥሟል። እባክዎን የኢንተርኔት ግንኙነትዎን ያረጋግጡ።');
    } finally {
      setLoading(false);
    }
  };

  /* ───────────── ከተላከ በኋላ የሚታይ የኬዝ ካርድ (QR) ───────────── */
  if (receipt) {
    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.successBox}>
          <Text style={styles.successText}>
            🎉 የኬዝ መረጃዎ በስኬት ለአስተዳዳሪው ተልኳል። በቅርብ ቀን ያገኙዎታል!
          </Text>
        </View>

        <View style={styles.cardWrap}>
          <View style={styles.cardHeader}>
            <Image source={require('../assets/wku-logo.jpg')} style={styles.cardLogo} resizeMode="contain" />
            <View>
              <Text style={styles.cardOrg}>የወልቂጤ ዩኒቨርሲቲ</Text>
              <Text style={styles.cardOrgSub}>GIBI GUBAYE • ዕቅበተ እምነት</Text>
            </View>
          </View>

          <Text style={styles.cardName}>{receipt.name}</Text>
          <Text style={styles.cardDept}>
            {receipt.batch}
            {receipt.department ? ` • ${receipt.department}` : ''}
          </Text>

          <View style={styles.qrBox}>
            <QRCode value={receipt.qr} size={190} color="#000" backgroundColor="#FFF" />
          </View>

          <Text style={styles.caseId}>{receipt.caseId}</Text>
          <Text style={styles.showCode}>SHOW THIS CODE WHEN YOU MEET THE TEAM</Text>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <MaterialCommunityIcons name="arrow-left" size={20} color={tc('#333')} />
            <Text style={styles.backBtnText}>ተመለስ</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.submitBtn} onPress={() => setReceipt(null)}>
            <MaterialCommunityIcons name="plus" size={18} color="#FFF" />
            <Text style={styles.submitBtnText}>አዲስ ኬዝ</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  /* ───────────── የኬዝ መመዝገቢያ ፎርም ───────────── */
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <View style={styles.banner}>
        <MaterialCommunityIcons name="shield-check-outline" size={38} color="#FFD76A" />
        <Text style={styles.bannerTitle}>ዕቅበተ እምነት</Text>
        <Text style={styles.bannerSub}>ስለኬዙ አስፈላጊ ነው ብለው የሚያስቡትን ገለጻ ያስገቡ ወይም ለርስዎ የነገርዎትን ከሰውም ከሆነ የሰሙትን በሚመችዎት መልኩ ይጻፉልን  (ሃይማኖታዊ ነው ወይስ ሱስ ወይም ጭንቀት፣ መቸገር ምናምን    ሃይማኖታዊ ከሆነ ኬዙን ለመቀየር እያሰበ ያለውን ወይም የቀረበውን ሰው መጥቀስ እንዳይረሱ)  
የራሱ እና የ family background, ኮርስ እና አንድነት ጉባኤ ተሳትፎ፣ የጓደኞቹ ሁኔታ... 
እባክዎ ትክክለኛ እና የተሟላ ዝርዝሮችን ያስገቡ </Text>
      </View>

      <Section icon="account-outline" title="የግል መረጃ">
        <Field label="ስም" icon="account" required placeholder="ሙሉ ስም ያስገቡ" value={fullName} onChangeText={setFullName} />
        <Field label="Phone Number" icon="phone" placeholder="09..." keyboardType="phone-pad" value={phoneNumber} onChangeText={setPhoneNumber} />
        <Field label="Telegram Username" icon="send-circle-outline" placeholder="@username" autoCapitalize="none" value={telegramUsername} onChangeText={setTelegramUsername} />
      </Section>

      <Section icon="school-outline" title="የትምህርት መረጃ">
        <Text style={styles.label}>
          Batch<Text style={styles.required}> *</Text>
        </Text>
        <View style={styles.batchGrid}>
          {batches.map((batch) => {
            const isSelected = selectedBatch === batch;
            return (
              <TouchableOpacity
                key={batch}
                style={[styles.chip, isSelected && styles.chipSelected]}
                onPress={() => setSelectedBatch(batch)}
                activeOpacity={0.7}
                accessibilityRole="radio"
                accessibilityState={{ selected: isSelected }}
              >
                {isSelected && <MaterialCommunityIcons name="check-circle" size={18} color="#FFD76A" />}
                <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>{batch}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
        <Field label="Department" icon="book-open-variant" placeholder="ትምህርት ክፍል" value={department} onChangeText={setDepartment} />
        <Field label="Section" icon="account-group-outline" placeholder="ሴክሽን" value={section} onChangeText={setSection} />
        <Field label="Dormitory (Campus, Building, Room)" icon="home-outline" placeholder="Main Campus, Block 5, Room 214" value={dormitory} onChangeText={setDormitory} />
      </Section>

      <Section icon="text-box-outline" title="የኬዝ ዝርዝር">
        <Field
          label="Case Detail"
          icon="pencil-outline"
          required
          multiline
          placeholder="ስለኬዙ አስፈላጊ ነው ብለው የሚያስቡትን ገልጸው ያስገቡ..."
          value={caseDetail}
          onChangeText={setCaseDetail}
          maxLength={3000}
        />
        <Text style={styles.counter}>{caseDetail.length} / 3000</Text>
      </Section>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()} disabled={loading}>
          <MaterialCommunityIcons name="arrow-left" size={20} color={tc('#333')} />
          <Text style={styles.backBtnText}>ተመለስ</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.submitBtn, styles.submitWide]} onPress={handleSubmit} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <>
              <MaterialCommunityIcons name="send" size={18} color="#FFF" />
              <Text style={styles.submitBtnText}>አስገባ</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = themedCreate({
  container: { flex: 1, backgroundColor: '#FAF9F6' },
  scrollContent: { padding: 16, paddingBottom: 30 },

  banner: {
    backgroundColor: '#004D40',
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: '#D4A82C',
    alignItems: 'center',
    padding: 18,
    marginBottom: 16,
  },
  bannerTitle: { color: '#FFFFFF', fontSize: 19, fontWeight: 'bold', marginTop: 8 },
  bannerSub: { color: '#CDE5E0', fontSize: 12, marginTop: 6, textAlign: 'center' },

  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  sectionIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#E4F2F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: '#004D40' },

  inputGroup: { marginBottom: 14 },
  label: { fontSize: 13, fontWeight: 'bold', color: '#333', marginBottom: 6 },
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
  inputBoxMultiline: { alignItems: 'flex-start', paddingTop: 12 },
  input: { flex: 1, paddingVertical: 12, paddingHorizontal: 10, fontSize: 14, color: '#222' },
  textArea: { minHeight: 130, paddingTop: 0 },
  counter: { alignSelf: 'flex-end', fontSize: 11, color: '#777' },

  batchGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 6 },
  chip: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#DDD',
    backgroundColor: '#FAF9F6',
    borderRadius: 14,
    paddingVertical: 12,
    marginBottom: 10,
  },
  chipSelected: { backgroundColor: '#004D40', borderColor: '#004D40' },
  chipText: { fontSize: 13, color: '#444' },
  chipTextSelected: { color: '#FFF', fontWeight: 'bold', marginLeft: 6 },

  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10, marginBottom: 20 },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAEAEA',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 28,
  },
  backBtnText: { marginLeft: 6, fontWeight: 'bold', color: '#333' },
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#004D40',
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 28,
  },
  submitWide: { flex: 1, marginLeft: 12 },
  submitBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 15, marginLeft: 6 },

  /* Case card */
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
  caseId: { marginTop: 14, fontSize: 15, fontWeight: '800', color: '#004D40', letterSpacing: 1 },
  showCode: { marginTop: 8, fontSize: 10, color: '#6B7280', letterSpacing: 1 },
});