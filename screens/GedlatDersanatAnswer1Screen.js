import React from 'react';
import { StyleSheet, Text, View, ScrollView, Pressable, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themedCreate, tc } from '../ThemeContext';

const QUESTION =
  'ገድል ምንድነው? በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ትውፊት ያላቸው ቦታና ጥቅም ምንድነው?';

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

const Quote = ({ children }) => (
  <View style={styles.quote}>
    <Text style={styles.quoteText}>{children}</Text>
  </View>
);

export default function GedlatDersanatAnswer1Screen({ navigation }) {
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

        <P>**ገድል** የሚለው ቃል በግዕዝ ቀጥተኛ ትርጉሙ **ትግል፣ ውጊያ፣ መንፈሳዊ ገድል** ማለት ነው። ይህ ቃል የቅዱሳን ከኃጢአት፣ ከዓለም ፈተና፣ ከሥጋ ፈቃድና ከሰይጣን ጋር ያደረጉትን መንፈሳዊ ትግል ያመለክታል። **ገድላት** ተብለው በጽሑፍ የሚገኙት መጻሕፍት ደግሞ፣ እነዚህ ቅዱሳን በሕይወታቸው ዘመን የፈጸሙትን መንፈሳዊ ትግል፣ የደረሰባቸውን መከራ፣ የገጠማቸውን ፈተና፣ የፈጸሙትን ገድልና የኖሩትን አስቄጥሳዊ (አበምኔታዊ/ምንኩስናዊ) ሕይወት የሚዘክሩ ናቸው። ስለዚህ ገድል የቅዱሳን ቀላል የሕይወት ታሪክ ብቻ ሳይሆን፣ የእምነት፣ የትዕግስት፣ የንጽሕና፣ የትህትና፣ የመታዘዝና የፍቅር መንፈሳዊ ትግላቸው መግለጫ ነው። በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ትውፊት፣ ገድላት እጅግ የላቀ ቦታና ጥቅም አላቸው። ዋና ዋናዎቹም፦</P>

        <Point n="1" title="የመንፈሳዊ ሕይወት ምሳሌዎች">ገድላት በውስጣቸው የተመዘገቡት የቅዱሳን ሕይወት ታሪኮች፣ እኛ ክርስቲያኖች እንዴት መኖር እንዳለብን፣ ከኃጢአት ጋር እንዴት መታገል እንዳለብን፣ ፈተናዎችን በትዕግስት እንዴት ማለፍ እንዳለብን የሚያስተምሩ ሕያው ምሳሌዎች ናቸው። ቅዱስ ጳውሎስ **የእምነታችሁን የኋለኛው ፍጻሜ እያሰባችሁ፥ የሰበኩአችሁን አስቡ የሚመስሉአቸውንም ሁኑ** (ዕብራውያን 13:7) በማለት የቅዱሳንን ሕይወት እንድናስብና እንድንመስል አዟል። ገድላት ይህንን ለመፈጸም ይረዳሉ።</Point>

        <Point n="2" title="የመንፈሳዊ ተጋድሎ ማሳያ">ገድላት የቅዱሳን ከዓለም፣ ከሥጋና ከዲያብሎስ ጋር የገጠሙትን መራራ መንፈሳዊ ትግል ያሳያሉ። ይህ ደግሞ እኛም በመንፈሳዊ ሕይወታችን ትግል እንዳለ ማስተዋል እንዳለብን፣ ቸልተኞች መሆን እንደማይገባን ያነቃቃናል። የገድላት ንባብ ለመንፈሳዊ ተጋድሎ ያነሳሳል።</Point>

        <Point n="3" title="የእግዚአብሔር ኃይል መገለጫ">በገድላት ውስጥ የተመዘገቡት የቅዱሳን ታሪኮች፣ ምንም እንኳ በደካማ ሥጋ ውስጥ ቢኖሩም፣ በእግዚአብሔር ጸጋ ኃይል ኃጢአትንና የጨለማ ኃይላትን ድል መንሳት እንደሚቻል ያሳያሉ። የእግዚአብሔር ኃይል በቅዱሳኑ ውስጥ እንዴት እንደሠራ ያሳያሉ።</Point>

        <Quote>ሁሉን በሚያበረታኝ ክርስቶስ ሁሉን እችላለሁ</Quote>
        <P>(ፊልጵስዩስ 4:13) የሚለው ቃል በቅዱሳን ሕይወት ሲገለጥ በገድላት ውስጥ ይገኛል።</P>

        <Point n="4" title="የጸሎት እና የምልጃ ማስታወሻ">ገድላት የቅዱሳንን የእምነት ጽናትና የእግዚአብሔርን ውዴታ ያሳያሉ። ይህ ደግሞ ወደ እነዚህ ቅዱሳን በጸሎት ለመማጸንና ምልጃቸውን ለመጠየቅ ያነሳሳል። በገድላቸው የጸኑ ቅዱሳን በእግዚአብሔር ፊት ሞገስ አላቸውና።</Point>

        <Point n="5" title="የትውፊት ክፍል">ገድላት የቤተ ክርስቲያን የቃልና የጽሑፍ ትውፊት አካል ናቸው። ከትውፊትም የምንማረው ብዙ አለ። ቅዱስ ባሲል ዘቂሳሪያ እንደሚያስተምረው፣ በቤተ ክርስቲያን ውስጥ ያሉ ትምህርቶችና ሥርዓቶች አንዳንዶቹ ከመጽሐፍ ቅዱስ የተገኙ ሲሆኑ፣ አንዳንዶቹ ደግሞ ሐዋርያት በምሥጢር ካስተላለፉት ትውፊት የመጡ ናቸው። የቅዱሳን ሕይወትና ትምህርት የዚህ ትውፊት አካል ናቸው። ቅዱስ ዮሐንስ አፈወርቅ ስለ ቅዱሳን ሕይወት ሲናገር፣ የእነርሱን ገድል ማወቃችን እኛን ከመንፈሳዊ እንቅልፍ እንደሚቀሰቅሰንና ለትጋት እንደሚገፋፋን በሰፊው አስተምሯል። የቅዱሳን ገድል፣ በውስጣችን ያለውን ዓለምን የመውደድ ፍላጎት አሽቀንጥረን እንድንጥልና ወደ መንፈሳዊ ሕይወት እንድንመለስ ያደርጋል ይላል። የገድላት ንባብ ሰውን ከኃጢአት ለመራቅና በቅድስና ለመኖር ያነሳሳል።</Point>

        <P>በማጠቃለያም፣ ገድል የቅዱሳን መንፈሳዊ ትግል ነው። ገድላት ደግሞ ይህንን ትግል የሚያስረዱ፣ ለክርስቲያኖች ሁሉ የመንፈሳዊ ሕይወት፣ የትዕግስት፣ የእምነትና የተስፋ ምሳሌ የሚሆኑ፣ የእግዚአብሔርን ኃይል የሚገልጹና ወደ ቅዱሳን ምልጃ የሚያስጠጉ የቤተ ክርስቲያን የከበሩ መጻሕፍትና የትውፊት አካል ናቸው።</P>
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
    paddingVertical: 14,
    paddingHorizontal: 14,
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