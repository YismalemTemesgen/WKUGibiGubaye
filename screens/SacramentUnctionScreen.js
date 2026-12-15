import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { themedCreate } from '../ThemeContext';

const COLORS = {
  bg: '#FFFFFF',
  title: '#1FA394',
  term: '#00796B',
  text: '#1B1B1B',
  muted: '#6B7280',
  line: '#E3E6E8',
};

/* ---------- small building blocks ---------- */

// Highlighted term: bold teal with dotted underline
const T = ({ children }) => <Text style={styles.term}>{children}</Text>;

// Normal paragraph
const P = ({ children, style }) => <Text style={[styles.paragraph, style]}>{children}</Text>;

// Big section heading with teal bar on the left
const H2 = ({ children }) => (
  <View style={styles.h2Row}>
    <View style={styles.bar} />
    <Text style={styles.h2Text}>{children}</Text>
  </View>
);

/* ---------- screen ---------- */

export default function SacramentUnctionScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Title */}
        <Text style={styles.mainTitle}>ምስጢረ ቀንዲል ፡ ቅብዐ ፈውስ</Text>
        <View style={styles.divider} />

        {/* Holy Spirit anointing */}
        <H2>የመንፈስ ቅዱስ ቅብዓት ፡ ቅዱስ ትእዛዝ</H2>
        <P>
          ምስጢረ ቀንዲል ወይም ቅብዐ ፈውስ የሰባቱ ምስጢራተ ቤተክርስቲያን አንዱ ሲሆን ፣ የሰውነት ደዌን ከመፈወስ ባሻገር የነፍስን ደዌ ማለትም ኃጢአትን
          ለማስተሰረይ በልዑል እግዚአብሔር የተሰጠን ታላቅ ጸጋ ነው። ይህ ምስጢር የተጀመረው በቃል ኪዳኑ ዘመን ሳይሆን ፣ በወንጌል ብርሃን ዘመን በራሱ በጌታችን
          ኢየሱስ ክርስቶስ ትእዛዝ ነው። ጌታ ከሞት በኋላ ሕይወትን እንደሚሰጥ ሁሉ ፣ በምድርም ላይ ከድካም በኋላ ኃይልን እንደሚሰጥ በማስረዳት ፣ ቅዱሳን ሐዋርያት
          ሕሙማንን በዘይት እየቀቡ እንዲፈውሱ ሥልጣንን ሰጥቷቸዋልና።
        </P>
        <P>
          በቅዱስ ማርቆስ ወንጌል እንደተመሰከረ ፣ <T>ቅዱሳን ሐዋርያት ብዙ አጋንንትን አውጥተው ፣ ብዙ ድውዮችንም ዘይት እየቀቡ እንደፈወሱአቸው</T> ተጽፏል። ይህ
          የጌታ ፈቃድና ሥልጣን ቃል ብቻ ሳይሆን ፣ የተግባር ጸጋ መሆኑን ያመለክታል። በመሆኑም ፣ የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ይህን ምስጢር
          የምትፈጽመው ከዘመነ ሐዋርያት ሳይቋረጥ በመጣው የመንፈስ ቅዱስ ቅብዓት ኃይል አማካኝነት ነው። የዘይቱ መቀባት የኃጢአት ሥርየት ምልክት ሆኖ ፣ ነፍስና ሥጋን
          ለፈውስ የሚያዘጋጅ መለኮታዊ ምሥጢር ነው።
        </P>
        <P>
          ሐዋርያው ቅዱስ ያዕቆብም ለምእመናን የላከው መልእክት የዚህን ምስጢር ቀኖናዊ ሕግጋት በግልጽ አስቀምጧል። <T>ከእናንተ የታመመ ማንም ቢኖር የቤተ
          ክርስቲያንን ሽምግሌዎች ወደ እርሱ ይጥራ ፤ በጌታም ስም እርሱን ዘይት ቀብተው ይጸልዩለት። የእምነትም ጸሎት ድውዩን ያድናል ጌታም ያስነሣዋል ፤ ኃጢአትንም
          ሠርቶ እንደ ሆነ ይሰረይለታል</T> የሚለው ቃል እግዚአብሔር ፣ ምስጢረ ቀንዲል የመጨረሻ ዓላማ የሥጋ ድኅነት ብቻ ሳይሆን ፣ የነፍስ ዕረፍትና የኃጢአት ስርየት
          ጭምር መሆኑን ያስረዳል።
        </P>

        {/* Double work of grace */}
        <H2>የጸጋው ድርብ ሥራ ፡ ስርየት እና ፈውስ</H2>
        <P>
          ምስጢረ ቀንዲል በኦርቶዶክሳዊት ተዋሕዶ እምነት የሁለት-ዓላማ ጸጋ ነው። የመጀመሪያው የሕመምተኛውን ሥጋዊ ደዌ መፈወስ ሲሆን ፣ ሁለተኛውና ዋነኛው ደግሞ
          መንፈሳዊ ደዌን ማለትም በዕውቀትም ሆነ በስንፍና የተሠሩ ኃጢአቶችን ማስወገድ ነው። ቅብዐቱ በራሱ አንዳችም ኃይል የለውም ፣ ይልቁንም ፣ በካህናቱ የሚጸለየው
          የእምነት ጸሎትና የእግዚአብሔር ስም መጥራት ነው የመፈወስና የማስተሰረይ ኃይል ያለው። ቅብዐ ቅዱሱ የመንፈስ ቅዱስን ጸጋ ፣ መለኮታዊ ምሕረትንና የፈውስን ኃይል
          በሥጋ ላይ የሚያሳይ ምሳሌ ነው።
        </P>
        <P>
          ቅዱስ ያዕቆብ የዘይቱ መቀባት ከንስሐ ቀደም ብሎ መፈጸም ያለበትን የኃጢአት ስርየትን እንደሚከተል በግልጽ ጠቅሷል። ኃጢአት የብዙ የሥጋ በሽታዎች ምንጭ
          ስለሆነ ፣ ኃጢአት ሲሰረይ ሥጋም የመዳን ዕድሉ ሰፊ ይሆናል። ይህ ምስጢር ሰው በሕይወቱ የመጨረሻ ሰዓት ላይ ብቻ የሚፈጸም ሳይሆን ፣ በሕመምና በድካም ወቅት
          ሁሉ ሊደገም የሚችል ሲሆን ፣ ለሕሙማን ደካማነት መገለጫ የሆነው የኃጢአት ሥርየት በእምነት ጸሎት አማካኝነት እንደ በረዶ የሚነጻበት ታላቅ የቤተ ክርስቲያን
          ምሥጢር ነው።
        </P>
        <P>
          የቅብዐ ፈውስ ሥርዓት የሚፈጸመው በብዙ ጸሎቶችና ምስጋናዎች ሲሆን ፣ እነዚህ ጸሎቶች ከቤተ ክርስቲያኒቱ የሰባት ምስጢራት ሥርዓት ጋር በጥልቅ የተያያዘ
          ምሥጢራዊ ትርጉም አላቸው። ዘይቱ በካህናት እጅ ሲባረክ ፣ ከምድራዊ ነገርነት ወደ ሰማያዊ ጸጋነት ይቀየራል ፣ ለሕሙማኑም የመዳን ተስፋን ያመጣል። ምስጢረ ቀንዲል
          ለኦርቶዶክሳዊ ምእመን ፣ ከሥጋ ደዌ ባሻገር ፣ በመጨረሻው ፍርድ ቀን የኃጢአት ተራዳኢነት ሆኖ እንዳይቆጠርለት የሚያግዝ ፣ የቤተ ክርስቲያን እናትነት መገለጫ ነው።
        </P>

        {/* Canonical order and priestly service */}
        <H2>ቀኖናዊ ሥርዓትና የካህናት አገልግሎት</H2>
        <P>
          የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ቀኖና መሠረት ፣ ምስጢረ ቅብዐ ፈውስ የሚፈጸምላቸው ሕሙማን በእምነት የጸኑ ፣ የተጠመቁና የቤተ ክርስቲያኒቱን
          ሥርዓት የሚከተሉ መሆን አለባቸው። በተለይ ከመቀበላቸው በፊት ፣ የንስሐን ምስጢር ተቀብለው ኃጢአታቸውን መናዘዝ ይገባቸዋል ፣ ይህም ለሥጋና ለነፍስ ድኅነት
          የሚያስፈልገው ቀዳሚ ዝግጅት ነው። ምስጢረ ቀንዲል የሚፈጸመው በአጥቢያ ቤተ ክርስቲያን ውስጥ ወይም ሕመምተኛው ባለበት ቦታ ሊሆን ቢችልም ፣ የመንፈሳዊ ሥርዓቱ
          ጥልቀት እንዲጠበቅ በአብዛኛው በሰባት ካህናትና በሰባት የተቀደሱ ጸሎቶች አማካኝነት ይፈጸማል ፤ ይህም የሰባቱን ምስጢራት ፍጹምነት የሚያመለክት ነው።
        </P>
        <P>
          ሥርዓቱን የሚመሩት ካህናት በጸሎታቸው የእግዚአብሔርን ቸርነት በመማፀን ፣ በዘይቱ በኩል የመንፈስ ቅዱስን ኃይል እንዲወርድ ያደርጋሉ። በሥርዓቱ ውስጥ ያለው{' '}
          <T>ቀንዲል</T> (መብራት) የክርስቶስን ብርሃን ለዓለም ፣ እንዲሁም የጸሎትና የትጋት ምልክት ነው። ብርሃኑም የሕይወትና የንጽሕና ምልክት ሲሆን ፣ ጌታችን ኢየሱስ
          ክርስቶስ <T>እኔ የዓለም ብርሃን ነኝ</T> ማለቱን ያስታውሰናል። ስለዚህ ፣ የካህናት አገልግሎት የክርስቶስን ፈዋሽ እጅ ለሕሙማኑ የማድረስ ቅዱስ አገልግሎት ነው።
        </P>
        <P>
          ምእመናን በልዩ ልዩ ደዌ ሲጠቁ ወደ ቤተ ክርስቲያናቸው በመሄድ ወይም መልእክተኞችን በመላክ ፣ ቀሳውስቱ በጸሎትና በቅብዐ ቅዱስ ምስጢረ ፈውስን
          እንዲፈጽሙላቸው መጋበዝ ይገባቸዋል። ይህ ምስጢር የካህናት ሥልጣንና የምእመናን እምነት ፍጹም በሆነ አንድነት በመተሳሰር ፣ የእግዚአብሔርን ምሕረትና ቸርነት
          ለተቸገሩት የሚያደርስ የጸጋ ርስት ነውና።
        </P>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = themedCreate({
  container: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { paddingHorizontal: 16, paddingTop: 24, paddingBottom: 48 },

  mainTitle: {
    fontSize: 24,
    lineHeight: 46,
    fontWeight: '600',
    color: COLORS.title,
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.line,
    marginTop: 16,
    marginBottom: 30,
  },

  paragraph: {
    fontSize: 17,
    lineHeight: 34,
    color: COLORS.text,
    textAlign: 'justify',
    marginBottom: 18,
  },

  term: {
    color: COLORS.term,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
    textDecorationStyle: 'dotted',
    textDecorationColor: COLORS.term,
  },

  /* headings */
  h2Row: {
    flexDirection: 'row',
    alignItems: 'stretch',
    marginTop: 26,
    marginBottom: 14,
  },
  bar: {
    width: 5,
    backgroundColor: COLORS.title,
    marginRight: 14,
  },
  h2Text: {
    flex: 1,
    fontSize: 21,
    lineHeight: 42,
    fontWeight: 'bold',
    color: COLORS.text,
  },
});