import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = "ለኢየሱስ መስገድ በኦሪት የታዘዘውን 'ለአምላክህ ብቻ ስገድ' የሚለውን አይቃረንም?";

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
  p("ለኢየሱስ የምንሰግደው እርሱ አምላክ ስለሆነ ነው እንጂ ሌላ አምላክ አምጥተን አይደለም። **ለጌታ ለአምላክህ ስገድ እርሱንም ብቻ አምልክ** (ማቴ 4:10) የሚለው ትእዛዝ ፍጡርን ለአምላክነት እንዳንሰጥ የሚከለክል ነው። ኢየሱስ ግን ፍጡር ሳይሆን ፈጣሪ ነው። እርሱ **ቃል ሥጋ ሆነ** (ዮሐ 1:14) እንደሚለው ፣ ያ የተመለከውና የሚመለከው እግዚአብሔር በሥጋ የተገለጠበት ነው። ስለዚህ ለክርስቶስ መስገድ ለእግዚአብሔር መስገድ ነው።"),

  p("በመጽሐፍ ቅዱስ ውስጥ ክርስቶስ ስግደትን ሲቀበል እናያለን። ለምሳሌ ማዕበሉን ሲያቆም ደቀ መዛሙርቱ ሰገዱለት (ማቴ 14:33) ፣ ዓይነ ስውሩ ተፈውሶ ሰገደለት (ዮሐ 9:38)። እነዚህ ሰዎች ለኢየሱስ የሰገዱት እንደ አምላክነቱ ነው። ኢየሱስ ሰው ብቻ ቢሆን ኖሮ ስግደቱን ባልተቀበለ ነበር። ቅዱሳን መላእክትና ሐዋርያት ሰዎች ሊሰግዱላቸው ሲሉ **ተነሱ እኛም እንደ እናንተ ሰዎች ነን** በማለት ይከለክሉ ነበር። ክርስቶስ ግን ፈጽሞ አልከለከለም። ምክንያቱም እርሱ ስግደት የሚገባው ጌታ ነው።"),

  p("በተጨማሪም በሰማይ ያሉ መላእክት ሁሉ ለኢየሱስ እንደሚሰግዱ ተጽፏል (ዕብ 1:6)። መላእክት ደግሞ ለአምላክ እንጂ ለፍጡር አይሰግዱም። ስለዚህ ለክርስቶስ መስገድ ጣዖት አምልኮ ሳይሆን ፣ አምላክነቱን ማመንና ክብር መስጠት ነው።"),

  p("አምላክ በሥጋ ተገለጠ ማለት አምልኮ አይገባውም ማለት አይደለም። ይልቁንም ወደ እኛ ቀርቦ እንድናመልከውና እንድናውቀው ዕድል ሰጠን። አንድ ንጉሥ የውጭ ልብሱን ቢቀይር ንጉሥነቱ እንደማይቀየር ሁሉ ፣ እግዚአብሔርም የሰውን ሥጋ ስለተዋሐደ አምላክነቱና ተመላኪነቱ አይቀየርም። ለክርስቶስ የምንሰግደው እንደ አምላክነት ፣ እንደ ፈጣሪነትና እንደ መድኃኒትነት ነው። ይህ ጥንታዊውና ኦርቶዶክሳዊው የሐዋርያት እምነት ነው።"),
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

export default function IslamAnswer9Screen({ navigation }) {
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