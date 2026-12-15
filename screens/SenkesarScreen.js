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

export default function SenkesarScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.title}>ስንክሳር</Text>
        <View style={styles.divider} />

        <Text style={styles.para}>
          ስንክሳር ማለት ስብስብ ማለት ነው። ስብስብ የተባለበትም ምክንያት የበዙ ቅዱሳንን ገድልና ዜና ሕይወት በአንድ ላይ የያዘ መጽሐፍ ስለሆነ ነው። ስንክሳር በእያንዳንዱ ቀን የሚዘከረውን ቅዱስ ታሪክ ጠቅለል ባለ መልኩ የያዘ ነው። ከታሪኩም መጨረሻ ታሪኩን ጠቅለል አድርጎ የሚያስረዳ በግጥም መልክ የተዘጋጀ ድረሰት አለ ይህም <T>አርኬ</T> ይባላል ።
        </Text>

        <Text style={styles.para}>
          ስንክሳር ከገድል የሚለየው ገድል የሚይዘውን የእያንዳንዱን ጻድቅ ወይም ሰማዕት ሥራ በዝርዝር ሲሆን ስንክሳር ግን የሁሉንም ቅዱሳን ሥራ ጠቅለል ባለ መልኩ በዕለት የያዘ ነው። ስንክሳር ቅዱሳኑን የሚያነሳው ያ ዕለት የተወለዱበት ያረፉበት ቃል ኪዳን የተቀበሉበትን ወይንም በዚያ ዕለት እንዲዘከሩ የሚያደርጋቸው ሥራ የሠሩበት ዕለት ከሆነ ነው። ስለሆነም በአንድ ቀን ብዙ ቅዱሳን ይዘከራሉ። እንዲሁም ስንክሳር አንዱን ቅዱስ በተለያዩ ቀናት ሊያዘክረው ይችላል። የቅዱሳንን ዜናቸውንና ሥራቸውን በየ ዕለቱ መስማት እነርሱን ወደ መምሰል የሚያነሳሳና ረድኤታቸውንና በረከታቸውንም የሚያስገኝ ነው። ስለዚህ ቤተክርስቲያን ሳይሳለሙ ዜና ቅዱሳንን ሳይሰሙ መዋል እንደማይገባ አበው ተናግረዋል።
        </Text>

        <Text style={styles.para}>
          የቅዱሳን ገድል ጌታ በወንጌል የተናገረው ቃልና ያዘዘው ትእዛዝ ሊፈጸም የሚችልና አማናዊ መሆኑን የሚያስረዳ ነው። ወንጌል ትእዛዝ ሲሆን የቅዱሳን ሥራ ደግሞ ገቢራዊ ትርጓሜ ነው። ለምሳሌም የሚከተሉትን እንመልከታለን።
        </Text>

        <Text style={styles.para}>
          "ዓይንህ ብታሰናክልህ ከአንተ አውጥተህ ጣላት" ማቴ 18:9። "ሁለት ዓይን ሲኖርህ ወደ ገሃነም እሳት ከመጣል ይልቅ አንዲት ዓይን ኖራህ ወደ ሕይወት መግባት ይሻላል።"
        </Text>

        <Text style={styles.para}>
          ይህ የክርስቶስ ቃል መፈጸሙን በቅዱስ ገድል እናገኛለን። ስምዖን ጫማ ሰፊ የሚባል ጻድቅ በዓይኑ ምክንያት ፈተና ስለመጣበት ጌታችንና አምላካችን ኢየሱስ ክርስቶስ ከተናገረው ከዚህ ቃል የተነሳ ዓይኑን በሚሰፋበት መስፊያ አውጥቶ ጥሎአል። ጻድቁ ስምዖን ይህንን ያደረገው የመንፈስ ቅዱስን ኃይል ተማምኖ በፍጹም ተጋድሎ ነው ፤ የእርሱ ታሪክ የነፍስ ድኅነት ከሥጋዊ ምቾት በላይ እንደሆነ ያረጋግጣል።
        </Text>

        <Text style={styles.para}>
          "የሰናፍጭ ቅንጣት የሚያህል እምነት ቢኖራችሁ ይህንን ተራራ ከዚህ ወደዚያ እለፍ ብትሉት ያልፋል።" ማቴ 17:20 "እውነት እላችኋለሁ ፥ የሰናፍጭ ቅንጣት የሚያህል እምነት ቢኖራችሁ ፥ ይህን ተራራ። ከዚህ ወደዚያ እለፍ ብትሉት ያልፋል ፤ የሚሳናችሁም ነገር የለም።"
        </Text>

        <Text style={styles.para}>
          አረማውያን ይህንን ቃል ይዘው የክርስቲያኖች መጽሐፍ የማይቻል ነገር ይናገራል ብለው ክርስቲያኖችን ስለተከራከሩአቸው <T>ቅዱስ ስምዖን</T> ሕዝበ ክርስቲያኑን ንጉሡንና አሕዛብን ሰብስቦ ተራራውን ሦስት ጊዜ ወደላይና ወደታች አሰግዶታል። ተራራው ሲነሳም በዚህና በዚያ በኩል የነበረውን ሕዝብ በውስጡ ተለያይቶአል። ተራራውንም ከነበረበት ቦታ አንስቶ ሕዝቡን እየመጣ የሚያስቸግራቸው ውኃ ነበርና ሂደህ ተጋረደላቸው ብሎት ቦታውን ለቆ ሄዶ ተጋርዶላቸዋል። ይህም ተራራ በግብጽ ሀገር ዛሬ ድረስ ያለ ህያው ምስክር ነው።
        </Text>

        <Text style={styles.para}>
          በአጠቃላይ የቅዱሳን ገድሎች የክርስቶስ ቃል የሚፈጽምና እውነተኛ መሆኑን በተግባር የሚያሳዩ ናቸው። እነዚህን የሚጠራጠር ኢየሱስ ክርስቶስ የተናገረውን ማሳበሉ ነውና ይህ የክርስቶስ ተቃዋሚ መንፈስ ነው። መፈጸሙን የሚያምን ደግሞ ይህንን የሚያገኘው በቅዱሳን ታሪክን ገድል ነው። ቅዱሳን ራሳቸውን ክደዋልና የእግዚአብሔርን ትእዛዝ መፈጸም ተችሎአል። የራሱን ፈቃድ የካደ የእግዚአብሔርን ትእዛዝ መፈጸም አይከብደውም። ምክንያቱም "ትእዛዛቱን ልንጠብቅ የእግዚአብሄር ፍቅር ይህ ነውና፡ ትእዛዛቱም ከባዶች አይደሉም" 1ኛ ዮሐ 5:3 ። እንዲሁም ዘዳ 30:11-14 "ዛሬ እኔ የማዝዝህ ይህች ትእዛዝ ከአንተ የተሰወረች አይደለችም ፥ ከአንተም የራቀች አይደለችም። በሰማይ አይደለችምና። እናደርጋት ዘንድ ማን ወደ ሰማይ ይወጣል? ያወርዳትልንማል? ብለህ በልብህ አትናገር። ወይስ። እናደርጋት ዘንድ ማን ወደ ባሕር ማዶ ይሻገራል? ያመጣታልንም ዘንድ በልብህ አትናገር። ቃሉ ግን እጅግ በአንተ ዘንድ ነው ፥ በአፍህና በልብህ ነው ፤ ታደርገውም ዘንድ ትችላለህ።"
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
});2