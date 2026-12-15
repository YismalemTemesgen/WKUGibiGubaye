import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = `እግዚአብሔር ቀኝና ግራ አለው? 'በቀኝ ተቀመጥ' ማለት ምን ማለት ነው?`;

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
  p(`እግዚአብሔር መንፈስ ነው ፤ ሥጋዊ አካል የለውም ፤ ስለዚህ ቀኝና ግራም የለውም። መጽሐፍ ቅዱስ ስለ እግዚአብሔር «ቀኝ» ፣ «እጅ» ወይም «ዓይን» ሲናገር ፣ ሊገባን በሚችል የሰው ቋንቋ የሚገልጽ **ሰውኛ ዘይቤ** ነው።`),

  h(`1. እግዚአብሔር መንፈስ ነው፦`),

  q(`እግዚአብሔር መንፈስ ነው ፥ የሚሰግዱለትም በመንፈስና በእውነት ሊሰግዱ ይገባቸዋል`, `ዮሐ. 4፥24`),

  p(`ጌታችን ከትንሣኤው በኋላ ደግሞ **መንፈስ ሥጋና አጥንት የለውም** ብሏል (ሉቃ. 24፥39)። ስለዚህ እግዚአብሔር እንደ ሰው የሚቀመጥበት ቀኝና ግራ እንደሌለው ግልጽ ነው።`),

  h(`2. «ቀኝ» በመጽሐፍ ቅዱስ ሥልጣንንና ክብርን ያመለክታል፦`),

  b(`ኃይል፦`, `**ቀኝህ ፣ አቤቱ ፣ በኃይል ተከበረች** (ዘጸ. 15፥6)።`),
  b(`ክብር፦`, `ንጉሡ በቀኙ እንዲቀመጥ ማድረግ የክብር ምልክት ነው (1ነገ. 2፥19)።`),
  b(`ሥልጣን፦`, `በቀኝ መቀመጥ የሥልጣን ተካፋይ መሆንን ያመለክታል።`),

  p(`ስለዚህ ጌታችን **በአብ ቀኝ ተቀመጠ** ሲባል (ማር. 16፥19 ፤ ዕብ. 1፥3) ፣ ቦታን ወይም አቀማመጥን ሳይሆን የአብን ክብርና ሥልጣን መጋራቱን ያመለክታል።`),

  h(`3. «ተቀመጠ» ማለት በትክክል መቀመጥ አይደለም፦`),

  p(`ቅዱስ እስጢፋኖስ ሲሰማዕት **የሰው ልጅ በእግዚአብሔር ቀኝ ቆሞ** እንዳየ ተናግሯል (ሐዋ. 7፥55)። በሌሎች ቦታዎች «ተቀምጧል» ሲባል እዚህ ግን «ቆሟል» ተብሏል። ይህ ዘይቤው ቃል በቃል የሚነበብ አቀማመጥ እንዳልሆነ ያሳያል።`),

  h(`4. የሰውነቱ ከፍታ፦`),

  p(`ወልድ በአምላክነቱ ሁልጊዜ ከአብ ጋር እኩል ክብር አለው ፤ ሰው የሆነበት ሥጋው ግን በዕርገቱ ወደ ክብር ከፍ ብሏል። ሐዋርያው እግዚአብሔር ክርስቶስን ከሙታን አስነሥቶ **በሰማያዊ ስፍራ በቀኙ አስቀመጠው** ይላል (ኤፌ. 1፥20-21)። ይህ የሰው ባሕርይ ክብር ማግኘቱን የሚያሳይ ነው።`),

  h(`5. ዘይቤያዊ ቋንቋ በሌሎች መጻሕፍትም አለ፦`),

  p(`ቁርአንም ስለ አላህ «እጅ» (ሱራ 48፥10) እና «ፊት» (ሱራ 55፥27) ይናገራል። ሙስሊሞች ብዙውን ጊዜ እነዚህን ቃላት ከሥጋዊ አካል ጋር ሳያያይዙ በዘይቤ ወይም በልዩ ትርጉም ይረዷቸዋል። መጽሐፍ ቅዱስንም በተመሳሳይ መንገድ ማንበብ ተገቢ ነው።`),

  p(`**ማጠቃለያ፦** እግዚአብሔር መንፈስ ስለሆነ ቀኝና ግራ የለውም። «በቀኝ ተቀመጥ» የሚለው ቃል የክብርና የሥልጣን ተካፋይነት ዘይቤ ነው። ክርስቶስ በአብ ቀኝ መቀመጡ ፣ በአምላክነቱ ከአብ ጋር ያለውን እኩልነትና በሰውነቱ የተቀበለውን ክብር ያመለክታል።`),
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

export default function IslamAnswer44Screen({ navigation }) {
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