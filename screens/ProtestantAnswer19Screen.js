import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'መዳን በጸጋ ከሆነ፣ ለምን በጾም ትጋደላላችሁ?';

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
  p('ቅድስት ኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን ብዙ የምትጾመው መዳንን በጾም ለማግኘት ብላ አይደለም። መዳን የእግዚአብሔር ጸጋ ስጦታ መሆኑን በጥብቅ ታምናለች። ጾም ግን ይህንን ጸጋ ተቀብለን በድኅነት ሕይወት እንድንጸና የሚረዳን ፣ ሥጋችንን የምንገዛበት ፣ ጸሎታችንን የምናበረታበት ፣ ከእግዚአብሔር ጋር ያለንን ግንኙነት የምናጠነክርበት እና የክርስቶስን ፈለግ የምንከተልበት መንፈሳዊ ተጋድሎና የጌታ ትእዛዝ ነው።'),

  h('ማብራሪያ'),
  p('አንዳንድ ወገኖች **መዳን በእምነት ብቻ ነው** ወይም **በጸጋ ነው** የሚለውን ትምህርት በመጥቀስ ፣ ጾምን ጨምሮ ማንኛውንም የሥራ ሥርዓት አያስፈልግም ፣ ይህም የሰው ሥራ ነውና ለመዳን አይጠቅምም ይላሉ። የኦርቶዶክስ ቤተ ክርስቲያን ግን ጾምን እንደ **ሥራ** የምትቆጥረው የሰውን ጥረት ለእግዚአብሔር ጸጋ ምትክ ለማድረግ አይደለም። ይልቁንም ጾም ከእምነት የሚፈልቅ ፣ በጸጋ ኃይል የሚፈጸም እና ጸጋው በውስጣችን እንዲያድርና እንዲያድግ የሚረዳ መንፈሳዊ ልምምድ ነው።'),

  h('መጽሐፍ ቅዱስ ስለ ጾም የሚያስተምረው፦'),
  n('1. የጌታችን የኢየሱስ ክርስቶስ ምሳሌና ትምህርት፦', 'ጌታችን ራሱ በአገልግሎቱ መጀመሪያ አርባ ቀንና አርባ ሌሊት ጾሟል (ማቴዎስ 4 ፥1-2 ፣ ሉቃስ 4 ፥1-2)። የእርሱ ጾም ለኛ ምሳሌ ነው። በተጨማሪም ፣ ደቀ መዛሙርቱ ወደፊት እንደሚጾሙ ግልጽ አድርጎ ተናግሯል፦'),
  q('ከእነርሱም የሚያስተጋባ ድምፅ እንደ ሆኑ ፥ የዮሐንስ ደቀ መዛሙርትና ፈሪሳውያን ይጾሙ ነበር። መጥተውም፦ የዮሐንስ ደቀ መዛሙርትና የፈሪሳውያን ደቀ መዛሙርት የሚጾሙት የለምን? ደቀ መዛሙርትህስ ለምን አይጾሙም? አሉት። ኢየሱስም አላቸው፦ ሙሽራው ከእነርሱ ጋር ሳለ የሙሽራው ሙሽሮች ሊያዝኑ ይችላሉን? ነገር ግን ሙሽራው ከእነርሱ የሚወሰድበት ወራት ይመጣል በዚያ ጊዜ ይጾማሉ።', 'ማቴዎስ 9 ፥14-15'),
  p('ይህ የሚያሳየው ጾም የክርስትና ሕይወት መደበኛ አካል መሆኑን ነው። ጌታችን ደግሞ **እንዴት** መጾም እንደሚገባ አስተምሯል እንጂ (ማቴዎስ 6 ፥16-18) ፣ **እንዳትጾሙ** አላለም። ይህም ጾም በደቀ መዛሙርቱ ሕይወት ውስጥ የሚጠበቅ ተግባር እንደሆነ ያሳያል። በተጨማሪም ፣ የአንዳንድ አጋንንት ወገን'),
  q('ይህ ወገን ግን ከጸሎትና ከጾም በቀር አይወጣም።', 'ማቴዎስ 17 ፥21'),
  p('በማለት ጾምና ጸሎት መንፈሳዊ ኃይል እንዳላቸው ገልጿል።'),

  n('2. የሐዋርያትና የጥንቷ ቤተ ክርስቲያን ልምምድ፦', 'ሐዋርያትና የጥንቷ ቤተ ክርስቲያን ይጾሙ ነበር፦'),
  b('', 'በአንጾኪያ የነበሩ ነቢያትና አስተማሪዎች ቅዱስ ጳውሎስንና በርናባስን ለአገልግሎት ከመላካቸው በፊት ጾመው ጸልየዋል (የሐዋርያት ሥራ 13 ፥2-3)።'),
  b('', 'ጳውሎስና በርናባስ ሽማግሌዎችን ሲሾሙ በጾምና በጸሎት ነበር (የሐዋርያት ሥራ 14 ፥23)።'),
  b('', 'ቅዱስ ጳውሎስ ራሱ ብዙ ጊዜ እንደጾመ መስክሯል (2ኛ ቆሮንቶስ 6 ፥5 ፣ 11 ፥27)።'),
  b('', 'በብሉይ ኪዳንም ጾም ለንስሐ ፣ ለሐዘን ፣ ለእግዚአብሔር ለመቀረብና ምሕረትን ለመለመን ይፈጸም ነበር (ለምሳሌ የነነዌ ሰዎች - ዮናስ 3 ፥5-9 ፣ ነህምያ - ነህምያ 1 ፥4 ፣ ዳንኤል - ዳንኤል 9 ፥3)።'),

  h('ጾም ለምን ያስፈልጋል? (መንፈሳዊ ጥቅሞች)፦'),
  b('ሥጋን ለመግዛት፦', 'ሰው ነፍስና ሥጋዊ ፍላጎት አለው። ጾም የሥጋዊ ፍላጎቶችን በመገደብ መንፈስ እንዲበረታ ይረዳል (ገላትያ 5 ፥16-17)። ሥጋችን የነፍሳችን አገልጋይ እንዲሆን እናደርጋለን (1ኛ ቆሮንቶስ 9 ፥27)።'),
  b('ጸሎትን ለማገዝ፦', 'ሥጋዊ ፍላጎቶች ሲገደቡ አዕምሮ ወደ እግዚአብሔር ይመለሳል ፤ ትኩረት ይሰጣል ፤ ጸሎትም ይጎለብታል። ጾምና ጸሎት ተያያዥ ናቸው።'),
  b('ንስሐን ለመግለጽና ትሕትናን ለመማር፦', 'ጾም ለፈጸምነው ኃጢአት በመጸጸት ራሳችንን በእግዚአብሔር ፊት የምናዋርድበት ምልክት ነው።'),
  q('...ነፍሴን በጾም አዋረድሁ...', 'መዝሙር 35 ፥13'),
  b('ከክርስቶስ መከራ ጋር ለመተባበር፦', 'ጾም የክርስቶስን መከራና ራሱን መካድ በማሰብ ፣ ከእርሱ ጋር በመንፈስ ለመተባበር ይረዳል።'),
  b('ለቅዱሳት ምሥጢራት ለመዘጋጀት፦', 'በተለይም ለቅዱስ ቁርባን ከመቀበል በፊት መጾም ፣ ሥጋና ነፍስን ለዚህ ታላቅ ምሥጢር ለመቀበል ማዘጋጃ ጥንታዊ ሥርዓት ነው።'),
  b('ፍቅርን ለመግለጽ፦', 'ከጾም የተረፈውን ለድሆችና ለችግረኞች መስጠት ክርስቲያናዊ ፍቅር መገለጫ ነው።'),
  b('ትእዛዝን ለመጠበቅ፦', 'ጌታችን ደቀ መዛሙርቱ እንደሚጾሙ መናገሩ እና ሐዋርያትም መጾማቸው ፣ ጾም የክርስትና ሕይወት ትእዛዝ አካል መሆኑን ያሳያል።'),

  h('ጾም ፣ ጸጋና መዳን፦'),
  p('መዳን የእግዚአብሔር ጸጋ እንጂ በሥራ አይደለም። ነገር ግን መዳን የምንቀበለው በእምነት ሲሆን ፣ ይህ እምነት ደግሞ ሕያውና በሥራ የሚገለጥ ነው (ያዕቆብ 2 ፥17)። ጾም እምነት በሥራ ከሚገለጥባቸው መንገዶች አንዱ ነው። እግዚአብሔር በጸጋው እንድንጾም ኃይል ይሰጠናል ፤ እኛም በጾም አማካይነት የጸጋውን ሥራ በሕይወታችን እንዲፈጸም እንተባበራለን። ጾም ጸጋን የምናገኝበት ወይም የምንመራበት ብቻ ሳይሆን ፣ የተቀበልነውን ጸጋ የምናሳድግበትና የምንጠብቅበት መንፈሳዊ መሣሪያ ነው። መዳን ሂደት ሲሆን (ፊልጵስዩስ 2 ፥12 -'),
  q('...መዳናችሁን በፍርሃትና በመንቀጥቀጥ ሠርቱ...'),
  p('መዳንን መሥራት) ጾም የዚህ የመዳን ሥራ አካል ነው።'),

  h('የቅዱሳን አባቶች ትምህርትና ቅዱስ ትውፊት፦'),
  p('የቤተ ክርስቲያን አባቶች የጾምን አስፈላጊነትና መንፈሳዊ ጥቅም በሰፊው አስተምረዋል።'),
  b('ታላቁ ቅዱስ ባስልዮስ (4ኛው ክፍለ ዘመን)፦', 'ስለ ጾም በሰፊው ጽፏል። ጾምን የኃጢአት መድኃኒት ፣ የጸሎት መጀመሪያ ፣ የድንግልና ጠባቂ ፣ የቤተሰብ መሪ ፣ የትሕትና ምልክት በማለት ገልጾታል። ጾም ሥጋን ከመንፈስ ጋር እንደሚያስታርቅና ነፍስ ወደ ፈጣሪዋ እንድትመለስ እንደሚረዳ አስተምሯል።'),
  b('ቅዱስ ዮሐንስ አፈወርቅ (4ኛው ክፍለ ዘመን)፦', 'ጾም የሥጋን ምኞት ለመግዛት ፣ አዕምሮን ለማንጻትና ጸሎትን ለማበረታታት ያለውን ጥቅም በስፋት አስረድቷል። ጾም ከምጽዋትና ከጸሎት ጋር መሄድ እንዳለበት አጽንቷል።'),
  b('', 'የኦርቶዶክስ ቤተ ክርስቲያን የዘመናት ሁሉ ትውፊት ፣ በርካታ የጾም ወቅቶች (ዐብይ ጾም ፣ ጾመ ነቢያት ፣ ጾመ ፍልሰታ ፣ ጾመ ሐዋርያት ፣ የረቡዕና ዓርብ ጾሞች ወዘተ.) መኖራቸውንና እነዚህን በጥብቅ መጾም መንፈሳዊ ሕይወት ወሳኝ አካል መሆኑን ያሳያል። የጾም ሥርዓቶች (ከምን መከልከል) በቤተ ክርስቲያን ቀኖና የተያዙ ናቸው። ኦርቶዶክሳውያን ብዙ የምንጾመው መዳንን ለማግኘት ወይም እግዚአብሔርን ለማስደሰት ብለን በሥራ ለመበርታት አይደለም። መዳን በክርስቶስ ጸጋ እንደሆነ እናምናለን። ጾም ግን ይህንን ጸጋ ተቀብለን በድኅነት ሕይወት እንድንጸና ፣ ሥጋችንን እንድንገዛ ፣ ጸሎታችንን እንድናበረታ ፣ ከእግዚአብሔር ጋር ያለንን ህብረት እንድናጠናክርና የክርስቶስን ፈለግ እንድንከተል የሚረዳን መንፈሳዊ ተጋድሎ ፣ የጌታችን ትእዛዝና የሐዋርያት ልምምድ ነው። ጾም የጸጋው ተቃራኒ ሳይሆን የጸጋው ፍሬና ጸጋው የሚሠራበት መንገድ ነው። የመዳን ሂደት ወሳኝ አካል ነው።'),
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

export default function ProtestantAnswer19Screen({ navigation }) {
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