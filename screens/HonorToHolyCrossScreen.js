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

export default function HonorToHolyCrossScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.title}>ለቅዱስ መስቀል የሚገባው ክብርና ምስጋና</Text>
        <View style={styles.divider} />

        {/* 1 */}
        <Heading>የመድኃኒተ ዓለም ዙፋን እና ስግደት</Heading>

        <Text style={styles.para}>
          እኛ የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ልጆች ፣ ለቅዱስ መስቀል የምንሰግደው በታላቅ የሃይማኖት ምስጢር ተረድተን ነው። መዝሙረኛው ዳዊት "ወደ ማደሪያዎቹ እንገባለን እግሮቹ በሚቆሙበት ስፍራ እንሰግዳለን" መዝ 131:7 እንዳለ ፣ መስቀሉ የዘባን ኪሩብ ጌታ እግሮች ተቸንክረው የቆሙበት የተቀደሰ ስፍራ ነው። ይህ እንጨት ጌታችን ኢየሱስ ክርስቶስ ሥጋን ተዋሕዶ ፣ የዓለምን ሁሉ ዕዳ ተሸክሞ ያረፈበት ፣ የቤዛነት ሥራው ፍጻሜ ያገኘበት የክብር ዙፋኑ ነው። ስለዚህ ለቅዱስ መስቀል የምናቀርበው የአክብሮት ስግደት ለተሰቀለው አምላክ የሚገባውን የክብር ስግደት ያመለክታል።
        </Text>

        <Text style={styles.para}>
          ጌታችን በመስቀል ላይ የዋለው የሰውን ልጅ ከዘለዓለም ሞት ለማዳን ስለሆነ ፣ መስቀሉ የእግዚአብሔር የመውረድ እና የትሕትና ጫፍ ነው። በዘለዓለማዊ ክብሩ የማይለወጠው አምላክ ፣ እኛን ከፍ ለማድረግ ሲል የኀፍረት መሣሪያ የነበረውን መስቀል ፣ የክብር ምልክት አድርጎ ቀድሶታል። በመሆኑም መስቀሉ በዓይን የምናየው ፣ በእጅ የምንዳብሰው ፣ በልብ ደግሞ የምናስበው የእግዚአብሔር <T>ውለታ</T> እና ፍቅር መግለጫ ነው።
        </Text>

        <Text style={styles.para}>
          እያንዳንዱ የእምነት ምልክት (<T>ማተብ</T>) ስናደርግ መስቀሉን እንሳለመዋለን ፤ ምክንያቱም እግሮቹ የቆሙበት ስፍራ ስለሆነ በዐይነ ሕሊናችን የቤዛችንን ቅዱስ ሥጋና ክቡር ደም እናስባለን። ይህን በመስገድ የምንቀበለው በረከት የዓለምን ሕይወት የሰጠው የመድኃኒታችንን መስዋዕትነት ያለማቋረጥ ማስታወስ ነው። ስለዚህ የአምልኮአችን ማዕከል እርሱ ነው ፤ መስቀሉ ደግሞ ወደ እርሱ የምንመለከትበትና ክብሩን የምንገልጽበት መንፈሳዊ መሣሪያ ነው።
        </Text>

        {/* 2 */}
        <Heading>የእግዚአብሔር ፍቅር መታሰቢያ</Heading>

        <Text style={styles.para}>
          ቅዱስ መስቀልን የምናከብርበት አንደኛው ታላቅ ምክንያት የእግዚአብሔርን የማያልቅ ፍቅር የምናስብበት መሆኑ ነው። ቅዱስ ዮሐንስ ወንጌላዊ እንዳስተማረን "እርሱ ስለ እኛ ነፍሱን አሳልፎ ሰጥቶአልና በዚህ ፍቅርን አውቀናል" 1ኛ ዮሐ 3:16። ፍቅር በቃል ብቻ ሳይሆን በተግባር የተረጋገጠው በመስቀል ላይ ነው። ጌታችን ኢየሱስ ክርስቶስ ነፍሱን ስለወዳጆቹ ከመስጠት ይልቅ የሚበልጥ ፍቅር እንደሌለ አስረድቶናል ዮሐ 15:13። ይህ የመስቀል ፍቅር በረቂቅ ጥበብ የተሞላ ፣ ከአዳም ጀምሮ እስከ መጨረሻው ትውልድ ድረስ የዘለቀውን የሰው ልጅ ዕዳ ለመክፈል የተከፈለ ዋጋ ነው።
        </Text>

        <Text style={styles.para}>
          ፍቅር የሚለካው በተከፈለው ዋጋ ነውና ፣ የመስቀሉ መስዋዕትነት የእግዚአብሔር ፍቅር ጥልቀትና ስፋት ነው። እኛ ኃጢአተኞች ሳለን ፣ ከእግዚአብሔር ጋር ስንጣላ ፣ እርሱ አንድ ልጁን እስከ መስቀል ሞት ድረስ አሳልፎ በመስጠት የጠፋውን ሰውነት አስታርቋል። የቤተ ክርስቲያናችን ሊቃውንት ይህንን ድርጊት <T>የራስን ባዶ ማድረግ</T> (ኬኖሲስ) የመጨረሻው ደረጃ አድርገው ይገልጹታል።
        </Text>

        <Text style={styles.para}>
          በመስቀሉ ላይ የተገለጸው ፍቅር የሕግ ፍጻሜ ሲሆን ፣ የሰው ልጅ በእግዚአብሔር ዘንድ ምን ያህል ክቡር እንደሆነ ያሳያል። ስለዚህ መስቀልን በማክበር ፣ ያንን የማይነገር ፍቅር ፣ ያንን ምትክ የሌለው የድኅነት ስጦታ አጥብቀን እንጠብቃለን። ይህ መታሰቢያ በፍጹም ልባችን ፣ በፍጹም ኃይላችን አምላካችንን እንድንወድ የሚያስገድድ የጸጋ ማኅተም ነው።
        </Text>

        {/* 3 */}
        <Heading>የድልና የነጻነት ዓርማ</Heading>

        <Text style={styles.para}>
          ቅዱስ መስቀል የጥንት ጠላት ዲያብሎስ ያፈረበት ፣ ሞተ ነፍስን ድል የነሳበት እና የኃጢአት ኃይል የተሰበረበት የዘለዓለም የድል ዓርማ ነው። ሐዋርያው ቅዱስ ጳውሎስ ክርስቶስ በእኛ ላይ የነበረውን የሚቃወመንን በትእዛዛት የተጻፈውን <T>የዕዳ ጽሕፈት</T> ደምስሶ በመስቀሉ ላይ እንደሰቀለው ያስረዳል ቆላ 2:14። ይህ የዕዳ ጽሕፈት በአዳም ውድቀት ወደ እኛ የመጣው ፣ በሕግ መፈጸም ያልተቻለው ፍርድ ሲሆን ፣ በክርስቶስ ደም በመስቀል ላይ ተቀዶ ከሕይወታችን ተወግዷል።
        </Text>

        <Text style={styles.para}>
          ጌታችን በመስቀሉ ላይ ሞትን በሞቱ ደመሰሰ። ለዘመናት በሰው ላይ ነግሦ የነበረው የሞት ሥልጣን በመስቀል ኃይል ተሸሯል። በዚህም ምክንያት ቤተ ክርስቲያን "ሞት ሆይ ፥ መውጊያህ የት አለ? ሲኦል ሆይ ፥ ድል መንሣትህ የት አለ?" 1ኛ ቆሮ 15:55 በማለት በድል አድራጊነት ትዘምራለች። የመስቀሉ ድል መንፈሳዊ ነጻነታችን የጀመረበት ነው።
        </Text>

        <Text style={styles.para}>
          ዛሬ እኛ ምእመናን በመስቀሉ ስናማትብ ፣ የዚህን የድል ኃይል እንለማመዳለን። ዲያብሎስ ኃይሉን ያጣበት ፣ የዋረደበትና ያፈረበት መስቀል እንደ ጢስ ተንኖ እንዲሸሽ ያደርገዋል። መስቀል የክርስቲያን መሣሪያ ነው ፤ ይህም ከፈተናዎችና ከክፉ መናፍስት ሁሉ የሚጠብቅ ፣ የምድራዊም ሆነ የመንፈሳዊ ጦርነት ጋሻ ነው።
        </Text>

        {/* 4 */}
        <Heading>የእናትነትና ትሕትና ማኅተም</Heading>

        <Text style={styles.para}>
          መስቀሉ የጌታችንን ታላቅ ትሕትና የመጨረሻ ማረጋገጫ የምናስብበት ነው። እርሱ "ከእግዚአብሔር ጋር መተካከልን መቀማት እንደሚገባ ነገር አልቆጠረውም" ፊል 2:6። ነገር ግን የባሪያን መልክ ይዞ ፣ ራሱን ዝቅ አድርጎ ለሞት ፣ ይኸውም <T>የመስቀል ሞት</T> እንኳ የታዘዘ ሆነ ፊል 2:8። ይህ ትሕትና የሰው ልጅ ወደ ቀድሞ ክብሩ ለመመለስ የተከፈለ እጅግ ከባድ መስዋዕትነት ነው።
        </Text>

        <Text style={styles.para}>
          በተጨማሪም መስቀል የቅድስት ድንግል እመቤታችንን <T>የእናትነት</T> ምሥጢር የምናስታውስበት ነው። ጌታ በመስቀል ላይ ተሰቅሎ ሳለ ፣ እናቱን እና ይወደው የነበረውን ደቀ መዝሙር በአጠገቡ ቆመው ሲያይ ፣ እናቱን ለደቀ መዝሙሩ <T>እናትህ እነኋት</T> በማለት ለእኛ ሁሉ መንፈሳዊ እናት እንድትሆን አዋጀ ዮሐ 19:26-27።
        </Text>

        <Text style={styles.para}>
          በዚህ ታላቅ ሰዓት ፣ የመስቀሉ ሥቃይ በታላቅ የቤተ ክርስቲያን ምሥጢር ተፈትቷል። የሰው ልጅ በመስቀሉ ከእግዚአብሔር ጋር እንደታረቀ ሁሉ ፣ በቅድስት ድንግል ማርያምም <T>የመንፈስ እናትነት</T> ሥር ተጠቅልሏል። መስቀሉ የእኛን የሥጋ እና የመንፈስ ድኅነት የሚያረጋግጥ የእግዚአብሔር ትሕትናና የእመቤታችን ምልጃ መጀመሪያ ነው።
        </Text>

        {/* 5 */}
        <Heading>የመንፈሳዊ ኃይል ምንጭ</Heading>

        <Text style={styles.para}>
          ቅዱስ ጳውሎስ "የመስቀሉ ቃል ለሚጠፉት ሞኝነት ፥ ለእኛ ለምንድን ግን የእግዚአብሔር ኃይል ነውና" 1ኛ ቆሮ 1:18 በማለት መስቀል የክርስቲያኖች የኃይል ምንጭ መሆኑን አውጇል። ዓለማዊ አስተሳሰብ መስቀልን እንደ ሽንፈት ወይም እብደት ሊቆጥረው ቢችልም ፣ ለእኛ ለተዋሕዶ ልጆች ግን ከኃጢአትና ከሰይጣን መረብ የሚያወጣን ፣ በጸጋ የሚያበረታን መንፈሳዊ ብርታት ነው።
        </Text>

        <Text style={styles.para}>
          ይህ የመስቀሉ ኃይል ከየትኛውም ምድራዊ ኃይል የላቀ ነው። እርሱ ኃጢአትን ይደመስሳል ፣ ፍርሃትን ያስወግዳል ፣ ተስፋን ያድሳል እንዲሁም በክርስቶስ በድል አድራጊነት እንድንኖር ያስችለናል። በንስሐና በምግባር የተመሰረተ ሕይወት የምንኖረውም በዚሁ የመስቀል ኃይል ተደግፈን ነው።
        </Text>

        <Text style={styles.para}>
          ስለዚህ ፣ በመስቀል ስም የምናደርገው ጸሎትና የምንፈጽመው ተግባር ሁሉ የሚከናወነው ፣ በጌታችን መከራና ሞት በተቀዳጀው የማይመረመር <T>የመለኮታዊ ኃይል</T> ነው። በክርስቶስ መስቀል የማናምን ከሆነ ድኅነት የለንም ፤ በእርሱ ኃይል ግን ለዘለዓለም ሕይወት ጸንተን እንቆማለን።
        </Text>

        {/* 6 */}
        <Heading>መመኪያችንና መከታችን</Heading>

        <Text style={styles.para}>
          ቅዱስ መስቀል ለእኛ መመኪያችንና የመጨረሻ የሕይወታችን ዓላማ ነው። ሐዋርያው "ዓለም ለእኔ የተሰቀለበት እኔም ለዓለም የተሰቀልሁበት ከጌታችን ከኢየሱስ ክርስቶስ መስቀል በቀር ሌላ ትምክህት ከእኔ ይራቅ" ገላ 6:14 በማለት የክርስቲያንን የትምክህት ማዕከል በግልጽ አስቀምጧል። መስቀሉ ትምክህታችን የሆነው ፣ ዓለማዊ ነገሮችና ምኞቶች ሁሉ ለእኛ እንደሞቱና እኛም ለዓለም የሞትንበት መንፈሳዊ ጥምቀት ስለሆነ ነው።
        </Text>

        <Text style={styles.para}>
          ጌታችን ደቀ መዛሙርቱን "ራሱን ይካድ መስቀሉንም ተሸክሞ ይከተለኝ" ማቴ 16:24 በማለት የመስቀልን ሸክም እያንዳንዱ ክርስቲያን ሊሸከመው የሚገባውን የዕለት ተዕለት ችግር ፣ ፈተናና ራስን መካድ አድርጎ አስረድቷል። መስቀልን መሸከም ማለት በሕይወታችን የሚገጥሙንን መከራዎች ለክርስቶስ ብለን በትዕግሥት መቀበል ፣ ከዚህ ዓለም ክፋት መለየት ማለት ነው።
        </Text>

        <Text style={styles.para}>
          በመጨረሻም ፣ መስቀሉ የዓላማችን መገለጫ ነው። መስቀሉን ያልያዘ ክርስቲያን ሊሆን እንደማይገባው ጌታችን አጥብቆ አስተምሯል ማቴ 10:38። ስለዚህ ለቅዱስ መስቀል የምንሰጠው ክብር የምድራዊ ሕይወታችን የመጨረሻ ግብ ወደሆነው ወደ <T>ዘለዓለማዊቷ ኢየሩሳሌም</T> እንድንደርስ የሚያስችል ፣ የማያወላውል የእምነት ፣ የፍቅርና የድል ማኅተም ነው።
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