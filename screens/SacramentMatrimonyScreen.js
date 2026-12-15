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

export default function SacramentMatrimonyScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Title */}
        <Text style={styles.mainTitle}>ምስጢረ ተክሊል፡ የሕይወት ኪዳንና የቅድስና መሠረት</Text>
        <View style={styles.divider} />

        {/* Divine blessing and covenant */}
        <H2>የመለኮታዊ በረከትና የኪዳን መሠረት</H2>
        <P>
          ቅዱስ ጋብቻ ምስጢረ ተክሊል የሚባለው ፣ በመጀመሪያው አዳምና ሔዋን ላይ በእግዚአብሔር አምላክ የተመሠረተ ሕጋዊ ኪዳን ነው። ይህም አምላካዊ ድርጊት
          ሰው ብቻውን ይኖር ዘንድ መልካም እንዳልሆነ በመወሰን ፣ ‘የሚመቸውን ረዳት’ ከጎኑ በመፍጠር ተፈጸመ። ይህ ፈቃድ የተሰጠው ከፈጣሪ በረከትና ፈቃድ እንጂ
          ከሰዎች ሥጋዊ ፍላጎት ብቻ እንዳልሆነ የሥርዓተ ቤተክርስቲያን ትምህርት ያረጋግጣል። የሰው ልጅ የመጀመሪያ መገጣጠም ከመፈጠሩ ጋር በተያያዘ ፣
          እግዚአብሔር <T>ወንድና ሴት</T> አድርጎ የፈጠራቸውን ባረካቸው ፤ <T>ብዙ ተባዙ</T> የሚለውንም ኃላፊነት የሰጠው ለቅድስናና ለሕይወት ቀጣይነት ነው።
        </P>
        <P>
          የእግዚአብሔር ልጅ ጌታችን ኢየሱስ ክርስቶስ በሥጋ በመገለጡ ፣ ይህንን የመጀመሪያውን ኪዳን በወንጌል ቃል ደግሞ አጸናው። እርሱም{' '}
          <T>እግዚአብሔር ያጣመረውን እንግዲህ ሰው አይለየው</T> ሲል ፣ የትዳር አንድነትን ከአምላካዊ ጥምረት ጋር አቆራኘው። የጋብቻ ምሥጢር የሁለት አካላት
          ውህደት ብቻ ሳይሆን ፣ እግዚአብሔር ወደ ዓለም ያስገባው ታላቅ ‘ምሥጢረ መንግሥት’ መሆኑን አብራርቷል።
        </P>
        <P>
          ከዚህ በተጨማሪ በቃና ዘገሊላ ሠርግ ላይ መገኘቱ ፣ በሕግ ቤተክርስቲያን የሚፈጸመው ጋብቻ ቅዱስ መሆኑን በተግባር ያረጋገጠበት ታላቅ የሥርዓት ማረጋገጫ
          ነው። ጌታ የፈጸመው የመጀመሪያው ተአምር የሠርግ ቤቱን ከኃፍረት በመጠበቅ ፣ ጋብቻን በመለኮታዊ <T>ትስብዕት</T> ጊዜ ከጀመራቸው ቅዱሳን ሥራዎች አንዱ
          መሆኑን ያመለክታል። በመሆኑም ቤተክርስቲያናችን ምስጢረ ተክሊልን ከሰባቱ አበይት ምስጢራት መካከል አንዱ አድርጋ የምትቆጥረው ፣ መሠረቱ በአምላካዊ
          በረከት እና በክርስቶስ ማረጋገጫ ላይ የተመሠረተ በመሆኑ ነው።
        </P>

        {/* Christ and the Church as model */}
        <H2>የክርስቶስና የቤተክርስቲያን ምሳሌነት በጋብቻ</H2>
        <P>
          ሐዋርያው ቅዱስ ጳውሎስ የክርስቲያኖችን ጋብቻ ከሁሉ የላቀ ምሳሌነት ጋር አቆራኝቶታል። <T>ይህ ምሥጢር ታላቅ ነው ፥ እኔ ግን ይህን ስለ ክርስቶስና ስለ
          ቤተ ክርስቲያን እላለሁ</T> ሲል ፣ ባልና ሚስት በመንፈሳዊ ሕይወት የገነቡት አንድነት የክርስቶስና የሙሽራይቱ የቤተክርስቲያን ያለውን የማይነጣጠል ፍቅርና
          ኪዳን የሚያንጸባርቅ መሆኑን አስተምሯል። በዚህም መሠረት ባል በሚስቱ ላይ ያለው ፍቅርና እንክብካቤ ፣ ክርስቶስ ቤተክርስቲያንን ያለ ነውርና ያለ እድፍ
          ለማቅረብ ራሱን እስከ መስጠት የደረሰውን ታላቅ ውዴታ መምሰል አለበት።
        </P>
        <P>
          በዚህ አምላካዊ ምሳሌነት ፣ የትዳር አጋሮች አንድ ሥጋ መሆናቸው በቃልና በግብር መረጋገጥ አለበት። ባል ሚስቱን እንደ <T>ገዛ ሥጋው</T> እንዲወድድ
          ሲታዘዝ ፣ ሚስትም ባሏን እንድትታዘዝ እና እንድትፈራ ተመክራለች። ይህ ፍርሃት በባል የበላይነት የመጣ የባርነት ፍርሃት ሳይሆን ፣ ባል የክርስቶስ ምሳሌ
          ሆኖ በቤተሰቡ ውስጥ ያለውን የመንፈሳዊ መሪነት ኃላፊነት በማክበር የሚመጣ ፣ በቅድስናና በታማኝነት ላይ የተመሠረተ አክብሮት ነው።
        </P>
        <P>
          የሕይወት ኪዳናቸው በመንፈሳዊ አንድነት የተሳሰረ በመሆኑ ፣ ተጋቢዎች በክርስቶስ ፍቅር እንደተጠመዱ ፣ በጋራ ንስሓና በጸሎት ሕይወታቸውን ማጽናት
          ይገባቸዋል። የቤተሰብ ሕይወት ቅድስና ቤተክርስቲያንን የሚመሰርት በመሆኑ ፣ በውስጧ የሚኖረው ኅብረት የእግዚአብሔር መንግሥት ምሳሌና መገለጫ ነው።
          በመሆኑም ፣ በጋብቻ ውስጥ ያለ ፍቅር ፣ ትዕግስት ፣ ይቅርታና የአገልግሎት መንፈስ የክርስቶስን ምሳሌነት ወደ ምድራዊ ኑሮ መተርጎም ነው።
        </P>

        {/* Spiritual meaning */}
        <H2>የምስጢረ ተክሊል መንፈሳዊ ትርጉም</H2>
        <P>
          <T>ተክሊል</T> ማለት ዘውድ ወይም አክሊል ማለት ሲሆን ፣ በቤተክርስቲያናችን ሥርዓት ጋብቻ የሚፈጽሙት ባልና ሚስት የሚደፉት አክሊል ለምስጢሩ ታላቅነት
          መንፈሳዊ ትርጉም ይሰጣል። ይህ አክሊል በቀደመው ዘመን የሰማዕታት የድል አክሊል እንደነበረው ሁሉ ፣ በትዳር ውስጥ ያለውን የትዕግስት ፣ የታማኝነትና
          የንጽሕና ጦርነት ድል በማድረግ ለሚያገኙት መንፈሳዊ ሽልማት ምልክት ነው። በተጨማሪም አክሊሉ ለባል የክርስቶስን የካህንነትና የንጉሥነት ምሳሌነት
          የሚያስታውስ ሲሆን ፣ ለሚስት ደግሞ የቤተክርስቲያንን የክብርና የቅድስና ቦታ ያሳያል።
        </P>
        <P>
          ምስጢረ ተክሊል ሰማያዊ መሠረት ያለው በረከት በመሆኑ ፣ ተጋቢዎች በእግዚአብሔር ፊትና በቤተክርስቲያን ፊት ዘለዓለማዊ ቃል ኪዳን ይፈጽማሉ። ይህም ኪዳን
          በሕይወት ዘመናቸው ሁሉ በሐሴትም በፈተናም ጊዜ እርስ በእርሳቸው ተያይዘው በመንፈሳዊ ሕይወት እንዲያድጉ ያሳስባል። በቅዱስ ቅብዐ ሜሮን እንደተቀበሉ ሁሉ ፣
          በተክሊል ሥርዓት የሚሰጠው መንፈሳዊ ጸጋ በትዳር ሕይወታቸው ሁሉ ከእግዚአብሔር ጋር የሚያገናኛቸውን የመንፈስ ቅዱስ ስጦታ ያጠናክራል።
        </P>
        <P>
          ይህ ምሥጢር ባልና ሚስትን ለዘለዓለማዊነት የሚያዘጋጅ መሆኑን ስንረዳ ፣ ሥጋዊ ፍላጎት ብቻ የጋብቻ ዓላማ እንዳልሆነ እናምናለን። ይልቁንም ፣ በጋብቻ
          ውስጥ ያለው የጾታ ግንኙነት ራሱ <T>ንጹሕና ክቡር</T> መሆኑን የቤተክርስቲያን ትምህርት ያረጋግጣል። ቅድስና የተላበሰ የጋራ ሕይወት እንዲመሩ የሚረዳቸው
          ሲሆን ፣ ልጆችን በመንፈሳዊ ሕይወት በማሳደግ ደግሞ <T>ቅድስት ቤተሰብ</T>ን በመገንባት ፣ የዓለምን ብርሃንነት ያሳያል።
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