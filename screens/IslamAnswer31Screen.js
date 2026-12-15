import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'መጽሐፍ ቅዱስ ውስጥ የሚጣረሱ የቁጥር ልዩነቶች አሉ?';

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
  p(`በመጽሐፍ ቅዱስ ውስጥ በተለያዩ ቦታዎች ላይ አንድን ክስተት በሚዘግቡበት ጊዜ ቁጥሮች ላይ ልዩነት የሚታይባቸው ጥቂት ቦታዎች አሉ። ይህንን እንደ ትልቅ ችግርና የመጽሐፍ ቅዱስን ስህተት የሚያሳይ አድርጎ መቁጠር ግን ትክክል አይደለም። ምክንያቱም፦`),

  b(`የጥንት አገለባበጥ ስህተቶች ፦`, `መጽሐፍ ቅዱስ ለሺህ ዓመታት በእጅ ሲገለበጥ የኖረ መጽሐፍ ነው። በጥንት ጊዜ ቁጥሮች የሚጻፉት በፊደላት ወይም በቀላሉ ሊመሳሰሉ በሚችሉ ምልክቶች ነበር። ገልባጮች ባለማወቅ ወይም በግድፈት አንዱን ቁጥር በሌላ መተካት ወይም መሳሳት ይችሉ ነበር። ይህ በሁሉም ጥንታዊ በእጅ በተገለበጡ መጻሕፍት ላይ የሚታይ የታወቀ ክስተት እንጂ የመጽሐፍ ቅዱስ ብቻ ችግር አይደለም። ለምሳሌ በ2ኛ ሳሙኤል 24፥9 ላይ ዳዊት በቆጠራቸው ጊዜ በእስራኤል 800,000 በይሁዳ 500,000 ሰልፈኞች እንደነበሩ ሲናገር ፤ በ1ኛ ዜና መዋዕል 21፥5 ላይ ግን በእስራኤል 1,100,000 በይሁዳ 470,000 እንደነበሩ ያናግራል። ይህ ልዩነት ምናልባት ፦ (ሀ) ገልባጭ በቁጥር አጻጻፍ የፈጸመው ስህተት ሊሆን ይችላል ፤ (ለ) አንደኛው መጽሐፍ አጠቃላይ ወታደር ሊሆኑ የሚችሉትን ሲቆጥር ሌላኛው ደግሞ በወቅቱ ለውትድርና ዝግጁ የነበሩትን ብቻ በመቁጠሩ ሊሆን ይችላል ፤ (ሐ) ቁጥሮቹ የተጠጋጉ በመሆናቸው ሊሆን ይችላል። ዋናው ነጥብ ግን ዳዊት ሕዝቡን መቁጠሩና በዚህም ምክንያት የእግዚአብሔር ቁጣ መምጣቱ በሁለቱም መጻሕፍት መገለጹ ነው።`),

  b(`የጸሐፊው ልዩ ዓላማና አተያይ፦`, `የተለያዩ የመጽሐፍ ቅዱስ ጸሐፊዎች አንድን ታሪክ ሲጽፉ የራሳቸው የሆነ ዓላማና ትኩረት ሊኖራቸው ይችላል። አንዱ ጸሐፊ የአንድን ቡድን አጠቃላይ ቁጥር ሲጠቅስ ሌላኛው ደግሞ ከዚያ ቡድን ውስጥ የተወሰነውን ክፍል ብቻ ለይቶ ሊጠቅስ ይችላል።`),

  b(`የተለያዩ የአቆጣጠር ዘዴዎች፦`, `አንዳንድ ጊዜ የተለያዩ ክፍሎችን ወይም ቡድኖችን ለመቁጠር የተለያዩ ዘዴዎች ጥቅም ላይ ውለው ሊሆን ይችላል።`),

  b(`ምሳሌያዊ የቁጥር አጠቃቀም፦`, `በተለይ በትንቢትና ራዕይ መጻሕፍት ውስጥ ቁጥሮች ቀጥተኛ ትርጉማቸው ሳይሆን ምሳሌያዊ ወይም መንፈሳዊ ትርጉም ሊይዙ ይችላሉ (ለምሳሌ ቁጥር 7 ሙላትን ፣ ቁጥር 40 ፈተናን ወይም ዝግጅትን ሊያመለክት ይችላል)።`),

  b(`በዋናው መልእክት ላይ ተጽዕኖ አለማሳደራቸው፦`, `ከሁሉም በላይ አስፈላጊው ነገር እነዚህ ጥቃቅን የቁጥር ልዩነቶች ምንም ዓይነት መሠረታዊ የክርስትና አስተምህሮ ላይ (ስለ እግዚአብሔር ፣ ስለ ክርስቶስ ፣ ስለ ድኅነት ፣ ስለ ሥነ ምግባር ወዘተ) ተጽዕኖ የማያሳድሩ መሆናቸው ነው። የመጽሐፍ ቅዱስ ዋናው መልእክትና እውነት በእነዚህ ጥቃቅን የኅዳግ ጉዳዮች አይለወጥም።`),

  b(`ንጽጽር፦`, `ሙስሊሞች ቁርአን ፍጹም ነው ቢሉም ፣ የቁርአንም ጥንታዊ ቅጂዎች ሲመረመሩ የቃላትና የአጻጻፍ ልዩነቶች እንዳሉባቸው የጽሑፍ ተቺዎች ይናገራሉ። ይህ የሚያሳየው የጽሑፍ መተላለፍ ሂደት በተፈጥሮው ለጥቃቅን ለውጦች የተጋለጠ መሆኑን እንጂ የመለኮታዊውን መገለጥ ፍጹምነት የሚጻረር እንዳልሆነ ነው።`),

  p(`ስለዚህ ፣ በመጽሐፍ ቅዱስ ውስጥ የሚታዩ ጥቂት የቁጥር ልዩነቶች የመጽሐፉን መለኮታዊነት ፣ አስተማማኝነት ወይም ዋና መልእክት አያጎድፉም። እነዚህ ጉዳዮች በጥንታዊ የአገለባበጥ ሂደት የተከሰቱ ወይም በጸሐፊዎች ልዩ ትኩረት የተነሣ የመጡ እንጂ የመጽሐፍ ቅዱስን እውነተኛነት የሚቀንሱ አይደሉም።`),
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

export default function IslamAnswer31Screen({ navigation }) {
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