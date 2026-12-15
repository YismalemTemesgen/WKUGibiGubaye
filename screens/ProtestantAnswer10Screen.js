import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'ቁርባን ምሳሌያዊ መታሰቢያ እንጂ፣ እንዴት እውነተኛ ሥጋና ደም ይሆናል?';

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
  p('ቅድስት ኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን ፣ ቅዱስ ቁርባን (የጌታ ሥጋና ደም) የጌታችን የኢየሱስ ክርስቶስ እውነተኛ ሥጋና ክቡር ደም መሆኑን ያለምንም ጥርጥር ታምናለች ፣ ታስተምራለች። ዳቦውና ወይኑ በጸሎትና በመንፈስ ቅዱስ ኃይል ወደ እርሱ እውነተኛ ሥጋና ደም ይለወጣሉ። ቅዱስ ቁርባን ምሳሌ ብቻ አይደለም ፤ እርሱ ከክርስቶስ ጋር የምንዋሐድበት ፣ የኃጢአት ሥርየት የምናገኝበትና የዘላለም ሕይወትን የምንቀምስበት ታላቅና ሕይወት ሰጪ ምሥጢር ነው።'),
  p('ማብራሪያ አንዳንዶች በቅዱስ ቁርባን ውስጥ ያለው ዳቦና ወይን የክርስቶስን ሥጋና ደም የሚያስታውሱ ምሳሌዎች ብቻ እንደሆኑ ያስተምራሉ። ይህ ትምህርት ግን የመጽሐፍ ቅዱስን ግልጽ ቃላት ፣ የቅዱሳን አባቶችን የማያቋርጥ ትምህርትና የጥንቷን ቤተ ክርስቲያን ልምምድ የሳተ ነው። ቅዱሳት መጻሕፍት ቅዱስ ቁርባንን እንደ እውነተኛ ሥጋና ደም ያቀርቡታል።'),

  h('ቅዱሳት መጻሕፍት ስለ ቅዱስ ቁርባን እውነተኛነት የሚያስተምሩት፦'),

  n('1. በዮሐንስ ወንጌል ምዕራፍ 6 የጌታችን ትምህርት፦', 'ይህ ምዕራፍ ስለ ቅዱስ ቁርባን ያለንን እምነት የሚያጸና ወሳኝ ክፍል ነው። ጌታችን ኢየሱስ ክርስቶስ ራሱን **የሕይወት እንጀራ** ብሎ ከጠራ በኋላ ፣ ይህ እንጀራ የራሱ ሥጋ እንደሆነ በብርቱ ተናግሯል፦'),
  q('እውነት እውነት እላችኋለሁ ፥ ከሰማይ የወረደ ሕያው እንጀራ እኔ ነኝ ፤ ይህን እንጀራ የበላ ሁሉ ለዘላለም ይኖራል ፤ እኔም ስለ ዓለም ሕይወት የምሰጠው እንጀራ ሥጋዬ ነው።', 'ዮሐንስ 6 ፥51'),
  p('ከዚህም አልፎ ፣ የዘላለም ሕይወት ለማግኘት ሥጋውን መብላትና ደሙንም መጠጣት የግድ መሆኑን ደጋግሞ አጽንቶ ተናግሯል፦'),
  q('እውነት እውነት እላችኋለሁ ፥ የሰውን ልጅ ሥጋ ካልበላችሁ ደሙንም ካልጠጣችሁ በእናንተ ሕይወት የላችሁም። ሥጋዬን የሚበላ ደሜንም የሚጠጣ የዘላለም ሕይወት አለው ፥ እኔም በመጨረሻው ቀን አስነሣዋለሁ። ሥጋዬ እውነተኛ መብል ደሜም እውነተኛ መጠጥ ነውና። ሥጋዬንም የሚበላ ደሜንም የሚጠጣ በእኔ ይኖራል እኔም በእርሱ እኖራለሁ።', 'ዮሐንስ 6 ፥53-56'),
  p('ጌታችን **ይህ ሥጋዬን ያመለክታል** ወይም **ምሳሌዬ ነው** የሚል ፍንጭ እንኳን አልሰጠም። **እውነተኛ መብል እውነተኛ መጠጥ ነው** ብሏል። ይህንን ሰምተው አንዳንድ ደቀ መዛሙርቱ ይህ ቃል ጭንቅ ሆኖባቸው ትተውት ሲሄዱ ፣ ጌታችን **ምሳሌ ነበር ማለቱ** በማለት ስህተታቸውን አላረመም ፤ ይልቁንም **እናንተስ መሄድ ትወዳላችሁን?** ብሎ ዐሥራ ሁለቱን ጠየቀ (ዮሐንስ 6 ፥66-67)።'),
  p('ምንም እንኳ በኋላ **መንፈስ ሕይወትን ይሰጣል ሥጋ ምንም አይጠቅምም** (ዮሐንስ 6 ፥63) ቢልም ፣ ይህም የሚያመለክተው ሥጋ በራሱ ያለ መንፈስ ቅዱስ ሕይወትን መስጠት እንደማይችል እንጂ ፣ እርሱ የሚሰጠው ሥጋና ደም እውነት እንዳልሆነ አይደለም። እርሱ የሚሰጠው ሥጋ በመንፈስ ሕይወት የተሞላና ሕይወት የሚሰጥ ነው።'),

  n('2. በመጨረሻው እራት የተናገራቸው የማቋቋሚያ ቃላት፦', 'ጌታችን ምሥጢረ ቁርባንን የመሠረተበት ዕለት ስለ እንጀራውና ወይኑ ሲናገር፦'),
  q('እንጀራውንም ይዞ ባረከ ቈርሶም ለደቀ መዛሙርቱ ሰጠና፦ ውሰዱ ብሉ ይህ ሥጋዬ ነው አለ። ጽዋውንም ይዞ አመስግኖም ሰጣቸውና፦ ሁላችሁ ከእርሱ ጠጡ ፤ ስለ ብዙዎች ለኃጢአት ይቅርታ የሚፈሰስ የቃል ኪዳን ደሜ ይህ ነውና።', 'ማቴዎስ 26 ፥26-28'),
  p('ይህንን ቃል ማርቆስ (14 ፥22-24) ፣ ሉቃስ (22 ፥19-20) እና ቅዱስ ጳውሎስ (1ኛ ቆሮንቶስ 11 ፥23-25) በተመሳሳይ መንገድ ዘግበውታል። **ይህ ሥጋዬ ነው ፣ ይህ ደሜ ነው** የሚለው ቃል ቀጥተኛና የማያሻማ ነው። **ይመስላል** ወይም **ያመለክታል** አላለም። የፋሲካ በዓል ራሱ የበጉ ሥጋ በእውነት የሚበላበት ነበርና ፣ ጌታ የፋሲካውን በግ የሆነው ራሱ የሕይወት መብልና መጠጥ የሚሆነውን ሥጋና ደሙን ለእኛ እንደሚሰጥ ሲናገር የቃሉን ትርጉም መቀየር አስፈላጊ አልነበረም።'),

  n('3. በክርስቶስ ሥጋና ደም መካፈል (ኅብረት)፦', 'ቅዱስ ጳውሎስ ስለ ቅዱስ ቁርባን ሲጽፍ፦'),
  q('የበረከት ጽዋ የምንባርከው የክርስቶስ ደም ኅብረት አይደለምን? የምንቈርሰው እንጀራ የክርስቶስ ሥጋ ኅብረት አይደለምን?', '1ኛ ቆሮንቶስ 10 ፥16'),
  p('ይላል። **ኅብረት** ማለት መተባበር ፣ መካፈል ፣ የአንድ ነገር ተካፋይ መሆን ማለት ነው። ዳቦውና ወይኑ የክርስቶስን ሥጋና ደም የሚያመለክቱ ቢሆኑ ኖሮ **ምሳሌያቸው** ይል ነበር ፤ ሐዋርያው ግን **ኅብረት** ብሏል። ይህም የምንካፈለው እውነተኛ ሥጋና ደም መሆኑን ያረጋግጣል።'),

  n('4. የማይገባ ሆኖ መቀበል ስለሚያስከትለው ፍርድ፦', 'ቅዱስ ጳውሎስ ብቁ ባልሆነ መንገድ ስለሚቈርቡ ሰዎች ሲያስጠነቅቅ፦'),
  q('ስለዚህ ይህን እንጀራ የበላ ወይም የጌታን ጽዋ የጠጣ የማይገባ ሆኖ የጌታን ሥጋና ደም በድሏል። ነገር ግን ሰው ራሱን ይፈትን ከዚያም ከእንጀራው ይብላ ከጽዋውም ይጠጣ ፤ ሳይለይ የጌታን ሥጋ ይበላልና ይጠጣል በራሱም ላይ ፍርድ ይበላል ይጠጣልም።', '1ኛ ቆሮንቶስ 11 ፥27-29'),
  p('አንድ ሰው ምሳሌን አቃሎ በመመልከቱ ይህን ያህል ከባድ ፍርድ እንደማይገጥመው ግልጽ ነው። **የጌታን ሥጋና ደም በድሏል** እና **የጌታን ሥጋ ሳይለይ** (ማለትም እውነተኛ ሥጋ መሆኑን ሳያውቅ) ማለቱ ፣ የሚቀበለው ነገር እውነተኛ የክርስቶስ ሥጋና ደም መሆኑን በደንብ ያሳያል።'),

  h('የቅዱሳን አባቶች የማያሻማ ትምህርት፦'),
  p('የቤተ ክርስቲያን አባቶች ከሐዋርያት ዘመን ጀምሮ የቅዱስ ቁርባንን እውነተኛነት በአንድ ልብ አስተምረዋል።'),

  b('ቅዱስ ኢግናጥዮስ ዘአንጾኪያ (በሐዋርያት ዘመን የኖረ)፦', 'ዶሴቲስቶች (የክርስቶስ ሥጋ እውነት አይደለም የሚሉ መናፍቃን) ቁርባንን እንደማይቀበሉ ሲገልጽ፦'),
  q('ከኢየሱስ ክርስቶስ ሥጋ መለየት ባለመቻላቸው (በቅዱስ ቁርባን ባለመካፈላቸው) ይገለጣሉ... ይህም ሥጋዌን ስለሚክዱ ነው። ይህ መብል (ቁርባን) የመድኃኒታችን የኢየሱስ ክርስቶስ ሥጋ እንደሆነ ፣ ስለ ኃጢአታችን የሞተ ፣ አብም በቸርነቱ ያስነሳው መሆኑን አይቀበሉምና።', ''),
  p('ብሎ የቁርባንን እውነተኛነት ከሥጋዌ እውነት ጋር አያይዞ አስተምሯል።'),

  b('ቅዱስ ዩስጢኖስ ሰማዕት (2ኛው ክፍለ ዘመን)፦', 'ስለ ቅዱስ ቁርባን ሲገልጽ፦'),
  q('...ይህ መብል የኢየሱስ ሥጋና ደም እንደሆነ ተምረናል...', ''),
  p('በማለት በግልጽ ጽፏል።'),

  b('ቅዱስ ኢሬኔዎስ ዘሊዮን (2ኛው ክፍለ ዘመን)፦', 'ስለ ቁርባን ሲናገር፦'),
  q('...የጌታን ጽዋና ከፍጥረት ውስጥ ያለውን እንጀራ ተቀብሎ የራሱ ሥጋና ደም እንደሆነ አረጋገጠ።', ''),
  p('በማለት አስተምሯል ፤ ይህም ዳቦውና ወይኑ ወደ ሥጋና ደም እንደሚለወጡ ያሳያል።'),

  b('ቅዱስ ቄርሎስ ዘኢየሩሳሌም (4ኛው ክፍለ ዘመን)፦', 'ለጥምቀት ተጠባቂዎች በሰጠው ትምህርት ምሥጢረ ቁርባንን ሲያብራራ፦'),
  q('...በእንጀራ መልክ የምትቀበለው የክርስቶስን ሥጋ ነው ፤ በጽዋ የምትቀበለው ደሙን ነው... ዳቦና ወይን እንደሆኑ አትይ ፤ ጌታ በግልጽ ይህ ሥጋዬ ነው ብሎአልና ፣ ቃሉ እንዳለፈው ሁሉ እውነት ነው። እርሱ ራሱ ይህ ደሜ ነው ብሎአልና ፣ እውነትም ደሙ ነው።', ''),
  p('በማለት አጽንቶ አስተምሯል። ዳቦውን ወደ ሥጋ ፣ ወይኑንም ወደ ደም የመለወጥ ሥልጣን የፈጣሪ ብቻ እንደሆነና እርሱ በቃሉና በመንፈስ ቅዱስ ኃይል ይህንን እንደሚፈጽም አስረድቷል።'),

  b('ቅዱስ ዮሐንስ አፈወርቅ (4ኛው ክፍለ ዘመን)፦', 'በቅዳሴ ጊዜ የሚሆነውን ሲገልጽ፦'),
  q('ካህኑ እጆቹን ወደ ሰማይ ሲዘረጋ ፣ የእግዚአብሔር መንፈስ ይወርዳል ፣ በፊቱ የተቀመጠውንም ይነካዋል ፣ ዳቦውንና ወይኑንም ወደ ጌታ ሥጋና ደም ይቀድሰዋል።', ''),
  p('በማለት ተናግሯል። ቁርባን በምንቀበልበት ጊዜ ከክርስቶስ ሥጋና ደም ጋር በእውነት እንደምንዋሐድ በብርቱ አስምሮበታል።'),

  b('ቅዱስ ቄርሎስ ዘእስከንድርያ (5ኛው ክፍለ ዘመን)፦', 'ስለ ቁርባን ሲጽፍ፦'),
  q('ሥጋው የሕይወት ባሕርይ አለውና ሕይወት ሰጪ ነው... የመድኃኒታችን ሥጋ ሕይወት ሰጪ ነው ፤ ወደ እርሱ የሚመጡትንም ሕያው ያደርጋል... የክርስቶስ ሥጋ ብንበላ ፣ ወደ እርሱ እንዋሐዳለን ፣ እኛም በውስጣችን እንኖርበታለን።', ''),
  p('ብሎ የቁርባንን እውነተኛነትና የሕይወት ሰጪነት ገልጿል።'),

  h('ቅዱስ ትውፊትና የአምልኮ ሥርዓት፦'),
  p('የኦርቶዶክስ ቤተ ክርስቲያን የዘመናት ሁሉ የአምልኮ ሥርዓት (ቅዳሴ) የዚህ እምነት ሕያው ምስክር ነው። በቅዳሴ ጊዜ የሚጸለየው የኤጲክሌሲስ ጸሎት (የመንፈስ ቅዱስ ጥሪ) ፣ ካህኑ ዳቦውንና ወይኑን ለውጦ የክርስቶስ ሥጋና ደም እንዲያደርገው እግዚአብሔርን የሚለምንበት ነው። ይህ ጸሎት ራሱ ቤተ ክርስቲያን በምሥጢሩ እውነተኛነት ላይ ያላትን እምነት ያሳያል። ጥንታዊ የቅዳሴ ቀኖናዎች (ለምሳሌ የቅዱስ ባስልዮስ ፣ የቅዱስ ቄርሎስ ቅዳሴ) ሁሉም የቁርባንን እውነተኛ ለውጥ በግልጽ ያስተምራሉ። የቅዱስ ቁርባንን ወደ ምሳሌነት ዝቅ ማድረግ የመዳን ነገረ መለኮታችንን ያሳንሰዋል። ኦርቶዶክሳዊት ቤተ ክርስቲያን መዳንን ከክርስቶስ ጋር መዋሐድ ፣ የባሕርዩ ተካፋይ መሆንና ወደ እርሱ መምሰል (ቴኦሲስ) አድርጋ ስለምትመለከት ፣ ቅዱስ ቁርባን ከክርስቶስ ሕይወት ሰጪ ሥጋና ደም ጋር የምንዋሐድበት ዋና መንገድ በመሆኑ ለመዳን ወሳኝ ነው።'),
  p('የመጽሐፍ ቅዱስ ግልጽ ቃላት በተለይም በዮሐንስ 6 ላይ የተሰጠው የጌታ ትምህርትና በመጨረሻው እራት የተናገራቸው ቃላት ፣ የሐዋርያው ጳውሎስ ማብራሪያና ማስጠንቀቂያ ፣ የቅዱሳን አባቶች የማያሻማና የማያቋርጥ ትምህርት ፣ እንዲሁም የቤተ ክርስቲያን የሁለት ሺሕ ዘመን የአምልኮ ሥርዓትና ትውፊት የሚያረጋግጠው ቅዱስ ቁርባን የክርስቶስ እውነተኛ ሥጋና ደም መሆኑን ነው። እርሱ የምሳሌነት ነገር ሳይሆን ፣ የዘላለም ሕይወት መገኛ ፣ ከክርስቶስ ጋር የምንዋሐድበትና ለመዳን ወሳኝ የሆነ ታላቅ ምሥጢር ነው።'),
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

export default function ProtestantAnswer10Screen({ navigation }) {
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