import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'አምላክ የማይሞት ከሆነ ኢየሱስ በመስቀል ላይ እንዴት ሊሞት ይችላል?';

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
  p("አምላክ በባሕርዩ የማይሞትና የማይለወጥ መሆኑ የክርስትና እምነት መሠረት ነው። ነገር ግን **አምላክ ሞተ** ስንል መለኮታዊ ባሕርዩ ጠፋ ወይም ተለወጠ ማለት አይደለም። ይህን ለመረዳት **ተዋሕዶን** ማወቅ ያስፈልጋል። እግዚአብሔር ቃል (ወልድ) ፍጹም ሰው ሆነ ፤ ማለትም የማይሞተው መለኮት ከሚሞተው ሥጋ ጋር ተዋሐደ። በመስቀል ላይ የሞተው ሥጋ (ሰውነቱ) ነው። ነገር ግን ያ ሥጋ የአምላክ ቃል የራሱ ሥጋ ስለሆነ ፣ በሥጋ የሞተው አምላክ ቃል ራሱ ነው ፤ ስለዚህ ሞቱ በእውነት **የአምላክ ሞት** ነው።"),

  p("ለምሳሌ አንድ ሰው እጁ ቢቆረጥ **እገሌ ተቆረጠ** ይባላል እንጂ **እጁ ብቻ ተቆረጠ** አይባልም ፤ ምክንያቱም እጁ የሰውየው አካል ነው። እንዲሁም ክርስቶስ በመስቀል ላይ ሲሞት ፣ የሞተው በሥጋው ነው ፤ መለኮቱ ግን ሕያው ነበረ። ሞት ማለት የነፍስና የሥጋ መለየት ነው። በክርስቶስ ሞት ጊዜ ነፍሱ ከሥጋው ተለይታለች ፤ ነገር ግን መለኮቱ ከነፍሱም ከሥጋውም ጋር አልተለየም ነበር። በመቃብር ውስጥ የነበረው ሥጋ ከመለኮት ጋር ነበረ ፤ በሲኦል የነበረችው ነፍሱም ከመለኮት ጋር ነበረች። መለኮት ሞትን ድል አድርጎ ነፍስንና ሥጋን መልሶ ስላዋሐዳቸው ክርስቶስ በሦስተኛው ቀን ከሙታን ተለይቶ ተነሳ።"),

  p("አምላክ ሰው የሆነው ሊሞትልን ነው ፤ ምክንያቱም ሰው ካልሆነ ሊሞት አይችልም ፤ አምላክ ካልሆነ ደግሞ ሞቱ ዓለምን ሊያድን አይችልም። ስለዚህ ክርስቶስ በመስቀል ላይ መሞቱ የአምላክነቱን ድካም ሳይሆን ፣ ሞትን በሞቱ ለመሻር የተጠቀመበትን መለኮታዊ ጥበብ ያሳያል። **የማይሞተው ሞተ** የሚለው የአበው አነጋገር ፣ መለኮት በሥጋው መከራን እንደተቀበለ የሚያስረዳ እንጂ መለኮት ህልውናው አከተመ ማለት አይደለም። ይህ ታላቅ ምሥጢር ነው ፤ አምላክ ለፍጥረቱ ሲል ወደ ሞት ዝቅ ማለቱ ክብሩን አይቀንስም ፣ ይልቁንም ፍቅሩን ይገልጻል። በመሆኑም ኢየሱስ መሞቱ አምላክነቱን አይቃረንም ፤ ይልቁንም የማይሞተው አምላክ በሥጋው ሞቶ እኛን ዘላለማዊ ሕይወት እንደሰጠን ያረጋግጣል።"),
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

export default function IslamAnswer5Screen({ navigation }) {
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