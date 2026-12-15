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

export default function SacramentPriesthoodScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Title */}
        <Text style={styles.mainTitle}>ምስጢረ ክህነት</Text>
        <View style={styles.divider} />

        {/* Heavenly foundation */}
        <H2>የክህነት ሰማያዊ መሠረት</H2>
        <P>
          ክህነት በቅድስናና በዘላለማዊነት የተመሠረተ የእግዚአብሔር አገልግሎት ሲሆን ፥ ምድራዊ አምሳል ሳይሆን የሰማያዊው ሥርዓት ታማኝ ነጸብራቅ ነው።
          መጀመሪያው በላይ በኢየሩሳሌም ሰማያዊት ነው ፤ ይህም መለኮታዊው አምልኮ ዘወትር በሚፈጸምበት ሥፍራ ነው። አራቱ እንስሶች እና ሀያ አራቱ
          ሽማግሌዎች የዘላለም ጌታን እያመለኩ <T>ቅዱስ ቅዱስ ቅዱስ</T> እያሉ ቀንና ሌሊት የሚያቀርቡት አገልግሎት ለምድራዊው ቅዳሴ እና ሥርዓተ ክህነት
          ቀዳሚ ምሳሌ ነው። የእኛ አገልግሎት ከማያልቀው የሰማያዊው አገልጋይነት ምንጭ የቀዳ ነው።
        </P>
        <P>
          የሀያ አራቱ ሽማግሌዎች በዙፋኑ ፊት ወድቆ አክሊላቸውን የማንበርከክ ተግባር የዘላለማዊ አምልኮ እና ፍጹም ተገዥነት መግለጫ ነው። ይህ ድርጊት
          ሥልጣንና ክብር ሁሉ በፈጣሪ እጅ መሆኑን የሚያረጋግጥ ሲሆን ፥ የክህነት አገልግሎትም በፍጹም ትሕትና እግዚአብሔርን የማገልገል ዓላማ እንዳለው
          ያስረዳል። ስለዚህ በምድር ላይ ያለ ማንኛውም ካህን በሰማይ ከሚከናወነው ክብር የተሞላበት አገልግሎት ጋር መንፈሳዊ ግንኙነት እንዳለው መገንዘብ
          ይገባል።
        </P>
        <P>
          ምድራዊው <T>ምስጢረ ክህነት</T> የተመሠረተው የሰውን ልጆች ከኃጢአት ባርነት ነፃ አውጥቶ ወደ ዘላለማዊው የሰማይ መንግሥት እንዲደርሱ ለማስቻል
          ነው። ካህኑ በምድር ላይ የቆመው በሰማይ ባለው መሠዊያና መቅደስ ፊት የሚደረገውን ዘላለማዊ አገልግሎት በምሳሌና በምስጢር እንዲያከናውን ነው።
          የቤተ ክርስቲያን አገልግሎት ሁሉ የሰማያዊው ቅድስና ማረፊያ እንጂ የሰው ፈጠራ ወይም ምድራዊ ሥልጣን አይደለም።
        </P>

        {/* Melchizedek and Aaron */}
        <H2>መልከ ጼዴቅና የአሮን ሥርዓተ ክህነት</H2>
        <P>
          በምድር ላይ በሥልጣነ ክህነት መጀመሪያ የሚጠቀሰው <T>የሳሌም ንጉሥና የልዑል እግዚአብሔር ካህን</T> የነበረው መልከ ጼዴቅ ነው። እርሱ በሥርዓቱ
          ልዩ ፣ ከዘር ሐረግ ነጻ የሆነና በክርስቶስ ዘላለማዊ ክህነት ላይ ታላቅ ትንቢታዊ ጥላ ያሳረፈ ነበር። እርሱም እንጀራንና የወይን ጠጅን አውጥቶ
          ለአብርሃም ባርኮታል ፤ ይህም የሐዲስ ኪዳን መሥዋዕት የሆነውን <T>ምስጢረ ቁርባን</T> በግልጽ አስቀድሞ የገለጸ መሆኑን የቤተ ክርስቲያን ሊቃውንት
          ይመሰክራሉ።
        </P>
        <P>
          ከዚያ በኋላ በኦሪት ሕግ የተቋቋመው የአሮን ክህነት ደግሞ በሥጋዊ ዘር ሐረግ የተገደበ ነበር። ሙሴ በሥርዓተ እግዚአብሔር መሠረት ወንድሙን አሮንንና
          ልጆቹን ለክህነት መርጦ ፣ እነርሱም በሕዝቡና በእግዚአብሔር መካከል ለኃጢአት ይቅርታ መሥዋዕቶችን የማቅረብ ኃላፊነት ነበረባቸው። ይህ ሥርዓት
          ጊዜያዊ እና በምሳሌነት የተሞላ ነበር። ሥጋዊ ደዌን በሰርዓት ያስወግድ እንጂ የኃጢአትን ሥር መንቀል የሚችልበት ኃይል አልነበረውም።
        </P>
        <P>
          በመንፈሳዊ ትንተና የአሮን ክህነት ኃጢአትን በየጊዜው በሚቀርብ ደም አማካኝነት የሚያጥብ ሲሆን ፥ የእውነተኛውን ሊቀ ካህናት የክርስቶስን የማይሻር ፣
          ፍጹም የሆነና <T>ዘላለማዊ መሥዋዕትነትን</T> ፍጻሜውን እስኪያገኝ ድረስ ጥላ ሆኖ አገልግሏል። መልከ ጼዴቅ ግን በዘመናት ውስጥ የክህነትን ዘላለማዊ
          ባህሪ ያሳየ ሲሆን ፥ የመዝሙር ዳዊት መጽሐፍም ክርስቶስን <T>እንደ መልከ ጼዴቅ ሥርዓት አንተ ለዘላለም ካህን ነህ</T> በማለት ምስጢሩን አጥልቋል።
        </P>

        {/* Eternal High Priest */}
        <H2>የዘላለም ሊቀ ካህናት ፥ ጌታችን ኢየሱስ ክርስቶስ</H2>
        <P>
          እውነተኛውንና የማይለወጠውን ክህነት የመሠረተው ጌታችን ኢየሱስ ክርስቶስ ነው። እርሱ <T>ቅዱስ ፣ ያለ ተንኮል ፣ ነውርም የሌለበት</T> እና ከሰው
          ልጆች ኃጢአት የተለየ በመሆኑ ፥ በራሱ ደም ወደ ሰማያዊው መቅደስ በመግባት ፍጹም የሆነውን የዘላለም ስርየት አምጥቷል። ይህ{' '}
          <T>አማናዊው ክህነት</T> የሌሎች ሥርዓተ ክህነቶችን ሁሉ ምሳሌነት ፍጻሜ የሰጠ ሲሆን ፥ እርሱ ብቻ እንደ ሊቀ ካህናት እና እንደ ፍፁም መሥዋዕት ሆኖ
          የቆመበት ነው።
        </P>
        <P>
          የክርስቶስ ክህነት ዘላለማዊነትና ብቸኛ መሆን እርሱ ካህን ፣ መሥዋዕት እና መሠዊያ መሆኑን ያመለክታል። የአዲስ ኪዳን ካህናት የሚመሠረቱት በዘር ሐረግ
          ሳይሆን በጸጋ አማካይነት ነው። እነርሱም በክርስቶስ ሥልጣን ተመስርተው የክርስቶስን መሥዋዕትነት በምስጢረ ቁርባን አማካይነት የሚያሳዩ ናቸው እንጂ አዲስ
          መሥዋዕት አያቀርቡም። የኢየሱስ ክርስቶስ የክህነት ሥራ አንድ ጊዜ ተፈጽሞ የማይደገም ዘላለማዊ ነው።
        </P>
        <P>
          ጌታችን ኢየሱስ ክርስቶስ በመስቀል ላይ የተሰዋው መስዋዕትነት ፥ በአሮን ሥርዓት የነበረውን የመሥዋዕት መድገም አብቅቶአል። እርሱ ራሱን አሳልፎ በመስጠት
          የሕጉን ፍጻሜ ባመጣ ጊዜ ፥ <T>መጋረጃው ከላይ ወደ ታች ለሁለት ተቀደደ</T>። ይህ ድርጊት ወደ እግዚአብሔር መንግሥት የሚያስገባ አዲስና ሕያው መንገድ
          መከፈቱን ፣ እንዲሁም የሰው ልጆች ሁሉ ወደ ቅድስተ ቅዱሳን ለመግባት የሚያስችላቸው ብቸኛው <T>ሊቀ ካህናት</T> እርሱ መሆኑን ያረጋግጣል።
        </P>

        {/* Apostolic succession */}
        <H2>ሐዋርያዊው የሥልጣነ ክህነት ውርስ</H2>
        <P>
          ጌታችን ኢየሱስ ክርስቶስ ከትንሣኤው በኋላ ቅዱሳን ሐዋርያትን መርጦ በታላቅ ሥልጣን መሾሙ ለሐዲስ ኪዳን ክህነት መሠረት ነው። ይህ ሥልጣን የኃጢአት ይቅርታን
          የመስጠት (<T>የምታስሩት ሁሉ የታሰረ ይሆናል ፤ የምትፈቱትም ሁሉ የተፈታ ይሆናል</T>) ፣ በመንፈስ ቅዱስ አማካይነት በሽታን የመፈወስ ፣ እንዲሁም ደዌንና
          ሕማምን የማስወገድ ኃይልን ያካትታል። ይህ ሥልጣን ለቤተ ክርስቲያን አገልግሎት የሚሰጥ ሲሆን ፥ የክርስቶስን የቤዛነት ሥራ በምድር ላይ ማስቀጠልን
          ያስችላል።
        </P>
        <P>
          ሐዋርያት የክርስቶስን ሥልጣነ ክህነት ለተተኪያቸው ያስተላለፉት <T>በእንብሮተ እድ</T> (በእጅ መጫን) ሥርዓት አማካይነት ነው። ይህ የሥልጣን ውርስ
          በአካላዊ ግንኙነት አማካይነት መንፈስ ቅዱስንና የሐዋርያዊውን የክህነት አገልግሎት አቅም ከትውልድ ወደ ትውልድ ለማስተላለፍ የተቋቋመ የማይቋረጥ ሰንሰለት
          ነው። ለዚህም ማረጋገጫ የሰባቱ ዲያቆናት መሾም ምሳሌ ነው ፤ ሐዋርያት ከጸለዩ በኋላ እጃቸውን ጭነውባቸው ለዚያ አገልግሎት ሾሟቸዋል።
        </P>
        <P>
          የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ይህንን ሐዋርያዊ ሥርዓት በጥብቅ በመጠበቅ ፥ ዛሬም ድረስ <T>በእንብሮተ እድ</T> አማካይነት ሦስቱን
          የክህነት ደረጃዎች ትሾማለች። እነርሱም ፦ የሐዋርያት ተተኪ የሆነው <T>ኢጲስ ቆጶስ</T> (ሊቀ ካህናት/ጳጳስ) ፣ የሐዋርያትን ተግባር የሚፈጽመው{' '}
          <T>ቀሲስ</T> (ቄስ/ፕሬስቢተር) እና የአገልግሎት ረዳት የሆነው <T>ዲያቆን</T> ናቸው። እነዚህ ሦስቱ ቅዱሳት ደረጃዎች የክርስቶስን አካል
          የሚመሩበትን ፥ ሥርዓተ አምልኮን የሚፈጽሙበትንና ምስጢራተ ቤተ ክርስቲያንን የሚያገለግሉበትን ኃይልና ጸጋን ከመለኮታዊ ምንጭ ያገኛሉ።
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