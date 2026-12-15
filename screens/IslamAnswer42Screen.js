import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = `አምላክ ሁሉን አዋቂ ከሆነ ኢየሱስ 'ያችን ቀንና ሰዓት አባት ብቻ እንጂ ማንም አያውቅም' ለምን አለ?`;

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
  p(`ጌታችን በማርቆስ 13፥32 ላይ ስለ ፍጻሜው ቀንና ሰዓት የተናገረው ቃል ፣ ሁሉን አዋቂነቱን የሚክድ ሳይሆን ከሰውነቱና ከአስተማሪነቱ ሥርዓት ጋር የተያያዘ ነው።`),

  h(`1. ክርስቶስ ሁሉን ያውቃል፦`),

  p(`መጽሐፍ ቅዱስ ራሱ ክርስቶስ ሁሉን እንደሚያውቅ በግልጽ ይመሰክራል፦`),

  b(`ጴጥሮስ፦`, `**ጌታ ሆይ ፣ አንተ ሁሉን ታውቃለህ** ሲል ጌታችን አልተቃወመውም (ዮሐ. 21፥17)።`),
  b(`ደቀ መዛሙርቱ፦`, `**ሁሉን እንዳወቅህ ... አሁን እናውቃለን** (ዮሐ. 16፥30)።`),
  b(`የልብ ሐሳብን ማወቅ፦`, `ሰው ምን እንዳለ እርሱ ያውቅ ነበር (ዮሐ. 2፥25)።`),
  b(`የጥበብና የእውቀት መዝገብ፦`, `**የጥበብና የእውቀት መዝገብ ሁሉ በእርሱ ተሰውሮአል** (ቆላ. 2፥3)።`),

  h(`2. «አያውቅም» የሚለው ቃል በመጽሐፍ ቅዱስ የሚኖረው ትርጉም፦`),

  p(`በመጽሐፍ ቅዱስ «አላወቀም» ማለት ሁልጊዜ ከእውቀት ማጣት የተነሣ አይደለም ፤ አንዳንድ ጊዜ «አልገለጠም» ወይም «አላመነም» ማለት ነው።`),

  b(`ጳውሎስ፦`, `ክርስቶስ ኢየሱስንና እርሱም የተሰቀለውን ከማወቅ በቀር በእናንተ ዘንድ ምንም እንዳላውቅ ቆርጬ ነበር ብሏል (1ቆሮ. 2፥2)። ሌላውን ነገር ሁሉ እንደማያውቅ ማለቱ አይደለም።`),
  b(`እግዚአብሔር ለአብርሃም፦`, `አሁን እግዚአብሔርን የምትፈራ መሆንህን አወቅሁ አለው (ዘፍ. 22፥12)። እግዚአብሔር ሁሉን አዋቂ ስለሆነ ይህ የእውቀት መጨመር ማለት አይደለም ፤ ተግባሩ ተገልጦ መታየቱን የሚያሳይ ነው።`),

  p(`ስለዚህ ክርስቶስ «ልጅ አያውቅም» ሲል ፣ ይህ ቀን ለደቀ መዛሙርቱ ሊገለጥ የተሰጠ እንዳልሆነ ሲያመለክት ነው።`),

  h(`3. አውዱ፦`),

  p(`ጌታችን ከዕርገቱ በፊት ደቀ መዛሙርቱ ስለዚህ ጊዜ ሲጠይቁት ፣ **አብ በሥልጣኑ ያደረጋቸውን ዘመኖችና ወቅቶች ማወቅ ለእናንተ አይገባም** ብሏቸዋል (ሐዋ. 1፥7)። ቃሉ የተነገረው ለእኛ ሊገለጥ ስለሚገባው ነገር ነው።`),

  h(`4. የፍርድ ዳኛ እርሱ ነው፦`),

  p(`ወልድ የሕያዋንና የሙታን ዳኛ ነው። **አብ ለማንም አይፈርድም ፤ ፍርድን ሁሉ ለወልድ ሰጥቶአል** (ዮሐ. 5፥22)። የሰው ልጅ በክብሩ ሲመጣ በክብሩ ዙፋን ይቀመጣል (ማቴ. 25፥31)። የዚያን ቀን ዳኛ ሆኖ የሚመጣው ወልድ የዚያን ቀን ሰዓት እንደማያውቅ ማለት ከዚህ ሁሉ ጋር አይስማማም።`),

  h(`5. ሰውነቱና አምላክነቱ፦`),

  p(`ጌታችን እንደ ሰው ደከመ ፣ ተራበ ፣ አለቀሰ ፤ እንደ አምላክ ደግሞ ሙታንን አስነሣ ፣ ኃጢአትን ይቅር አለ። እንዲሁም ይህ ቃል ከሰውነቱ ባሕርይ አንጻር እንደ ሰው ከሚገለጥበት ሥርዓት ጋር የተነገረ ነው። ከሰውነቱ ባሕርይ ብቻ ቢታይ ይህን ቀን የማያውቅ ይመስላል ፤ ነገር ግን ሰውነቱ ከአምላክነቱ ጋር የተዋሐደ ስለሆነ ፣ በተዋሕዶ የማያውቀው ነገር የለም።`),

  p(`**ማጠቃለያ፦** ክርስቶስ ሁሉን አዋቂ አምላክ ነው ፤ ይህም በወንጌል በግልጽ ተመስክሯል። «ልጅም አያውቅም» የሚለው ቃል የፍጻሜውን ቀን ለደቀ መዛሙርቱ መግለጥ የእርሱ የሥራ ድርሻ እንዳልሆነ ከሰውነቱ ሥርዓት አንጻር የሚያመለክት ነው ፤ የአምላክነቱን እውቀት የሚክድ አይደለም።`),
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

export default function IslamAnswer42Screen({ navigation }) {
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