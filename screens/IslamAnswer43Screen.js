import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = `እግዚአብሔር አንድ ከሆነ በመጽሐፍ ቅዱስ ለምን 'እኛ' ይላል?`;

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
  p(`መጽሐፍ ቅዱስ እግዚአብሔር አንድ መሆኑን ያስተምራል ፤ በተመሳሳይ ጊዜ እግዚአብሔር ስለ ራሱ ሲናገር በብዙ ቁጥር «እኛ» ሲል ይገኛል። ይህ ሁለቱም እውነት የሚሆኑት በአንድ አምላክ ውስጥ በሦስት አካላት (ሥላሴ) ስናምን ነው።`),

  h(`1. «እኛ» የሚለው ቃል የሚገኝባቸው ቦታዎች፦`),

  b(`ፍጥረት፦`, `**ሰውን በአርአያችን እንደ ምሳሌያችን እንፍጠር** (ዘፍ. 1፥26)።`),
  b(`ከውድቀት በኋላ፦`, `**እነሆ ሰው መልካምንና ክፉን ለማወቅ ከእኛ እንደ አንዱ ሆነ** (ዘፍ. 3፥22)።`),
  b(`የባቤል ግንብ፦`, `**ኑ ፣ እንውረድ** (ዘፍ. 11፥7)።`),
  b(`የኢሳይያስ ጥሪ፦`, `**ማንን እልካለሁ ፣ ማንስ ይሄድልናል?** (ኢሳ. 6፥8)።`),

  h(`2. «የክብር ብዙ ቁጥር» ነው የሚለው ማብራሪያ፦`),

  p(`አንዳንዶች ይህ ንጉሥ ስለራሱ በብዙ ቁጥር እንደሚናገር የክብር ብዙ ቁጥር ነው ይላሉ። ነገር ግን በብሉይ ኪዳን ነገሥታት ስለራሳቸው ሲናገሩ «እኔ» ይላሉ ፤ ለምሳሌ ፈርዖን ለዮሴፍ **እኔ ፈርዖን ነኝ** ብሏል (ዘፍ. 41፥44)። ስለዚህ በመጽሐፍ ቅዱስ ውስጥ የክብር ብዙ ቁጥር ልማድ እንደነበረ ማረጋገጥ ከባድ ነው።`),

  p(`በተጨማሪም ዘፍጥረት 1፥26 ላይ «እንፍጠር» የሚለው ግሥ ብቻ ሳይሆን «በአርአያችን» እና «እንደ ምሳሌያችን» የሚሉት ቃላትም በብዙ ቁጥር ናቸው። ይህ ደግሞ በቁጥር 27 ላይ **እግዚአብሔርም ሰውን በአርአያው ፈጠረ** ተብሎ በነጠላ ቁጥር ይቀጥላል። ይህም አንድነትና ሦስትነት በአንድ ጊዜ እንደሚገለጥ ያሳያል።`),

  h(`3. «እኛ» መላእክት አይደሉም፦`),

  p(`አንዳንዶች እግዚአብሔር ከመላእክት ጋር እየተነጋገረ ነው ይላሉ። ነገር ግን፦`),

  b(`ፈጣሪ አንድ ነው፦`, `ሰማያትን ብቻዬን የዘረጋሁ ፣ ምድርንም ያጸናሁ ... እኔ ነኝ ይላል (ኢሳ. 44፥24)። መላእክት በፍጥረት ላይ አልተካፈሉም።`),
  b(`አርአያው የእግዚአብሔር ነው፦`, `ሰው የተፈጠረው በእግዚአብሔር አርአያ እንጂ በመላእክት አርአያ አይደለም (ዘፍ. 1፥27)።`),

  h(`4. በመጽሐፍ ቅዱስ የሥላሴ ፍንጮች፦`),

  b(`መንፈስ እግዚአብሔር፦`, `በፍጥረት ጅማሬ መንፈስ እግዚአብሔር በውኃ ላይ ሲሰፍፍ እናያለን (ዘፍ. 1፥2) ፤ ቃሉም በእርሱ ሁሉ ተፈጠረ (መዝ. 33፥6 ፤ ዮሐ. 1፥3)።`),
  b(`ሦስት ጊዜ ቅዱስ፦`, `**ቅዱስ ቅዱስ ቅዱስ የሠራዊት ጌታ እግዚአብሔር** (ኢሳ. 6፥3)። ከዚህ በኋላ ወዲያው «ማንን እልካለሁ ማንስ ይሄድልናል?» ተብሏል (ኢሳ. 6፥8)።`),
  b(`ጌታና መንፈሱ፦`, `**ጌታ እግዚአብሔርና መንፈሱ ልከውኛል** (ኢሳ. 48፥16)።`),
  b(`በአብርሃም ድንኳን፦`, `እግዚአብሔር ለአብርሃም በመምሬ ዛፍ ሥር ተገለጠ ፤ ሦስት ሰዎችም ቆመው ታዩ ፤ አብርሃም ግን በነጠላ ቁጥር «ጌታዬ» ብሎ ተናገራቸው (ዘፍ. 18፥1-3)። ቤተ ክርስቲያን ይህንን የሥላሴ መገለጥ አድርጋ ትረዳዋለች።`),
  b(`በሐዲስ ኪዳን፦`, `ጌታችን **በአብ በወልድ በመንፈስ ቅዱስም ስም** እንዲያጠምቁ አዘዘ (ማቴ. 28፥19)። «ስም» በነጠላ ቁጥር ተጠቅሷል ፤ ይህም አንድ አምላክ መሆኑን ያሳያል።`),

  p(`**ማጠቃለያ፦** እግዚአብሔር አንድ ነው ፤ ይህ አንድነቱ በሦስት አካላት የሚገለጥ ነው። መጽሐፍ ቅዱስ ስለ እግዚአብሔር በነጠላና በብዙ ቁጥር የሚናገረው ለዚህ ነው። «እኛ» የሚለው ቃል የሥላሴ ትምህርት መሠረት ከሆኑ ቦታዎች አንዱ ነው።`),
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

export default function IslamAnswer43Screen({ navigation }) {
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