import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'የመሐመድ ስም ከመጽሐፍ ቅዱስ ተሰርዟል?';

/* Block types
   p = paragraph            q = scripture / quotation (+ source)
   h = bold heading line    n = numbered item (bold lead-in + text, full width)
   b = bullet with diamond (bold lead-in optional)
   Text between ** ** is emphasised. */
const p = (text) => ({ type: 'p', text });
const q = (text, source) => ({ type: 'q', text, source });
const h = (text) => ({ type: 'h', text });
const n = (title, text) => ({ type: 'n', title, text });
const b = (title, text) => ({ type: 'b', title, text });

const CONTENT = [
  p(`ይህ ፍጹም መሠረት ቢስና በቋንቋ መዛባት ላይ የተመሠረተ የሐሰት ክስ ነው። የመሐመድ ስም (ወይም አሕመድ የሚለው) በማንኛውም የታወቀ ጥንታዊ የመጽሐፍ ቅዱስ ቅጂ (በዕብራይስጥ ፣ በአራማይክ ፣ በግሪክ ፣ በግዕዝ ፣ በላቲን ፣ በሶርያ ወዘተ) ውስጥ ተጽፎ አይገኝም። ይህንን የሚሉ ወገኖች ብዙውን ጊዜ የሚጠቅሷቸው ሁለት ቦታዎች አሉ ፤ ሁለቱም ግን ከእውነት የራቁ ናቸው።`),

  b(`መኃልየ መኃልይ ዘሰሎሞን 5፥16፦`, `በዚህ ጥቅስ የዕብራይስጡ ቃል (ማህማዲም) ይላል። ይህ ቃል የተለመደ የዕብራይስጥ ቅጽል ሲሆን ትርጉሙም **ውድ** ፣ **ተወዳጅ** ፣ **የሚያስደስት** ወይም **ያማረ** ማለት ነው። በዚህ ጥቅስ ላይ ሙሽራይቱ የሙሽራውን አፍ **ጣፋጭ ነው ፤ ሁለንተናውም ያማረ (ማህማዲም) ነው** በማለት ውበቱን ለመግለጽ የተጠቀመችበት ቃል ነው። ይህ ቃል (ሀ) በብዙ ቁጥር መልክ የቀረበ ነው (መሐመድ ግን አንድ ሰው ነው) ፤ (ለ) የአንድን ሰው አካላዊ ውበት የሚገልጽ ቅጽል እንጂ ስም አይደለም ፤ (ሐ) በመላው ብሉይ ኪዳን (ለምሳሌ ሆሴዕ 9፥6, 16 ፤ ሰቆቃው ኤርምያስ 1፥10, 11) በተመሳሳይ ትርጉም (ውድ ነገር ፣ ተወዳጅ ነገር) ጥቅም ላይ የዋለ ቃል ነው። ይህ ቃል የወደፊቱን ነቢይ መሐመድን የሚያመለክት ነው ብሎ መተርጎም የቋንቋውን ሰዋሰው ፣ የአውዱን (የፍቅር ግጥም መሆኑን) እና የቃሉን የተለመደ ትርጉም ሙሉ በሙሉ መካድ ነው። አንድም ጥንታዊ አይሁዳዊ ወይም ክርስቲያን ይህንን ቃል እንደ ትንቢት ቆጥሮት አያውቅም።`),

  b(`የዮሐንስ ወንጌል 14፥16, 26 ፤ 15፥26 ፤ 16፥7 (ጰራቅሊጦስ)፦`, `ጌታችን ኢየሱስ ክርስቶስ ሌላ (ፓራቅሊጦስ) እንደሚልክ ቃል ገብቷል። ይህ የግሪክ ቃል ትርጉሙ **አጽናኝ** ፣ **ረዳት** ፣ **ጠበቃ** ወይም **መካሪ** ማለት ነው። ጌታችን ኢየሱስ ይህ ጰራቅሊጦስ ማን እንደሆነ በግልጽ ተናግሯል ፤ እርሱም መንፈስ ቅዱስ ነው (ዮሐ. 14፥26 **“አብ በስሜ የሚልከው ግን መንፈስ ቅዱስ የሆነው አጽናኝ እርሱ ሁሉን ያስተምራችኋል እኔም የነገርኋችሁን ሁሉ ያሳስባችኋል”**)። የተነገሩለት ባህርያትም (ለዘላለም ከእናንተ ጋር ይኖራል ዮሐ. 14፥16 ፤ ሁሉን ያስተምራል ዮሐ. 14፥26 ፤ ስለ ኢየሱስ ይመሰክራል ዮሐ. 15፥26 ፤ የእውነት መንፈስ ነው ዮሐ. 16፥13 ፤ ኢየሱስን ያከብራል ዮሐ. 16፥14) ፍጹም የሚስማሙት ከመንፈስ ቅዱስ ማንነትና ሥራ ጋር እንጂ ከስድስት መቶ ዓመታት በኋላ ከመጣ ሰው ጋር አይደለም። ጰራቅሊጦስ የሚለው ቃል ተለውጦ ነው እንጂ መጀመሪያ Periklytos (ትርጉሙም **ምስጉን** ማለት ሲሆን ከመሐመድ ወይም አሕመድ ጋር ለማመሳሰል ይሞክራል) የሚል ነበር የሚለው መላምት ምንም ዓይነት የጽሑፍ ማስረጃ የለውም። በሺዎች የሚቆጠሩት ጥንታዊ የግሪክ ቅጂዎች በሙሉ የሚሉት ፓራቅሊጦስ ነው።`),

  b(`የማስረጃ እጦት፦`, `ስሙ ተለውጧል ወይም ተሰርዟል ለሚለው ክስ ምንም ዓይነት ታሪካዊ ወይም የጽሑፍ ማስረጃ የለም። ከእስልምና በፊት የነበሩ በሺዎች የሚቆጠሩ የመጽሐፍ ቅዱስ ቅጂዎች አሉን ፤ በአንዳቸውም ውስጥ **መሐመድ** ወይም **አሕመድ** የሚል ስም የለም። ክሱ እውነት እንዲሆን ከመሐመድ መምጣት በፊት በዓለም ዙሪያ የተሰራጩትን በሺዎች የሚቆጠሩ ቅጂዎች በሙሉ በአንድ ጊዜ ፣ በአንድ ሴራ ፣ ፍጹም በሆነ መንገድ ስሙን ለማጥፋት የተደረገ የተቀናጀ ዘመቻ እንደነበር ማመን ያስፈልጋል ፤ ይህም በታሪክ ፈጽሞ የማይታሰብና የማይቻል ነው። ማስረጃው የታለ? ስሙ ሲወጣ ዝም ያለስ ማነው?`),

  p(`ማጠቃለያ ፣ የመሐመድ ስም በመጽሐፍ ቅዱስ ውስጥ ነበር የሚለው ክስ ምንም ዓይነት የቋንቋ ፣ የአውድ ፣ የታሪክ ወይም የጽሑፍ ማስረጃ የሌለው የፈጠራ ወሬ ነው። የተጠቀሱት ቃላት ፍጹም የተለየ ትርጉም ያላቸውና ከአውዳቸው ውጭ ተጠቅሰው የሚቀርቡ ናቸው። ጌታችን ኢየሱስ ቃል የገባው አጽናኝ መንፈስ ቅዱስ ነው።`),
];

/* Splits on ** so that every odd piece is emphasised */
function Rich({ text, style }) {
  return (
    <Text style={style}>
      {text.split('**').map((part, i) => (
        <Text key={i} style={i % 2 ? s.strong : undefined}>
          {part}
        </Text>
      ))}
    </Text>
  );
}

function Block({ block }) {
  switch (block.type) {
    case 'p':
      return <Rich text={block.text} style={s.body} />;

    case 'h':
      return <Text style={s.heading}>{block.text}</Text>;

    case 'n':
      return (
        <Text style={s.body}>
          <Text style={s.lead}>{block.title} </Text>
          <Rich text={block.text} />
        </Text>
      );

    case 'b':
      return (
        <View style={s.bulletRow}>
          <MaterialCommunityIcons name="rhombus-outline" size={16} color={C.gold} style={s.bulletIcon} />
          <Text style={s.bulletBody}>
            {block.title ? <Text style={s.lead}>{block.title} </Text> : null}
            <Rich text={block.text} />
          </Text>
        </View>
      );

    case 'q':
    default:
      return (
        <View style={s.quote}>
          <Rich text={block.text} style={s.quoteText} />
          {block.source ? <Text style={s.source}>({block.source})</Text> : null}
        </View>
      );
  }
}

export default function IslamAnswer32Screen({ navigation }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={s.container}>
      <StatusBar barStyle="dark-content" backgroundColor={C.hero} />

      <View style={[s.header, { paddingTop: insets.top + 8 }]}>
        <Pressable
          onPress={() => navigation.goBack()}
          hitSlop={10}
          style={s.back}
          accessibilityRole="button"
          accessibilityLabel="ተመለስ"
        >
          <MaterialCommunityIcons name="arrow-left" size={22} color={C.ink} />
        </Pressable>
        <Text style={s.headerTitle}>ኦርቶዶክሳዊ መልሶች</Text>
        <View style={s.back} />
      </View>

      <ScrollView contentContainerStyle={[s.content, { paddingBottom: insets.bottom + 40 }]}>
        <View style={s.questionBox}>
          <Text style={s.label}>ጥያቄ</Text>
          <Text style={s.question}>{QUESTION}</Text>
        </View>

        <Text style={s.answerLabel}>ምላሽ</Text>

        {CONTENT.map((block, i) => (
          <Block key={i} block={block} />
        ))}
      </ScrollView>
    </View>
  );
}

const s = themedCreate({
  container: { flex: 1, backgroundColor: C.parchment },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingBottom: 10,
    backgroundColor: C.hero,
    borderBottomWidth: 1,
    borderBottomColor: C.hairline,
  },
  back: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 17, fontWeight: '700', color: C.ink },
  content: { paddingHorizontal: 20, paddingTop: 20 },
  questionBox: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.hairline,
    borderRadius: 16,
    padding: 18,
  },
  label: { fontSize: 13, fontWeight: '700', color: C.burgundy, marginBottom: 6 },
  question: { fontSize: 18, lineHeight: 31, fontWeight: '700', color: C.ink },
  answerLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: C.burgundy,
    marginTop: 26,
    marginBottom: 12,
  },
  body: { fontSize: 16.5, lineHeight: 31, color: C.ink, marginBottom: 18 },
  strong: { fontWeight: '700', color: C.burgundy },
  heading: {
    fontSize: 16.5,
    lineHeight: 31,
    fontWeight: '700',
    color: C.burgundy,
    marginTop: 6,
    marginBottom: 12,
  },
  lead: { fontWeight: '700', color: C.burgundy },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  bulletIcon: { marginTop: 7, marginRight: 8 },
  bulletBody: { flex: 1, fontSize: 16.5, lineHeight: 31, color: C.ink },
  quote: {
    backgroundColor: C.burgundySoft,
    borderLeftWidth: 3,
    borderLeftColor: C.gold,
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 18,
  },
  quoteText: { fontSize: 16, lineHeight: 30, color: C.ink },
  source: { marginTop: 8, textAlign: 'right', fontSize: 13.5, color: C.muted },
});