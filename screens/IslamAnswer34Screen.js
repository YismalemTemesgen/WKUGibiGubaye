import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'መሐመድ የመጣው ያረጀውን የአይሁድና የክርስትና ሃይማኖት መታደስ ስላለበት ነው?';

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
  p(`ይህ አባባል ሙሉ በሙሉ ስህተት ሲሆን ክርስትናን እንደ ጊዜያዊና ማብቂያ እንዳለው ሃይማኖት አድርጎ ከመቁጠር የመነጨ ነው። እውነቱ ግን ፍጹም የተለየ ነው።`),

  h(`1. ክርስትና እያረጀም፦`),

  p(`ክርስትና የተመሠረተው በጊዜያዊ አስተምህሮዎች ወይም በሚለዋወጥ ፍልስፍና ላይ ሳይሆን ፣ በዘላለማዊው ፣ ሥጋ በለበሰው የእግዚአብሔር ቃል ፣ በጌታችን በኢየሱስ ክርስቶስ ላይ ነው (ዮሐ. 1፥14)። እርሱ **ትናንትና ዛሬ እስከ ለዘላለምም ያው ነው** (ዕብ. 13፥8)። ወንጌሉም **የዘላለም ወንጌል** (ራእ. 14፥6) ነው። ስለዚህ ክርስትና ጊዜ የሚሽረው ወይም **የሚያረጅ** እምነት አይደለም።`),

  h(`2. የክርስቶስ መገለጥ የመጨረሻና ፍጹም ነው፦`),

  p(`እግዚአብሔር በብሉይ ኪዳን በነቢያት በኩል ከተናገረ በኋላ ፣ **በዚህ ዘመን መጨረሻ ለእኛ በልጁ ተናገረን** (ዕብ. 1፥1-2)። የኢየሱስ ክርስቶስ መገለጥ የእግዚአብሔር የመጨረሻው ፣ ፍጹሙና ከሁሉ የላቀው መገለጥ ነው። እርሱ የሕግና የነቢያት ፍጻሜ ነው (ማቴ. 5፥17 ፤ ሮሜ 10፥4)። ከእርሱ በኋላ የሚመጣ ፣ እርሱን የሚሽር ወይም የሚያርም ሌላ መገለጥ ወይም **የበለጠ** ነቢይ የለም። ይህንን መካድ የክርስቶስን አምላክነትና የሥራውን ፍጹምነት መካድ ነው።`),

  h(`3. ክርስቶስ ፍጻሜ እንጂ ደረጃ አይደለም፦`),

  p(`ክርስትና ኢየሱስ ክርስቶስ የብሉይ ኪዳን ሕግና የነቢያት ትንቢት ፍጻሜ መሆኑን ያስተምራል (ማቴ. 5፥17) ፤ እርሱ በነቢያት ሰንሰለት ውስጥ አንድ ነቢይ ብቻ ሳይሆን ሥጋ የለበሰው አምላክ (ቃል ሥጋ ሆነ - ዮሐ. 1፥1, 14) እና የእግዚአብሔር የመጨረሻውና ፍጹም መገለጥ ነው (ዕብ. 1፥1-2)።`),

  q(`ከጥንት ጀምሮ እግዚአብሔር በብዙ ዓይነትና በብዙ ጎዳና ለአባቶቻችን በነቢያት ተናግሮ ፥ ሁሉን ወራሽ ባደረገው ደግሞም ዓለማትን በፈጠረበት በልጁ በዚህ ዘመን መጨረሻ ለእኛ ተናገረን`, `ዕብ. 1፥1-2`),

  p(`ከእርሱ በኋላ የሚመጣና እርሱን የሚሽር ወይም **የሚያድስ** ሌላ ነቢይ አያስፈልግም።`),

  h(`4. የመንፈስ ቅዱስ የማያቋርጥ ሥራ፦`),

  p(`ጌታችን ኢየሱስ ክርስቶስ ቤተ ክርስቲያንን ከማቋቋም ባለፈ ፣ እርሷን የሚመራ ፣ የሚያስተምርና ሕያው የሚያደርግ መንፈስ ቅዱስን ልኳል (ዮሐ. 14፥16, 26 ፤ 16፥13)። የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያንን ጨምሮ ሐዋርያዊት ቤተ ክርስቲያን የምታምነው ፣ ይህ መንፈስ ቅዱስ **ለቅዱሳን አንድ ጊዜ ፈጽሞ የተሰጠውን እምነት** (ይሁዳ 1፥3) ሳይበረዝ እየጠበቀ ፣ ቤተ ክርስቲያንን ከውስጥ ሁልጊዜ እንደሚያድሳት ነው። ስለዚህ ቤተ ክርስቲያን ከውጭ የሚመጣና የተለየ መልእክት የሚያመጣ **አዳሽ** አያስፈልጋትም። እውነተኛ መንፈሳዊ መታደስ የሚመጣው ወደ ክርስቶስና ወደ ሐዋርያዊው ትምህርት በመመለስ እንጂ ከዚያ በመራቅ አይደለም።`),

  h(`5. እስልምና መታደስ ሳይሆን መተካት ነው፦`),

  p(`**መታደስ** ማለት የነበረውን መሠረት ሳያፈርሱ ማደስ ፣ ማጽዳት ፣ ወደ ቀደመ ክብሩ መመለስ ማለት ነው። እስልምና ግን ይህንን አያደርግም። ይልቁንም የክርስትናን መሠረታዊ አስተምህሮዎች (ሥላሴን ፣ የክርስቶስን አምላክነትና ቤዛነት ፣ የመጽሐፍ ቅዱስን ሥልጣን) ሙሉ በሙሉ በመካድና በሌላ አስተምህሮ (ተውሒድ ፣ ቁርአን ፣ ሸሪዓ) በመተካት አዲስ ሃይማኖት መሥርቷል። ይህ የነበረውን ቤት አድሶ ከመጠቀም ይልቅ ፣ አሮጌውን ቤት ሙሉ በሙሉ አፍርሶ በቦታው ላይ አዲስና የተለየ ቤት እንደመገንባት ነው። ስለዚህ እስልምና ክርስትናን **ሊያድስ** አልመጣም ፤ ሊተካው እንጂ።`),

  h(`6. የመበረዝ ክስ እንደ ሽፋን፦`),

  p(`ክርስትና ተበርሿልና መታደስ/መተካት ያስፈልገዋል የሚለው ክስ ፣ ለእስልምና መምጣት እንደ ምክንያት ይቀርባል። ነገር ግን ከዚህ በፊት በሰፊው እንደተመለከትነው ፣ መጽሐፍ ቅዱስ ተበርሿል የሚለው ክስ ታሪካዊና ጽሑፋዊ መሠረት የለውም። ስለዚህ የመታደስ አስፈላጊነት መነሻው ራሱ ውድቅ ነው። ያልተበረዘውና በኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የተጠበቀው የክርስቶስ ወንጌል ፣ በሌላ ሃይማኖት መተካት አያስፈልገውም።`),

  p(`**ማጠቃለያ፦** ክርስትና በዘላለማዊው ክርስቶስ ላይ የተመሠረተና በመንፈስ ቅዱስ የሚታደስ ሕያው እምነት እንጂ ፣ ያረጀና መታደስ የሚያስፈልገው ሃይማኖት አይደለም። የክርስቶስ መገለጥ የመጨረሻና ፍጹም ነው። እስልምና ክርስትናን ለማደስ ሳይሆን ፣ በመሠረታዊነት የሚቃረን የተለየ መልእክት በማምጣት ሊተካው የመጣ ሃይማኖት ነው። ስለዚህ መሐመድ ያረጀውን ክርስትና ለማደስ መጣ የሚለው አባባል ፍጹም ስህተትና የክርስትናን ምንነት ያላገናዘበ ነው።`),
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

export default function IslamAnswer34Screen({ navigation }) {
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