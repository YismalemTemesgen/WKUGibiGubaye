import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = `ክርስቶስ 'የፍጥረት ሁሉ በኩር' ከተባለ ፍጡር መሆኑን አያሳይም?`;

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
  p(`ቆላስይስ 1፥15 ላይ ክርስቶስ **የማይታየው አምላክ ምሳሌ ፣ የፍጥረት ሁሉ በኩር** ተብሏል። «በኩር» የሚለው ቃል ሁልጊዜ በጊዜ የመጀመሪያ ተወላጅ ማለት አይደለም ፤ በመጽሐፍ ቅዱስ ብዙ ጊዜ የክብር ፣ የቀዳሚነትና የወራሽነት ማዕረግ ያመለክታል።`),

  h(`1. አውዱ ክርስቶስ ፈጣሪ መሆኑን ይናገራል፦`),

  q(`በሰማይና በምድር ያሉ የሚታዩትና የማይታዩት ... ሁሉ በእርሱ ተፈጥረዋልና ፤ ሁሉ በእርሱና ለእርሱ ተፈጥሮአል። እርሱም ከሁሉ በፊት ነው ፥ ሁሉም በእርሱ ይኖራል`, `ቆላ. 1፥16-17`),

  p(`ሁሉ በእርሱ ከተፈጠረ ፣ እርሱ ራሱ ከፍጥረት ውስጥ አንዱ ሊሆን አይችልም ፤ ፈጣሪ ከፍጡራን ይቀድማል። «ከሁሉ በፊት ነው» የሚለው ቃልም ቀዳማዊነቱን (ዘላለማዊነቱን) ያሳያል።`),

  h(`2. «በኩር» በመጽሐፍ ቅዱስ የማዕረግ ስም ነው፦`),

  b(`እስራኤል፦`, `እግዚአብሔር **እስራኤል የበኩር ልጄ ነው** ብሏል (ዘጸ. 4፥22)። እስራኤል ከአሕዛብ ሁሉ በጊዜ የመጀመሪያ ሕዝብ አልነበረም።`),
  b(`ኤፍሬም፦`, `**ኤፍሬም በኩሬ ነው** ተብሏል (ኤር. 31፥9)። ነገር ግን በእድሜ ምናሴ ይቀድመዋል።`),
  b(`ዳዊት፦`, `እግዚአብሔር ስለ ዳዊት **እኔም በኩር አደርገዋለሁ ፤ ከምድር ነገሥታት ይልቅ ከፍ ያለ** አለ (መዝ. 89፥27)። ዳዊት የእሴይ ልጆች ታናሽ ነበር።`),

  p(`ስለዚህ «በኩር» ማለት ከፍተኛ ማዕረግና የወራሽነት ሥልጣን ማለት ነው።`),

  h(`3. «የፍጥረት ሁሉ በኩር» ማለት የፍጥረት ወራሽና ገዢ ማለት ነው፦`),

  p(`ዕብራውያን 1፥2 ክርስቶስን **ሁሉን ወራሽ ያደረገው** ይለዋል። «የፍጥረት ሁሉ በኩር» ማለት የፍጥረት ሁሉ ባለቤትና ገዢ ማለት ነው ፤ ከፍጥረት ጋር እንደ አንድ አባል መቆጠር ማለት አይደለም።`),

  h(`4. ጳውሎስ «የተፈጠረ» ለማለት ሌላ ቃል ነበረው፦`),

  p(`በግሪክ ቋንቋ «በኩር» የሚለው ቃል «ፕሮቶቶኮስ» (πρωτότοκος) ነው። ጳውሎስ ክርስቶስ መጀመሪያ የተፈጠረ መሆኑን ለማለት ቢፈልግ «መጀመሪያ የተፈጠረ» የሚል ሌላ ቃል መጠቀም ይችል ነበር። ነገር ግን «የተወለደ/የበኩር» የሚለውን ቃል ተጠቀመ ፤ ይህ የፍጥረት ሳይሆን የክብር ማዕረግ መሆኑን ያሳያል።`),

  h(`5. ሌሎች «በኩር» የተባሉባቸው ቦታዎች፦`),

  b(`ከሙታን በኩር፦`, `ክርስቶስ **ከሙታን በኩር** ተብሏል (ቆላ. 1፥18)። ከእርሱ በፊት ሌሎች ሙታን ተነሥተዋል (ለምሳሌ አልዓዛር) ፤ ስለዚህ ይህ የትንሣኤ መሪነትና ቀዳሚነትን ያመለክታል እንጂ በጊዜ የመጀመሪያውን አይደለም።`),
  b(`በብዙ ወንድሞች መካከል በኩር፦`, `(ሮሜ 8፥29)። ይህ ሰው ሆኖ ከእኛ ጋር በመተባበሩ የተነገረ ነው።`),

  h(`6. ክርስቶስ ዘላለማዊ ነው፦`),

  p(`**በመጀመሪያ ቃል ነበር ፤ ቃልም በእግዚአብሔር ዘንድ ነበር ፤ ቃልም እግዚአብሔር ነበረ** (ዮሐ. 1፥1)። **ሁሉ በእርሱ ሆነ ፤ ከሆነውም አንድ ስንኳ ያለ እርሱ አልሆነም** (ዮሐ. 1፥3)። እንዲሁም ጌታችን **አብርሃም ሳይወለድ እኔ አለሁ** ብሏል (ዮሐ. 8፥58)። ይህ ክርስቶስ ፍጡር ሳይሆን ዘላለማዊ አምላክ መሆኑን ያሳያል።`),

  p(`**ማጠቃለያ፦** «የፍጥረት ሁሉ በኩር» የሚለው ቃል የክርስቶስን ፍጡርነት የሚያሳይ አይደለም ፤ ይልቁንም በፍጥረት ሁሉ ላይ ያለውን ቀዳሚነት ፣ ክብርና ወራሽነት ያሳያል። ሁሉ በእርሱ ስለተፈጠረ እርሱ ራሱ ፈጣሪ እንጂ ፍጡር ሊሆን አይችልም።`),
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

export default function IslamAnswer45Screen({ navigation }) {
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