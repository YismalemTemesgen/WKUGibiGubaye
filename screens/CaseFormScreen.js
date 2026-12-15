import React, { useState } from 'react';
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
      console.log('Telegram API Response:', data);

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
      console.error('Network Error:', error);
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
            <Image
              source={require('../assets/wku-logo.jpg')}
              style={styles.cardLogo}
              resizeMode="contain"
            />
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
            <MaterialCommunityIcons name="plus" size={18} color={tc('#FFF')} style={{ marginRight: 6 }} />
            <Text style={styles.submitBtnText}>አዲስ ኬዝ</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  /* ───────────── የኬዝ መመዝገቢያ ፎርም ───────────── */
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      {/* Name Input */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>ስም <Text style={styles.required}>*</Text></Text>
        <TextInput
          style={styles.input}
          placeholder="ሙሉ ስም ያስገቡ"
          placeholderTextColor="#999"
          value={fullName}
          onChangeText={setFullName}
        />
      </View>

      {/* Batch Radio Buttons */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Batch <Text style={styles.required}>*</Text></Text>
        <View style={styles.batchGrid}>
          {batches.map((batch) => {
            const isSelected = selectedBatch === batch;
            return (
              <TouchableOpacity
                key={batch}
                style={[styles.radioCard, isSelected && styles.radioCardSelected]}
                onPress={() => setSelectedBatch(batch)}
                activeOpacity={0.7}
              >
                <MaterialCommunityIcons
                  name={isSelected ? 'radiobox-marked' : 'radiobox-blank'}
                  size={20}
                  color={isSelected ? '#004D40' : '#777'}
                />
                <Text style={[styles.radioText, isSelected && styles.radioTextSelected]}>
                  {batch}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Department and Section in Row */}
      <View style={styles.rowInputs}>
        <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
          <Text style={styles.label}>Department</Text>
          <TextInput
            style={styles.input}
            placeholder="ትምህርት ክፍል"
            placeholderTextColor="#999"
            value={department}
            onChangeText={setDepartment}
          />
        </View>

        <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
          <Text style={styles.label}>Section</Text>
          <TextInput
            style={styles.input}
            placeholder="ሴክሽን"
            placeholderTextColor="#999"
            value={section}
            onChangeText={setSection}
          />
        </View>
      </View>

      {/* Dormitory Input */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Dormitory (Campus, Building and Dorm Number)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Main Campus, Block 5, Room 214"
          placeholderTextColor="#999"
          value={dormitory}
          onChangeText={setDormitory}
        />
      </View>

      {/* Phone and Telegram in Row */}
      <View style={styles.rowInputs}>
        <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            placeholder="09..."
            placeholderTextColor="#999"
            keyboardType="phone-pad"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
          />
        </View>

        <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
          <Text style={styles.label}>Telegram Username</Text>
          <TextInput
            style={styles.input}
            placeholder="@username"
            placeholderTextColor="#999"
            value={telegramUsername}
            onChangeText={setTelegramUsername}
          />
        </View>
      </View>

      {/* Case Detail Input */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Case Detail <Text style={styles.required}>*</Text></Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="ስለኬዙ አስፈላጊ ነው ብለው የሚያስቡትን ገልጸው ያስገቡ..."
          placeholderTextColor="#999"
          multiline
          numberOfLines={5}
          textAlignVertical="top"
          value={caseDetail}
          onChangeText={setCaseDetail}
        />
      </View>

      {/* Actions */}
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          disabled={loading}
        >
          <MaterialCommunityIcons name="arrow-left" size={20} color={tc('#333')} />
          <Text style={styles.backBtnText}>ተመለስ</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.submitBtn}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={tc('#FFF')} />
          ) : (
            <>
              <MaterialCommunityIcons name="send" size={18} color={tc('#FFF')} style={{ marginRight: 6 }} />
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
  scrollContent: { padding: 16 },
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 13, fontWeight: 'bold', color: '#333', marginBottom: 6 },
  required: { color: '#D32F2F' },
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: '#222',
  },
  textArea: { minHeight: 110 },
  batchGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  radioCard: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  radioCardSelected: { borderColor: '#004D40', backgroundColor: '#E0F2F1' },
  radioText: { marginLeft: 8, fontSize: 13, color: '#444' },
  radioTextSelected: { color: '#004D40', fontWeight: 'bold' },
  rowInputs: { flexDirection: 'row', justifyContent: 'space-between' },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10, marginBottom: 30 },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAEAEA',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
  },
  backBtnText: { marginLeft: 6, fontWeight: 'bold', color: '#333' },
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#004D40',
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 25,
  },
  submitBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 15 },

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
  caseId: { marginTop: 14, fontSize: 15, fontWeight: '800', color: '#004D40', letterSpacing: 1 },
  showCode: { marginTop: 8, fontSize: 10, color: '#6B7280', letterSpacing: 1 },
});