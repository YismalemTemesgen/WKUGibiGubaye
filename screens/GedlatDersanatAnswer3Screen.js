import React from 'react';
import { StyleSheet, Text, View, ScrollView, Pressable, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themedCreate, tc } from '../ThemeContext';

const QUESTION = 'ገድልና ድርሳን ሳንቀበል ኦርቶዶክስ መሆን እንችላለን?';

/* **...** marks the teal highlighted words */
const rich = (text) =>
  text.split('**').map((part, i) =>
    i % 2 ? <Text key={i} style={styles.hl}>{part}</Text> : part
  );

const P = ({ children }) => <Text style={styles.p}>{rich(children)}</Text>;

const Quote = ({ children }) => (
  <View style={styles.quote}>
    <Text style={styles.quoteText}>{children}</Text>
  </View>
);

export default function GedlatDersanatAnswer3Screen({ navigation }) {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#EDE9E3" />

      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={12} style={styles.back}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={tc('#26211F')} />
        </Pressable>
        <Text style={styles.headerTitle}>ኦርቶዶክሳዊ መልሶች</Text>
        <View style={styles.back} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.label}>ጥያቄ</Text>
          <Text style={styles.question}>{QUESTION}</Text>
        </View>

        <Text style={styles.answerTitle}>ምላሽ</Text>

        <P>በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን አስተምህሮ መሠረት፣ አንድ ሰው ኦርቶዶክስ ለመሆን ዋነኛውና መሠረታዊው ነገር በመጽሐፍ ቅዱስ የተመሰረተውንና በቅዱሳን ሐዋርያትና አበው የተላለፈውን የቤተ ክርስቲያን **ዶግማዊ እንዲሁም ቀኖናዊ እምነትና ትምህርት** መቀበል፣ በቤተ ክርስቲያን ምሥጢራት መኖርና በትእዛዛቱ መመራት ነው። የቤተ ክርስቲያን ዶግማዊ እምነት መሠረት ደግሞ ቅዱሳት መጻሕፍት (ብሉይና ሐዲስ ኪዳን) እና ሐዋርያዊ ትውፊት ነው። ታዲያ ገድልና ድርሳን የዚህ እምነት አካል ናቸው ወይ? ገድላትና ድርሳናት **የቤተ ክርስቲያን የቃልና የጽሑፍ ትውፊት** ወሳኝ ክፍሎች ናቸው። ትውፊት ደግሞ ከመጽሐፍ ቅዱስ ጋር ተመጋጋቢና የማይነጣጠል ነው። ቅዱስ ጳውሎስ ለተሰሎንቄ ሰዎች</P>

        <Quote>እንግዲህ፥ ወንድሞች ሆይ፥ ጸንታችሁ ቁሙ፥ በቃላችንም ቢሆን ወይም በመልእክታችን የተማራችሁትን ወግ ያዙ</Quote>

        <P>(2 ተሰሎንቄ 2:15) በማለት ሐዋርያት በቃልም ያስተላለፉትን ትውፊት እንዲጠብቁ አዟል። የቅዱሳን ሕይወት (ገድል) እና ትምህርት (ድርሳን) የዚህ ሐዋርያዊ ትውፊት መገለጫዎች ናቸው። ስለዚህ፣ አንድ ሰው የኦርቶዶክስን **መሠረታዊ ዶግማዊ እምነት**፣ እንደ ሥላሴ አንድነትና ሦስትነት፣ የክርስቶስ አምላክነትና ሰውነት፣ ምሥጢራተ ቤተ ክርስቲያን፣ ወዘተ የመሳሰሉትን እምነቶች ካልተቀበለ ኦርቶዶክስ ሊሆን አይችልም። ገድልና ድርሳን ግን የእነዚህ መሠረታዊ እምነቶች አተገባበር፣ የፍሬያቸው መግለጫና የትውፊት አካል ናቸው። ገድልና ድርሳናትን መቀበል፣ በውስጣቸው ባሉት ትምህርቶችና ምሳሌዎች መመራት፣ የኦርቶዶክሳዊ ሕይወት **አንደኛ ደረጃ** ልምምድና መገለጫ ነው። ገድላት የቅዱሳን መንፈሳዊ ትግል ምሳሌ ሲሆኑ፣ ድርሳናት ደግሞ የእምነትን መገለጫዎችና ተአምራት ያሳያሉ። እነዚህን መቀበል፣ በኦርቶዶክስ እምነት ውስጥ ጥልቀት ለማግኘት፣ ለመንፈሳዊ ተጋድሎ ለመነሳሳትና የቤተ ክርስቲያንን የሁለት ሺሕ ዘመናት መንፈሳዊ ልምምድ ለመካፈል ወሳኝ ነው። ምንም እንኳ ገድልና ድርሳን መጽሐፍ ቅዱስን ወይም መሠረታዊ የቤተ ክርስቲያን ቀኖናን ባይተኩም፣ እነዚህን የማያምን ወይም የማይቀበል ሰው የኦርቶዶክሳዊ ትውፊትና የመንፈሳዊ ሕይወት ምንጮችን በመተው ራሱን ያደኸያል። የቅዱሳንን ምሳሌነትና የቤተ ክርስቲያንን ሕያው ትውፊት መካድ የኦርቶዶክሳዊ ማንነትን ሙሉ በሙሉ ከመቀበል ጋር ይቃረናል። ቅዱስ ባሲል ዘቂሳሪያ</P>

        <Quote>ከወንጌልም ሆነ ከሐዋርያት አገልግሎት ወይም ከእነርሱ የተላለፈውን ትውፊት የሚቃረን እምነት ሁሉ ክፉ ነው</Quote>

        <P>በማለት የትውፊትን አስፈላጊነት ያስተምራል። የቅዱሳን ሕይወትና የቤተ ክርስቲያን ትምህርት አካል የሆኑት ገድልና ድርሳናትም የዚህ ጤናማ ትውፊት አካል ናቸው። እነርሱን ሙሉ በሙሉ ችላ ማለት፣ የኦርቶዶክስን እምነት ገጽታዎች ያለመቀበል ምልክት ሊሆን ይችላል።</P>

        <P>በማጠቃለያም፣ አንድ ሰው የኦርቶዶክስን መሠረታዊ እምነት ካልተቀበለ ኦርቶዶክስ ሊሆን አይችልም። ገድልና ድርሳን ደግሞ የዚህ እምነት መገለጫዎች፣ ምሳሌዎችና የቤተ ክርስቲያን ትውፊት አካል በመሆናቸው፣ እነርሱን ችላ ማለት ወይም መካድ የኦርቶዶክሳዊ ማንነትን ሙሉ በሙሉ ከመቀበል ጋር ይቃረናል። እነርሱ የኦርቶዶክሳዊ ሕይወት አስፈላጊ ምንጮች ናቸው።</P>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = themedCreate({
  container: { flex: 1, backgroundColor: '#F7F5F0' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EDE9E3',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#DDD8D0',
  },
  back: { width: 32 },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 17, fontWeight: '800', color: '#26211F' },
  content: { padding: 14, paddingBottom: 40 },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#E2DED8',
    padding: 18,
    marginBottom: 24,
  },
  label: { fontSize: 13, fontWeight: '800', color: '#6E4A50', marginBottom: 8 },
  question: { fontSize: 18, lineHeight: 30, fontWeight: '800', color: '#26211F' },
  answerTitle: { fontSize: 18, fontWeight: '800', color: '#6E4A50', marginBottom: 10 },
  p: { fontSize: 16, lineHeight: 30, color: '#34302D', marginBottom: 18 },
  hl: { color: '#00796B', fontWeight: '800' },
  quote: {
    backgroundColor: '#FFF',
    borderLeftWidth: 4,
    borderLeftColor: '#00796B',
    borderRadius: 12,
    padding: 16,
    marginBottom: 18,
  },
  quoteText: { fontSize: 16, lineHeight: 28, fontWeight: '700', color: '#00695C' },
});