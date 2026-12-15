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
const TITLE = 'የጽዋ ማኅበር ፡ የፍቅርና የአንድነት ሥርዓተ እምነት';

const CONTENT = [
  { type: 'h2', text: 'የጽዋ ማኅበር ፡ የሃይማኖታዊ ትውፊት መሠረት' },
  {
    type: 'p',
    text:
      'የጽዋ ማኅበር በእግዚአብሔር ቤተሰብ ውስጥ የተመሠረተ ጥንታዊ የሥራዓት እምነት መንገድ ሲሆን ፣ ከሐዋርያት ዘመን ጀምሮ በተዋሕዶ ልጆች ዘንድ ሳይቋረጥ ተጠብቆ የኖረ ትውፊት ነው። ይህ አሠራር በመሠረቱ የኢየሩሳሌምን የመጀመሪያዋን ቤተ ክርስቲያን የአኗኗር ዘይቤ የሚያንፀባርቅ ሲሆን ፣ ምእመናን ያላቸውን ሁሉ አንድነት በማድረግ ይካፈሉ እንደነበር የሐዋርያት ሥራ መጽሐፍ በግልጽ ይመሰክራል። በአንድነት የመብላትና የመጠጣት ፣ የመሬትና የጥሪት ክፍፍልን የማድረግ ልምምድ (ሐዋ 2:44) በዘመናት ውስጥ ወደ ማኅበር ሕይወት ተሸጋግሮ የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ልጆች መንፈሳዊና ማኅበራዊ ግዴታ ሆነ።',
  },
  {
    type: 'p',
    text:
      'ይህ ከትውልድ ወደ ትውልድ የተላለፈው ሥራዓት ፣ ክርስቲያኖች እርስ በእርሳቸው በየተራ ምግቡንና መጠጡን እንዲያዘጋጁ ያስገድዳል። ይህም የዕለታዊ ሕይወት ቁሳዊ ነገሮች ሁሉ በእግዚአብሔር ፊት የጋራ እንደሆኑ ፣ በግል ባለቤትነት ከመያዝ ይልቅ በጋራ ጥቅም ላይ ማዋል እንደሚገባ የሚያስተምር ኑሮአዊ ትምህርት ነው። መጽሐፍ ቅዱሳዊው የኅብረት መርሕ በጽዋ ማኅበር በኩል ተፈጻሚነትን ያገኘ ሲሆን ፣ ምእመናንን በመንፈሳዊ ጸናት (ቆላ 2:5) እና በተገቢው ሥርዓት የመሰብሰብን ልማድ እንዳይተው (ዕብ 10:25) የሚያሳስበውን ሐዋርያዊ ትዕዛዝ አጥብቆ ይሏል።',
  },
  {
    type: 'p',
    text:
      'የጽዋ ማኅበር ከማንኛውም ዓለማዊ መዋቅር በላይ የቆመ ፣ የቤተ ክርስቲያኒቱን የጸና የእምነት መዋቅር የሚያሳይ ነው። ይህንን ሥርዓት መጠበቅ ማለት የሐዋርያት ዘመን የነበረውን የአንድ ልብና የአንዲት ነፍስ መሆንን መንፈሳዊ ምሳሌነት በሥጋ መግለጥ ማለት ነው። ስለሆነም ማኅበሩ የምእመናንን መንፈሳዊ ሕይወት የሚደግፍና ለቤተ ክርስቲያን ተቋማዊ ብርታት የሚሰጥ ፣ በኢትዮጵያችን ለዘመናት የጸና የሕይወት መንገድ ነው።',
  },

  { type: 'h2', text: 'የአንድነት ማዕድ ፡ የአጋፔ ፍቅር መገለጫ' },
  {
    type: 'p',
    text:
      'የጽዋ ማኅበር ማዕድ በስሙ እንደተጠራው [[የፍቅር ማዕድ]] ወይም [[ማዕደ አጋፔ]] ነው። [[አጋፔ]] ማለት በሰማያዊ ፍቅር የተመሠረተ ፣ ራስን መስጠትና በጎ አድራጎትን የተሞላ መለኮታዊ ፍቅር ሲሆን ፣ በዚህ የጋራ ማዕድ አማካኝነት ምእመናን ይህን ፍቅር በተግባር ይገልጡታል። ማዕዱ የጌታችንን የኢየሱስ ክርስቶስን መስዋዕትነት ያስታውሳል ፣ ምንም እንኳን ራሱ ቅዱስ ቁርባን ባይሆንም ፣ በአንድነት የሚፈጸመው ጽዋና ምግብ ለሁሉም በእኩልነት መቅረቡ የክርስቶስ አካልና ደም የሚያመጣውን ፍጹም አንድነት ምሳሌነት ይሏል።',
  },
  {
    type: 'p',
    text:
      'ይህ የአንድነት ሥርዓት የሀብትን ልዩነትና የማኅበራዊ መደብ ልዩነትን ያጠፋል። ያመኑት ሁሉ አንዲት ነፍስና አንድ ልብ እንደነበራቸው (ሐዋ 4:32) የሚያመለክተው መጽሐፍ ቅዱሳዊ ሕይወት የሚተገበረው በዚህ መንገድ ነው። ማኅበሩ የሚያቀርበው ምግብና መጠጥ በየተራ ስለሚዘጋጅ ፣ ማንም ከማንም የማይበልጥ ፣ ሁሉም ለእግዚአብሔርና ለወንድሞቹ በእኩልነት ተጠሪ መሆኑን ያሳያል። በዚህም በክርስቶስ የተመሠረተው የፍቅር ሕግ ሳይለወጥና ሳይዛባ ለሁሉም ትውልድ ተላልፏል።',
  },
  {
    type: 'p',
    text:
      'የማኅበሩ ታላቅ መንፈሳዊ ግብ ከሆኑት ነገሮች አንዱ ችግረኞችን መርዳት ነው። ማዕደ አጋፔ የሚባለው ሥርዓት ሲፈጸም ፣ ድሆችና አቅመ ደካሞች በክብር ተጠርተው የክፍሉ ተካፋይ ይሆናሉ። ይህም የቤተ ክርስቲያን ፍትሕና በጎ አድራጎት ማዕከል መሆኑን ያመለክታል። ምእመናን [[ከማንኛውም እንደሚፈልግ ለሁሉ ያካፍሉ ነበር]] (ሐዋ 2:45) የሚለውን ሐዋርያዊ ልምምድ በመጠበቅ ፣ በየጽዋ ማኅበሩ የሚሰበሰበውን ጸጋና ቁሳዊ ነገር ለድሆች ያካፍላሉ ፣ በዚህም መለኰታዊ በረከትን ያገኛሉ።',
  },

  { type: 'h2', text: 'የቅዱሳን መታሰቢያና በረከት' },
  {
    type: 'p',
    text:
      'የጽዋ ማኅበራት በአብዛኛው የሚቋቋሙትና የሚጠሩት በጌታችን ስም ፣ በእመቤታችን ቅድስት ድንግል ማርያም ስም ፣ በቅዱሳን መላእክት ፣ በጻድቃን ወይም በሰማዕታት ስም ነው። ማኅበሩ የሚሰበሰበውም በእነዚህ ቅዱሳን ዓመታዊ ወይም ወርሃዊ የዕረፍት ወይም የተዘከሮ በዓል ዕለት ነው። ይህ ሥርዓት ምእመናንን ከድል አድራጊዋ ቤተ ክርስቲያን ጋር የሚያስተሳስር [[የቅዱሳን ኅብረት]] እውን መገለጫ ነው።',
  },
  {
    type: 'p',
    text:
      'ቅዱሳት መጻሕፍት [[የጻድቅ መታሰቢያ ለበረከት ነው]] (ምሳ 10:7) በማለት የጻድቃንን ትዝታ እና መንፈሳዊ ጸጋ ከበረከት ጋር ያያይዘዋል። ስለሆነም ምእመናን በታላቅ አክብሮት በቅዱሳን ስም ቃል ኪዳን በማድረግና ማኅበሩን በማክበር ፣ የእነርሱን ጽድቅና ምልጃ ይለምናሉ። የቅዱሳንን ሕይወትና ተጋድሎ በማሰብ ፣ ምእመናን ለራሳቸው ሕይወት መነቃቃትንና ለበጎ ሥራ መነሳሳትን ያገኛሉ። ይህ የመታሰቢያ ማዕድ መንፈሳዊ ኃይልን የሚያጎናጽፍ ፣ ምእመናን በጎ ሠርተው የመኖር ልምድን የሚቀሰሙበት ሥፍራ ነው።',
  },
  {
    type: 'p',
    text:
      'የጽዋ ማኅበር ሥርዓት ጸሎትንና መዝሙርን ከማዕድ ጋር ያጣመረ ነው። በቅዱሳኑ ስም የሚደረገው የጋራ ጸሎትና የጋራ መብላት ፣ የምእመናንን ነፍስ በረከት ያሳርፋል። በዓለማዊ ግዴታዎች መካከልም ቢሆን ፣ በማኅበር መሰብሰብና ለበዓሉ ማዕድ መሳተፍ ፣ ከዕለት ተዕለት ውጥረት እረፍትና ለነፍስ እፎይታ ይሰጣል። በዚህም የማኅበሩ አባላት የቅዱሳኑን በረከት ወደ ቤታቸውና ወደ ሕይወታቸው የሚያስገቡበት ልዩ መንፈሳዊ ድልድይ ይሆናል።',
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

export default function OrderTsewaMahberScreen() {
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