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

export default function ChristByHisCrossScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.title}>የክርስቶስ መስቀል የመድኃኒትና የትምክህት ኃይል</Text>
        <View style={styles.divider} />

        {/* 1 */}
        <Heading>የዕፀ-መስቀል ከእርግማን ወደ በረከት መለወጥ</Heading>

        <Text style={styles.para}>
          ቅዱስ መስቀል ጌታችን ኢየሱስ ክርስቶስ ራሱን የሰዋበት ፣ ዓለሙን ከሞተ ኃጢአት ያዳነበትና የዘለዓለም ሕይወትን ያጎናጸፈበት የተቀደሰ ዕፅ ነው። ይህ የክርስቶስ መታሰቢያ የሆነው ዕፀ-መስቀል ፣ ቀደም ሲል ለጥፋትና ለእርግማን ብቻ የዋለ ነበር። በአሮጌው ኪዳን በዕንጨት ላይ የሚሰቀል ሁሉ በእግዚአብሔር ዘንድ የተረገመ ነው ተብሎ ተጽፏልና ፣ መስቀል የፍርድና የውርደት ምልክት ሆኖ ቆይቷል [ዘዳ 21:23 ፣ ገላ 3:13]። አምላካችን ግን በቸርነቱ ፣ ይህን የእርግማን ምልክት በመውረስ ፣ እርሱ ራሱ ስለ እኛ እርግማን በመሆን ፣ የሰው ልጆችን ከዘለዓለማዊ እርግማንና ሞት ዋጀ። የዕዳ ደብዳቤያችንን በመስቀል ላይ ቀደደው ፣ የኃጢአት ጽሕፈቱን ደመሰሰውና አጠፋው [ቆላ 2:14]።
        </Text>

        <Text style={styles.para}>
          የቅዱስ መስቀል ክብር ታላቅ የሆነው በአዳም ምክንያት በጠፋው ዓለም ላይ የድኅነት መንገድን ዳግም ስለከፈተልን ነው። አዳም በዕፀ-በለስ ምክንያት መንግሥተ ሰማያትንና የእግዚአብሔርን ፊት በማጣት ተቀጣ ፤ ኃጢአት ወደ ዓለም ገባ። ጌታችን ግን በዕፀ-መስቀል ላይ ተሰቅሎ ፣ የአዳምን ዕዳ በመክፈል ፣ የሰው ልጅ ከዲያብሎስ ባርነት ነፃ እንዲሆን አደረገ። ቅዱስ ኢሬኔዎስ እንዳስተማረው ፣ <T>በእንጨት ምክንያት ለዕዳ ተሰጠን ፣ በእንጨትም ምክንያት ከዕዳችን ነጻ ሆንን</T> በማለት ፣ የክርስቶስን <T>ቤዛነት</T> ፍጹምነት እንመሰክራለን።
        </Text>

        <Text style={styles.para}>
          ስለዚህም ቅዱስ መስቀል የክርስቲያኖች የሕይወት ምንጭ ፣ የነጻነት አርማና የመድኃኒታችን መመኪያ ሆነ። ከገንዘብም ሆነ ከሥልጣን በላይ አድርገን የምንይዘው ፣ የክርስቶስ መለኮታዊ ደም የፈሰሰበት ፣ የትንሣኤውና የክብሩ ምልክት ነው። ቀደም ሲል የነበረውን የፍርድ ትርጉም ንቆ ፣ የዘለዓለም ሕይወትንና የሰማያዊት ኢየሩሳሌምን መንገድ የሚጠቁም ታላቅ <T>ምልክት</T> ሆኗል።
        </Text>

        {/* 2 */}
        <Heading>መስቀል እንደ የድኅነትና የሰላም ማዕከል</Heading>

        <Text style={styles.para}>
          ሐዋርያው ቅዱስ ጳውሎስ እንዳስተማረው ፣ ጌታችን በመስቀሉ ደም ሰላምን አወጀ ፣ በሰማያትም በምድርም ላሉት እርቅን አደረገላቸው [ቆላ 1:20]። የሰው ልጆች በኃጢአት ምክንያት ከፈጣሪያቸው ተለይተው ፣ ምድራውያን ከሰማያውያን ተለይተው ፣ አሕዛብም ከሕዝበ እስራኤል ተለይተው ነበር። መስቀል ግን የሁሉም መለያየት ፍጻሜ የሆነበት ፣ ታላቅ የእርቅና የኅብረት ማዕከል ሆኗል።
        </Text>

        <Text style={styles.para}>
          ክርስቶስ በመስቀሉ ላይ በሞተበት ጊዜ ፣ በመካከል የነበረውን የጥል ግድግዳ በሥጋው አፍርሷል [ኤፌ 2:14]። ሁለቱን ማለትም ሕዝብንና አሕዛብን በአንድ አዲስ ሰው ማለት በክርስቶስ አካል ፈጥሮ ሰላምን አደረገ። የጥል መንስኤ የነበረውን ዲያብሎስን በመስቀሉ ገድሎ (ድል ነስቶ) ፣ እኛን ሁላችንን በአንድ አካል ከእግዚአብሔር አብ ጋር አስታረቀን። በመሆኑም መስቀል እግዚአብሔራዊው <T>ሰላማችን</T> እንደሆነ እንመሰክራለን።
        </Text>

        <Text style={styles.para}>
          የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የመስቀልን የድኅነት ኃይል በታላቅ ክብር ትመለከታለች። መስቀል የዓለም ሁሉ <T>ቤዛ</T> የሆነው ኢየሱስ ክርስቶስ የሥልጣንና የክብር ዙፋን ነው። በዕብራውያን መልእክት እንደተገለጸው ፣ መስቀሉ የእርሱ ሞትን ቀምሶ የምስጋናን ዘውድ የጫነበት <T>አክሊለ ስብሐት</T> እንደሆነ እንመለከታለን [ዕብ 2:9]። ስለዚህ ፣ መስቀል የኢየሱስ ክርስቶስ ንግሥናና ክቡር <T>መለኮታዊነት</T> የማይነጣጠሉበት ማኅተም ነው።
        </Text>

        {/* 3 */}
        <Heading>የትምክህት አርማ እና የድል ኃይል</Heading>

        <Text style={styles.para}>
          ለዓለም መዳን የተሰጠው ይህ ቅዱስ መስቀል ፣ የጌታችን የኢየሱስ ክርስቶስ ተከታዮች የትምክህት አርማ ነው። ሐዋርያው ቅዱስ ጳውሎስ ፣ <T>እኔስ ጌታችን ከኢየሱስ ክርስቶስ መስቀል በቀር ሌላ ትምክህት ከእኔ ይራቅ</T> በማለት ፣ ክርስቲያናዊ ጉዞ መስቀልን ተሸክሞ መከተል መሆኑን ገልጿል [ገላ 6:14]። ይህ ማለት በሥጋዊ ነገር ፣ በሀብት ወይም በዕውቀት መመካት ቀርቶ ፣ በክርስቶስ ሞትና ትንሣኤ ፣ በኃይለ መስቀሉ መመካት ከክርስቲያኖች ሁሉ ይጠበቃል።
        </Text>

        <Text style={styles.para}>
          መስቀል የድል ኃይል እንደሆነ መጽሐፍ ቅዱስም ያረጋግጣል። በብሉይ ኪዳን ሙሴ እጁን በመስቀል አምሳል ዘርግቶ ሲጸልይ ፣ ሕዝበ እስራኤል በአማሌቃውያን ላይ ድል ያደርጉ ነበር [ዘጸ 17:16]። ሙሴ በእጁ ያሳየው ምሳሌያዊ መስቀል እንዲህ ያለ ኃይል ከነበረው ፣ በአማናዊው የክርስቶስ ደም የተዋጀው ቅዱስ መስቀልማ እንዴት ታላቅ የሆነ ኃይል አይገለጥበት! ይህ የመስቀል ኃይል ለሚጠፉት ሞኝነት ቢሆንም ፣ ለእኛ ለምንድን ግን የእግዚአብሔር ኃይል ነው [1ኛ ቆሮ 1:18]።
        </Text>

        <Text style={styles.para}>
          በተጨማሪም ፣ ዳዊት <T>ከቀስት ፊት ያመልጡ ዘንድ ለሚፈሩህ ምልክትን ሰጠሃቸው</T> ብሎ የተናገረለት [መዝ 59:4] ምልክት መስቀል ነው። ይህም ከዲያብሎስ ቀስትና ወጥመድ የምናመልጥበት ፣ የጥበቃና የኃይል ማኅተም ነው። ጌታችንም ስለ ዳግም ምጽዓቱ ሲናገር ፣ <T>የሰው ልጅ ምልክት በሰማይ ይታያል</T> [ማቴ 24:30] ያለው ፣ የድልና የክብር አክሊሉ የሆነውን ቅዱስ መስቀል መሆኑን ቅዱሳን ሊቃውንት አስተምረዋል።
        </Text>

        {/* 4 */}
        <Heading>በቅድስት ቤተ ክርስቲያን የአማተብ ምስጢር</Heading>

        <Text style={styles.para}>
          በኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን ፣ በአማተብ (የመስቀል ምልክት ማድረግ) ምስጢር የእግዚአብሔርን የማዳን ሥራ እንመሰክራለን። ይህም ሥርዓት በኒቂያ ጉባኤ በ325 ዓ.ም. የተወሰነ ሲሆን ፣ ከግንባር ወደ ሆድ ስናማትብ ፣ የጌታችንን ከሰማየ ሰማያት ወርዶ ከድንግል ማርያም መወለድንና የመለኮት ቃል ሥጋ መዋሐድን እንመሰክራለን።
        </Text>

        <Text style={styles.para}>
          በተጨማሪም ፣ ከግራ ወደ ቀኝ ስናማትብ ፣ ክርስቶስ በሞቱ የሲዖልን ደጅ ሰብሮ ፣ በእኛ ፋንታ ሞትን ድል ነስቶ ፣ ከዘለዓለም ሞት ወደ ሕይወት ፣ ከሲዖል ወደ ገነት ያስገባንን የድኅነት ሥራውን እናስባለን። የቀኝ ጎን ለበረከትና ለጽድቅ ፣ የግራ ጎን ደግሞ ለእርግማንና ለኃጢአት ምሳሌዎች ናቸውና። ይህ ድርጊት ከክርስቶስ የኃይል መስቀል ጋር ያለንን <T>መንፈሳዊ ውሕደት</T> ያሳያል።
        </Text>

        <Text style={styles.para}>
          በአማተብ ጊዜ ጣቶች የሚገለገሉበት መንገድም ጥልቅ ምሥጢር አለው። በአብዛኛው ሦስት ጣቶችን በአንድ ላይ በማድረግ ፣ የአንድ አምላክ የሆኑት የአብ ፣ የወልድና የመንፈስ ቅዱስን ቅድስት ሥላሴ እንመሰክራለን። ጣት ደግሞ በመንፈስ ቅዱስ ምሳሌነት ያገለግላል [ሉቃስ 11:20 vs ማቴዎስ 12:28]። ስለዚህ እኛም በጣታችን ስናማትብ ፣ በመንፈስ ቅዱስ ኃይል ተራድቶ የክርስቶስን ድል ወደ ሕይወታችን ለመቀበልና ሰይጣንን ለመንሳት ማማተባችንን እንገነዘባለን።
        </Text>

        <Text style={styles.para}>
          ስለዚህም በቅዱስ መስቀል ማማተብ በምድር ላይ ያለውን የእግዚአብሔርን መንግሥት መግለጥ ፣ በጎነታችንን ማጽናትና ፣ በክርስቶስ መስቀል ጠላቶቹ ሆነው ለሚመላለሱት [ፊል 3:18] የኃይልና የድል ምልክትን በግልጥ መመስከር ማለት ነው። ይህ የድኅነት ሥርዓት የሥጋና የነፍስ መታሰቢያችን ሆኖ ለዘላለም ይኖራል።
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