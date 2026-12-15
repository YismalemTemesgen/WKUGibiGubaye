import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = "ዮሐንስ 14:16 ላይ የተጠቀሰው 'ጰራቅሊጦስ' ነቢዩ መሐመድ አይደሉምን?";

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
  p("ዮሐንስ 14:16 ላይ የተጠቀሰው **ጰራቅሊጦስ** ነቢዩ መሐመድ ናቸው የሚለው ክስ መሠረት የሌለው ነው። በመጀመሪያ ደረጃ ፣ **ጰራቅሊጦስ** የሚለው የግሪክ ቃል ትርጉሙ **አጽናኝ** ፣ **ጠበቃ** ወይም **ረዳት** ማለት ነው። ክርስቶስ ስለ ጰራቅሊጦስ ሲናገር **ከእናንተ ጋር ለዘላለም እንዲኖር** (John 14:16) ብሏል። ነቢዩ መሐመድ ግን በ632 ዓ.ም ሞተዋል ፤ ለዘላለም ከሰዎች ጋር አልኖሩም።"),

  p("ሁለተኛ ፣ ክርስቶስ ጰራቅሊጦሱ **በእናንተ ዘንድ ይኖራል ፣ በውስጣችሁም ይሆናል** ብሏል። ነቢዩ መሐመድ በሰዎች ውስጥ አልኖሩም። ሦስተኛ ፣ ጰራቅሊጦሱ **ዓለም የማያየውና የሚያውቀው** እንደሆነ ተነግሯል። ነቢዩ መሐመድን ግን ዓለም አይቷቸዋል ፣ ያውቃቸዋልም። አራተኛ ፣ ክርስቶስ ራሱ ጰራቅሊጦሱ ማን እንደሆነ ሲገልጽ **አብ በስሜ የሚልከው መንፈስ ቅዱስ** ብሎታል። ስለዚህ ቃሉ በግልጽ የሚያመለክተው መንፈስ ቅዱስን ነው።"),

  p("አንዳንድ ሙስሊም ምሁራን ቃሉ **ፔሪኩሊቶስ** (የተመሰገነ) ነበረ ይላሉ ፤ ነገር ግን በዓለም ላይ ካሉ በሺዎች የሚቆጠሩ የግሪክ ቅጂዎች መካከል አንዱ እንኳ **ፔሪኩሊቶስ** የሚል ቃል የለበትም። ሁሉም **ጰራቅሊጦስ** (Paracletos) ነው የሚሉት። በተጨማሪም ይህ ጰራቅሊጦስ የተላከው ክርስቶስ ባረገ በ10ኛው ቀን (በበዓለ ኃምሳ) በሐዋርያት ላይ ነው። ነቢዩ መሐመድ ግን ከመጡ ከ600 ዓመት በኋላ ነው። ስለዚህ ጰራቅሊጦስ መንፈስ ቅዱስ እንጂ ሌላ ሰው ሊሆን አይችልም። እርሱ ዛሬም በቤተ ክርስቲያን ውስጥ አለ ፤ አማኞችን ያጽናናል ፣ ወደ እውነትም ይመራል።"),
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

export default function IslamAnswer12Screen({ navigation }) {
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