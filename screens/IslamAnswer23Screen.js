import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'ኢየሱስ ክርስቶስ የእግዚአብሔር ልጅ አይደለም?';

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
  p("ይህ ከእስልምና ወገን በተደጋጋሚ የሚነሣ ጥያቄ ሲሆን ፣ መሠረታዊው ችግር **የእግዚአብሔር ልጅ** የሚለውን አገላለጽ በሥጋዊና በሰውኛ መንገድ መተርጎም ነው። እኛ ክርስቲያኖች ጌታችን ኢየሱስ ክርስቶስን **የእግዚአብሔር ልጅ** ስንል ፣ በሰዎች መካከል እንዳለው ዓይነት ሥጋዊ ውልደት ወይም ባዮሎጂያዊ ግንኙነት ማለታችን ፍጹም አይደለም። ይህን ዓይነቱን አስተሳሰብ ክርስትናም አጥብቆ ይቃወመዋል። እግዚአብሔር መንፈስ ነው (ዮሐንስ 4 ÷24) ፤ ሚስት የለውም ፤ በሥጋዊ መንገድም አይወልድም ፣ አይወለድም። ይህንን የክርስትና አስተምህሮ ነው ብሎ ማሰብ ትልቅ ስህተትና አለማወቅ ነው። ታዲያ **የእግዚአብሔር ልጅ** ማለት ምን ማለት ነው?"),

  p("ይህ መለኮታዊ ስያሜ ጥልቅ ሥነ-መለኮታዊ እውነቶችን ያመለክታል፦"),

  b("ዘላለማዊ ግንኙነትና ምንጭ፦", "ወልድ ከአብ ጋር ከዘላለም በፊት ጀምሮ ያለውን ልዩ ፣ አንድና የማይነጣጠል መለኮታዊ ህልውናና ግንኙነት ያመለክታል። አብ ምንጊዜም አባት ነው ፣ ወልድም ምንጊዜም ወልድ ነው። ይህ በጊዜ ውስጥ የተጀመረ ሳይሆን ዘላለማዊ ነው። ቅዱስ አትናቴዎስ ዘእስክንድርያ እንዳስተማረው ይህ **Eternal Generation** (ዘላለማዊ ልደት/አባትነት) ነው ፤ ይህም ማለት ወልድ በባሕርይ ከአብ የወጣ/የተገኘ እንጂ የተፈጠረ አይደለም ማለት ነው።"),

  p("**ብሉይ ኪዳን፦**"),

  q("መዝሙረኛው ዳዊት በመንፈስ ቅዱስ ተቃኝቶ እግዚአብሔር ለመሲሑ የተናገረውን ሲጽፍ “እኔ ልጄ ነህ ÷ እኔ ዛሬ ወለድሁህ” (መዝሙር 2 ÷7) ይላል። ይህ “ዛሬ” ዘላለማዊነትን እንጂ ጊዜያዊ ጅማሬን አያመለክትም። እንዲሁም ጠቢቡ ሰሎሞን “ስሙስ ማን ነው? የልጁስ ስም ማን ነው? ታውቀው እንደ ሆንህ?” (ምሳሌ 30 ÷4) በማለት የአምላክንና የልጁን ምሥጢራዊ ህልውና ይጠይቃል።"),

  b("ተመሳሳይ ባሕርይ፦", "ልጅ ከአባቱ ጋር አንድ ዓይነት ባሕርይ (ለምሳሌ ሰው ልጅ ሰብዓዊ ባሕርይ) እንደሚኖረው ሁሉ ፣ ወልድም ከአብ ጋር በመለኮት ባሕርይ ፍጹም አንድ ነው። እርሱ የአብ ባሕርይ መገለጫ ነው።"),

  p("**ሐዲስ ኪዳን፦**"),

  q("“እርሱም [ወልድ] የክብሩ መንጸባረቅና የባሕርዩ ምሳሌ ሆኖ ÷ ሁሉን በስልጣኑ ቃል እየደገፈ ÷ ኃጢአታችንን በራሱ ካነጻ በኋላ በሰማያት በግርማው ቀኝ ተቀመጠ።” (ዕብራውያን 1 ÷3)። “እኔና አብ አንድ ነን።” (ዮሐንስ 10 ÷30)።"),

  b("ልዩ መገለጥና ሥልጣን፦", "እግዚአብሔር አብ ራሱን ፣ ፈቃዱንና የማዳን ሥራውን የገለጠውና የፈጸመው በአንድያ ልጁ በኢየሱስ ክርስቶስ በኩል ነው። አብን ማወቅ የሚቻለው በወልድ በኩል ነው።"),

  p("**ሐዲስ ኪዳን፦**"),

  q("“ሁሉ ከአባቴ ዘንድ ተሰጥቶኛል ፤ ከአብ በቀር ወልድን የሚያውቅ የለም ÷ ከወልድም በቀር ወልድም ሊገልጥለት ከሚፈቅድ በቀር አብን የሚያውቅ የለም።” (ማቴዎስ 11 ÷27)።\nኢየሱስ ራሱ “እግዚአብሔርን አብ ብሎ ለራሱ ስለ ተናገረ ÷ ራሱንም ከእግዚአብሔር ጋር አስተካክሎአልና ስለዚህ አይሁድ ሊገድሉት አብዝተው ይፈልጉት ነበር።” (ዮሐንስ 5 ÷18)። ይህ የሚያሳየው “የእግዚአብሔር ልጅ” ማለት ከአብ ጋር በመለኮት መተካከልን እንደሚያመለክት አይሁድም ተረድተውት እንደነበር ነው።"),

  b("የተወደደና አንድያ ልጅ፦", "ይህ ስያሜ ወልድ በአብ ዘንድ ያለውን ልዩ የፍቅርና የክብር ቦታ ያመለክታል።"),

  p("**ሐዲስ ኪዳን፦**"),

  q("በጌታችን ጥምቀት ጊዜ አብ ከሰማይ “በእርሱ ደስ የሚለኝ የምወደው ልጄ ይህ ነው” (ማቴዎስ 3 ÷17) አለ። እንዲሁም በተራራ ላይ “በእርሱ ደስ የሚለኝ የምወደው ልጄ ይህ ነው ፤ እርሱን ስሙት።” (ማቴዎስ 17 ÷5) በማለት መስክሯል። “በእርሱ የሚያምን ሁሉ የዘላለም ሕይወት እንዲኖረው እንጂ እንዳይጠፋ እግዚአብሔር አንድያ ልጁን እስኪሰጥ ድረስ ዓለሙን እንዲሁ ወዶአልና።” (ዮሐንስ 3 ÷16)።"),

  b("በመንፈስ ቅዱስ ግብር የተጸነሰ፦", "ጌታችን ከቅድስት ድንግል ማርያም የተወለደው በሰው ዘር ግንኙነት ሳይሆን በመንፈስ ቅዱስ ተአምራዊ ግብር ነው ፤ ይህም ልደቱ ተራ የሰው ልደት ሳይሆን መለኮታዊ መሆኑን ያሳያል። መልአኩ ገብርኤል ለድንግል ማርያም **“መንፈስ ቅዱስ በአንቺ ላይ ይመጣል ÷ የልዑልም ኃይል ይጸልልሻል ስለዚህ ደግሞ ከአንቺ የሚወለደው ቅዱስ የእግዚአብሔር ልጅ ይባላል።”** (ሉቃስ 1 ÷35) ብሏታል።"),

  p("ከቁርኣን አንጻር፦ ቁርኣን አላህ ልጅ አለው የሚለውን አስተሳሰብ በሥጋዊ መንገድ ተርጉሞት አጥብቆ ይቃወማል። ለምሳሌ፦"),

  q("“በላቸው ፡- «እርሱ አላህ አንድ ነው ፡ ፡» «አላህ (የሁሉ) መጠጊያ ነው ፡ ፡» «አልወለደም ፤ አልተወለደምም ፡ ፡» «ለእርሱም አንድም ብጤ የለውም ፡ ፡»” (ሱራ 112 (አል-ኢኽላስ) ÷ 1-4)።\n• “ለአላህ ልጅን መያዝ አይገባውም ፡ ፡ ጥራት ተገባው ፡ ፡” (ሱራ 19 (መርየም) ÷ 35)።"),

  p("እኛ ክርስቲያኖችም ከዚህ ጋር ሙሉ በሙሉ እንስማማለን! እግዚአብሔር አይወልድም ፣ አይወለድም ፤ ልጅንም በሥጋዊ መንገድ አይይዝም። ቁርኣን የሚቃወመው ክርስትና በፍጹም የማያስተምረውን ሥጋዊ የልጅነት አስተሳሰብ ነው። ችግሩ ያለው ቁርኣን የክርስትናን **የእግዚአብሔር ልጅ** አስተምህሮ በትክክለኛ ሥነ-መለኮታዊ ፍቺው አለመረዳቱ ወይም በተሳሳተ መንገድ መተርጎሙ ላይ ነው። በሌላ በኩል ፣ ቁርኣን ራሱ ለዒሳ (ለኢየሱስ) ከሌሎች ነቢያት የተለዩ ልዩ መጠሪያዎችን ይሰጠዋል፦"),

  q("“የመርየም ልጅ አልመሲሕ ዒሳ የአላህ መልከተኛ ፣ ወደ መርየም የጣላት «የኹን» ቃሉም ፣ ከእርሱ የኾነ መንፈስም ብቻ ነው ፡ ፡” (ሱራ 4 (አን-ኒሳእ) ÷ 171)።\n(“Innama al-Masihu 'Isa ibnu Maryama Rasulu Allahi wa Kalimatuhu alqaha ila Maryama wa Ruhun minhu...”)"),

  p("እነዚህ **ከሊመቱላህ** (የአላህ ቃል) እና **ሩሑን ሚንሁ** (ከእርሱ የሆነ መንፈስ) የሚሉት መጠሪያዎች ፣ ምንም እንኳን የእስልምና ትርጓሜ ከእኛ የክርስትና ሥነ-መለኮት ቢለያይም ፣ ዒሳ (ኢየሱስ) ፍጡር ብቻ ሳይሆን ልዩ መለኮታዊ ምንጭና ግንኙነት ያለው መሆኑን የሚያመለክቱ ጠንካራ ፍንጮች ናቸው ብለን እናምናለን። ‘ቃል’ እና ‘መንፈስ’ ከራሱ ከአላህ ጋር ያላቸው ጥልቅና ዘላለማዊ ግንኙነት ምንድን ነው? ይህ ጥያቄ በጥልቀት ሊታሰብበት ይገባል።"),

  p("**ማጠቃለያ፦** ስለዚህ ፣ **የእግዚአብሔር ልጅ** የሚለው የክርስትና አስተምህሮ ጥልቅ መንፈሳዊና መለኮታዊ እውነትን ፣ ማለትም የዘላለም ግንኙነትን ፣ የተመሳሳይ ባሕርይን ፣ የመለኮታዊ ሥልጣንንና መገለጥን የሚያመለክት እንጂ ፣ በፍጹም ሥጋዊ ልደትን የሚያሳይ አይደለም። ይህንን ልዩነት መረዳት በእስልምናና በክርስትና መካከል ያለውን በዚህ ነጥብ ላይ ያለ አለመግባባት ለማጥራት ይረዳል።"),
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

export default function IslamAnswer23Screen({ navigation }) {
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