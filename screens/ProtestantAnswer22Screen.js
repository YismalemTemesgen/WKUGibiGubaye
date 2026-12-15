import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'ለምንድነው የብሉይ ኪዳን ልማዶችን (እንደ ግዝረት ፣ የምግብ ሕግጋት) ከአዲስ ኪዳን እምነት ጋር የምትቀላቅሉት?';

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
  p('ኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን የመዳን መሠረት የብሉይ ኪዳንን ሕግጋት በመጠበቅ እንደሆነ **ፈጽሞ አታስተምርም**። ድኅነት በጌታችን በመድኃኒታችን በኢየሱስ ክርስቶስ የቤዛነት ሥራ በእግዚአብሔር ጸጋ የሚገኝ መሆኑን ፣ ይህም ጸጋ በሃይማኖት ፣ በምሥጢራት (በተለይም በጥምቀትና በቅዱስ ቁርባን) እና በምግባር የሚጸና መሆኑን አጥብቃ ታምናለች።'),
  p('የብሉይ ኪዳን የሥርዓት ሕግጋት በክርስቶስ ተፈጽመዋል ፤ ለእኛም ድኅነት አያስገኙም። ቤተ ክርስቲያን አንዳንድ ከብሉይ ኪዳን የሚመስሉ ልማዶችን የምትጠብቀው ለመዳን አስፈላጊ ናቸው ብላ ሳይሆን ፣ በሌሎች መንፈሳዊ ፣ ባሕላዊ ወይም ሐዋርያዊ ምክንያቶች ነው።'),

  h('ማብራሪያ'),
  p('አንዳንድ ወገኖች የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን አንዳንድ ከብሉይ ኪዳን የመጡ ልማዶችን (እንደ ወንድ ልጅ ግዝረት እና የተወሰኑ የምግብ ሕግጋት) ከአዲስ ኪዳን እምነት ጋር በመቀላቀል የመዳን መሠረቷን ታዛብታለች የሚል ክስ ያቀርባሉ። ይህ ክስ የሚመጣው ቤተ ክርስቲያን እነዚህን ልማዶች ለምን ዓላማ እንደምትጠብቅ ፣ እንዲሁም በድኅነት እና በመንፈሳዊ ሥርዓት ወይም በባሕል መካከል ያለውን ልዩነት ካለመረዳት ነው።'),

  h('መዳን በጸጋ እንጂ በብሉይ ኪዳን ሕግ አይደለም፦'),
  p('የኦርቶዶክስ ቤተ ክርስቲያን የመዳን መሠረት የብሉይ ኪዳን የሥርዓት ሕግጋት እንዳልሆኑ በሚገባ ታስተምራለች። ሐዋርያው ቅዱስ ጳውሎስ በግልጽ እንዲህ ብሏል፦'),
  q('ሰው በኢየሱስ ክርስቶስ በማመን እንዲጸድቅ እንጂ በሕግ ሥራ እንዳልሆነ አውቀን ፥ እኛ ደግሞ በሕግ ሥራ ሳይሆን በክርስቶስ እምነት እንጸድቅ ዘንድ በክርስቶስ ኢየሱስ አምነናል ፤ በሕግ ሥራ ሥጋ የለበሰ ሁሉ አይጸድቅም።', 'ገላትያ 2 ፥16'),
  p('እንዲሁም፦'),
  q('...ሰው ያለ ሕግ ሥራ በእምነት እንዲጸድቅ እንቆጥራለንና።', 'ሮሜ 3 ፥28'),
  p('የብሉይ ኪዳን የድኅነት ሥርዓቶች ሁሉ በክርስቶስ ተፈጽመው በአዲስ ኪዳን በጸጋ ተተክተዋል።'),

  h('ታዲያ አንዳንድ ልማዶች ለምን አሉ?'),
  p('ቤተ ክርስቲያን የምትጠብቃቸው ከብሉይ ኪዳን የመጡ የሚመስሉ ልማዶች ፣ ለመዳን አስፈላጊ ናቸው ተብሎ ሳይሆን ፣ በሌሎች ምክንያት ነው። እነዚህንም መለየት ያስፈልጋል፦'),

  n('1. ወንድ ልጅ ግዝረት፦', 'የኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ለመዳን የግድ አስፈላጊ የሆነው በአዲስ ኪዳን የቃል ኪዳን መግቢያ ምልክት የሆነው **ምሥጢረ ጥምቀት** እንደሆነ በጽኑ ታስተምራለች።'),
  q('በጥምቀትም ደግሞ ፥ የክርስቶስን ሥጋ በማራቅ ከተገረዘው ፥ በእጅ ካልተሠራ ግዝረት ፥ በእርሱ ተገረዛችሁ ፤', 'ቆላስይስ 2 ፥11'),
  b(null, 'በጥምቀት የምናገኘው መንፈሳዊ ግዝረት የብሉይ ኪዳንን ሥጋዊ ግዝረት ይሽራል።'),
  b(null, 'ቅዱስ ጳውሎስ ግዝረትም አለመገረዝም ለመዳን ምንም እንደማይጠቅሙ በግልጽ ተናግሯል (ገላትያ 5 ፥2-4 ፣ 6 ፥15 ፣ 1ኛ ቆሮንቶስ 7 ፥19)።'),
  b(null, 'በኢትዮጵያ ቤተ ክርስቲያን ወንድ ልጅ ግዝረት የሚፈጸመው በዋናነት ጥንታዊና በኢትዮጵያ ሰፊ ተቀባይነት ካለው ባሕላዊ ልማድ የተነሳ ነው። ይህ ልማድ ከክርስትና በፊትም በኢትዮጵያ ነበር ፤ ክርስትና ከመጣ በኋላም ከእምነት ጋር እንደማይጋጭ ሆኖ በባሕላዊ አውድ ውስጥ ቀጥሏል።'),
  b(null, 'ግዝረት በኦርቶዶክስ ቤተ ክርስቲያን የድኅነት ሕግ አይደለም ፤ የቤተ ክርስቲያን አባልነት መመዘኛም አይደለም። ያልተገረዘ ሰው ቢጠመቅ ሙሉ የቤተ ክርስቲያን አባል ነው። የተገረዘ ሰው ካልተጠመቀ ግን የቤተ ክርስቲያን አባል አይደለም። ይህ የሚያሳየው ቤተ ክርስቲያን ቅድሚያ የምትሰጠው ለመዳን አስፈላጊ ለሆነው ለጥምቀት እንጂ ለባሕላዊ ልማድ እንዳልሆነ ነው።'),

  n('2. የምግብ ሕግጋት፦', 'የኦርቶዶክስ ቤተ ክርስቲያን የምትከተላቸው የምግብ ሥርዓቶች አብዛኞቹ ከጾም መንፈሳዊ ሥርዓት የመጡ ናቸው።'),
  b(null, 'በየዓመቱ በበርካታ ሳምንታት የምንጾማቸው አጽዋማት (ዐብይ ጾም ፣ ጾመ ነቢያት ወዘተ.) ሥጋ ፣ ወተት ፣ እንቁላልና የመሳሰሉትን ከመመገብ መከልከል የድኅነት ሕግ አይደለም። ዓላማውም ሥጋን መገዛት ፣ ምኞትን መቆጣጠር ፣ ጸሎትን ማጠናከር ፣ ለንስሐ መዘጋጀትና ከመንፈሳዊ ተጋድሎ የተነሳ ነው። ይህ በመጽሐፍ ቅዱስ መሠረት ያለው እና የቅዱሳን አባቶችም ያጸደቁት የመንፈሳዊ ሥርዓት አካል እንጂ የብሉይ ኪዳን ሕግጋትን ለመጠበቅ አይደለም።'),
  b(null, 'በሐዋርያት ሥራ ምዕራፍ 15 ላይ በኢየሩሳሌም የተደረገው የሐዋርያዊ ጉባኤ ፣ ለአሕዛብ ክርስቲያኖች ከጣዖት መስዋዕት ፣ ከደም ፣ ከታነቀ እንስሳ እና ከዝሙት እንዲርቁ ወስኗል። ኦርቶዶክሳዊት ቤተ ክርስቲያን ይህንን ውሳኔ የምትጠብቀው ለሐዋርያት ትእዛዝ በመታዘዝ እንጂ ፣ የብሉይ ኪዳንን ሙሉ የምግብ ሕግ ለመጠበቅ ብላ አይደለም። ይህ ውሳኔ የሐዋርያዊት ቤተ ክርስቲያን አካል ነው።'),
  b(null, 'ቤተ ክርስቲያናችን ምእመናኗ እንደ አሳማ ሥጋ ያሉትን በኦሪት ርኩስ ተብለው የተለዩ እንስሳትን (ዘሌዋውያን 11) እንዳይበሉ ታስተምራለች ፤ ይህንን የምትጠብቀውም ከጥንት ጀምሮ የተቀበለችውን ሥርዓትና ትውፊት በመጠበቅ ለቅድስና ነው እንጂ ፣ የኦሪትን ሕግ የድኅነት መሠረት አድርጋ አይደለም።'),

  h('የብሉይ ኪዳን ቀጣይነት እና የአዲስ ኪዳን ሙላት፦'),
  p('ኦርቶዶክሳዊት ቤተ ክርስቲያን የመዳን ታሪክ በክርስቶስ ፍጻሜ እንዳገኘ ታስተምራለች። አዲስ ኪዳን የብሉይ ኪዳን መሻር ሳይሆን ሙላት ነው። አንዳንድ ልማዶችን (ባሕላዊ ወይም ሥርዓተ አምልኮ ነክ) መጠበቅ የዚህ ቀጣይነት ምልክት ሊሆን ይችላል ፤ ሆኖም ይህ የሚሆነው ለመዳን አስፈላጊ ናቸው ተብለው ካልታሰቡ ብቻ ነው። ክርስቶስ የሕጉ ፍጻሜ ነው (ሮሜ 10 ፥4)። ልማዶቹ የሚጠበቁት ከዚህ ፍጻሜ ጋር የማይጋጩ ከሆነ ነው።'),

  h('የቅዱሳን አባቶች ትምህርትና ትውፊት፦'),
  p('የቤተ ክርስቲያን አባቶች የብሉይ ኪዳን የሥርዓት ሕግጋት በክርስቶስ መፈጸማቸውንና አዲስ ኪዳን በጸጋ ላይ የተመሠረተ መሆኑን አስተምረዋል። ስለ መንፈሳዊ ግዝረት (የልብ ግዝረት) ጠቃሚነት ከሥጋዊ ግዝረት በተቃራኒ ብዙ ተጽፏል። አባቶች ስለ ጾም መንፈሳዊ ጥቅም በሰፊው አስተምረዋል ፤ ጾም በራሱ ጸጋን የምንገዛበት ዋጋ ሳይሆን ፣ ጌታችን ራሱ ጾሞ ያስተማረውና ለድኅነታችን የሚረዳ የመንፈሳዊ ተጋድሎ አካል መሆኑን ገልጸዋል።'),
  p('የኢትዮጵያ ቤተ ክርስቲያን ያላትን ልዩ ባሕላዊ ልማዶች ደግሞ ወንጌል ወደዚያ ባሕል ዘልቆ ሲገባ ከእምነት ጋር የማይጋጭ ሆኖ የተቀላቀለ ነው እንጂ ፣ ከድኅነት ትምህርት ጋር የሚጋጭ አይደለም።'),

  h('ማጠቃለያ፦'),
  p('የኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የብሉይ ኪዳን ልማዶችን (እንደ ወንድ ልጅ ግዝረትና የተወሰኑ የምግብ ሥርዓቶችን) የምትጠብቀው ለመዳን አስፈላጊ ናቸው ብላ ስለምታምን አይደለም። **ድኅነት በክርስቶስ በጸጋ እንደሆነ** አጥብቃ ታምናለች። እነዚህ ልማዶች ባሕላዊ መሠረት ያላቸው ፣ መንፈሳዊ ተጋድሎን (ጾም) የሚያግዙ ወይም ሐዋርያዊ ውሳኔን የሚጠብቁ እንጂ ፣ የብሉይ ኪዳንን ድኅነት ሕግ የሚቀላቅሉ አይደሉም። ክሱ የሚመጣው የቤተ ክርስቲያንን የድኅነት ትምህርትና የልማዶችን ትክክለኛ ዓላማ ካለመረዳት ነው። ይህ የድኅነትን መሠረት ከመለወጥ ጋር ፈጽሞ አይገናኝም።'),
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

export default function ProtestantAnswer22Screen({ navigation }) {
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