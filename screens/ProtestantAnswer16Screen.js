import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = "ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ብቻ እውነተኛዋ ቤተ ክርስቲያን ናት የሚለው ትምህርት ከመጠን ያለፈና ትዕቢት አይደለምን?";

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
  p('ቅድስት ኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን ራሷን **እውነተኛዋ ቤተ ክርስቲያን** ብላ የምትጠራው ወይም የምታምንበት ፣ በትዕቢት ሳይሆን ፣ ጌታችን ኢየሱስ ክርስቶስ የመሠረተውን ፣ ሐዋርያት የሰበኩትንና ያስተላለፉትን ፣ ቅዱሳን አባቶችም ጠብቀው ያስረከቡንን የእምነትና የሥርዓት ቀጣይነት በመያዟ ነው። ቤተ ክርስቲያን የክርስቶስ ልዩ አካል ፣ የእውነት ዓምድና መሠረት እንዲሁም የመዳን መርከብ ናት የሚለው ትምህርት ከመጽሐፍ ቅዱስ የመጣ እምነት እንጂ ከመጠን ያለፈ ወይም ትዕቢት አይደለም።'),
  p('ማብራሪያ የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን **እኛ ብቻ ነን እውነተኛዋ ቤተ ክርስቲያን** ማለቷ ትዕቢት እንደሆነና ሌሎች ክርስቲያኖችን እንደመናቅ እንደሚቆጠር የሚናገሩ አሉ። ኦርቶዶክሳዊት ቤተ ክርስቲያን ግን እንዲህ የምታስተምረው ፣ ራሷን ከሌሎች ለማበላለጥ ወይም የሰዎችን የመዳን ተስፋ ለመንፈግ አይደለም ፤ ይልቁንም የመጽሐፍ ቅዱስንና የጥንቷን ቤተ ክርስቲያን ስለ ቤተ ክርስቲያን ባሕርይ ያለውን እምነት በመግለጽ ነው።'),

  h('መጽሐፍ ቅዱስ ስለ ቤተ ክርስቲያን አንድነትና ልዩነት የሚያስተምረው፦'),

  n('1. ቤተ ክርስቲያን የክርስቶስ ብቸኛ አካል መሆኗ፦', 'መጽሐፍ ቅዱስ ስለ **ብዙ የክርስቶስ አካላት** አይናገርም። የሚናገረው ስለ **አንድ አካል** (1ኛ ቆሮንቶስ 12 ፥12) ነው ፤ ይህ አካልም የክርስቶስ ቤተ ክርስቲያን እንደሆነ፦'),
  q('...እርሱም የአካሉ ማለትም የቤተ ክርስቲያን ራስ ነው...', 'ቆላስይስ 1 ፥18'),
  q('...ከሁሉ በላይ ራስ አድርጎ ለቤተ ክርስቲያን ሰጠው ፤ እርስዋም ሙላቱ በሁሉ ሁሉን የምትሞላ የርሱ አካል ናት።', 'ኤፌሶን 1 ፥22-23'),
  p('ክርስቶስ አንድ አካል ብቻ ነው ያለው ፤ ያም ቤተ ክርስቲያን ናት።'),

  n('2. ቤተ ክርስቲያን የክርስቶስ ልዩ ሙሽራ መሆኗ፦', 'ሐዋርያው ጳውሎስ የክርስቶስንና የቤተ ክርስቲያንን ግንኙነት ሲያመሳስል፦'),
  q('...ክርስቶስ ደግሞ ቤተ ክርስቲያንን እንደ ወደደ ራሱንም ስለ እርሷ አሳልፎ እንደ ሰጠ ፤...', 'ኤፌሶን 5 ፥25-27'),
  p('ይላል። ክርስቶስ አንድ ሙሽራ ብቻ ነው ያለው ፤ ያም ቤተ ክርስቲያን ናት።'),

  n('3. ቤተ ክርስቲያን የእውነት ዓምድና መሠረት መሆኗ፦', ''),
  q('...ነገር ግን ብዘገይ በእግዚአብሔር ማደሪያ ቤት እንዴት መመላለስ እንደሚገባ ብታውቅ ይህችም ቤተ ክርስቲያን የሕያው እግዚአብሔር ዓምድና መሠረት ናት።', '1ኛ ጢሞቴዎስ 3 ፥15'),
  p('ይህ የሚያሳየው የእግዚአብሔር እውነት የሚጠበቀውና የሚሰበከው በቤተ ክርስቲያን ውስጥ መሆኑን ነው።'),

  n('4. አንድ መንጋና አንድ እረኛ፦', 'ጌታችን ኢየሱስ ክርስቶስ ስለ መንጋው ሲናገር፦'),
  q('...ሌሎች በጎች ደግሞ አሉኝ ከዚህች ደጅ ያልሆኑ እነርሱንም ደግሞ ማምጣት ይገባኛል ድምፄንም ይሰማሉ አንድም መንጋ ይሆናሉ እረኛውም አንድ።', 'ዮሐንስ 10 ፥16'),
  p('ብሏል። አንድ የክርስቶስ መንጋ ብቻ አለ።'),

  n('5. ሐዋርያዊ መሠረትና ቀጣይነት፦', 'ቤተ ክርስቲያን የተመሰረተችው በሐዋርያትና በነቢያት መሠረት ላይ ስትሆን ፣ የከፍተኛው መሠረትም ክርስቶስ ነው (ኤፌሶን 2 ፥20)። ኦርቶዶክሳዊት ቤተ ክርስቲያን ይህንን ሐዋርያዊ መሠረትና እምነት ሳትለቅ እስከ ዛሬ ድረስ በመንፈሳዊ ተተኪነት የጠበቀች ናት ብላ ታምናለች።'),

  n('6. ለእምነትና ለሥርዓት አንድነት የተሰጠ ትእዛዝ፦', 'ቅዱሳት መጻሕፍት አማኞች በአንድነት እንዲኖሩ ፣ በአንድ ልብ በአንድ አፍ እግዚአብሔርን እንዲያመሰግኑ ፣ በአንድ እምነት ፣ በአንድ ጥምቀት እንዲጸኑ ያስተምራሉ (ዮሐንስ 17 ፥20-23 ፤ ሮሜ 15 ፥6 ፤ 1ኛ ቆሮንቶስ 1 ፥10 ፤ ኤፌሶን 4 ፥3-6)። ይህ ሁሉ የሚያሳየው ቤተ ክርስቲያን አንድ ፣ የተባበረችና በአንድ እምነት የጸናች መሆን እንዳለባት ነው።'),

  h('ከቤተ ክርስቲያን ውጪ መዳን የለም፦'),
  p('ይህ በጥንት አባቶች ዘንድ የተለመደ አገላለጽ ሲሆን ፣ መሠረቱ ከላይ የተጠቀሱት የመጽሐፍ ቅዱስ ክፍሎች ናቸው። ቤተ ክርስቲያንን የኖኅ መርከብ ይመስሏታል። የኖኅ መርከብ በዓለም ላይ ከመጣው የጥፋት ውኃ ያዳነች ብቸኛዋ መርከብ እንደነበረች ሁሉ ፣ ቤተ ክርስቲያንም ኃጢአት በበዛበት ዓለም ለመዳን ክርስቶስ ያዘጋጀት መርከብ ናት። ይህ ማለት ከቤተ ክርስቲያን ሥርዓት ውጪ ያሉ ሰዎች በሙሉ ይኮነናሉ ማለት ሳይሆን ፣ የመዳን ጸጋና የእውነት ሙላት የሚገኙባትና በመደበኛ መንገድ ድኅነት የሚፈጸምባት ቤተ ክርስቲያን ናት ማለት ነው።'),

  h('የቅዱሳን አባቶች ትምህርትና ቅዱስ ትውፊት፦'),
  p('የቤተ ክርስቲያን አባቶች የቤተ ክርስቲያንን አንድነት ፣ ሐዋርያዊነትና ለመዳን አስፈላጊነት አጥብቀው አስተምረዋል።'),
  b('ቅዱስ ኢግናጥዮስ ዘአንጾኪያ (2ኛው ክፍለ ዘመን)፦', 'የቤተ ክርስቲያንን አንድነት ከኤጲስ ቆጶስ ፣ ከካህናትና ከዲያቆናት ጋር ባለው ህብረት አጽንቶ አስተምሯል። ከቤተ ክርስቲያን ሥርዓት ውጪ መሆን ከክርስቶስ መለየት እንደሆነ ተናግሯል።'),
  b('ቅዱስ ቆጵርያኖስ ዘቀርጣግና (3ኛው ክፍለ ዘመን)፦', ''),
  q('ከቤተ ክርስቲያን ውጪ መዳን የለም', ''),
  p('የሚለውን ቃል የተጠቀመ ሲሆን ፣'),
  q('ቤተ ክርስቲያንን እናት ያላደረገ እግዚአብሔርን አባት ሊያደርግ አይችልም', ''),
  p('በማለት የቤተ ክርስቲያንን አስፈላጊነት ገልጿል።'),
  b('ቅዱስ ኢሬኔዎስ ዘልዮን (2ኛው ክፍለ ዘመን)፦', 'የሐዋርያትን እውነተኛ ትምህርት ለመለየት ፣ ትምህርቱን ከቤተ ክርስቲያን (ከሐዋርያዊ ተተኪነት ጋር) ካለው እምነት ጋር ማወዳደር እንደሚያስፈልግ አስተምሯል። እውነት የሚገኘው በሐዋርያት በተመሰረተችውና እምነታቸውን በጠበቀችው ቤተ ክርስቲያን ውስጥ መሆኑን ያመለክታል። የኦርቶዶክስ ቤተ ክርስቲያን የማያቋርጥ ትውፊት ፣ በሃይማኖት መግለጫችን (በኒቂያ የሃይማኖት መግለጫ)'),
  q('በአንዲት ፣ ቅድስት ፣ ዐለም አቀፋዊት ፣ ሐዋርያዊት ቤተ ክርስቲያን እናምናለን።', ''),
  p('በማለት የምንመሰክረው ሁሉ ፣ የቤተ ክርስቲያንን አንድነት ፣ ቅድስና ፣ ሐዋርያዊነትና ለመዳን ያላትን ልዩ ቦታ የሚያሳይ ነው።'),

  h('ትዕቢት ነውን?'),
  p('እውነተኛዋ ቤተ ክርስቲያን እኛ ነን ማለት ፣ የሌሎችን ሰዎች መዳን መፍረድ ወይም መንፈግ አይደለም። የመዳን ሥልጣን የእግዚአብሔር ነው። ኦርቶዶክሳዊት ቤተ ክርስቲያን እምነቷንና ማንነቷን ነው የምትገልጸው። ጌታችን የመሠረታት ፣ ሐዋርያት የሰበኩባት ፣ ቅዱሳን አባቶች የጠበቁላት ፣ ቅዱሳት ምሥጢራት ሳይጓደሉ የሚፈጸሙባት ፣ ሐዋርያዊ ተተኪነት የሚገኝባት እርሷ ነኝ ብላ ታምናለች። ይህ እምነት ትዕቢት ሳይሆን ፣ ለእግዚአብሔር ሥራና ለቤተ ክርስቲያን ታሪክና ማንነት የተሰጠ ምስክርነት ነው። ሌሎች ክርስቲያናዊ ማኅበረሰቦች ከመጽሐፍ ቅዱስና ከጥንቷ ቤተ ክርስቲያን እምነትና ሥርዓት በምን ያህል እንደራቁ ስንመለከት (ለምሳሌ በምሥጢራት ቁጥርና ምንነት ፣ በክህነት ሥርዓት ፣ በሃይማኖት መግለጫዎች ወዘተ.) ፣ የቤተ ክርስቲያንን ቀጣይነትና የሐዋርያትን እምነት ሙሉ በሙሉ የጠበቀችው ኦርቶዶክሳዊት ቤተ ክርስቲያን መሆኗን እንረዳለን። ይህንን መመስከር ትዕቢት ሳይሆን እውነት ነው። እግዚአብሔር ከቤተ ክርስቲያን ውጪ ያሉትን እንዴት እንደሚመለከት እርሱ ያውቃል። የእኛ ትምህርት የሚያተኩረው ክርስቶስ የመሠረታት ቤተ ክርስቲያን ምን ዓይነት እንደሆነችና የመዳን መንገድ በምን መልኩ እንደሚፈጸም ነው።'),
  p('ኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን ራሷን **እውነተኛዋ ቤተ ክርስቲያን** ብላ የምታስተምረው ከመጽሐፍ ቅዱስ ፣ ከቅዱሳን አባቶችና ከማይቋረጥ ትውፊት በመነሳት ነው። ይህ ትዕቢት ሳይሆን ፣ በክርስቶስ የተሰጠንን ማንነትና የቤተ ክርስቲያንን ልዩ ቦታ መመስከር ነው። እርሷ የክርስቶስ አካል ፣ የእውነት ዓምድና የመዳን መርከብ ናት።'),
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

export default function ProtestantAnswer16Screen({ navigation }) {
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