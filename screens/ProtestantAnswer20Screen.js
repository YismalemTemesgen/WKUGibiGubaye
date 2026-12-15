import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'ሰው ከሞተ በኋላ ዕድል ከሌለው፣ ለምን ለሙታን ትጸልያላችሁ?';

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
  p('ቅድስት ኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን ለሞቱ አማኞች ትጸልያለች ፤ ይህ ልምምድ መጽሐፍ ቅዱሳዊ መሠረት ያለው ፣ የሐዋርያት ትውፊትና የቤተ ክርስቲያን የዘመናት እምነት ነው። መዳን ወይም መኰነን የሚወሰነው በዚህ ምድር በክርስቶስ በማመንና ንስሐ በመግባት ቢሆንም ፣ ከሞት በኋላ ለቀሩት አማኞች የምናደርገው ጸሎት ከእግዚአብሔር ምሕረትን ፣ ዕረፍትንና በዚያ ዓለም ያላቸውን ሁኔታ ማቃለል ለማግኘት ነው።'),

  h('ማብራሪያ'),
  p('አንዳንድ ወገኖች ኦርቶዶክሳውያን ለሞቱ ሰዎች ሲጸልዩ ሲያዩ **ከመሞት በኋላ ዕድል የለምና መጸለይ ለምን ያስፈልጋል?** በማለት ይቃወማሉ። ኦርቶዶክሳዊት ቤተ ክርስቲያን ግን ለሞቱ ምእመናን የምትጸልየው ፣ ከቅዱሳት መጻሕፍት ፣ ከሐዋርያት ትውፊትና ከቤተ ክርስቲያን እምነት በመነሳት ነው። ከመጀመሪያው **ዕድል** የሚለው ቃል በየትኛው ዕድል እንደሆነ መለየት ያስፈልጋል።'),

  h('ለሙታን መጸለይ መጽሐፍ ቅዱሳዊ መሠረት፦'),
  n('1. የቅዱሳን ህብረት፦', 'ቤተ ክርስቲያን አንድ አካል ናት (1ኛ ቆሮንቶስ 12 ፥12)። ይህም አካል በምድር ያሉትን ሕያዋን አማኞችና በሰማይ ያሉትን ቅዱሳንን ያጠቃልላል። ሞት በክርስቶስ ባለው ህብረት የተሳሰሩትን አያለያይም። እርስ በእርሳችን መጸለይ ደግሞ ክርስቲያናዊ ግዴታ ነው (ያዕቆብ 5 ፥16)። በምድር ላሉ ኃጢአተኞች የምናቀርበው ጸሎት ውጤት ካለው ፣ ለሞቱ ግን በክርስቶስ ላመኑ ፣ ፍጹማን ላይሆኑ ለሚችሉ ሰዎች የምናቀርበው ጸሎት ለምን ውጤት አይኖረውም? በክርስቶስ ያለን ህብረት ከሞት በኋላም ይቀጥላል።'),

  n('2. በብሉይ ኪዳን የሚታይ ልምምድ፦', 'በመጽሐፈ መቃብያን (በኦርቶዶክሳዊ ቀኖና ውስጥ ያለ) ለሙታን መጸለይና መሥዋዕት ማቅረብ እንደነበር ተጽፏል፦'),
  q('የበሰበሰውን ሥጋ ከመቅበር በኋላ ... ለሞቱ ሰዎች ኃጢአታቸው ይሠረይላቸው ዘንድ ቍርባንን ይሠዉላቸው ዘንድ ወደ ኢየሩሳሌም ላኩ... ይህስ የተሠዉት ሰዎች ከኃጢአታቸው የነጹት እንደ ሆነ ታላቅ ክብር የሚሆን ነገር ነው። ትንሣኤ ሙታን ባይኖር ኖሮ ስለ በሰበሰ ሥጋ በጸለየ በለምኖ በቀረ እንጂ... በሃይማኖት ለሞቱ ሰዎች መጸለይ እጅግ መልካምና ቅዱስ ነገር ነው።', '2ኛ መቃብያን 12 ፥38-45'),
  p('ምንም እንኳ ይህ ክፍል በሁሉም ዘንድ እኩል ተቀባይነት ባያገኝም ፣ በዚያን ዘመን በነበሩ ብዙ አይሁድ ዘንድ ለሙታን መጸለይ የተለመደና ከትንሣኤ እምነት ጋር የተያያዘ እንደነበር ያሳያል።'),

  n('3. በአዲስ ኪዳን የሚታዩ ፍንጮች (በቤተ ክርስቲያን ትውፊት እንደተተረጎሙት)፦', ''),
  b('ስለ ኦኔሲፎሩስ የቀረበ ጸሎት፦', 'ሐዋርያው ቅዱስ ጳውሎስ ስለ ኦኔሲፎሩስ ቤተሰብ በጎነት ከተናገረ በኋላ ስለ ኦኔሲፎሩስ ራሱ እንዲህ ብሎ ጸልዮዋል፦'),
  q('...በዚያን ቀን በጌታ ምሕረትን እንዲያገኝ ጌታ ይስጠው...', '2ኛ ጢሞቴዎስ 1 ፥16-18'),
  p('ብዙ የቤተ ክርስቲያን አባቶች ይህ ጸሎት የቀረበው ኦኔሲፎሩስ ከሞተ በኋላ እንደሆነ በመረዳት ፣ ለሙታን መጸለይ ሐዋርያዊ ልምምድ እንደሆነ ይተረጉሙታል። **በዚያን ቀን** ማለትም በፍርዱ ቀን ምሕረት እንዲያገኝለት መጸለይ ነው።'),
  b('ስለ ሙታን መጠመቅ፦', 'ቅዱስ ጳውሎስ በ1ኛ ቆሮንቶስ 15 ፥29 ላይ'),
  q('ሙታን የማይነሡ ከሆኑ ስለ ሙታንስ የሚጠመቁ ምን ያደርጋሉ? ሙታንስ ከቶ የማይነሡ ከሆኑ ለምን ስለ እነርሱ ይጠመቃሉ?', '1ኛ ቆሮንቶስ 15 ፥29'),
  p('የሚል አስቸጋሪ ክፍል ጽፏል። ይህ ክፍል የተለያዩ ትርጉሞች ቢኖሩትም ፣ በጥንት የነበሩ አባቶች ይህንን ከመሞታቸው በፊት ለክርስትና ተዘጋጅተው ለሞቱ ሰዎች በሕይወት ያሉ ሰዎች በምትካቸው ስለመጠመቃቸው እንደሚያመለክት በመረዳት ፣ ለሞቱ ሰዎች መንፈሳዊ ሁኔታ የሚደረግ ነገር እንደነበር ይተረጉሙታል።'),
  b('ለኃጢአት ይቅርታ መጸለይ፦', 'ቅዱስ ዮሐንስ በመጀመሪያ መልእክቱ ላይ'),
  q('ለሞት ያልሆነ ኃጢአት ሲሠራ ወንድሙን ያየ ሁሉ ይለምንለት ፥ ለእርሱም ሕይወት ይሰጠዋል ፤ ይህ ለሞት ላልሆነ ኃጢአት ነው። ለሞት የሚሆን ኃጢአት አለ ፤ ስለርሱ እንዲጸለይ አልልም።', '1ኛ ዮሐንስ 5 ፥16'),
  p('ይህ የሚያሳየው ሁሉም ኃጢአት እኩል እንዳልሆነና ስለ አንዳንድ ኃጢአቶች (ላለሞት የሆኑ) መጸለይ ውጤት እንዳለው ነው። ይህ መርህ ለሞቱ ሰዎችም የሚሠራ ሲሆን ፣ በሕይወት እያሉ በሥጋዊ ድካም የፈጸሟቸው ኃጢአቶች በሕያዋን ጸሎት ምሕረት እንዲያገኙላቸው መለመን ይቻላል።'),

  h('ከሞት በኋላ ዕድል የለም ማለት ምን ማለት ነው?'),
  p('መጽሐፍ ቅዱስ'),
  q('...ለሰዎችም አንድ ጊዜ መሞት ከሞትም በኋላ ፍርድ ተሰጥቶአልና።', 'ዕብራውያን 9 ፥27'),
  p('ይላል። ፍርድ የሚለው የመጨረሻውን የፍርድ ቀን ያመለክታል። ኦርቶዶክሳዊት ቤተ ክርስቲያን የምታስተምረው ፣ ከመሞት በኋላ የንስሐ ዕድል ወይም ክርስቶስን ለመጀመሪያ ጊዜ የማመንና የመዳን ዕድል እንደሌለ ነው። አንድ ሰው በሕይወት ሳለ በክርስቶስ አምኖ ንስሐ ካልገባ ፣ ከሞት በኋላ አምኖ ለመዳን ሌላ ዕድል የለውም። ነገር ግን ለሞቱ አማኞች የምናቀርበው ጸሎት ፣ ከሞት በኋላ ባለው ጊዜ (እስከ የመጨረሻው ፍርድ ቀን ድረስ ባለው) እግዚአብሔር በርኅራኄ እንዲመለከታቸው ፣ በፈጸሟቸው ድካማት ምሕረት እንዲያደርግላቸውና በዚያ ዓለም ያላቸውን ሁኔታ እንዲያቃልለው ለመለመን ነው። ይህ የመዳን መሠረትን ከመቀየር ይለያል።'),

  h('ለምን ለሙታን እንጸልያለን?'),
  b('ፍቅርና ህብረት፦', 'ለሞቱ ወንድሞቻችንና እህቶቻችን ፍቅራችንንና ከእነርሱ ጋር ያለንን ህብረት መግለጫ ነው።'),
  b('የእግዚአብሔርን ምሕረት ለመጠየቅ፦', 'በሕይወት ሳሉ በሰው ድካም ለፈጸሟቸው ነገሮች ሁሉ እግዚአብሔር ምሕረት እንዲያደርግላቸው መለመን።'),
  b('ከሞት በኋላ ባለው ጊዜ መርዳት፦', 'እግዚአብሔር በጸሎታችን አማካይነት በዚያ ዓለም ያሉትን አማኞች ሁኔታ ሊያቃልል ወይም ሊረዳ እንደሚችል ማመን።'),
  b('ትንሣኤን በመጠበቅ፦', 'ለሙታን መጸለይ ከትንሣኤ ሙታን እምነትና ከመጨረሻው ፍርድ ቀን በፊት ባለው ጊዜ እግዚአብሔር በቸርነቱ እንዲጎበኛቸው ተስፋ በማድረግ ነው።'),

  h('የቅዱሳን አባቶች ትምህርትና ቅዱስ ትውፊት፦'),
  p('ለሙታን መጸለይ የቤተ ክርስቲያን የሁለት ሺሕ ዘመን የማይቋረጥ ልምምድ ነው።'),
  b('ተርቱሊያኖስ (3ኛው ክፍለ ዘመን መጀመሪያ)፦', 'ለሙታን ስለ መጸለይና በየዓመቱ ለሞቱ ሰዎች መታሰቢያ ስለማድረግ ጽፏል።'),
  b('ቅዱስ ቆጵርያኖስ ዘቀርጣግና (3ኛው ክፍለ ዘመን)፦', 'ለሙታን መጸለይን እንደ ቤተ ክርስቲያን ሥርዓት ገልጿል።'),
  b('ቅዱስ ቄርሎስ ዘኢየሩሳሌም (4ኛው ክፍለ ዘመን)፦', 'በቅዳሴ ጊዜ ስለ ሙታን የሚጸለየውን ጸሎት አስፈላጊነት አስረድቷል።'),
  b('ቅዱስ ዮሐንስ አፈወርቅ (4ኛው ክፍለ ዘመን)፦', 'ለሙታን መጸለይ ከሐዋርያት የመጣ ሥርዓት መሆኑንና ይህንም ትውፊት አጥብቀን መያዝ እንዳለብን አስተምሯል።'),
  b('አውግስጢኖስ (4ኛው - 5ኛው ክፍለ ዘመን)፦', 'ለሙታን መጸለይ ያለውን ጥቅም ሲያብራራ ፣ ይህም የሚጠቅመው በሕይወት እያሉ በክርስቶስ ላመኑና ነገር ግን አንዳንድ ድካሞች ለነበሩባቸው እንደሆነ ገልጿል።'),
  p('የጥንት የመቃብር ጽሑፎችና የቅዳሴ መጻሕፍት ሁሉ ለሙታን መጸለይ የቤተ ክርስቲያን ቋሚ ልምምድ መሆኑን ያሳያሉ።'),

  h('ማጠቃለያ፦'),
  p('ለሙታን መጸለይ መጽሐፍ ቅዱሳዊ መሠረት ያለው ፣ ከቅዱሳን ህብረት ፣ ከጸሎት ኃይልና ከሞት በኋላ ካለው ጊዜና ከመጨረሻው ፍርድ እምነት የመነጨ ነው። **ከሞት በኋላ ዕድል የለም** ማለት የንስሐና ክርስቶስን የመቀበል ዕድል ማለቱ እንጂ ፣ በጸሎት አማካይነት የእግዚአብሔርን ምሕረት የማግኘት ዕድል ጭራሹኑ የለም ማለት አይደለም። ለሞቱ አማኞች የምናቀርበው ጸሎት የእግዚአብሔርን ምሕረት ለመለመንና በዚያ ዓለም ያሉበትን ሁኔታ ለማቃለል ሲሆን ፣ ይህም የቤተ ክርስቲያን ፍቅር መገለጫ ነው።'),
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

export default function ProtestantAnswer20Screen({ navigation }) {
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