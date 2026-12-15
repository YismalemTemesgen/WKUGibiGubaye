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

export default function ZenaAbewScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.title}>ዜና አበው</Text>
        <View style={styles.divider} />

        <Text style={styles.para}>
          ዜና አበው በግብጽ በሶሪያና በዮርዳኖስ የቅዱሳን አበው አባባሎችን ፥ ምስክሮችን የሕይወት ተሞክሮዎችንና ልዩ ልዩ ገድሎችን የያዘ ስብስብ ነው። በአራተኛውና በአምስተኛው መቶ አመት ግብጽ ሶርያና የዮርዳኖስ በረሃ በእነ ቅዱስ እንጦንዮስ ፥ መቃርዮስ ፥ ጳኩሚስና አሞን የተጀመረውን የብሕትውናና ገዳማዊ ሕይወት በተከተሉ ገዳማውያን ተሞልተው ነበር። በገዳማትና በገዳማውያን ፥ በባሕታውያንና በመነኮሳት ብዛት ግን ግብጽን የሚያክል አልነበረም። በአራተኛው መቶ ዓመት ግብጽ <T>የባህታውያን ሀገር</T> ተብላ እስከመጠራት ደርሳ ነበር። አንዳንዶቹ የግብጽ ገዳማት እስከ ሠላሳ ሽህ የሚደርሱ ወንዶችና ሴቶች መነኮሳት ስለነበሩባቸው <T>የመላእክት ከተሞች</T> እስከመባል ደርሰው ነበር።
        </Text>

        <Text style={styles.para}>
          አንዳንድ ቅዱሳም አበው የጻፉአቸው መልዕክታት በዘመናቸው ተጽፈው የነበረ ቢሆንም የአብዛኛዎቹ አበው አባባል ምስክርና ትሩፋታቸው በነበሩበት ዘመን ተጽፎ አይቀመጥም ነበር። ስለሆነም ጳላድዮስና ዳሩማሊስ የሚባሉ ቅዱሳን መነኮሳት በግብጽ ገዳማትና በረሃዎች እየዞሩ ያሉትን ከቃላቸው የሞቱትን ደግሞ ከደቀመዛሙርቶቻቸው ብሂላቸውንና ምክራቸውን እንዲሁም የተለየ ሁኔታቸውን ጽፈዋል።
        </Text>

        <Text style={styles.para}>
          የአንዳንዶቹ አበው ብሂል /አባባል/ በቃል ከአንዱ መነኩሴ ወደ ሌላ ሲተላለፍ ይቆይና በኋላ ይጻፉ ነበር። ይህ የአበው ዜና ሕይወት ከተጻፈ በኋላም በሁለት አይነት መልኩ ተዘጋጀ። ይኸውም አንዱ በታወቁ በታላላቅ ቅዱሳን ስም ቅደም ተከተል መሠረት ሲሆን ሌላው ደግሞ አባባሎቹን መነኮሳቱ በሚፈልጉአቸው ርእሰ ጉዳዮች ለምሳሌ እንደ <T>አርምሞ መታዘዝ ትህትና ራስን መግዛት</T> እና በመሳሰሉት ዙሪያ የተሰባሰበና የተዘጋጀ ነው።
        </Text>

        <Text style={styles.para}>
          ዜና አበው በአምስተኛው መቶ ዓመት ገደማ በግብጽ ከተዘጋጀና ከተጻፈ በኋላ ወደ ግሪክ ተተርጉሞአል። ከዚያም በእንግሊዘኛ ተተርጉሞአል። በእንግሊዘኛ የተተረጎመው በሁለት ክፍል ነው። እነዚህ <T>The World of The Desert Fathers</T> እና <T>The Wisdom of The Desert Fathers</T> ናቸው።
        </Text>

        <Text style={styles.para}>
          እንዲሁም ወደ ፈረንሳይኛና ሌሎችም ቋንቋዎች ተተርጉሞአል። በእኛ ሀገር ግን <T>ዜና አበው</T> በግእዝ ተተርጉሞ በቤተ ክርስቲያን በትምህርት በጉባኤ ከሚሰጡት መጻሕፍት አንዱ ከሆነ ብዙ ዘመን ሆኖታል። ይህም የብሕትውና መጽሐፍ በኢትዮጵያ ገዳማዊ ሕይወት ልምምድ ውስጥ ትልቅ ሥፍራ ያለው ምግባራዊና መንፈሳዊ መመሪያ ሆኖ ያገለግላል።
        </Text>

        <Text style={styles.para}>
          ዳሩማሊስና ጳላድዮስ ከግብጽ ተነስተው ሀገር ለሀገር እየዞሩ የአበውን ዜና ያሉትን ከቃላቸው የሞቱትን ከአርድእቶቻቸው እየጠየቁ ጽፈዋል። መጽሐፉንም ሲጽፉት ቃለ አበው ዜና አበው ካልእ ዜና ሣልስ ዜና ራብዕ እያሉ ጽፈውታል። እንዲያውም ሁሉንም አንድ አድርገው <T>መጽሐፈ ገነት</T> ብለውታል። በገነት ብዙ ጣዕም ብዙ መዓዛ እንዲያገኝ በዚህም መጽሐፍ ደስ የሚያሰኝ ብዙ ምሥጢር ይገኝበታል።
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = themedCreate({
  container: { flex: 1, backgroundColor: COLORS.bg },
  content: { paddingHorizontal: 16, paddingTop: 28, paddingBottom: 50 },

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: COLORS.teal,
    textAlign: 'center',
    marginBottom: 18,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.line,
    marginBottom: 34,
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