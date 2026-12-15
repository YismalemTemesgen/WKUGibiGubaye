import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { themedCreate } from '../ThemeContext';

const COLORS = {
  bg: '#FFFFFF',
  teal: '#0F9488',
  tealDark: '#0F7B72',
  tealSoft: '#F0FBFA',
  text: '#1B2430',
  line: '#E5E7EB',
};

/* Section heading with teal accent bar */
function Heading({ children }) {
  return (
    <View style={styles.headingWrap}>
      <View style={styles.headingBar} />
      <Text style={styles.headingText}>{children}</Text>
    </View>
  );
}

/* Bible verse card (soft teal background + teal left bar) */
function Verse({ children }) {
  return (
    <View style={styles.verseCard}>
      <Text style={styles.verseText}>{children}</Text>
    </View>
  );
}

/* Numbered list label (teal, bold) */
function N({ children }) {
  return <Text style={styles.numLabel}>{children}</Text>;
}

export default function DersanatScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.title}>ድርሳን</Text>
        <View style={styles.divider} />

        <Text style={styles.para}>
          ድርሳን የሚለው ቃል በቁሙ "የተደረሰ ፣ የተጣፈ ፣ ቃለ ነገር ፣ ሰፊ ንባብ ፣ ረጅም ስብከት ፣ ትርጓሜ ፣ አፈታት ፣ ጉሥዐተ ልብ ፣ መዝሙር ፣ ምሥጢሩ የሚያጠግብ ፣ ቃሉ የተሳካ ፣ ጣዕመ ቃሉና ኃይለ ቃሉ ደስ የሚያሰኝ ልብ የሚነካ" ማለት ነው ፡፡
        </Text>

        <Text style={styles.para}>
          "የኑሮአቸውን ፍሬ እየተመለከታችሁ በእምነት ምሰሏቸው" ዕብ.13 ÷7 እንደተባለው በሃይማኖትና በምግባር ለመጠንከር ገድለ ቅዱሳንን የያዙ መጻሕፍትን እናነባለን ፤ እንጸልይባቸዋለን ፡፡ በእርግጥም መጽሐፍ ቅዱስ ቅዱሳንን በሕይወታቸው ፍጻሜ እንድንመስላቸው ያዘናል ፤ ጻድቃን በምድር ላይ የፈጸሙትን ምግባር በመመልከት ለቀጣዩ ትውልድ ምሳሌ ይሆናል።
        </Text>

        <Verse>
          የእግዚአብሔርን ቃል የተናገሩአችሁን ዋኖቻችሁን አስቡ ፤ የኑሮአቸውንም ፍጻሜ እየተመለከታችሁ በእምነታቸው ምሰሉአቸው።
        </Verse>

        <Text style={styles.para}>
          የቅዱሳን መላእክትንም ጠባቂነት ፣ የሊቃውንትን ተግሣጽ ትርጓሜና ምክር የዕለተ ሰንበትን ክብር እና የኢየሱስ ክርስቶስን የቤዛነት ሥራ የሚናገሩ ድርሳናትን ሁል ጊዜ እናነባለን እናደርሳለን ፡፡ ድርሳን ስለ ቅዱሳን መላእክት ተራዳኢነት ፣ ስለ እመቤታችን ቅድስት ድንግል ማርያም አማላጅነት ፣ ክብርና ጸጋ ፣ ስለ ዕለተ ሰንበት ክብርና ስለ ኢየሱስ ክርስቶስ የማዳን ሥራ የሚናገሩ (የሚያትቱ) መጻሕፍት ማለታችን ነው ፡፡ እስከ 2000 ዓ.ም በተደረገው ጥናት ወደ 138 የሚሆኑ በድርሳን ስያሜ የሚጠሩ መጻሕፍት እንዳሉ ታውቋል ፡፡
        </Text>

        <Text style={styles.para}>
          ከእነዚህም ውስጥ 11ዱ የመላእክት ድርሳናት ሲሆኑ የ11ዱ መላእክት ስምም ቅዱስ ሚካኤል ፣ ቅዱስ ገብርኤል ፣ ቅዱስ ሩፋኤል ፣ ቅዱስ ራጉኤል ፣ ቅዱስ ዑራኤል ፣ ቅዱስ አፍኒን ፣ ቅዱስ ፋኑኤል ፣ ቅዱስ ሳቁኤል ፣ ቅዱስ ሱርያል ፣ ቅዱስ ሱራፌልና ቅዱስ ኪሩቤል ናቸው ፡፡ የመላእክት ድርሳናት በአብዛኛው ተመሳሳይነት ባሕርይ አላቸው ፡፡ የውስጥ ይዞታቸውም በ5 ይከፈላል ፡፡ እነሱም መቅድም ፣ ድርሳን ፣ ተአምራት ፣ አርኬና መልክእ ናቸው ፡፡ ከእነዚህ ክፍሎች ውስጥ ድርሳን የምንለው የባለ ድርሳኑን መልአክ ግብር በፈጣሪው ዘንድ ያለውን ሞገስ የሠራቸውን ተአምራት ከመጽሐፍ ቅዱስና ከሌሎች ቅዱሳት መጻሕፍት ጋር እያጣቀሰ የሚያብራራ ክፍል ነው ፡፡ በአጠቃላይ ድርሳንን በ4 መክፈል ይቻላል ፡፡
        </Text>

        {/* የድርሳናት ክፍሎች */}
        <Heading>የድርሳናት ክፍሎች</Heading>

        <Text style={styles.para}>
          <N>1.  ድርሳን መላእክት</N> የሚባለው ድርሳን ሚካኤል ድርሳን ገብርኤልን የመሳሰሉትን ነው ፡፡
        </Text>

        <Text style={styles.para}>
          <N>2.  ድርሳን ሰንበት</N> ስለ ዕለተ ሰንበት ክብር የሚያብራራ መጽሐፍ ሲሆን ድርሳን መስቀል ደግሞ የመስቀሉን ታሪክና አመጣጥ ይተርካል ፡፡ ድርሳን ሰንበት የዕለተ እሑድን ክብር በሥላሴ ሥራና በክርስቶስ ትንሣኤ ላይ የተመሠረተ እንደሆነ ያስተምራል ፤ ሰንበት የጌታችን የኢየሱስ ክርስቶስ የቤዛነት ሥራ መታሰቢያ መሆኑን ያብራራል ፡፡
        </Text>

        <Text style={styles.para}>
          <N>3.  ድርሳን ሊቃውንት</N> ደግሞ የእነ ቅዱስ አትናቴዎስ ፣ የእነ ቅዱስ ኤፍሬም ድርሳን የሚባለው ነው ፡፡ ድርሳን ዘቅዱስ ዮሐንስ አፈወርቅ ፣ ድርሳን ዘቅዱስ ቄርሎስንም ያጠቃልላል ፡፡
        </Text>

        <Text style={styles.para}>
          <N>4.  ድርሳን ማኅየዊና ድርሳን መድኅኔ ዓለም</N> የመሳሰሉት ድርሳናት የኢየሱስ ክርስቶስን ጸዋትወ መከራ የሚያዘክሩ ድርሳናት ናቸው ፡፡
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
    lineHeight: 36,
    color: COLORS.text,
  },

  para: {
    fontSize: 18,
    lineHeight: 42,
    color: COLORS.text,
    textAlign: 'justify',
    marginBottom: 30,
  },

  numLabel: {
    color: COLORS.teal,
    fontWeight: '800',
  },

  verseCard: {
    backgroundColor: COLORS.tealSoft,
    borderLeftWidth: 5,
    borderLeftColor: COLORS.teal,
    borderRadius: 14,
    paddingVertical: 22,
    paddingHorizontal: 18,
    marginBottom: 34,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
  },
  verseText: {
    fontSize: 18,
    lineHeight: 40,
    fontWeight: '600',
    color: COLORS.tealDark,
  },
});