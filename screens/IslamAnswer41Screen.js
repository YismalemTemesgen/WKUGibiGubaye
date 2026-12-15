import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = `'ከእኔ አብ ይበልጣል' ካለ፣ እንዴት ከአብ ጋር እኩል አምላክ ይሆናል?`;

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
  p(`ጌታችን በዮሐንስ 14፥28 ላይ **አብ ከእኔ ይበልጣል** ያለው ከአምላክነቱ አንጻር ሳይሆን ከሰውነቱ አንጻር ነው። ይህ ቃል በአብና በወልድ መካከል የባሕርይ ልዩነት እንዳለ ሳይሆን ፣ የክርስቶስን ሁለት ገጽታዎች (አምላክነቱንና ሰውነቱን) የሚያሳይ ነው።`),

  h(`1. ክርስቶስ ፍጹም አምላክም ፍጹም ሰውም ነው፦`),

  p(`ወልድ ሰው ሲሆን አምላክነቱን አልተወም ፤ ሰውነትን ተዋሕዶ ተገለጠ እንጂ። ሐዋርያው ጳውሎስ ይህንን እንዲህ ይገልጻል፦`),

  q(`እርሱ በእግዚአብሔር መልክ ሲኖር ሳለ ከእግዚአብሔር ጋር መተካከልን መቀማት እንደሚገባ አላሰበም ፥ ነገር ግን የባሪያን መልክ ይዞ በሰውም ምሳሌ ሆኖ ራሱን ባዶ አደረገ`, `ፊልጵ. 2፥6-7`),

  p(`ስለዚህ ክርስቶስ ከትሕትናውና ከሥጋዊ ሕይወቱ ጋር የተያያዘ ነገር ሲናገር ፣ ቃሉ የተነገረው ከሰውነቱ አንጻር መሆኑን ማስተዋል ያስፈልጋል።`),

  h(`2. በአምላክነቱ ከአብ ጋር እኩል ነው፦`),

  p(`ወንጌል ራሱ ክርስቶስ ከአብ ጋር እኩል መሆኑን በግልጽ ይመሰክራል፦`),

  b(`እኔና አብ አንድ ነን፦`, `(ዮሐ. 10፥30)። አይሁድ ይህ የአምላክነት ማረጋገጫ መሆኑን ስለተረዱ ሊወግሩት ፈለጉ (ዮሐ. 10፥33)።`),
  b(`ራሱን ከእግዚአብሔር ጋር ማስተካከሉ፦`, `አይሁድ ሊገድሉት የፈለጉት እግዚአብሔርን አባቱ እያለ ራሱን ከእግዚአብሔር ጋር ስለሚያስተካክል ነው (ዮሐ. 5፥18)።`),
  b(`እኩል ክብር፦`, `ሁሉ አብን እንደሚያከብሩ ወልድን ያክብሩ ተብሏል (ዮሐ. 5፥23)።`),
  b(`አብ ያለው ሁሉ የእርሱ ነው፦`, `(ዮሐ. 16፥15)። ከአብ ጋር በሁሉ የማይተካከል ቢሆን ይህን ማለት አይችልም ነበር።`),
  b(`እኔን ያየ አብን አይቷል፦`, `(ዮሐ. 14፥9)። ይህ ደግሞ በዚሁ በ14ኛ ምዕራፍ የተነገረ ቃል ነው።`),

  h(`3. «ይበልጣል» የተባለው ከምን አንጻር ነው?`),

  b(`ከሰውነቱ አንጻር፦`, `ጌታችን ራሱን ባዶ አድርጎ የባሪያን መልክ ይዟል። በዚህ ሁኔታ ከመላእክት እንኳ በጥቂት አንሶ ነበር (ዕብ. 2፥9)። በሰውነቱ ከአብ ያንሳል ፤ በአምላክነቱ ግን አያንስም።`),
  b(`አውዱ የሚያሳየው፦`, `ጌታችን ይህን ያለው ወደ አብ ስለሚሄድ ደቀ መዛሙርቱ ደስ ሊሰኙ እንደሚገባ ሲነግራቸው ነው (ዮሐ. 14፥28)። ይህ ሰውነቱ በአብ ዘንድ ወደሚከብርበት ዕርገት የሚያመለክት ነው።`),
  b(`አብ የወልድ መገኛ ነው፦`, `በቤተ ክርስቲያን ትምህርት አብ የወልድና የመንፈስ ቅዱስ መገኛ (ምንጭ) ነው። ይህ የመገኛነት ልዩነት እንጂ የባሕርይ፣ የክብር ወይም የጊዜ ልዩነት አይደለም ፤ ወልድ ከአብ ጋር በባሕርይ አንድ ነው።`),

  p(`በሰው ዘንድም አንድ ሰው «አባቴ ከእኔ ይበልጣል» ቢል ፣ ይህ የሰውነት ባሕርይ ልዩነት ማለት አይደለም ፤ በሁለቱም ሰዎች ሰውነት አንድ ነው። ስለዚህ «ይበልጣል» የሚለው ቃል ብቻውን የባሕርይ ልዩነትን አያረጋግጥም።`),

  p(`**ማጠቃለያ፦** ክርስቶስ ፍጹም አምላክም ፍጹም ሰውም ነው። «አብ ከእኔ ይበልጣል» ያለው በሰውነቱና በትሕትናው አንጻር ነው ፤ በአምላክነቱ ግን «እኔና አብ አንድ ነን» ብሎ ከአብ ጋር እኩልነቱን አረጋግጧል። ስለዚህ ይህ ቃል ከክርስቶስ አምላክነት ጋር አይጋጭም።`),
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

export default function IslamAnswer41Screen({ navigation }) {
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