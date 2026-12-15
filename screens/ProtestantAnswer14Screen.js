import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = "ክህነት በመጽሐፍ ቅዱስ መሠረት ልዩ ሥልጣን አለው ወይስ ሁሉም አማኝ ካህን ነው?";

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
  p('ክህነት በጌታችን በኢየሱስ ክርስቶስ የተመሠረተ ፣ ለተወሰኑ ሰዎች የሚሰጥ ልዩ የጸጋ ሥልጣን መሆኑን ቅድስት ኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን ታምናለች። ይህ ሥልጣን የሚገኘው በምሥጢረ ክህነት አማካይነት ሲሆን ፣ ዓላማውም ቤተ ክርስቲያንን ማገልገል ፣ ቅዱሳት ምሥጢራትን መፈጸም ፣ የእግዚአብሔርን ቃል ማስተማርና መንጋውን መምራት ነው። ምንም እንኳ መጽሐፍ ቅዱስ **የካህናት መንግሥትና የተቀደሰ ሕዝብ** ስለመሆናችን ቢያስተምርም ፣ ይህ ማለት ግን ሁሉም አማኝ በቤተ ክርስቲያን ውስጥ ያለው አገልግሎት አንድ ነው ወይም ልዩ ሥልጣን ያለው ክህነት የለም ማለት አይደለም።'),
  p('ማብራሪያ አንዳንድ ወገኖች **የካህናት መንግሥት** (1ኛ ጴጥሮስ 2 ፥9) የሚለውን የመጽሐፍ ቅዱስ ቃል በመጥቀስ ፣ ሁሉም አማኝ ካህን እንደሆነና ልዩ ሥልጣን ያለው ክህነት በቤተ ክርስቲያን እንደማያስፈልግ ይናገራሉ። ይህ ግን መጽሐፍ ቅዱስ ስለ ክህነት ያለውን አጠቃላይ ትምህርት የሳተ ነው። መጽሐፍ ቅዱስ ስለ ሁለት ዓይነት ክህነት ይናገራል ፤ አንደኛው ለሁሉም አማኝ የተሰጠ መንፈሳዊ ክህነት ሲሆን ፣ ሁለተኛው ደግሞ ለተወሰኑ ሰዎች በመንፈስ ቅዱስ አማካይነት የሚሰጥ የአገልግሎት (ሥርዓተ ቤተ ክርስቲያንን የመፈጸም) ክህነት ነው።'),

  h('መጽሐፍ ቅዱስ ስለ ልዩ የአገልግሎት ክህነት የሚናገረው፦'),

  n('1. ክርስቶስ ሐዋርያትን መምረጡና ሥልጣን መስጠቱ፦', 'ጌታችን ኢየሱስ ክርስቶስ ከአሥራ ሁለት ሰዎችን መርጦ ሐዋርያት አላቸው (ማርቆስ 3 ፥13-19) ፤ ልዩ ሥልጣንና ተልእኮም ሰጣቸው። እንዲሰብኩ ፣ እንዲያስተምሩ (ማቴዎስ 28 ፥19-20) ፣ ድውዮችን እንዲፈውሱ ፣ አጋንንትን እንዲያወጡ ሥልጣን ሰጣቸው (ማቴዎስ 10 ፥1)። የመንግሥተ ሰማያት ቁልፎችን ሰጣቸው (ማቴዎስ 16 ፥19) ፤ የማሰርና የመፍታትም ሥልጣን ሰጣቸው (ማቴዎስ 18 ፥18) ፤ የኃጢአትን የመፍታትም ሥልጣን ሰጣቸው (ዮሐንስ 20 ፥22-23)። ይህ ሥልጣን ለሁሉም አማኝ የተሰጠ ሳይሆን ፣ ለተወሰኑ ሰዎች ለመንጋው አገልግሎት የተሰጠ ነበር።'),

  n('2. ሐዋርያት ተተኪዎቻቸውን መሾማቸው፦', 'ሐዋርያትም አገልግሎታቸውን ለማስቀጠል በጸሎትና እጅ በመጫን ሌሎች አገልጋዮችን (ኤጲስ ቆጶሳትን ፣ ቀሳውስትንና ዲያቆናትን) ሾመዋል (የሐዋርያት ሥራ 6 ፥6 - ዲያቆናት ፣ 14 ፥23 - ሽማግሌዎችን (ቀሳውስትን) ፤ ጢሞቴዎስንና ቲቶን የመሰሉትን ደግሞ የቤተ ክርስቲያን መሪዎችና የሹመት ሥልጣን ያላቸው አድርገው ሾመዋል - 1ኛ ጢሞቴዎስ 5 ፥22 ፣ 2ኛ ጢሞቴዎስ 1 ፥6 ፣ ቲቶ 1 ፥5)። እነዚህ የተሾሙ አገልጋዮች በቤተ ክርስቲያን ውስጥ የመምራት ፣ የማስተማር ፣ ቅዱሳት ምሥጢራትን የመፈጸም ልዩ ኃላፊነትና ሥልጣን ነበራቸው።'),

  n('3. በአዲስ ኪዳን የተሰጡ ልዩ ልዩ የአገልግሎት መደቦች፦', 'ቅዱስ ጳውሎስ በቤተ ክርስቲያን ውስጥ የተለያዩ የአገልግሎት መደቦች መኖራቸውን ያናገራል፦ ሐዋርያት ፣ ነቢያት ፣ ወንጌላውያን ፣ እረኞች ፣ አስተማሪዎች (ኤፌሶን 4 ፥11)። እንዲሁም በሮሜ 12 እና በ1ኛ ቆሮንቶስ 12 ላይ የተለያዩ የጸጋ ስጦታዎችና አገልግሎቶች መኖራቸውን ሲዘረዝር ፣ ሁሉም የአካል ክፍሎች አንድ ዓይነት ተግባር እንደሌላቸው ሁሉ ፣ በቤተ ክርስቲያን አካል ውስጥም ሁሉም አንድ ዓይነት አገልግሎት እንደሌላቸው ያስረዳል። ሽማግሌዎች (ቀሳውስት) በመንጋው ላይ የመጋቢነትና የመምራት ኃላፊነት እንደተሰጣቸው መጽሐፍ ቅዱስ ያስተምራል (1ኛ ጢሞቴዎስ 5 ፥17 ፣ ዕብራውያን 13 ፥17)።'),

  n('4. ምሥጢራትን የመፈጸም ሥልጣን፦', 'ምንም እንኳ መጽሐፍ ቅዱስ ሁሉንም ምሥጢራት የግድ የተሾመ ካህን ብቻ ነው መፈጸም ያለበት ብሎ በቀጥታ ባይጽፍም ፣ ምሥጢራቱ ሲፈጸሙ በሐዋርያት ወይም በእነርሱ በተሾሙ ሰዎች አማካይነት መሆኑን እናያለን (ለምሳሌ ጥምቀት በፊልጶስ - የሐዋርያት ሥራ 8 ፥38 ፤ በሐናንያ - የሐዋርያት ሥራ 9 ፥18 ፤ ቁርባን በሐዋርያት - የሐዋርያት ሥራ 2 ፥42 ፣ 20 ፥7 ፤ የሕሙማን ቅባት በቤተ ክርስቲያን ሽማግሌዎች - ያዕቆብ 5 ፥14)። በተለይም የኃጢአትን የመፍታት ሥልጣን የተሰጠው ለሐዋርያትና በቤተ ክርስቲያን የኃጢአት ይቅርታን ሥርዓት እንዲፈጽሙ ለተሾሙ ነው።'),

  h('የካህናት መንግሥት ማለት ምን ማለት ነው?'),
  p('መጽሐፍ ቅዱስ፦'),
  q('እናንተ ግን የመረጣችሁ ትውልድ ፣ የንጉሥ ካህናት ፣ የተቀደሰ ሕዝብ ፣ የራሱ የሆነ ወገን ናችሁ ፤', '1ኛ ጴጥሮስ 2 ፥9'),
  p('ሲል ፣ የሚያመለክተው በብሉይ ኪዳን አንድ ብሔር ካህን ሆኖ ለእግዚአብሔር እንደተለየ ሁሉ (ዘጸአት 19 ፥6) ፣ አሁን ደግሞ በአዲስ ኪዳን ክርስቲያኖች ሁሉ የእግዚአብሔር ንብረት ፣ ለዓለም ብርሃን ፣ ለእግዚአብሔርም የሕይወት መሰዋዕትን የሚያቀርቡ መንፈሳዊ ካህናት መሆናቸውን ነው። ይህም የውዳሴ ፣ የጸሎት ፣ የሕይወት መሰጠትና ለወንጌል የመመስከር መንፈሳዊ ክህነት ነው። ይህ ክህነት በቤተ ክርስቲያን ውስጥ ካለው ሥርዓተ ምሥጢራትን የመፈጸም ፣ የመምራትና የማስተማር ሥልጣን ካለው የአገልግሎት ክህነት የተለየ ነው። ሁሉም ክርስቲያን የመንፈሳዊ ካህን ቢሆንም ፣ ሁሉም የምሥጢራትን የመፈጸም ሥልጣን ያለው አይደለም።'),

  h('የቅዱሳን አባቶች ትምህርትና ቅዱስ ትውፊት፦'),
  p('የቤተ ክርስቲያን አባቶች ከሐዋርያት ዘመን ጀምሮ በቤተ ክርስቲያን ውስጥ ሦስት ዓይነት የክህነት መደቦች (ኤጲስ ቆጶስ ፣ ቀሲስ ፣ ዲያቆን) እንዳሉና እነዚህም ሥልጣናቸውን በሐዋርያዊ ተተኪነት በእጅ መጫን አማካይነት እንደሚቀበሉ አስተምረዋል።'),
  b('ቅዱስ ኢግናጥዮስ ዘአንጾኪያ (በሐዋርያት ዘመን የኖረ)፦', 'በ1ኛው ክፍለ ዘመን መጨረሻ በጻፋቸው መልእክቶች የኤጲስ ቆጶስን ፣ የካህናትንና የዲያቆናትን ሥልጣንና አገልግሎት በሰፊው ገልጿል ፤ አማኞችም እነዚህን ሊታዘዙና ከነርሱ ጋር በአንድነት ሊኖሩ እንደሚገባ አጥብቆ መክሯል።'),
  q('ያለ ኤጲስ ቆጶስ ፣ ቀሳውስትና ዲያቆናት ቤተ ክርስቲያን አትባልምና', ''),
  p('እስከማለት ደርሷል።'),
  b('ቅዱስ ቄርሎስ ዘኢየሩሳሌም፦', 'የክህነትን ምሥጢርና ካህናት የተቀበሉትን ሥልጣን (የኃጢአት ሥርየት መስጠትን ጨምሮ) አስተምሯል።'),
  b('ቅዱስ ዮሐንስ አፈወርቅ፦', 'ስለ ክህነት ሥልጣን ሲናገር ፣ ካህናት በምድር ላይ የማሰርና የመፍታት ሥልጣን ያላቸው በመሆናቸው ፣ ከሰማያትም ይበልጥ ሥልጣን እንዳላቸው ገልጿል።'),
  p('የቤተ ክርስቲያን የማይቋረጥ ትውፊት ፣ የሥርዓተ ክህነት አፈጻጸም (ሹመት) ፣ የቤተ ክርስቲያን አስተዳደርና ቅዱሳት ምሥጢራት የሚፈጸሙበት መንገድ ሁሉ የሚያሳየው ፣ ክህነት በቤተ ክርስቲያን ውስጥ ራሱን የቻለ ፣ በጸጋ የሚገኝ ሥልጣን ያለው አገልግሎት መሆኑን ነው። ሐዋርያዊ ተተኪነት የዚህ ሥልጣን መተላለፊያ መንገድ ነው። **የካህናት መንግሥት** የሚለው መጽሐፍ ቅዱሳዊ አገላለጽ ሁሉም አማኝ መንፈሳዊ ካህንና ለእግዚአብሔር ሕያው መስዋዕትን የሚያቀርብ መሆኑን የሚያመለክት ቢሆንም ፣ ይህ ማለት ግን በቤተ ክርስቲያን ውስጥ ጌታ ራሱ የመሠረተውና የሐዋርያትም ያስፋፉት ልዩ የአገልግሎት (ምሥጢራትን የመፈጸም ፣ የማስተማር ፣ የመምራት) ክህነት የለም ማለት አይደለም። ይህ ክህነት በመጽሐፍ ቅዱስ መሠረት ያለው ፣ በምሥጢረ ክህነት አማካይነት የሚገኝ ልዩ የጸጋ ሥልጣን ነው።'),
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

export default function ProtestantAnswer14Screen({ navigation }) {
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