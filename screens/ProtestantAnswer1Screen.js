import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'መዳን በእምነት ብቻ እያለ፣ ለምን ሥራን ትቀላቅላላችሁ?';

/* p = paragraph, q = scripture / quotation. Text between ** ** is emphasised. */
const p = (text) => ({ type: 'p', text });
const q = (text, source) => ({ type: 'q', text, source });

const CONTENT = [
  p('ቅድስት ኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን ስለ ድኅነት የምታስተምረው ትምህርት ሙሉ በሙሉ በቅዱሳት መጻሕፍት እውነት ላይ የተመሠረተ ነው። መዳናችን በኢየሱስ ክርስቶስ የማዳን ሥራ የተገኘና በእግዚአብሔር ጸጋ በኩል በነጻ የተሰጠን ስጦታ መሆኑን በጽኑ እናምናለን። መዳን በጸጋ በእምነት በኩል የሚገኝ የእግዚአብሔር ስጦታ መሆኑን አጥብቀን እናምናለን፤ ነገር ግን ይህ እምነት በሥራ የሚገለጥና የሚጸና **ሕያው እምነት** እንጂ፣ ከሥራ የተለየ **የሞተ እምነት** አይደለም። **መዳን በሥራ ጭምር ነው** የምንለው ሥራ የመዳን ምንጭ ወይም የጸጋው መግዣ ዋጋ ስለሆነ ሳይሆን፣ እግዚአብሔር ያዘዘን የድኅነት መንገድ ስለሆነና እውነተኛና የሚያድን እምነት ያለ መልካም ሥራ ሊኖር ስለማይችል ነው።'),
  p('ለዚህ እምነታችን መሠረቱ ሐዋርያው ቅዱስ ጳውሎስ የጻፈው ቃል ነው፦'),
  q('ጸጋው በእምነት አድኖአችኋልና፤ ይህንም ከአምላክ እንጂ ከእናንተ አይደለም፤ ማንም እንዳይመካ ከሥራም አይደለም።', 'ኤፌሶን 2፥8-9'),
  p('የትኛውም ሰብዓዊ ጥረት፣ የሕግጋት መጠበቅ ወይም በጎ ሥራ የእግዚአብሔርን ጸጋ በራሱ ሊያስገኝ አይችልም። ይሁን እንጂ፣ ይህ የመዳን ጸጋ የሚሠራው በእምነት ነው። መጽሐፍ ቅዱስ ስለሚያስተምረው እምነት ስናወራ ግን፣ በአእምሮ ማወቅ ወይም በቃል መናገር ብቻ አይደለም። አጋንንትም በእግዚአብሔር ያምናሉ፤ ይንቀጠቀጡማል (ያዕቆብ 2፥19)፤ ይህ እምነት ግን አያድንም። የሚያድነው እምነት ንቁ፣ ሕያውና ፍሬያማ የሆነ እምነት ነው። ሐዋርያው ያዕቆብ ይህን ሲያብራራ፦'),
  q('እንዲሁም እምነት ደግሞ ሥራ ከሌለው በብቻው ሙት ነው። ነገር ግን አንድ ሰው፦ አንተ እምነት አለህ እኔም ሥራ አለኝ፤ ሥራ የሌለበትን እምነትህን አሳየኝ እኔም በሥራ እምነቴን አሳይሃለሁ ይላል።', 'ያዕቆብ 2፥17-18'),
  p('ብሏል። ከዚህም አልፎ፣'),
  q('አያችሁ ሰው በሥራ እንዲጸድቅ እንጂ በእምነት ብቻ እንዳልሆነ?', 'ያዕቆብ 2፥24'),
  p('በማለት፣ እምነት ብቻውን ሳይሆን ከሥራ ጋር መሆን እንዳለበት አጽንቶ ያስቀምጣል።'),
  q('ሥጋ ያለ ነፍስ የሞተ እንደ ሆነ እንዲሁ ሥራ የሌለበት እምነት ደግሞ የሞተ ነው።', 'ያዕቆብ 2፥26'),
  p('የሚለው ቃሉም የማያሻማና ግልጽ ነው።'),
  p('ቅዱስ ጳውሎስ **ከሥራ አይደለም** ሲል የሚናገረው ስለ **ሙሴ ሕግ ሥራዎች** (ሥርዓተ ኦሪት፣ ለምሳሌ ግዝረት፣ የሰንበት ዓይነት አከባበር፣ የምግብ ሕግጋት) እንጂ፣ በእምነትና በጥምቀት የክርስቶስ የሆነ ሰው በመንፈስ ቅዱስ ረድኤት ስለሚያደርጋቸው **የጽድቅ ሥራዎች** እና **የበጎ አድራጎት ተግባራት** አይደለም። ቅዱስ ጳውሎስ በሮሜና በገላትያ መልእክቶቹ የአይሁድን በሕገ ኦሪት ሥራ በመመካት የራሳቸውን ጽድቅ የማቆም ዝንባሌን ሲያርም ነበር። በመሆኑም እምነትን ያነጻጽረው ከሕገ ኦሪት ሥራዎች ጋር እንጂ፣ ከእውነተኛ የክርስቲያናዊ ሕይወት ፍሬዎች ጋር አይደለም። ራሱ ቅዱስ ጳውሎስ በመልእክቱ ላይ እውነተኛ እምነት ምን መምሰል እንዳለበት ሲያብራራ፦'),
  q('በክርስቶስ ኢየሱስ ሆኖ በፍቅር የሚሠራ እምነት እንጂ መገረዝ ቢሆን ወይም አለመገረዝ አይጠቅምምና።', 'ገላትያ 5፥6'),
  p('በማለት፣ እውነተኛ እምነት በፍቅር በሆነ ተግባር እንደሚገለጥ አስተምሯል። በተጨማሪም፦'),
  q('እኛ ፍጥረቶቹ ነንና፤ በመልካም ሥራ እንመላለስ ዘንድ በክርስቶስ ኢየሱስ ተፈጠርን፤ እግዚአብሔር አስቀድሞ ያዘጋጀውም ይህን ነው።', 'ኤፌሶን 2፥10'),
  p('በማለት፣ በጸጋ የዳነው ለእኛ አስቀድሞ ለተዘጋጀው መልካም ሥራ እንደሆነ ይናገራል። ስለዚህ መልካም ሥራ **የዳነ ሰው ምልክት** ብቻ አይደለም፤ እግዚአብሔር በጸጋው በእኛ ውስጥ ሲሠራ እኛም በነጻ ፈቃዳችን ከጸጋው ጋር ተባብረን የምንሠራው፣ ለድኅነት የግድ የሚያስፈልግ የክርስቲያን ሕይወት መንገድ ነው። ቅድስት ቤተ ክርስቲያን'),
  q('ሃይማኖት ያለ ምግባር፣ ምግባርም ያለ ሃይማኖት አያድንም'),
  p('ብላ እንደምታስተምረው፣ ድኅነት የሚፈጸመው በሃይማኖትና በምግባር አንድነት ነው።'),
  p('ጌታችን ኢየሱስ ክርስቶስ ራሱ ለደቀ መዛሙርቱ በሰጠው ትምህርት፣ ድኅነት ከትእዛዛት አጠባበቅና ከመልካም ሥራ ጋር የተቆራኘ መሆኑን አጽንቶታል። **ወደ ሕይወት መግባት ብትወድ ትእዛዛትን ጠብቅ** (ማቴዎስ 19፥17) በማለት የዘላለም ሕይወት ምኞት ከተግባር ጋር የተያያዘ መሆኑን አስተምሯል። እንዲሁም በተራራው ስብከቱ ላይ፦'),
  q('በሰማያት ያለውን የአባቴን ፈቃድ የሚያደርግ እንጂ፦ ጌታ ሆይ፥ ጌታ ሆይ፥ የሚለኝ ሁሉ መንግሥተ ሰማያት የሚገባ አይደለም።', 'ማቴዎስ 7፥21'),
  p('በማለት በቃል ብቻ የሚገለጥ እምነት ለመንግሥተ ሰማያት እንደማያበቃ አስምሮበታል። ይህ ማለት **አባቴን ፈቃድ ማድረግ** የተባለው ሥራ እንጂ ሌላ አይደለም።'),
  p('መጽሐፍ ቅዱስ አማኞች በፍጻሜው የሚፈረድባቸውና ዋጋ የሚያገኙት **እንደ ሥራቸው** መሆኑን በተደጋጋሚ ያስተምራል።'),
  q('የሰው ልጅ በዚያን ጊዜ በክብሩ ይመጣል፤... የሰው ልጅ እያንዳንዱን እንደ ሥራው ይከፍለዋልና።', 'ማቴዎስ 16፥27'),
  q('እያንዳንዱን እንደ ሥራው ይከፍለዋል፤', 'ሮሜ 2፥6'),
  q('እያንዳንዱም በሥጋው ሳለ ያደረገውን፣ ጥሩም ቢሆን መጥፎ፣ ለመቀበል ሁላችን በክርስቶስ የፍርድ ወንበር ፊት ልንገለጥ ይገባናልና።', '2ኛ ቆሮንቶስ 5፥10'),
  q('...ሙታንም ታላላቆችና ትናናሾች በዙፋኑ ፊት ቆመው አየሁ፤ መጻሕፍትም ተከፈቱ፤ ሌላ መጽሐፍም ተከፈተ እርሱም የሕይወት መጽሐፍ ነው፤ ሙታንም በመጻሕፍት ተጽፎ እንደ ነበረው እንደ ሥራቸው ተፈረደባቸው። ባሕርም በእርሷ ያሉትን ሙታን ሰጠች፥ ሞትና ሲኦልም በእነርሱ ዘንድ ያሉትን ሙታን ሰጡ፤ እያንዳንዱም እንደ ሥራው ተፈረደበት።', 'ራዕይ 20፥12-13'),
  p('እነዚህ ሁሉ ጥቅሶች እንደሚያመለክቱት የመጨረሻው ድኅነትና የዘላለም ሕይወት ከሥራ ጋር የተያያዘ ነው። ሥራ በራሱ የእግዚአብሔርን ጸጋ የምንገዛበት ዋጋ ባይሆንም፣ በፍርድ ቀን የምንጠየቅበትና ከሃይማኖት ጋር ሆኖ ለዘላለም ሕይወት የሚያበቃን የድኅነት መንገድ ነው።'),
  p('ቅዱስ ጴጥሮስም በመልእክቱ ላይ፦ **ለሰው ፊት ሳያደላ በእያንዳንዱ ላይ እንደ ሥራው የሚፈርደውን አባት ብላችሁ ብትጠሩ በእንግድነታችሁ ዘመን በፍርሃት ኑሩ** (1ኛ ጴጥሮስ 1፥17) በማለት፣ ፍርዱ **እንደ ሥራ** መሆኑንና ይህም ክርስቲያናዊ ሕይወትን በፍርሃትና በቅድስና (በሥራ) መምራት እንደሚገባ ያስረዳል። በተጨማሪም ጌታ በራእይ ዮሐንስ ላይ፦'),
  q('እነሆ፥ በቶሎ እመጣለሁ፥ ለእያንዳንዱም እንደ ሥራው መጠን እከፍል ዘንድ ዋጋዬ ከእኔ ጋር አለ።', 'ራዕይ 22፥12'),
  p('ሲል መናገሩ እምነት ብቻውን ዋጋ እንደማያስገኝ ትልቅ ማስረጃ ነው።'),
  p('ኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን የምታስተምረው ድኅነት የጸጋ ነው፤ የሚገኘውም በክርስቶስ በማመን ነው። ነገር ግን ይህ እምነት በፍቅር የሚሠራ፣ በሥራ የሚገለጥና የሚጸና ሕያው እምነት እንጂ፣ በቃል ብቻ የሚቀር የሞተ እምነት አይደለም። መልካም ሥራ የጸጋው መግዣ ዋጋ ባይሆንም፣ የእግዚአብሔር ጸጋ በእኛ የሚሠራበት መንገድና ያለ እርሱ ድኅነት የማይፈጸምበት የድኅነት ሂደት ወሳኝ ክፍል ነው። እምነት ያለ ሥራ ዘር ብቻ ነው፤ ሥራ ደግሞ የእምነት አዝመራ ነው። ያለ ዘር አዝመራ እንደሌለ ሁሉ፣ ያለ አዝመራም ዘር ብቻውን አይጠቅምም።'),
];

/* Splits on ** so that every odd piece is emphasised */
function Rich({ text }) {
  return (
    <Text style={s.body}>
      {text.split('**').map((part, i) => (
        <Text key={i} style={i % 2 ? s.strong : undefined}>
          {part}
        </Text>
      ))}
    </Text>
  );
}

export default function ProtestantAnswer1Screen({ navigation }) {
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

        {CONTENT.map((block, i) =>
          block.type === 'p' ? (
            <Rich key={i} text={block.text} />
          ) : (
            <View key={i} style={s.quote}>
              <Text style={s.quoteText}>{block.text}</Text>
              {block.source && <Text style={s.source}>({block.source})</Text>}
            </View>
          )
        )}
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