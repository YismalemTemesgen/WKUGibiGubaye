import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'ሐዋርያዊ ቅብብሎሽ አስፈላጊነቱ ምንድነው? በመጽሐፍ ቅዱስ የት አለ?';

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
  p('ቅድስት ኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን ሐዋርያዊ ቅብብሎሽ የቤተ ክርስቲያን ሕይወትና የመንፈስ ቅዱስ ጸጋ ማስተላለፊያ ወሳኝ መንገድ መሆኑን ታምናለች። ምንም እንኳ **ሐዋርያዊ ቅብብሎሽ** የሚለው ስያሜ በመጽሐፍ ቅዱስ ቀጥታ ባይገኝም ፣ የዚህ ትምህርት መሠረት የሆነው የሥልጣንና የአገልግሎት መተላለፍ ሥርዓት ግን በመጽሐፍ ቅዱስ ውስጥ በግልጽ ተቀምጧል ፤ ከሐዋርያትም ዘመን ጀምሮ ያለ መቋረጥ ተፈጽሟል።'),
  p('ማብራሪያ ፕሮቴስታንቶች **ሐዋርያዊ ቅብብሎሽ** የሚለው ትምህርት በመጽሐፍ ቅዱስ ውስጥ ስለሌለ የቤተ ክርስቲያን አባቶች የፈጠሩት አዲስ ነገር ነው በማለት ይቃወማሉ። ኦርቶዶክሳዊት ቤተ ክርስቲያን ግን ይህንን አትቀበልም። **ሐዋርያዊ ቅብብሎሽ** ማለት ፣ ጌታችን ኢየሱስ ክርስቶስ ለሐዋርያት የሰጠው ሥልጣን ፣ አገልግሎትና ትምህርት በመንፈስ ቅዱስ ኃይል አማካይነት ፣ በኤጲስ ቆጶሳት ላይ እጅ በመጫን (በምሥጢረ ክህነት) ከትውልድ ወደ ትውልድ ሲተላለፍ መምጣቱ ነው። ይህም ቤተ ክርስቲያንን ዛሬም ድረስ ከመጀመሪያዎቹ ሐዋርያት ጋር ያገናኛል።'),

  h('መጽሐፍ ቅዱሳዊ መሠረቱ፦'),

  n('1. ክርስቶስ ለሐዋርያት ልዩ ሥልጣን መስጠቱ፦', 'ጌታችን ኢየሱስ ክርስቶስ አሥራ ሁለት ሰዎችን በመምረጥ **ሐዋርያት** አላቸው (ማርቆስ 3 ፥13-19)። እነዚህ ሐዋርያት ከሌሎች ደቀ መዛሙርት የተለየ ሥልጣንና ተልእኮ ተሰጥቷቸዋል። እንዲሰብኩ ፣ እንዲያስተምሩ (ማቴዎስ 28 ፥18-20) ፣ ድውዮችን እንዲፈውሱ ፣ አጋንንትን እንዲያወጡ (ማቴዎስ 10 ፥1) ፣ የማሰርና የመፍታት (ማቴዎስ 16 ፥19 ፤ 18 ፥18) ፣ የኃጢአትንም የመፍታት ሥልጣን (ዮሐንስ 20 ፥21-23) ተሰጥቷቸዋል። ይህ ሥልጣን ለሁሉም አማኝ ሳይሆን ፣ ለተወሰኑ ሰዎች ለቤተ ክርስቲያን አገልግሎት የተሰጠ ነው።'),

  n('2. የሐዋርያት ሥልጣን መተላለፍ፦', 'ሐዋርያት አገልግሎታቸው ሲቀጥል ሌሎች አገልጋዮችን በመምረጥና እጅ በመጫን ሥልጣንን አስተላልፈዋል።'),
  b('የይሁዳ ምትክ መሾም፦', 'ጌታ ካረገ በኋላ የይሁዳን ክፍት ቦታ ለመሙላት ምትክ (ማትያስን) መረጡ። በዚያን ጊዜም፦'),
  q('ይሁዳ ይህችን አገልግሎትና ሐዋርያነት ተውቷልና ስለዚህ ደግሞ አንዱ ከመካከላችን ከእኛ ጋር ሆኖ ከመጥምቁ ዮሐንስ ጀምሮ እስከ ከእኛ እስከ ወጣበት ቀን ድረስ በጌታ በኢየሱስ መግባትና መውጣት ከእኛ ጋር ከሆነው አንዱ ከእነዚህ የትንሣኤው ምስክር ከእኛ ጋር እንዲሆን ያስፈልጋል።', 'የሐዋርያት ሥራ 1 ፥20-22'),
  p('ብለዋል። **አገልግሎትና ሐዋርያነት** የሚለው የሐዋርያዊ ሥልጣንና ኃላፊነት መተላለፍን ያመለክታል።'),
  b('የዲያቆናት ሹመት፦', 'ሐዋርያት ሰባት ዲያቆናትን በመምረጥ በጸሎትና እጅ በመጫን ሾሟቸዋል (የሐዋርያት ሥራ 6 ፥6)።'),
  b('የሽማግሌዎች (ቀሳውስት) ሹመት፦', 'ጳውሎስና በርናባስ በሚሰብኩበት ከተሞች ሁሉ ሽማግሌዎችን ሾመዋል (የሐዋርያት ሥራ 14 ፥23)።'),
  b('የሹመት ሥልጣን መተላለፍን ማዘዝ፦', 'ቅዱስ ጳውሎስ ለጢሞቴዎስና ለቲቶ በቤተ ክርስቲያን ውስጥ ሽማግሌዎችንና ዲያቆናትን እንዲሾሙ ሥልጣን ሰጥቷቸው ነበር ፤ ይህንም በእጅ መጫን አማካይነት እንዲያደርጉ አዟል፦'),
  q('እጅን በአንድ ሰው ላይ ጭኖ ለመሾም አትቸኩል።', '1ኛ ጢሞቴዎስ 5 ፥22'),
  p('እንዲሁም ጢሞቴዎስ ራሱ የተቀበለውን ሥልጣን ለሌሎች እንዲያስተላልፍ መክሮታል፦'),
  q('ከብዙ ምስክሮችም በፊቴ የሰማኸውን ፥ ደግሞ ሌሎችን ለማስተማር ለሚችሉ ለታመኑ ሰዎች አደራ ስጥ።', '2ኛ ጢሞቴዎስ 2 ፥2'),
  p('ይህ የሚያሳየው ሐዋርያዊ ሥልጣንና ትምህርት ከትውልድ ወደ ትውልድ በሹመት እንደሚተላለፍ ነው።'),

  n('3. የኤጲስ ቆጶሳት ሚና፦', 'በአዲስ ኪዳን **ኤጲስ ቆጶስ** የሚለው ቃል (የሚቆጣጠር / የሚጠብቅ) ማለት ነው። ኤጲስ ቆጶሳት በቤተ ክርስቲያን ውስጥ የመምራት ፣ የማስተማርና የመንጋውን መንፈሳዊ ሕይወት የመጠበቅ ኃላፊነት ነበራቸው (1ኛ ጢሞቴዎስ 3 ፥1-7 ፤ ቲቶ 1 ፥7-9)። ይህም የሐዋርያትን የመጋቢነትና የመሪነት ሚና መቀጠል ነው።'),

  h('ሐዋርያዊ ቅብብሎሽ ለምን ያስፈልጋል?'),
  n('1. የእውነተኛ ትምህርት ዋስትና፦', 'ሐዋርያዊ ቅብብሎሽ ፣ የቤተ ክርስቲያን ትምህርት ከሐዋርያት ዘመን ጀምሮ ሳይለወጥ እንደተጠበቀ ዋስትና ነው። ሐዋርያት ትምህርታቸውን የተቀበሉት ከክርስቶስ ነው ፤ እነርሱም በሹመት ለተተኳቸው አስተላልፈዋል። ይህ የማስተማር ሥልጣንና የእምነት ቀጣይነት ኑፋቄዎችን ለመለየትና እውነተኛውን የሐዋርያት እምነት ለመጠበቅ ያስችላል። ቅዱስ ጳውሎስ የሐሰት ትምህርቶችን ሲያወግዝ ፣ የሐዋርያትን ትምህርት መሠረት አድርጎ ነበር (ገላትያ 1 ፥8-9)።'),
  n('2. የምሥጢራት ትክክለኛነት፦', 'ቅዱሳት ምሥጢራትን (በተለይ ጥምቀት ፣ ቁርባን ፣ ንስሐ ፣ ክህነት) በትክክልና በሥልጣን የመፈጸም ጸጋ የተሰጠው በሐዋርያዊ ቅብብሎሽ ለተሾሙ ካህናት ነው። ጌታ ምሥጢራትን የመፈጸም ሥልጣን የሰጠው ለሐዋርያትና በእነርሱ ለተሾሙ ነው። ሐዋርያዊ ቅብብሎሽ ከሌለ የክህነት ሹመት ትክክል አይሆንም ፤ የምሥጢራቱም አፈጻጸም ትክክለኛ አይሆንም (ምንም እንኳ የእግዚአብሔር ቸርነት ልዩ ቢሆንም)።'),
  n('3. የቤተ ክርስቲያን ቀጣይነትና ማንነት፦', 'ሐዋርያዊ ቅብብሎሽ ፣ ዛሬ ያለችው ቤተ ክርስቲያን በኢየሱስ ክርስቶስ የተመሰረተችውና በሐዋርያት የተጀመረችው አንዲት ቤተ ክርስቲያን መሆኗን የሚያሳይ ታሪካዊና መንፈሳዊ ሰንሰለት ነው። ያለዚህ ቅብብሎሽ ፣ የቤተ ክርስቲያን ታሪካዊ ቀጣይነት ይቋረጣል።'),
  n('4. አንድነት፦', 'በሐዋርያዊ ቅብብሎሽ አማካይነት ሁሉም የዓለም ኦርቶዶክስ አብያተ ክርስቲያናት በአንድ ሐዋርያዊ መሠረት ላይ የተመሰረቱና በአንድ እምነት የተሳሰሩ መሆናቸውን ያረጋግጣል።'),

  h('የቅዱሳን አባቶች ትምህርትና ቅዱስ ትውፊት፦'),
  p('የቤተ ክርስቲያን አባቶች ከጥንት ዘመን ጀምሮ ሐዋርያዊ ቅብብሎሽ የቤተ ክርስቲያን ሕይወት ወሳኝ አካል መሆኑን አጽንተዋል።'),
  b('ቅዱስ ቀሌምንጦስ ዘሮሜ (1ኛው ክፍለ ዘመን መጨረሻ)፦', 'ሐዋርያት ተተኪዎቻቸውን እንደሾሙና ይህ ሥርዓት መተላለፉ የቤተ ክርስቲያንን አንድነትና ሰላም ለመጠበቅ አስፈላጊ መሆኑን ጽፏል።'),
  b('ቅዱስ ኢግናጥዮስ ዘአንጾኪያ (2ኛው ክፍለ ዘመን)፦', 'የቤተ ክርስቲያንን ሥርዓትና አንድነት ከኤጲስ ቆጶስ ፣ ከካህናትና ከዲያቆናት ጋር ባለው ህብረት አጽንቶ አስተምሯል ፤ ይህም የሐዋርያዊ ሥርዓት ቀጣይነት መሆኑን ያሳያል።'),
  b('ቅዱስ ኢሬኔዎስ ዘልዮን (2ኛው ክፍለ ዘመን)፦', 'በወቅቱ ተንሰራፍተው የነበሩትን የኑፋቄ ትምህርቶች ለመዋጋት ፣ እውነተኛው ትምህርት የሚገኘው በሐዋርያት ተመሰርተው እምነታቸውንና የኤጲስ ቆጶሳዊ ቅብብሎሻቸውን በጠበቁ አብያተ ክርስቲያናት ውስጥ እንደሆነ በሰፊው ተጠቅሟል። ሐዋርያዊ ቅብብሎሽ የእውነተኛ እምነት መለያ እንደሆነ ገልጿል።'),
  p('የኦርቶዶክስ ቤተ ክርስቲያን የማያቋርጥ ትውፊት ፣ ከሐዋርያት ዘመን ጀምሮ የኤጲስ ቆጶሳዊ ሹመት በእጅ መጫንና የሥልጣን ማስተላለፍ መኖሩን ያረጋግጣል። የሥርዓተ ክህነት ጸሎቶችም ይህንን ያመለክታሉ።'),

  h('ማጠቃለያ፦'),
  p('**ሐዋርያዊ ቅብብሎሽ** የሚለው ስያሜ በመጽሐፍ ቅዱስ ቀጥታ ባይገኝም ፣ የመሠረቱ ሥርዓትና ልምምድ ማለትም ክርስቶስ የሰጠው ሥልጣን በሐዋርያትና በተተኳቸው በኤጲስ ቆጶሳት አማካይነት መተላለፉ በመጽሐፍ ቅዱስ በግልጽ ተቀምጧል። ይህ ትምህርት የቤተ ክርስቲያን የእውነተኛ እምነት ፣ የምሥጢራት ትክክለኛነትና ታሪካዊ ቀጣይነት ዋስትና በመሆኑ ፈጽሞ አስፈላጊ ነው። የፕሮቴስታንት ወገኖች ይህንን በመቃወማቸው ፣ ከሐዋርያት ዘመን የነበረውን ቀጥተኛ ትስስርና የጸጋ ሥርጭት መንገድ ያጣሉ ፤ ይህም ለብዙ የኑፋቄ ትምህርቶችና መለያየቶች መንስኤ ይሆናል።'),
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

export default function ProtestantAnswer17Screen({ navigation }) {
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