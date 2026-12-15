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
const TITLE = 'ስእለት';

const CONTENT = [
  { type: 'h2', text: 'መንፈሳዊ ትርጓሜውና ምንነቱ' },
  {
    type: 'p',
    text:
      '[[ስእለት]] የእግዚአብሔርን ቸርነት በመተማመን ፣ ሰው በነጻ ፈቃዱ ለመስጠት ቃል የሚገባው ጥልቅ መንፈሳዊ ቁርጠኝነት ነው። ይህ ድርጊት ከቀኖናዊ ሕጎች በላይ የሆነ የግል ቃል ኪዳን ሲሆን ፥ የነፍስን በፈጣሪ ላይ ያላትን ፍጹም ጥገኝነት እና እምነት ይመሰክራል። አንድ ምእመን ራሱን ከደረሰበት ችግር ወይም መከራ ለመጠበቅ ሲል ፥ አሊያም በተቀበለው በረከት ተመስጦ ምስጋናውን ለመግለጽ ስእለት ይሳላል ፤ ይህም ቃል ኪዳን የምድርንና የሰማይን ምስክርነት የያዘ ነው።',
  },
  {
    type: 'p',
    text:
      'የዚህ ቅዱስ ልምምድ ሥር በብሉይ ኪዳን ጥልቀት አለው። ታላቁ አባት ያዕቆብ በታሪክ ለመጀመሪያ ጊዜ ከሰማያዊው ራእይ በኋላ ፥ እግዚአብሔር ከእርሱ ጋር ቢሆን እና በሰላም ወደ አባቱ ቤት ቢመልሰው ፥ [[ከሰጠኸኝም ሁሉ ለአንተ ከአሥር እጅ አንዱን እሰጥሃለሁ]] በማለት ተሳለ (ዘፍ 28:20-22)። ይህ ጥንታዊ አርአያነት የሚያሳየው [[ስእለት]] የቤተ መቅደስን አገልግሎት ከማገዝ እና [[አሥራት]]ን ከመስጠት ጋር ያለውን የማይነጣጠል ግንኙነት ነው።',
  },
  {
    type: 'p',
    text:
      'በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ቀኖናዊ አሠራር መሠረት ፥ [[ስእለት]] ለቤተ መቅደስ አገልግሎት የሚውሉ ንዋየ ቅዱሳት ፥ እንደ [[ዕጣን]] ፣ [[ዘቢብ]] ፣ [[ጥላ ጣፍና]] የመሳሰሉትን ነገሮች ማቅረብን ያጠቃልላል። ከዚሁ ጎን ለጎንም በጎ ሥራዎችን ለመፈጸም የሚደረጉ መንፈሳዊ ግዴታዎች አሉ ፤ ለምሳሌ ለነፍስ መመሰገኛ የሚሆን [[ዝከር]] ማድረግ ፥ በጎ የሆኑ [[ጻድቅ]] ነገሮችን መፈጸም እና [[ነዳያንን]] መመገብ በሕይወት ዘመን ሁሉ የሚከተሉ የጽድቅ ሥራዎች ተደርገው ይታያሉ።',
  },

  { type: 'h2', text: 'የስእለት መፈጸም ቀኖናዊ ግዴታ' },
  {
    type: 'p',
    text:
      'የ[[ስእለት]] የሥነ መለኮት ክብደት ያለው በፍጹም መፈጸም ላይ ነው። አንድ ምእመን ለአምላኩ ተስሎ ከተናገረ በኋላ ፥ ከመፈጸም ወደኋላ ማለት ወይም መዘግየት ኃጢአት እንደሆነ ቅዱሳት መጻሕፍት በግልጽ ያሰረዳሉ። [[አምላክህ እግዚአብሔር ከአንተ ፈጽሞ ይሻዋልና ፥ ኃጢአትም ይሆንብሃልና መክፈሉን አታዘግይ]] የሚለው ትእዛዝ (ዘዳ 23:21) በገሀድ እንደሚያመለክተው ፥ ቃል መግባት ብቻ በቂ አይደለም ፤ መፈጸም ግን የቃል ኪዳኑን ቅድስና መጠበቅ ነው።',
  },
  {
    type: 'p',
    text:
      'ሰሎሞንም ቢሆን ፥ ስእለትን በተመለከተ ሲመክር ፥ [[ስነፎች ደስ እያስኙትምና ለእግዚአብሔር ስእለት በተሳልህ ጊዜ ትፈጽመው ዘንድ አትዘግይ የተሳልኸውን ፈጽመው]] በማለት ፥ የ[[ስእለት]]ን መዘግየት ከ[[ስንፍ]] አድራጎት ጋር አመሳስሎ አስቀምጧል (መክ 5:4)። ይህም ማለት ስእለቱን አለመፈጸም ከመንፈሳዊ ብልግና ጋር የሚመደብ ሲሆን ፥ ቃልን አክብሮ ለመፈጸም ፈቃደኛ አለመሆን ደግሞ በእግዚአብሔር ፊት [[ወጥመድ]] ይሆንብናል (ምሳ 20:25)።',
  },
  {
    type: 'p',
    text:
      'የቅዱሳን አብነት እንደሚያሳየው ፥ ቃልን አክብሮ መኖር የእግዚአብሔርን በረከት ያስገኛል። ሐና ወንድ ልጅ ብትሰጣት ለዘለዓለም ለእግዚአብሔር እንደምትሰጠው ተስላ የነበረች ሲሆን ፥ ቅዱስ ሳሙኤልን ከወለደች በኋላ ስእለቷን ለመፈጸም አልዘገየችም (1ኛሳሙ 1:11)። ዳግመኛም ሐዋርያው ቅዱስ ጳውሎስ ከስብከቱ ጎን ለጎን የግል [[ስእለት]] ስለነበረበት ፥ በክንክራኦስ ራሱን መላጨቱ (ሐዋ 18:18) ፥ መንፈሳዊ ግዴታዎች በሁሉም የክርስትና ሕይወት ደረጃ ላይ መከበር እንዳለባቸው ያስተምረናል።',
  },

  { type: 'h2', text: 'ንጽሕናውና ተቀባይነት ያለው ስእለት' },
  {
    type: 'p',
    text:
      'አንድ [[ስእለት]] ተቀባይነት እንዲኖረው የሚወሰነውም በይዘቱ ንጽህና ነው። ስእለቱ ከሰማያዊው ፈቃድና ከሥነ ምግባራዊ ሕግጋት ጋር የማይጋጭ መሆን አለበት። ለምሳሌ የእስራኤል ልጆች ከተሞችን በእርም እንዲያጠፉ የተሳሉት [[ስእለት]] (ዘኁ 21:2) ፥ በአምላካዊው ትእዛዝ መሠረት የነበረ መሆኑን ያሳያል። ሆኖም የዮፍታሔ ታሪክ (መሣፍ 11:30) ፥ አንድ ሰው በችኮላ እና በግል ፍላጎት ብቻ ተገፋፍቶ የተሳለው ስእለት እንዴት ወደ ከባድ መከራ ሊያመራ እንደሚችል የሚያስፈራ ማስጠንቀቂያ ነው።',
  },
  {
    type: 'p',
    text:
      'ቤተ ክርስቲያናችን የምትመክረው ፥ ስእለቱ ዘለዓለማዊ ዋጋ ባላቸው መንፈሳዊና በጎ አድራጎት ላይ ያተኮረ እንዲሆን ነው። ራስን ለገዳማዊ ሕይወት መወሰን ፥ የመስዋዕት አገልግሎትን በገንዘብና በዕቃዎች ማገዝ ፥ ወይንም በማኅበራዊ ሕይወት ውስጥ [[የምስራች]] የሆነውን ሰላምን ማወጅ ፥ ተቀባይነት ያላቸው እና ትሩፋትን የሚያስገኙ ስእለቶች ናቸው። ነቢያትም [[ዓመት በዓሎችህን አድርግ ፥ ስእለቶችህን ክፈል።]] በማለት (ናሆ 1:15) ፥ በአምልኮና በዓል አከባበር ዙሪያ ያሉትን ቃል ኪዳኖች እንድንፈጽም ይጣሩናል።',
  },
  {
    type: 'p',
    text:
      'ከሁሉ በላይ ፥ ከእስር ቤት የጸለየው ነቢዩ ዮናስ እንደተሳለው ፥ የ[[ስእለት]] ፍጻሜ [[በምስጋና ቃል]] መሆን አለበት (ዮና 2:10)። ይህ ከንጹሕ ልብ የሚመነጭ የምስጋናና የአምልኮ አቀራረብ ሲሆን ፥ ዳዊትም [[ለእግዚአብሔር የምስጋናን መሥዋዕት ሠዋ ፥ ለልዑልም ስእለትህን ስጥ]] (መዝ 49:14) በማለት አዝዟል። ስለዚህ [[ስእለት]] መፈጸም የሕግ ግዴታ ብቻ ሳይሆን ፥ ለተቀበልነው የድኅነት ስጦታ የምንሰጠው የመንፈስ ልግስና እና ምላሽ ነው።',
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

export default function OrderVowsScreen() {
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