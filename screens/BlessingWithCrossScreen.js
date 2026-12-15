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

export default function BlessingWithCrossScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.title}>በመስቀል የመባረክ ምስጢር</Text>
        <View style={styles.divider} />

        {/* 1 */}
        <Heading>ሥልጣነ ክህነት እና የቡራኬ ምንጭነት</Heading>

        <Text style={styles.para}>
          ቅድስት ቤተ ክርስቲያናችን ኦርቶዶክስ ተዋሕዶ የክህነት ሥልጣን ያላቸው አባቶች ካህናት በቅዱስ መስቀል አማካይነት ምእመናንን እንዲባርኩ በታላቅ ሥርዓት ታዝዛለች። ይህ ቡራኬ የክርስቶስን የኃይል እና የፍቅር ስልጣን በምድር ላይ የሚያሳዩት የክህነት ተሸካሚዎች መለኮታዊውን በረከት ለምእመናን የማስተላለፊያ ቅዱስ ቱቦ በመሆን ያገለግላሉ። መስቀሉ የድል ዓርማ ፣ የኃይል ምልክት ብቻ ሳይሆን ፣ እርሱ የኃጢአት ሥርየትንና የመንፈሳዊ ክብርን ተቀዳሚና ዋና ምንጭ በመሆኑ ፣ ቡራኬው የሚፈጸመውም በእርሱ በኩል ነው።
        </Text>

        <Text style={styles.para}>
          በቅዱስ መስቀል የመባረክ ሥርዓት ሁለት ታላላቅ ምሥጢራትን በውስጡ ይዟል። አንደኛ ፣ ይህም በጌታችን በመስቀል ሞት የተፈጸመውን የኃጢአት ሥርየት እና ከሰይጣን ምርኮ ነጻ መውጣትን የመቀበል ሥርዓት ነው። ሁለተኛውና ዋነኛው ምሥጢር ደግሞ የቡራኬን ማለትም መንፈሳዊ ክብርን ፣ ጸጋን እና ሰላምን በልዩ የአምላክ ፈቃድ የመቀበል ሂደት መሆኑ ነው። ቡራኬው የጌታን ምልጃ እና የፈቃዱን ፍጻሜ በምእመናን ላይ የማውረድ የማይሻር <T>ሥልጣነ ክህነት</T> ምልክት ነው።
        </Text>

        <Text style={styles.para}>
          የካህናት የቡራኬ ሥልጣን የተመሠረተውም ክርስቶስ ራሱ ለሐዋርያት በመስጠት በቤተ ክርስቲያን ውስጥ የጸናውን የቤተ መቅደስ አገልግሎት ስርዓት መሠረት በማድረግ ነው። ይህ የጸጋ መተላለፍ በእግዚአብሔር እና በሕዝቡ መካከል ያለውን ሕያው ግንኙነት ያረጋግጣል። የቤተ ክርስቲያን ሊቃነ ጳጳሳት ፣ ጳጳሳት እና ቀሳውስት ቅዱስ መስቀሉን በመዘርጋት ወይም እጆቻቸውን በማመሳቀል የሚሰጡት ቡራኬ ፣ ራሱ ጌታችን ሰላምን እና ጸጋን ከሰማየ ሰማያት እንደሚያፈስላቸው ሁሉ ፣ ለሕዝቡ የሚሆን መለኮታዊውን በረከት የመሰንዘር አምላካዊ ስልጣን ምልክት ነው።
        </Text>

        {/* 2 */}
        <Heading>የኦሪት ዘመን ምልክታዊ ቅድመ-ዝግጅት</Heading>

        <Text style={styles.para}>
          የበረከት ባለቤትነትና የመስቀል ቅርጽ አሰጣጥ ሥርዓት የተጀመረው በዘመነ <T>ኦሪት</T> ሲሆን ፣ የመስቀሉ ቅርጽ ያለው የእጅ አሰጣጥም ታሪካዊና ትንቢታዊ መሠረት አለው። በወቅቱ መስቀል በይፋ ባይታወቅም እንኳ ፣ አበው እጆቻቸውን በማመሳቀል ልጆቻቸውን ሲባርኩ የነበረው ተግባር ፣ በመንፈስ ቅዱስ ተመርተው ለዘመነ ሐዲስ <T>የቤዛነት ምሥጢር</T> ምልክታዊ ምሳሌዎችን በማዘጋጀት ነበር። ይህ ደግሞ በጌታችን ሊፈጸም የነበረውን የመስቀል ላይ ቤዛነት ቀድሞ የሚያሳይ ታላቅ ምልክት ነው።
        </Text>

        <Text style={styles.para}>
          የኦሪቱ ታላቅ አባት ያዕቆብ የልጅ ልጆቹን ኤፍሬምንና ምናሴን ሊባርክ በፈለገ ጊዜ ፣ እርሱ በዓይኑ ብርሃን ባይመለከትም እንኳ ፣ እጆቹን እያመሳቀለ ቡራኬውን ሰጠ (ዘፍጥ 48:13-14)። ይህም የአስቀድሞውንና የታናሹን ልጅ እጣ ፈንታ በመለወጥ ፣ በመስቀል ምልክት በረከትን የሰጠበት ታላቅ ታሪካዊ ድርጊት ነው። ያዕቆብ ከዮሴፍ ልጆች ቀኝና ግራ እጅ አድርጎ እያሻገረ የመረቀው የመስቀል ቅርጽ ያለው የእጅ አሰጣጥ ፣ በኦርቶዶክሳዊት ቤተ ክርስቲያን የቡራኬ ስርዓት ውስጥ እስከ ዛሬ ድረስ ዋነኛ መሠረት ሆኖ ይዘልቃል።
        </Text>

        <Text style={styles.para}>
          በተጨማሪም ፣ እግዚአብሔር ራሱ ለአሮንና ለልጆቹ እስራኤላውያንን የሚባርኩበትን ሥርዓት በዝርዝር ማስተማሩ (ዘኁ 6:22-27) የቡራኬን መለኮታዊ ምንጭነትና ሥርዓት በግልጽ ያሳያል። የኦሪት ካህናት በረከቱን ሲሰጡ እጃቸውን ወደ ሕዝቡ በማንሳትና በማመሳቀል ይባርኩ እንደነበር መጽሐፍ ቅዱስ ይናገራል። ይህ መለኮታዊ የቡራኬ ቃል ፣ እግዚአብሔር ፊቱን ያብራልህ ፣ ይራራልህ ፣ ፊቱን ወደ አንተ ያንሳና ሰላምን ይስጥህ የሚለው ፣ በሐዲስ ኪዳን ካህናት በመስቀል አማካይነት ለምእመናን የሚሰጠው የጸጋ ፍጻሜያችን ነው።
        </Text>

        {/* 3 */}
        <Heading>የክርስቶስ የመስቀል ቡራኬ ፍጻሜ</Heading>

        <Text style={styles.para}>
          ጌታችንና መድኃኒታችን ኢየሱስ ክርስቶስ ራሱ የዘለዓለም በረከት ባለቤትና መገኛ እንደመሆኑ መጠን ፣ በወንጌል አገልግሎቱ ወቅት በቅዱሳን እጆቹ አማካይነት ሕዝቡን ይባርክ ነበር። ጌታ በሥርዓተ ወንጌል ትምህርቱ ወቅት ወደ እርሱ የመጡትን ሕፃናት ሁሉ ተቀብሎ በታላቅ ፍቅር እንዳቀፋቸውና እጆቹንም አንስቶ እንደባረካቸው ቅዱስ ማርቆስ ይመሰክራል (ማር 10:16)። ይህም የሚያሳየው ፣ ቡራኬ የእርሱ ቀጥተኛና የማይለወጥ ተግባር መሆኑንና በመስቀሉ ሞት ከመፈጸሙ በፊት ጀምሮ ጸጋውን በእጅ መባረክ በኩል ለምእመናን ይፈጽም እንደነበር ነው።
        </Text>

        <Text style={styles.para}>
          ከሞት ተለይቶ ከተነሳ በኋላም ፣ ጌታችን ከደቀ መዛሙርቱ ለመለየትና ወደ ሰማያት ከማረጉ በፊት ታላቅና የመጨረሻውን የቡራኬ ሥርዓት ፈጸመ። ቅዱስ ሉቃስ እንደሚመሰክረው ፣ ክርስቶስ ደቀ መዛሙርቱን ወደ ቢታንያ አውጥቶ እጆቹን አንስቶ እንደባረካቸው ፣ በሚባርካቸውም ጊዜ ከእነርሱ ተለይቶ ወደ ሰማይ እንዳረገ ዘግቧል (ሉቃ 24:50-51)። የክርስቶስ ወደ ሰማይ ማረግ የቡራኬው ፍጻሜ መሆኑ ፣ በረከትና ሰላም ከሰማይ ወደ ምድር እንዲሰፍን ያለውን መለኮታዊ ፈቃድ ያመለክታል።
        </Text>

        <Text style={styles.para}>
          ስለዚህም ፣ የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ካህናት ዛሬም ምእመናንን የሚባርኩት በጌታችን በኢየሱስ ክርስቶስ በተሠራው ፍጹም ሥርዓት መሠረት ነው። ካህናት አባቶች ከክርስቶስ በወረሱት <T>ሥልጣነ ክህነት</T> አማካይነት ፣ እጆቻቸውን በማመሳቀል መስቀሉን በመዘርጋት ይሰጣሉ። ይህም ምእመናን በመስቀል ላይ ባለው ድል ተካፋይ መሆናቸውን እና በጸጋው የተባረኩ መሆናቸውን የሚያሳይ ነው። የመስቀል ቡራኬ የሰላም ፣ የኃጢአት ስርየት እና የመንፈሳዊ ብርታት ዘለዓለማዊ መገለጫችን ነው።
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = themedCreate({
  container: { flex: 1, backgroundColor: COLORS.bg },
  content: { paddingHorizontal: 16, paddingTop: 28, paddingBottom: 50 },
  title: { fontSize: 28, fontWeight: '700', lineHeight: 48, color: COLORS.teal, textAlign: 'center', marginBottom: 18 },
  divider: { height: 1, backgroundColor: COLORS.line, marginBottom: 34 },
  headingWrap: { flexDirection: 'row', alignItems: 'center', marginTop: 26, marginBottom: 22 },
  headingBar: { width: 5, alignSelf: 'stretch', borderRadius: 3, backgroundColor: COLORS.teal, marginRight: 14 },
  headingText: { flex: 1, fontSize: 26, fontWeight: '800', lineHeight: 52, color: COLORS.text },
  para: { fontSize: 18, lineHeight: 42, color: COLORS.text, textAlign: 'justify', marginBottom: 30 },
  term: {
    color: COLORS.tealDark,
    fontWeight: '700',
    textDecorationLine: 'underline',
    textDecorationStyle: 'dotted',
    textDecorationColor: COLORS.tealDark,
  },
});