import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { themedCreate } from '../ThemeContext';

const COLORS = {
  bg: '#FFFFFF',
  teal: '#0F9488',
  tealDark: '#0F7B72',
  text: '#1B2430',
  line: '#E5E7EB',
};

/* Highlighted term (teal, bold, dotted underline) */
function T({ children }) {
  return <Text style={styles.term}>{children}</Text>;
}

/* Section heading with teal accent bar */
function Heading({ children }) {
  return (
    <View style={styles.headingWrap}>
      <View style={styles.headingBar} />
      <Text style={styles.headingText}>{children}</Text>
    </View>
  );
}

export default function SignOfTheCrossScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.title}>የማማተብ ሥርዓትና ትምህርተ መስቀል</Text>
        <View style={styles.divider} />

        {/* 1 */}
        <Heading>ትርጓሜውና መሠረታዊ መነሻው</Heading>

        <Text style={styles.para}>
          ማማተብ የሚለው ቅዱስ ቃል ከግእዝ ግሥ አማተበ ፣ አማዕተን ፣ አማዕት ማለትም ምልክት አደረገ ፣ ባረከ ፣ አመሳቀለ ከሚለው የመጣ መለኮታዊ ትምህርት ነው። ይህም ድርጊት በአማኝ ሰው ቀኝ እጅ ጣቶች አማካይነት የጌታችን የኢየሱስ ክርስቶስን የኃይል መስቀል ቅርጽ በግንባር ፣ በደረትን ፣ በትከሻ ላይ መሳል ማለት ነው። ማዕተብ ሲባልም የአንድ እምነት ወይም ቃል ኪዳን ምልክት ማለት ሲሆን ፣ ማዕተበ ክርስትና ደግሞ የአምላክ የቃል ኪዳን ምልክት የሆነው መስቀል ነው። ይህ ምልክት እኛ የክርስቶስ እንደሆንንና በደም ዋጋ እንደተገዛን ለአለሙ ሁሉ የምናውጅበት ታላቅ የድኅነት ምስክር ነው።
        </Text>

        <Text style={styles.para}>
          ለእኛ ለኦርቶዶክስ ተዋሕዶ ምእመናን ማማተብ እንደ ልማድ ሳይሆን የሕግና የምስጢር ጉዳይ ነው። መሠረቱ ጥንታዊ ሲሆን በብሉይ ኪዳን አባታችን ያዕቆብ ልጆቹን ኤፍሬምንና ምናሴን ሊባርክ ሲል እጆቹን አመሳቅሎ በመስቀል አርአያ ባረካቸው ተብሎ በዘፍጥረት ምዕራፍ አርባ ስምንት ላይ ተመዝግቦ ይገኛል። ይህም በክርስቶስ መስቀል የሚመጣውን ታላቅ በረከትና ቤዛነት ቀድሞ ያሳየ ምሳሌ ነበር። በቀኖና መጽሐፋችን ፍትሐ ነገሥት (ፍትሕ መንፈሳዊ) በአንቀጽ አሥር ላይ ማማተብ እጅግ አስፈላጊ መሆኑ ተደንግጎ ፣ የሐዋርያት ትውፊትም በቅዱስ ወንጌል የተመሠረተ በመሆኑ ፣ ይህን ስርዓት በጥብቅ እንጠብቃለን።
        </Text>

        <Text style={styles.para}>
          ይህ የመስቀል ምልክት በሰው ልጅ ላይ መደረጉ ፣ ርኩሳን መናፍስትን ለማራቅና የክርስትና ሕይወትን ለማጽናት የማይታበል ኃይል አለው። ጌታችን መድኃኒታችን ኢየሱስ ክርስቶስ ራሱ አጋንንትን ያወጣ የነበረው በእግዚአብሔር ጣት መሆኑን በሉቃስ ወንጌል ላይ ሲያስተምር ፣ እኛም ዛሬ በተመሳሳይ ምሥጢር ጣቶቻችንን ተጠቅመን በጌታችን መስቀል ኃይል የአጋንንትን ሰይጣናዊ ድርጊት እንመክትበታለን። ስለዚህ ማማተብ መንፈሳዊ አጥራችንና ጽንዓታችን በመሆን ዘወትር ከክፉ ነገር ሁሉ ይሰውረናል።
        </Text>

        {/* 2 */}
        <Heading>ሥርዓተ እጅና የአካላት ምሳሌያዊ ትርጉም</Heading>

        <Text style={styles.para}>
          በቅድስት ቤተ ክርስቲያን ስርዓት መሰረት ማማተብ የሚገባው በቀኝ እጅ ጣቶች ነው። ይህም ቀኝ በረከትን ፣ ጽድቅንና የእግዚአብሔርን መቀበያ መሆኗን ያመለክታል። በአብዛኛው ትውፊት ሶስቱን ጣቶች (አውራ ፣ አመልካችና መሐል) በአንድነት በመያዝ ፣ የአብ ፣ የወልድና የመንፈስ ቅዱስን ቅድስት ሥላሴ አንድነትና ሦስትነት መመስከር ያስፈልጋል። ሁለቱን ጣቶች (ቀለበትና ግትም) ደግሞ በእጅ መዳፍ መትከል የክርስቶስን ሁለት ባሕርያት (መለኮትና ትስብእት) በቤተ ክርስቲያን ትምህርተ <T>ተዋሕዶ</T> እንደሆነ ማመንና መግለጽ ማለት ነው።
        </Text>

        <Text style={styles.para}>
          የማማተቡ እንቅስቃሴ ምሳሌያዊ ትርጉም ጥልቅ ነው። ከግንባር ወደ ደረት (ወደ ታች) መውረድ ጌታችን መድኃኒታችን ኢየሱስ ክርስቶስ ከሰማየ ሰማያት ወርዶ ከድንግል ማርያም መወለዱንና በጎልጎታ በመስቀል ላይ ሞቶ ከሙታን ተለይቶ መነሳቱን ያመለክታል። ይህ የኃይል እንቅስቃሴ የቤዛነታችንን ሙሉ ምሥጢር የሚገልጽ ነው። ከግንባራችን ስንጀምር ፣ የጌታችንን አክሊልና የእኛን የመዳን ተስፋ እናስባለን።
        </Text>

        <Text style={styles.para}>
          ከግራ ትከሻ ወደ ቀኝ ትከሻ ማማተብ ደግሞ አዳምና የልጅ ልጆቹ በኃጢአት ምክንያት ከግራ (ከሲኦልና ከዲያብሎስ ጎን) ወደ ቀኝ (ወደ ገነትና ወደ አምላክ መንግሥት) በመስቀሉ ድል መመለሳቸውን ያሳያል። ጌታችን በመስቀሉ የሠራው ድኅነት ከጥፋት ወደ ሕይወት ፣ ከመርገም ወደ በረከት ፣ ከግራ ወደ ቀኝ ያሸጋገረ መሆኑን ዘወትር በዓይነ ሕሊናችን እንድንስል ያስተምረናል። ስለዚህ በ <T>አርአያ መስቀል</T> ማማተብ በክርስቶስ የተፈጸመውን የድኅነት ሥራ አጠቃላይ ይዘት በምልክት የምንገልጽበት መንፈሳዊ ተግባር ነው።
        </Text>

        {/* 3 */}
        <Heading>ሁለንተናዊ የምልክቱ ምሥጢር</Heading>

        <Text style={styles.para}>
          መስቀል የኃይልና የጽንእ ምልክት ብቻ ሳይሆን ፣ እርሱም የፍጥረት ሁሉ የመጀመሪያው አርአያ ነው። ሰው በተፈጥሮው እጆቹንና እግሮቹን ሲዘረጋ የመስቀል ቅርጽ ይፈጥራል። ይህም ፍጥረት ሁሉ የፈጣሪውን መስቀል ኃይል ቀድሞ በራሱ ውስጥ እንደያዘ የሚያሳይ ጥልቅ ምሥጢር ነው። አእዋፋትና አሞሮችም ለመብረር ክንፎቻቸውን ሲዘረጉ ፣ በመስቀል ምሳሌ ቅርጻቸውን ይቀይራሉ። ሰማያዊ ወፎች ሳይቀሩ ለመብረር የዚህን ምልክት ኃይል እንደሚያስፈልጋቸው ቅዱስ አትናቴዎስ በግብረ ሕማማት መጽሐፍ ላይ አስረድቷል።
        </Text>

        <Text style={styles.para}>
          ከፍጥረታት ባሻገር ፣ ብርሃናትም እንኳ የዚህ ምልክት ኃይል ያስፈልጋቸዋል። ፀሐይ ብርሃኗን ወደ ዓለም የምትዘረጋው በመስቀል አምሳል ጨረሯን ካላመሳቀለች ማብራት አትችልም። ጨረቃም እንዲሁ ብርሃንዋን ስትዘረጋ በመስቀል አርአያዋ ታረጋለች። ይህ ሁለንተናዊ ምሥጢር የሚያሳየው ፣ ያለ መስቀል ኃይል ምንም ነገር ሊኖርም ሆነ ሊሠራ እንደማይችል ነው። ስለዚህ ፣ ማማተብ ከጥፋት ለመዳን ፣ መንፈሳዊ ኃይልን ለመጎናጸፍና ኃይለ ክርስቶስ በሕይወታችን እንዲገለጥ የምናደርገው የማይነጥፍ የጸጋ ምንጭ ነው።
        </Text>

        <Text style={styles.para}>
          ማማተብ የምናደርግበት ጊዜያት እጅግ ብዙና የክርስትና ሕይወትን ሁሉ የሚሸፍን ነው። ጸሎት ስንጀምርና ስንጨርስ ፣ እግዚኦ ተሣሃለነ (ኪርያላይሶን) ስንል ፣ ምግብ ከመብላታችን በፊትና ከተመገብን በኋላ ፣ ከመተኛታችን በፊትና ስንነሳ ፣ ከቤት ስንወጣና ስንገባ ፣ ሥራ ስንጀምር ወይም ስንጨርስ ፣ እንዲሁም ክፉና አስደንጋጭ ነገር ስንሰማ ወይም ስናይ ፣ ወዲያውኑ ይህን ምልክት መጠቀም ተገቢ ነው። ይህ ሁሉ የሚያሳየው ፣ በአማኝ ሕይወት ውስጥ መስቀል ቋሚ የኃይል ምንጭና የመንፈሳዊ ጥበቃ ማረጋገጫ መሆኑን ነው።
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = themedCreate({
  container: { flex: 1, backgroundColor: COLORS.bg },
  content: { paddingHorizontal: 16, paddingTop: 28, paddingBottom: 50 },

  title: {
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 48,
    color: COLORS.teal,
    textAlign: 'center',
    marginBottom: 18,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.line,
    marginBottom: 34,
  },

  headingWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 26,
    marginBottom: 22,
  },
  headingBar: {
    width: 5,
    alignSelf: 'stretch',
    borderRadius: 3,
    backgroundColor: COLORS.teal,
    marginRight: 14,
  },
  headingText: {
    flex: 1,
    fontSize: 26,
    fontWeight: '800',
    lineHeight: 52,
    color: COLORS.text,
  },

  para: {
    fontSize: 18,
    lineHeight: 42,
    color: COLORS.text,
    textAlign: 'justify',
    marginBottom: 30,
  },

  term: {
    color: COLORS.tealDark,
    fontWeight: '700',
    textDecorationLine: 'underline',
    textDecorationStyle: 'dotted',
    textDecorationColor: COLORS.tealDark,
  },
});