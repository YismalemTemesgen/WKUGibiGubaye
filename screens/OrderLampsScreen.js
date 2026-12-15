import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { themedCreate } from '../ThemeContext';

const COLORS = {
  bg: '#F7F9FA',
  teal: '#0F7B72',
  tealDark: '#0B6F78',
  text: '#1B2430',
  line: '#D9DEE2',
};

/* ---------------------------------------------------------------
   Content
   - Use [[text]] to highlight a term (teal, bold, dotted underline)
   - type: 'h2' = section heading, 'p' = paragraph
---------------------------------------------------------------- */
const TITLE = 'ብርሃን (ጧፍና ሻማ) በቅድስት ቤተክርስቲያን';

const CONTENT = [
  { type: 'h2', text: 'የብርሃን ሥነ-መለኮታዊ ምሳሌነት' },
  {
    type: 'p',
    text:
      'ጧፍና ሻማ በቤተክርስቲያን ውስጥ መብራታቸው ከሁሉ አስቀድሞ የፈጣሪ ፥ ያልተፈጠረውን የባሕርይ ብርሃኑን ምሳሌ ነው። [[እግዚአብሔር ብርሃን ነው]] (1 ዮሐ 1:5) ተብሎ እንደተነገረ ፤ ብርሃኑ የእግዚአብሔርን መለኮታዊ ምልአትና የማይመረመር ክብሩን ያመለክታል። በዚህ የብርሃን ምሳሌነት አማካኝነት ምዕመናን ከፈጣሪያቸው ጋር ባለው ዘላለማዊ ህብረት ላይ እንዲያተኩሩ ይረዳቸዋል።',
  },
  {
    type: 'p',
    text:
      'የሚነደው መብራትም የዓለም ብርሃን የሆነውን መድኃኒታችን ኢየሱስ ክርስቶስን ይወክላል (ዮሐ 8:12)። እርሱ የድኅነትን መንገድ የሚያበራ ፣ የኃጢአትንና የድንቁርናን መንፈሳዊ ጨለማ የሚያስወግድ ፋና ነው። በተጨማሪም ፣ መብራቱ ከእኛ ጋር በአምልኮተ እግዚአብሔር የሚተባበሩትን ብርሃናውያንን ፥ ቅዱሳን መላእክትን መገኘት በግልጽ ያሳያል።',
  },
  {
    type: 'p',
    text:
      'የጧፉ መቅለጥ ደግሞ የቅዱሳን ሰማዕታትን የመሥዋዕትነት ምስክርነት የሚያሳይ ጥልቅ ምሳሌ ነው። ልክ ሻማው በእሳቱ እየተበላ ሲያበራ እንደሚኖረው ፣ ሰማዕታቱም ስለ [[ሃይማኖታቸው]] ክብር ሲሉ ፥ ሕይወታቸውን እስከ መስጠት ደርሰው [[የወንጌልን]] ብርሃን ለዓለም ሁሉ ለማብራት ታገሉ። የነርሱ መሰዋዕትነት [[የሕይወት ብርሃን]] እንዲሆን ምሳሌ ነው (ዮሐ 5:35)።',
  },
  {
    type: 'p',
    text:
      'አካላዊ ብርሃንን ማብራት በምእመኑ ልብ ውስጥ መንፈሳዊ ብርሃን እንዲበራ የሚደረግ ልመናና ጸሎትም ነው። አማኙ ነፍሱ [[መልካም ሥራን]] ብርሃን የምታበራ [[መቅረዝ]] እንድትሆን ፤ [[መንፈስ ቅዱስ]] በውስጡ ያለውን መንፈሳዊ መብራት እንዲቀሰቅስበት በእምነት የሚደረግ ምሥጢራዊ ተስፋ ነው (ማቴ 5:16)።',
  },

  { type: 'h2', text: 'በአምልኮተ እግዚአብሔር ውስጥ ያለው ወሳኝ ሚና' },
  {
    type: 'p',
    text:
      'የብርሃን መኖር በቅድስት ቤተክርስቲያን ውስጥ በሚሰጡት በሁሉም ዋና ዋና አገልግሎቶች ፥ ማለትም በቅዳሴ ፣ በሰዓታት እና በማኅሌት ጊዜ ሁሉ ወሳኝና መሠረታዊ ነው። ይህም አምልኮ ሁሉ በጨለማ ሳይሆን በእግዚአብሔር ጸጋ [[መንፈሳዊ ብርሃን]] ሥር መከናወን እንዳለበት የሚያረጋግጥ የአባቶች ሥርዓት ነው (ሉቃ 12:35)።',
  },
  {
    type: 'p',
    text:
      'መብራቶች በታቦተ ሕጉ ፊት ፣ በቅዱሳት ሥዕላት እና በቅዱስ መሠዊያው ፊት በታላቅ ክብር ይቀመጣሉ። ይህም ቅድስናውን የከበበውን [[የቅዱሳን]] ክብር እና የቤተ መቅደሱን የማይነገርለት ታላቅነት ለማመልከት ነው። ብርሃኑ ከዓለማዊው ወደ ቅዱሱ ሥፍራ የሚደረገውን የሽግግር ድንበር የሚለይ አካላዊ ምልክት ሆኖ ያገለግላል።',
  },
  {
    type: 'p',
    text:
      '[[ቅዱሳት መጻሕፍት]] በሚነበቡበት ጊዜ ፥ የጧፉ ወይም የሻማው ብርሃን የመለኮታዊውን ቃል ምንጭነትና ብርሃን የመስጠት ኃይልን ያጎላል። ይህ ደግሞ ብርሃን በዕንቅብ ሥር እንደማይቀመጥ ፥ የእግዚአብሔር ቃል [[ምሥጢር]] በማያሻማ ሁኔታ መገለጽ እንዳለበት የሚያስተምር ነው (ማቴ 5:15)።',
  },
  {
    type: 'p',
    text:
      'ሐዋርያት በሰገነት ላይ እንዳበሩት ብዙ መብራቶች በቤተክርስቲያናችን አገልግሎት መጠቀሙ ፣ ቤተክርስቲያንን [[ሙሽራው]] ለሆነው ክርስቶስ [[ዳግም ምጽአት]] በንቃትና በንጽሕና ተዘጋጅታ የመጠበቅ ምሳሌነትን ያሳያል (ሐዋ 20:8 ፣ ማቴ 25:1)። ብርሃኑ መንቃትና ዝግጁ መሆንን የሚያረጋግጥ ምልክት ነው።',
  },

  { type: 'h2', text: 'መጽሐፍ ቅዱሳዊና ሐዋርያዊ መሠረት' },
  {
    type: 'p',
    text:
      'የዘወትር ብርሃን የማብራት ልማድ የተመሠረተው በብሉይ ኪዳን ሥርዓት ላይ ነው። [[ልዑል እግዚአብሔር]] በ [[ደብተራ ኦሪት]] ውስጥ ፥ ከጥሩ ወርቅ የተሠራው መቅረዝ ያለማቋረጥ እንዲበራ አዟል (ዘጸ 25:31 ፣ 2 ዜና 4:20)። ይህ የማያቋርጥ መብራት ደግሞ የእግዚአብሔርን የዘላለም ቃል ኪዳንና ከሕዝቡ ጋር ያለውን የማያቋርጥ መገኘት ያመለክታል።',
  },
  {
    type: 'p',
    text:
      'ጌታችንና መድኃኒታችን ኢየሱስ ክርስቶስ ራሱ ፥ ብርሃን በ[[መቅረዝ]] ላይ መቀመጥ እንዳለበት በማረጋገጥ ልምምዱን አጽንቶታል (ማቴ 5:15)። ከዚህም በላይ ፥ [[አሥሩ ቆነጃጅት]] ምሳሌ (ማቴ 25:1) እና [[ወገባችሁ የታጠቀ መብራታችሁም የበራ ይሁን]] የሚለው ትእዛዝ (ሉቃ 12:35) ፥ ብርሃንን በአዲሱ ኪዳን ዘመን ለንቃት ፣ ለሃይማኖት እና ለተጠባባቂነት ሕይወት እንደ ዋና ምልክት ያረጋግጣሉ።',
  },
  {
    type: 'p',
    text:
      'ለቅዱስ ዮሐንስ ወንጌላዊ የተሰጠው የራእይ ቃልም [[መቅረዝ]] የቤተክርስቲያን ራሷ መሠረታዊ ምሳሌ መሆኑን ያጠናክራል። በዚህም ሰባቱ መቅረዞች [[ሰባቱን አብያተ ክርስቲያናት]] እንደሚወክሉ ተገልጿል (ራእይ 1:20)። ዛሬ በቤተክርስቲያናችን የምናበራው አካላዊ ብርሃን ከዚህ ሰማያዊ እውነታ እና ካልተቋረጠው [[ሐዋርያዊ ትውፊት]] ጋር በቀጥታ ያገናኘናል።',
  },
  {
    type: 'p',
    text:
      'ቅዱሳን አባቶቻችን ከሐዋርያት የተቀበሉትን ይህንን ትውፊት በመጠቀም ፣ [[ሰይጣን ራሱ የብርሃንን መልአክ እንዲመስል ራሱን ይለውጣልና]] (2 ቆሮ 11:14) በሚለው መሠረት ፣ የተቃዋሚውን አሳሳች [[ጨለማ]] ለመከላከል ሁልጊዜ [[ንጹሕ]] እና የተቀደሰ ብርሃንን ተጠቅመዋል። ስለዚህ ፣ ሻማው (ጧፉ) እንደ ጠባቂ እና የእውነተኛ [[መለኮታዊ ብርሃን]] ምልክት ሆኖ ያገለግላል።',
  },
];

/* ---------------------------------------------------------------
   Renders a string with [[highlighted]] terms
---------------------------------------------------------------- */
function RichText({ text, style }) {
  const parts = text.split(/(\[\[.*?\]\])/g).filter((p) => p !== '');
  return (
    <Text style={style}>
      {parts.map((part, i) => {
        if (part.startsWith('[[') && part.endsWith(']]')) {
          return (
            <Text key={i} style={styles.term}>
              {part.slice(2, -2)}
            </Text>
          );
        }
        return <Text key={i}>{part}</Text>;
      })}
    </Text>
  );
}

export default function OrderLampsScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.title}>{TITLE}</Text>
        <View style={styles.divider} />

        {CONTENT.map((block, i) =>
          block.type === 'h2' ? (
            <View key={i} style={styles.h2Wrap}>
              <Text style={styles.h2}>{block.text}</Text>
            </View>
          ) : (
            <RichText key={i} text={block.text} style={styles.paragraph} />
          )
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = themedCreate({
  container: { flex: 1, backgroundColor: COLORS.bg },
  content: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 48 },

  title: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.teal,
    textAlign: 'center',
    lineHeight: 46,
    letterSpacing: 1,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.line,
    marginTop: 18,
    marginBottom: 28,
  },

  h2Wrap: {
    borderLeftWidth: 5,
    borderLeftColor: COLORS.teal,
    paddingLeft: 16,
    marginTop: 26,
    marginBottom: 14,
  },
  h2: {
    fontSize: 21,
    fontWeight: '800',
    color: COLORS.text,
    lineHeight: 44,
  },

  paragraph: {
    fontSize: 17.5,
    lineHeight: 40,
    color: COLORS.text,
    textAlign: 'justify',
    marginBottom: 22,
  },
  term: {
    color: COLORS.tealDark,
    fontWeight: '800',
    textDecorationLine: 'underline',
    textDecorationStyle: 'dotted',
    textDecorationColor: COLORS.tealDark,
  },
});