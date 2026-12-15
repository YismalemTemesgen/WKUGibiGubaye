import React from 'react';
import { StyleSheet, Text, View, ScrollView, Pressable, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themedCreate, tc } from '../ThemeContext';

const QUESTION = 'ድርሳን ምንድነው? በቤተ ክርስቲያን ሥርዓተ አምልኮና አስተምህሮ ያለው ሥፍራ ምን ያህል ነው?';

/* **...** marks the teal highlighted words */
const rich = (text) =>
  text.split('**').map((part, i) =>
    i % 2 ? <Text key={i} style={styles.hl}>{part}</Text> : part
  );

const P = ({ children }) => <Text style={styles.p}>{rich(children)}</Text>;

const Point = ({ n, title, children }) => (
  <Text style={styles.p}>
    {n}. <Text style={styles.hl}>{title}፦</Text>{'\n'}
    {rich(children)}
  </Text>
);

const Bullet = ({ children }) => (
  <View style={styles.bulletRow}>
    <MaterialCommunityIcons name="rhombus-outline" size={13} color={tc('#00796B')} style={styles.bulletIcon} />
    <Text style={styles.bulletText}>{children}</Text>
  </View>
);

export default function GedlatDersanatAnswer2Screen({ navigation }) {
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

        <P>**ድርሳን** በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ትውፊት እጅግ ሰፊ ትርጉም ያለው ቃል ነው። በዋነኛነት **ድርሳን** የሚባሉት በታላላቅ የቤተ ክርስቲያን አበው (ቅዱስ ዮሐንስ አፈወርቅ፣ ቅዱስ ቄርሎስ፣ ቅዱስ ኤፍሬም ሶርያዊ፣ ወዘተ) የተጻፉትን ወይም በስሞቻቸው የተደረሱትን፣ በዓላት ሲከበሩ የሚነበቡትን የትምህርት፣ የምስጋና፣ የታሪክና የተአምራት ስብስቦችን ነው። በተለይም የእመቤታችን የቅድስት ድንግል ማርያም ድርሳናት (ለምሳሌ ድርሳነ ማርያም፣ ድርሳነ ሳሙኤል ዘወገግ) እና የቅዱሳን ድርሳናት (ስለ ሰማዕታት፣ ጻድቃን፣ ደናግል የሚነበቡ) በሰፊው ይታወቃሉ። ድርሳናት በውስጣቸው በርካታ ነገሮችን ይይዛሉ፦</P>

        <Bullet>የቅዱሳንና የእመቤታችንን ክብር፣ በጎነትና በጎ ሥራ የሚያወድሱ ምስጋናዎች።</Bullet>
        <Bullet>እግዚአብሔር በቅዱሳን አማካኝነት የፈጸማቸውን ታላላቅ ተአምራት።</Bullet>
        <Bullet>በተለያዩ የቤተ ክርስቲያን በዓላት ወቅት የሚነበቡ ትምህርቶች።</Bullet>
        <Bullet>የቅዱሳንን የሕይወት ክፍሎችና የሞት (ዕረፍት) ታሪኮች። በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ሥርዓተ አምልኮና አስተምህሮ ውስጥ የድርሳናት ሥፍራ እጅግ ትልቅ ነው።</Bullet>

        <Point n="1" title="በሥርዓተ አምልኮ ውስጥ">ድርሳናት በተለይም በእሑድ ቀን በሚከናወነው ቅዳሴ እና በየበዓላት ዋዜማና በዓል ዕለት በሚደረጉ ሥርዓተ አምልኮዎች ውስጥ በስፋት ይነበባሉ። ለዕለቱ በዓል ወይም ለሚዘከረው ቅዱስ የተደረሰው ድርሳን መነበቡ፣ የአምልኮ ሥርዓቱ ክፍል ነው። ይህም ምእመናን የቅዱሳንን ገድልና የእግዚአብሔርን ታምራት እንዲያስቡ፣ ከእነርሱም እንዲማሩ፣ ለእግዚአብሔርም ምስጋና እንዲያቀርቡ፣ ቅዱሳንንም እንዲያከብሩ ያስችላል።</Point>

        <Point n="2" title="በአስተምህሮ ውስጥ">ድርሳናት የቤተ ክርስቲያን አስተምህሮ ምንጮች ናቸው። በውስጣቸው የተካተቱት የአበው ትምህርቶች፣ ስለ ክርስቶስ፣ ስለ እመቤታችን፣ ስለ ቅዱሳን፣ ስለ ድኅነት፣ ስለ ምሥጢራት፣ ወዘተ የሚሰጡ ማብራሪያዎችና ትምህርቶች ለምእመናን እምነት ግንባታ ወሳኝ ናቸው። የቅዱሳን ተአምራት ደግሞ የእግዚአብሔርን ሁሉን ቻይነት፣ ፍቅርና ምሕረት የሚያሳዩ ናቸው።</Point>

        <Point n="3" title="የምስጋና እና የቅድስና መግለጫ">ድርሳናት ለእግዚአብሔር በተሰጡ ቅዱሳን እና በተለይም ለእመቤታችን ለቅድስት ድንግል ማርያም የሚቀርብ ታላቅ ምስጋና መግለጫ ናቸው። ቅዱሳን እንዴት እንደኖሩ በማሰብ እግዚአብሔርን እናመሰግናለን፤ በእነርሱ ሕይወት የተገለጠውን የእግዚአብሔርን ቅድስና እናከብራለን። ቅዱስ ዮሐንስ አፈወርቅ ስለ ሰማዕታት ድርሳናት ሲናገር፣ የእነርሱን መከራ እና የእግዚአብሔርን ኃይል የሚያሳዩ በመሆናቸው ለቤተ ክርስቲያን ሕይወት አስፈላጊ ናቸው ይላል። ድርሳናት የመጽሐፍ ቅዱስን ትምህርቶች በተአምራት፣ በምሳሌዎችና በቅዱሳን ሕይወት አተገባበር መልክ ያቀርባሉ። የመጽሐፍ ቅዱስ ምሳሌዎችንና ትንቢቶችን (ለምሳሌ ስለ እመቤታችን የተነገሩትን) በሰፊው ይፈትሻሉ፣ ያብራራሉ፣ ይተረጉማሉም። ምንም እንኳ ከቀኖናዊ መጻሕፍት ጋር እኩል ባይሆኑም፣ ድርሳናት የቤተ ክርስቲያንን ትውፊት፣ እምነትና ሕይወት ለመረዳት እጅግ ወሳኝ ናቸው። የእመቤታችን ድርሳናት ደግሞ ለርሷ ያለንን ከፍ ያለ ክብር የምንገልጽባቸውና አማላጅነቷን የምንለምንባቸው ዋና ዋና የጽሑፍ ምንጮች ናቸው።</Point>

        <P>በማጠቃለያም፣ ድርሳናት የቤተ ክርስቲያን አበው የደረሷቸው፣ የቅዱሳንንና የእመቤታችንን ምስጋና፣ ታሪክና ተአምራት የያዙ መጻሕፍት ናቸው። በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ሥርዓተ አምልኮና አስተምህሮ ውስጥ ትልቅ ሥፍራ ያላቸው ሲሆን፣ የእምነት ምንጭ፣ የመንፈሳዊ ሕይወት መመሪያና የእግዚአብሔርን ክብርና የቅዱሳንን በጎነት መግለጫ ሆነው ያገለግላሉ።</P>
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
  bulletRow: { flexDirection: 'row', marginBottom: 12, paddingLeft: 4 },
  bulletIcon: { marginTop: 8, marginRight: 10 },
  bulletText: { flex: 1, fontSize: 16, lineHeight: 28, color: '#34302D' },
});