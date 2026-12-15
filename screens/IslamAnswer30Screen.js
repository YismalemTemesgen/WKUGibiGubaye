import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'ሙስሊሞች መጽሐፍ ቅዱስን ማንበብ ይጠበቅባቸዋል?';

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
  p(`ይህ አባባል ከብዙ አቅጣጫ ሲታይ ችግር ያለበት ነው። ሙስሊሞች ቁርአን የቀደሙትን መጻሕፍት ተክቷል ብለው ቢያምኑም ፣ መጽሐፍ ቅዱስን አለማንበብ ማለት እስልምና ራሱ አረጋግጣለሁ/እፈጽማለሁ የሚለውን የአይሁድና የክርስትናን መሠረትና ታሪካዊ ዳራ አለማወቅ ማለት ነው። እውነትን ለሚፈልግ ሰው ሁሉንም መረጃ መመርመር ተገቢ ነው።`),

  b(`የቁርአን ምስክርነት፦`, `ከዚህ በፊት እንደጠቀስኩት (ሱራ 5፥44, 46, 47, 68 ፤ 10፥94) ቁርአን ራሱ በተገለጠበት ወቅት የነበሩትን ተውራትና ኢንጂል (የሙሴ ሕግጋትና ወንጌል) እንደ **መመሪያና ብርሃን** ይጠቅሳቸዋል ፤ እንዲያውም በእነርሱ እንዲፈረዱ **የመጽሐፉ ሰዎች** (አይሁድና ክርስቲያኖች) ያዛል። ቁርአን አረጋግጠዋለሁ የሚለውን መጽሐፍ ሳያነቡ እንዴት ሙሉ ግንዛቤ ሊገኝ ይችላል? አንድ ነገር ተበርዟል ወይም ተለውጧል የሚል ክስ የሚያቀርብ ወገን ፣ ክሱ እውነት መሆኑን ለማረጋገጥ የመጀመሪያውን ወይም ያልተበረዘ ነው የሚለውን ነገር ማንበብና ማነጻጸር ይጠበቅበታል። መጽሐፍ ቅዱስን ሳያነቡ ተበርዟል ማለት በጭፍን መከተል ወይም ባሉባልታ መመራት ይሆናል።`),

  b(`ታሪካዊና ሥነ-መለኮታዊ ተያያዥነት፦`, `መጽሐፍ ቅዱስ (ብሉይና አዲስ ኪዳናት) እግዚአብሔር ከሰው ልጆች ጋር ያለውን ግንኙነት ፣ የድኅነት እቅዱንና የገባውን ቃል ኪዳን የሚተርክ ታሪካዊና መለኮታዊ መጽሐፍ ነው። በተለይ አዲስ ኪዳን ፣ እስልምና **ነቢይ** ብሎ የሚቀበለውን የኢየሱስ ክርስቶስን (ዒሳን) ሕይወት ፣ ትምህርት ፣ ሥራ ፣ ሞትና ትንሣኤ በዝርዝር ያስተምራል። የኢየሱስን ማንነትና ትምህርት በትክክል ለመረዳት ወንጌልን (ኢንጂልን) ማንበብ የግድ ነው። መጽሐፍ ቅዱስን ማንበብ ቁርአን ስለ ኢየሱስና ስለሌሎች ነቢያት የሚሰጠውን ትርክት ከዋናው ምንጭ ጋር ለማነጻጸር ያስችላል።`),

  b(`ለተሟላ እውቀት፦`, `ማንኛውም ሃይማኖት ተከታይ ስለሌሎች እምነቶች ትክክለኛ ግንዛቤ እንዲኖረው የእነዚያን ሃይማኖቶች መሠረታዊ መጻሕፍት ማንበቡ ጠቃሚ ነው። ይህም ለሃይማኖታዊ ውይይትና መግባባት እንዲሁም የራስን እምነት ከሌሎች አንጻር ለመገምገም ይረዳል። ሙስሊሞች ስለ ክርስትና ትክክለኛውን ትምህርት ለማወቅ ከፈለጉ ፣ ከራሳቸው ከመጽሐፍ ቅዱስ ማንበብ ይኖርባቸዋል።`),

  b(`የእግዚአብሔር ሙሉ ቃል፦`, `ለኛ ለክርስቲያኖች መጽሐፍ ቅዱስ በኢየሱስ ክርስቶስ የተገለጠውና የተፈጸመው ፣ በመንፈስ ቅዱስ ምሪት የተጻፈው ብቸኛው ሙሉና ያልተበረዘ የእግዚአብሔር ቃል ነው። እርሱን ማንበብና መታዘዝ የዘላለም ሕይወት መንገድ ነው። ስለዚህ ማንኛውም ሰው የእግዚአብሔርን ሙሉ ፈቃድና የድኅነት መንገድ ለማወቅ መጽሐፍ ቅዱስን ማንበብ ይገባዋል።`),

  p(`ማጠቃለያ ፣ አንድ ሙስሊም በሃይማኖቱ መጽሐፍ ቅዱስን እንዲያነብ ባይገደድም እንኳ ፣ ታሪካዊውን እውነት ፣ የእስልምናን የይገባኛል ጥያቄዎች መሠረት ፣ የኢየሱስ ክርስቶስን ትክክለኛ ማንነትና ትምህርት ፣ እንዲሁም የእግዚአብሔርን የድኅነት እቅድ ሙሉ ገጽታ ለመረዳት መጽሐፍ ቅዱስን ማንበብ እጅግ አስፈላጊና ጠቃሚ ነው። አለማንበብ ራስን ከትልቅ እውቀትና ብርሃን መከልከል ነው።`),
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

export default function IslamAnswer30Screen({ navigation }) {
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