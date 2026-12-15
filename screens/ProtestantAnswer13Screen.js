import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'የእናንተ ቤተ ክርስቲያን ሰባቱ ምሥጢራት ቤተ ክርስቲያን የምትላቸው በመጽሐፍ ቅዱስ የት ተጽፈዋል? ሁሉም ለመዳን አስፈላጊ ናቸውን?';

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
  p('ቅድስት ኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን ሰባቱ ታላላቅ ምሥጢራት ቤተ ክርስቲያን በጌታችን በኢየሱስ ክርስቶስ የተመሰረቱ ፣ በሐዋርያት የተተላለፉና በመንፈስ ቅዱስ አማካይነት አማኞች የእግዚአብሔርን ጸጋ የሚቀበሉባቸው የድኅነት መንገዶች መሆናቸውን ታምናለች። ምንም እንኳ **ሰባት ምሥጢራት** የሚለው አገላለጽ በመጽሐፍ ቅዱስ ቀጥታ ባይገኝም ፣ የእያንዳንዳቸው ምሥጢር መሠረትና አፈጻጸም በመጽሐፍ ቅዱስ ውስጥ በግልጽ ተቀምጧል። ሁሉም ምሥጢራት ለመዳን አስፈላጊ ቢሆኑም ፣ ሁሉም ለሁሉም ሰው የግድ አስፈላጊ ናቸው ማለት አይደለም።'),
  p('ማብራሪያ አንዳንድ ወገኖች የኦርቶዶክስ ቤተ ክርስቲያን የምታስተምርባቸው የሰባቱ ምሥጢራት መጽሐፍ ቅዱሳዊ መሠረት የላቸውም ወይም ሁሉም ለመዳን አስፈላጊ አይደሉም ብለው ይከራከራሉ። ኦርቶዶክሳዊት ቤተ ክርስቲያን ግን እነዚህ ምሥጢራት ከቤተ ክርስቲያን ሕይወትና ከመዳን ተነጥለው የሚታዩ እንዳልሆኑ ታስተምራለች። **ሰባት** የሚለው ቁጥር የቤተ ክርስቲያን አባቶች በኋለኛው ዘመን የቤተ ክርስቲያንን ዋና ዋና የጸጋ መገኛ ሥርዓቶችን ለመመደብ የተጠቀሙበት እንጂ ፣ የቁጥሩ ነገር ከምሥጢራቱ ምንነትና ከመጽሐፍ ቅዱሳዊነታቸው አይበልጥም። ዋናው ነገር ምሥጢራቱ ራሳቸው ናቸው።'),

  h('የሰባቱ ምሥጢራት መጽሐፍ ቅዱሳዊ መሠረት፦'),

  n('1. ምሥጢረ ጥምቀት ፦', 'ጌታችን ራሱ የመሠረተውና ለመዳን አስፈላጊ መሆኑን ያስተማረው ነው።'),
  q('ሰው ከውኃና ከመንፈስ ካልተወለደ ወደ እግዚአብሔር መንግሥት ሊገባ አይችልም።', 'ዮሐንስ 3 ፥5'),
  p('ሐዋርያትም እንዲያጠምቁ ታዘዋል (ማቴዎስ 28 ፥19) ፤ ጥምቀትም ኃጢአት ሥርየትንና መንፈስ ቅዱስ መቀበልን እንደሚያስገኝ አስተምረዋል (የሐዋርያት ሥራ 2 ፥38 ፣ 22 ፥16) ፤ እንዲሁም ከክርስቶስ ሞትና ትንሣኤ ጋር መተባበርና ዳግም መወለድ መሆኑን ገልጸዋል (ሮሜ 6 ፥3-4 ፣ ቲቶ 3 ፥5 ፣ 1ኛ ጴጥሮስ 3 ፥21)።'),

  n('2. ምሥጢረ ሜሮን ፦', 'በጥምቀት ጊዜ ወይም ከጥምቀት በኋላ በመንፈስ ቅዱስ ኃይል የሚሰጥ የጸጋ ማኅተም ነው። ሐዋርያትም በእጃቸው ጭነው መንፈስ ቅዱስ እንዲወርድ ያደርጉ ነበር (የሐዋርያት ሥራ 8 ፥14-17 ፣ 19 ፥5-6)። ቅዱስ ጳውሎስም እግዚአብሔር ያተመንና የተቀባን መሆኑን ተናግሯል (2ኛ ቆሮንቶስ 1 ፥21-22) ፤ ዮሐንስም ከአብ የተቀበልነው ቅባት በውስጣችን እንደሚኖር ጽፏል (1ኛ ዮሐንስ 2 ፥20 ፣ 27)። ይህ ምሥጢር የጥምቀት ጸጋን የሚያስፈጽምና ለመንፈሳዊ ሕይወት የሚያበረታ ነው።'),

  n('3. ምሥጢረ ቁርባን ፦', 'ጌታችን ራሱ በመጨረሻው እራት የመሠረተው ሕይወት ሰጪ ምሥጢር ነው።'),
  q('ውሰዱ ብሉ ይህ ሥጋዬ ነው ፤ ሁላችሁ ከእርሱ ጠጡ ይህ ደሜ ነው...', 'ማቴዎስ 26 ፥26-28'),
  p('እርሱ ራሱ ሥጋውን የበላና ደሙን የጠጣ የዘላለም ሕይወት እንዳለውና በእርሱም እንደሚኖር አስተምሯል (ዮሐንስ 6 ፥53-56)። ሐዋርያው ጳውሎስም የክርስቶስ ሥጋና ደም ኅብረት መሆኑን ገልጿል (1ኛ ቆሮንቶስ 10 ፥16)።'),

  n('4. ምሥጢረ ንስሐ ፦', 'ከጥምቀት በኋላ ለሚፈጸም ኃጢአት ሥርየትና ከእግዚአብሔር ጋር ለመታረቅ ጌታችን ለሐዋርያት የሰጠው ሥልጣን ነው፦'),
  q('የኃጢአታቸውን ይቅር ያላችሁ ሁሉ ይቅር ይደረግላቸዋል ፤ የኃጢአታቸውን ያላስረዳችሁባቸው ሁሉ አልተፈቀደላቸውም አላቸው።', 'ዮሐንስ 20 ፥22-23'),
  p('ሐዋርያው ያዕቆብም እርስ በእርስ እንድንናዘዝ ይመክራል (ያዕቆብ 5 ፥16)።'),

  n('5. ምሥጢረ ክህነት ፦', 'ክርስቶስ ሐዋርያትን በመምረጥ ፣ ሥልጣን በመስጠትና በመላክ የመሠረተው ምሥጢር ነው። ሐዋርያትም በጸሎትና እጅ በመጫን ሌሎች አገልጋዮችን ሾመዋል (የሐዋርያት ሥራ 6 ፥6 ፣ 13 ፥3 ፣ 14 ፥23)። ቅዱስ ጳውሎስም በጢሞቴዎስና በቲቶ ላይ እንደዚህ እንዲያደርጉ ሥልጣን ሰጥቷቸዋል (1ኛ ጢሞቴዎስ 4 ፥14 ፣ 5 ፥22 ፣ 2ኛ ጢሞቴዎስ 1 ፥6 ፣ ቲቶ 1 ፥5)። ይህ ምሥጢር ለቤተ ክርስቲያን ቀጣይነትና ሌሎች ምሥጢራትን ለመፈጸም አስፈላጊ ነው።'),

  n('6. ምሥጢረ ተክሊል ፦', 'በክርስቶስ የተባረከና የተቀደሰ የጋብቻ ህብረት ነው። ጌታችን ራሱ በቃና ዘገሊላ ሠርግ ላይ በመገኘት ጋብቻን አክብሯል (ዮሐንስ 2 ፥1-11)። ቅዱስ ጳውሎስም በትዳር ውስጥ ያለውን ፍቅር የክርስቶስና የቤተ ክርስቲያን ፍቅር ምሳሌ በማድረግ ታላቅ ምሥጢር ብሎ ጠርቶታል (ኤፌሶን 5 ፥31-32)።'),

  n('7. ምሥጢረ ቀንዲል ፦', 'ለታመሙ አማኞች መንፈሳዊና አካላዊ ፈውስ የሚገኝበት ምሥጢር ነው። ሐዋርያው ያዕቆብ እንዲህ ሲል አዟል፦'),
  q('ከእናንተ የታመመ ማንም ቢኖር የቤተ ክርስቲያንን ሽማግሌዎች ወደ እርሱ ይጥራ ፣ በጌታም ስም እርሱን ቅዱስ ዘይት ቀብተው ይጸልዩለት። የእምነት ጸሎትም የታመመውን ያድናል ፣ ጌታም ያስነሣዋል ፤ ኃጢአትም ሠርቶ እንደ ሆነ ይሰረይለታል።', 'ያዕቆብ 5 ፥14-15'),

  h('ሁሉም ምሥጢራት ለመዳን ያስፈልጋሉ?'),
  p('ሁሉም ሰባቱ ምሥጢራት በቤተ ክርስቲያን ሕይወትና ተልእኮ ውስጥ የጸጋ መገኛዎች ናቸው። ነገር ግን ሁሉም ለሁሉም ሰው በተመሳሳይ መልኩ የግድ አስፈላጊ አይደሉም። ለምሳሌ ፣ ምሥጢረ ክህነት የሚመለከተው ለክህነት የተጠሩትን ነው ፤ ምሥጢረ ተክሊል ደግሞ ለሚጋቡት ነው። ለምንኩስና የተጠሩ አያገቡም። ሆኖም ፣ ምሥጢረ ጥምቀት (የመዳን መጀመሪያና የዳግም ልደት) ፣ ምሥጢረ ሜሮን (የመንፈስ ቅዱስ ማኅተም) ፣ ምሥጢረ ቁርባን (የሕይወት መብልና መጠጥ) እና ምሥጢረ ንስሐ (ከኃጢአት በኋላ መታረቂያ) በመደበኛው የድኅነት መንገድ ያለ ዕድል በጎደለው ሁኔታ ለሁሉም አማኝ የግድ አስፈላጊ ናቸው። ጥምቀት ያለመዳን መጀመሪያ እንደሌለ ፣ ቁርባን ያለመንፈሳዊ ሕይወት ቀጣይነት እንደሌለ ፣ ንስሐ ያለ ከኃጢአት በኋላ ንጽሕና እንደሌለ ቤተ ክርስቲያን ታስተምራለች።'),

  h('የቅዱሳን አባቶች ትምህርትና ቅዱስ ትውፊት፦'),
  p('የቤተ ክርስቲያን አባቶች እነዚህን ምሥጢራት የጸጋ መገኛና የመዳን መንገድ አድርገው አስተምረዋል። ቅዱስ ቄርሎስ ዘኢየሩሳሌም በጥምቀት ፣ በሜሮንና በቁርባን አማካይነት ስለሚገኘው ጸጋ በሰፊው አስረድቷል። አውግስጢኖስም በምዕራብ ዓለም የበርካታ ምሥጢራትን መኖር አጽንቷል። በምሥራቅ ኦርቶዶክስ አብያተ ክርስቲያናት ውስጥ **ሰባት** የሚለው ቁጥር የተወሰነበት የነገረ መለኮት ምክንያቶች አሉ። ይህ ቁጥር የመንፈስ ቅዱስን ሙላት ወይም የእግዚአብሔርን የቃል ኪዳን ፍጻሜ ሊያመለክት ይችላል። የቤተ ክርስቲያን የማያቋርጥ ትውፊት ፣ የአምልኮ ሥርዓቶችና ቀኖናዎች ሁሉም እነዚህ ምሥጢራት በቤተ ክርስቲያን ሕይወት ውስጥ ያላቸውን ማዕከላዊና አስፈላጊ ቦታ ያሳያሉ።'),
  p('ሰባቱ ምሥጢራተ ቤተ ክርስቲያናት **ሰባት** የሚለው ስያሜ በመጽሐፍ ቅዱስ ቀጥታ ባይገኝም ፣ የእያንዳንዳቸው መሠረትና አስፈላጊነት በመጽሐፍ ቅዱስ ተቀምጧል። እነርሱም በክርስቶስ የተመሠረቱ ፣ በሐዋርያት የተተላለፉና በመንፈስ ቅዱስ ኃይል አማኞች የመዳን ጸጋን የሚቀበሉባቸው መንገዶች ናቸው። ሁሉም ለቤተ ክርስቲያን አካል አስፈላጊ ሲሆኑ ፣ አንዳንዶቹ (ጥምቀት ፣ ሜሮን ፣ ቁርባን ፣ ንስሐ) ደግሞ ለመደበኛው የግል የመዳን ጉዞ ወሳኝ ናቸው። ይህ ትምህርት ከመጽሐፍ ቅዱስ ፣ ከቅዱሳን አባቶችና ከቤተ ክርስቲያን ትውፊት የመጣ ነው።'),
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

    default:
      return (
        <View style={s.quote}>
          <Rich text={block.text} style={s.quoteText} />
          {block.source ? <Text style={s.source}>({block.source})</Text> : null}
        </View>
      );
  }
}

export default function ProtestantAnswer13Screen({ navigation }) {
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