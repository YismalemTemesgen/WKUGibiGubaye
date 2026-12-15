import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'ጥምቀት ለመዳን አስፈላጊ ነው የሚለው ትምህርት መጽሐፍ ቅዱሳዊ መሠረት አለው? መጽሐፍ ቅዱስ የሚያስተምረው መዳን በእምነት ብቻ እንደሆነ አይደለምን?';

/* Block types
   p = paragraph            q = scripture / quotation (+ source)
   h = bold heading line    n = numbered item (bold lead-in + text, full width)
   b = bullet with diamond (bold lead-in optional)
   Text between ** ** is emphasised. */
const p = (text) => ({ type: 'p', text });
const q = (text, source) => ({ type: 'q', text, source });
const h = (text) => ({ type: 'h', text });
const n = (title, text) => ({ type: 'n', title, text });

const CONTENT = [
  p('ቤተ ክርስቲያን ፣ የጌታችንና የመድኃኒታችን የኢየሱስ ክርስቶስን ትእዛዝ እና የሐዋርያትን የማያሻማ ትምህርት መሠረት በማድረግ ፣ ቅዱስ ጥምቀት ለመዳን ፣ ለኃጢአት ሥርየት ፣ ለዳግም ልደት ፣ ከመንፈስ ቅዱስ ጋር ለመተባበርና ወደ እግዚአብሔር መንግሥት ለመግባት ፈጽሞ አስፈላጊ የሆነ የጸጋ ምሥጢር መሆኑን ታምናለች። መዳን በእምነት ብቻ ሳይሆን ፣ ይህ እምነት በቅዱስ ጥምቀትና በሌሎች ምሥጢራት በሚገኘው ጸጋ ተፈጻሚ የሚሆንበት ሂደት ነው።'),
  p('ማብራሪያ አንዳንድ የፕሮቴስታንት ወገኖች **መዳን በእምነት ብቻ ነው** የሚለውን መርህ አጥብቀው በመያዝ ፣ ቅዱስ ጥምቀትን የዳነ ሰው የሚያሳየው ምልክት ወይም ሕዝባዊ ምስክርነት እንጂ ለመዳን ራሱ አስፈላጊ አይደለም ብለው ያስተምራሉ። ይህ ግን የመጽሐፍ ቅዱስን አጠቃላይ ትምህርትና የጥንቷን ቤተ ክርስቲያን እምነት የሳተ ነው። መጽሐፍ ቅዱስ ቅዱስ ጥምቀትን ከድኅነት ጋር በቀጥታ ያያይዘዋል።'),

  h('ቅዱሳት መጻሕፍት ስለ ጥምቀት አዳኝነትና አስፈላጊነት የሚናገሩት በዝርዝር፦'),

  n('1. የጌታችን ግልጽ ትምህርት ስለ ዳግም ልደት፦', 'ጌታችን ኢየሱስ ክርስቶስ ለኒቆዲሞስ፦'),
  q('እውነት እውነት እልሃለሁ ፣ ሰው ከውኃና ከመንፈስ ካልተወለደ ወደ እግዚአብሔር መንግሥት ሊገባ አይችልም።', 'ዮሐንስ 3 ፥5'),
  p('በማለት ተናግሯል። ይህ **ከውኃና ከመንፈስ መወለድ** በጥምቀት የሚገኘውን መንፈሳዊ ዳግም መወለድ የሚያመለክት ሲሆን ፣ ያለርሱ ወደ እግዚአብሔር መንግሥት መግባት እንደማይቻል በብርቱ ያስረዳል። ይህ የጌታ ቃል የጥምቀትን አስፈላጊነት ከማንም በላይ ያረጋግጣል።'),

  n('2. የሐዋርያት ስብከትና ትእዛዝ፦', 'በጰንጠቆስጤ ዕለት ሕዝቡ በልባቸው ተነክተው **ወንድሞች ሆይ ምን እናድርግ?** ባሉ ጊዜ ፣ ቅዱስ ጴጥሮስ የመለሰው ትእዛዝ፦'),
  q('ንስሐ ግቡ ፣ ኃጢአታችሁም ይሰረይ ዘንድ እያንዳንዳችሁ በኢየሱስ ክርስቶስ ስም ተጠመቁ ፤ የመንፈስ ቅዱስንም ስጦታ ትቀበላላችሁ።', 'የሐዋርያት ሥራ 2 ፥38'),
  p('የሚል ነበር። እዚህ ላይ ንስሐ ፣ ጥምቀት ፣ የኃጢአት ሥርየትና የመንፈስ ቅዱስ ስጦታ አብረው ተጠቅሰዋል። ጥምቀት ለኃጢአት ሥርየት ወሳኝ መሆኑን ያሳያል። ሐዋርያው ጳውሎስም በተለወጠ ጊዜ አናንያ ዘንድ ተልኮለት አናንያም፦'),
  q('አሁንም ለምን ትዘገያለህ? ተነሣና ተጠመቅ ፣ ስሙንም በመጥራት ኃጢአትህን ታጠበው አለው።', 'የሐዋርያት ሥራ 22 ፥16'),
  p('ኃጢአትን ማጠብ በጥምቀት እንደሚፈጸም ያሳያል።'),

  n('3. ጥምቀት ከክርስቶስ ሞትና ትንሣኤ ጋር መተባበር ነው፦', 'ቅዱስ ጳውሎስ በሮሜ መልእክቱ በጥምቀት የሚገኘውን ጥልቅ መንፈሳዊ ለውጥ ሲያስረዳ፦'),
  q('እንግዲህ ክርስቶስ ከሙታን በወጣበት አዲስ ሕይወት እንመላለስ ዘንድ ከእርሱ ጋር እናበብረው በጥምቀት ወደ ሞቱ ተቀበርን።', 'ሮሜ 6 ፥3-4'),
  p('ይላል። ጥምቀት ከክርስቶስ ጋር በሞቱ መቀበርና ለኃጢአት መሞትን ፣ እንዲሁም ከእርሱ ጋር በመንፈሳዊ ሕይወት መነሳትን ያመለክታል። ይህ ከምልክትነት ያለፈ ፣ ከክርስቶስ የመቤዠት ሥራ ጋር ቀጥታ የሚያስተሳስርና ለአዲስ ሕይወት የሚያበቃ ምሥጢር ነው። እንዲሁም በቆላስይስ 2 ፥11-12 ላይ በጥምቀት የሚገኘውን መንፈሳዊ መገረዝ ከክርስቶስ ጋር በመቀበርና በመነሳት ያነጻጽረዋል።'),

  n('4. ጥምቀት ክርስቶስን መልበስ ነው፦', 'ሐዋርያው በገላትያ መልእክቱ፦'),
  q('በክርስቶስ ለመሆን የተጠመቃችሁ ሁሉ ክርስቶስን ለብሳችኋልና።', 'ገላትያ 3 ፥27'),
  p('ይላል። በጥምቀት ክርስቶስን እንለብሳለን ማለት ማንነታችን በክርስቶስ የተለወጠ ፣ ከእርሱ ጋር የተዋሐደንና የእርሱ የቅርብ ወገን የሆንን መሆኑን ያመለክታል።'),

  n('5. ጥምቀት ዳግም ልደትና የእግዚአብሔር ጸጋ መገኛ ነው፦', 'ቅዱስ ጳውሎስ ለቲቶ ሲጽፍ፦'),
  q('...እርሱ እንደ ምሕረቱ መጠን ግን ፥ መንፈስ ቅዱስን በማደስና በመንጻት መታጠብ አዳነን።', 'ቲቶ 3 ፥5'),
  p('ይላል። መንጻት መታጠብ የሚለው ቃል በጥምቀት የሚገኘውን መንፈሳዊ ልደትና የኃጢአት መንጻትን ያመለክታል። ይህም የእግዚአብሔርን ጸጋና መንፈስ ቅዱስን የምንቀበልበት ምሥጢር ነው።'),

  n('6. ጥምቀት ወደ ቤተ ክርስቲያን መግባት ነው፦', 'ሐዋርያው ቅዱስ ጳውሎስ፦'),
  q('አይሁድ ብንሆን የግሪክ ሰዎችም ብንሆን ፥ ባሮችም ብንሆን ነፃዎችም ብንሆን ፥ እኛ ሁላችን በአንድ መንፈስ ወደ አንድ አካል ተጠመቅን ፤ ሁሉንም አንድ መንፈስ ጠጣን።', '1ኛ ቆሮንቶስ 12 ፥13'),
  p('ይላል። በጥምቀት ወደ አንድ አካል ማለትም ወደ ቤተ ክርስቲያን እንገባለን። ቤተ ክርስቲያን ደግሞ የዳኑባትና የመዳን ሥርዓት የሚፈጸምባት ናት።'),

  n('7. ጥምቀት ቤተ ክርስቲያን የምትነጻበት መታጠብ ነው፦', 'ቅዱስ ጳውሎስ ክርስቶስ ቤተ ክርስቲያንን እንደወደዳትና ራሱን ስለ እርሷ አሳልፎ እንደሰጠ ሲናገር ፣ ዓላማውም'),
  q('በቃል በሚሆን ውኃ መታጠብ አንጽቶ ይቀድሳት ዘንድ ፣', 'ኤፌሶን 5 ፥26'),
  p('እንደሆነ ይገልጻል። ይህ በውኃ መታጠብ የሚለው ሐረግ የጥምቀትን ምሥጢር የሚያመለክት ሲሆን ፣ ቤተ ክርስቲያንና አባላቷ በክርስቶስ አማካይነት የሚቀደሱትና የሚነጹት በዚህ ምሥጢር እንደሆነ ያስረዳል። **መዳን በእምነት ብቻ ነው** የሚለው አመለካከት እነዚህን ሁሉ የመጽሐፍ ቅዱስ ክፍሎች ችላ ይላል። መጽሐፍ ቅዱስ እምነትን ከጥምቀት ጋር አጣምሮ ነው የሚያስተምረው። እምነት ለመዳን አስፈላጊ ቢሆንም ፣ ይህ እምነት በጌታችን በተቋቋመው ሥርዐት በሆነው በጥምቀት አማካይነት ተፈጻሚ ይሆናል። ጥምቀት የሰው ሥራ አይደለም ፤ የእግዚአብሔር ሥርዐትና የጸጋ መገኛ ነው። በእምነት ታዘን ስንጠመቅ እግዚአብሔር በዚያ ምሥጢር አማካይነት ያድነናል።'),

  h('የቅዱሳን አባቶች ትምህርትና ቅዱስ ትውፊት፦'),
  p('የቤተ ክርስቲያን አባቶች ሁሉ ከሐዋርያት ዘመን ጀምሮ የጥምቀትን አዳኝነትና አስፈላጊነት አጥብቀው አስተምረዋል። ቅዱስ ቄርሎስ ዘኢየሩሳሌም በጥምቀት ትምህርቱ በጥምቀት ስለሚገኘው ዳግም ልደት ፣ ኃጢአት ሥርየትና ከክርስቶስ ጋር ስለመዋሐድ በሰፊው አስረድቷል።'),
  q('ያለመታጠብ (ጥምቀት) ከመንግሥተ ሰማያት አትገባም'),
  p('በማለትም የጌታን ቃል አስፈላጊነት አስምሮበታል። ታላቁ ቅዱስ ባስልዮስ በጥምቀት መንፈስ ቅዱስ እንዴት እንደሚገኝና በጥምቀት ውኃና በመንፈስ አማካይነት የምንለወጥበትን ሂደት በሚገባ አስረድቷል። ቅዱስ ዮሐንስ አፈወርቅ ጥምቀትን የዳግም ልደት መታጠቢያ ፣ የኃጢአት ሥርየትና መንፈስ ቅዱስን የምንቀበልበት ምሥጢር በማለት ገልጿል። ቅዱስ አትናቴዎስ ዘእስክንድርያም ሰው በክርስቶስ አማካይነት በሚገኘው ጸጋ ወደ እግዚአብሔር የሚመስለው በምሥጢራት ቤተ ክርስቲያን በተለይም በጥምቀትና በቁርባን እንደሆነ አስተምሯል።'),
  p('የቤተ ክርስቲያን የሁለት ሺሕ ዘመን ታሪክና የማያቋርጥ ትውፊት የጥምቀትን አስፈላጊነት ያረጋግጣል። በጥንት አብያተ ክርስቲያናት የጥምቀት በዓል ታላቅ ቦታ ይሰጠው ነበር ፣ ሰዎችም ረጅም የዝግጅት ጊዜ ወስደው ይጠመቁ ነበር። የጥምቀት መገኛ ስፍራዎች በሁሉም የጥንት አብያተ ክርስቲያናት የተገነቡት የዚህ ምሥጢር ወሳኝነት ለማሳየት ነው። አንዳንድ ወገኖች ለየት ያሉ ሁኔታዎችን (እንደ መከራ ጥምቀት - ሰማዕትነት ፣ ወይም የፍላጎት ጥምቀት - ከመጠመቁ በፊት በሃይማኖት ጸንቶ የሞተ ካቴኩሜን) በመጥቀስ የውሃ ጥምቀትን አስፈላጊነት ለመቀነስ ቢሞክሩም ፣ እነዚህ ልዩ ሁኔታዎች የእግዚአብሔር ምሕረት የሚገለጥባቸው መንገዶች እንጂ ፣ መደበኛውና ጌታ ያዘዘው የመዳን መንገድ የውሃና የመንፈስ ጥምቀት መሆኑን የሚያረጋግጡ እንጂ የሚሽሩ አይደሉም።'),
  p('የመጽሐፍ ቅዱስ ግልጽና የማያሻማ ትምህርት ፣ የቅዱሳን አባቶች የማያቋርጥ ምስክርነትና የቤተ ክርስቲያን የዘመናት ልምምድ እንደሚያረጋግጡት ፣ ቅዱስ ጥምቀት ለመዳን ፣ ከኃጢአት ለመንጻት ፣ ዳግም ለመወለድ ፣ መንፈስ ቅዱስን ለመቀበልና ወደ ክርስቶስ አካል ለመግባት ፈጽሞ አስፈላጊ የሆነ የጸጋ ምሥጢር ነው። መዳን በእምነት ብቻ የሚገኝ የሕግ አወሳሰን ሳይሆን ፣ በእምነት ታዝዘን በጥምቀትና በሌሎች ምሥጢራት በሚገኘው ጸጋ የምንካፈለው ፣ የምንጸናውና ፍሬ የምናፈራው የሕይወት ሂደት ነው። ጥምቀትን ከዚህ አስፈላጊ ቦታው ዝቅ ማድረግ መጽሐፍ ቅዱሳዊ መሠረት የሌለው ትምህርት ነው።'),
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

    default:
      return (
        <View style={s.quote}>
          <Rich text={block.text} style={s.quoteText} />
          {block.source ? <Text style={s.source}>({block.source})</Text> : null}
        </View>
      );
  }
}

export default function ProtestantAnswer8Screen({ navigation }) {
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