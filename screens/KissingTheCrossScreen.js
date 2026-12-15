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

export default function KissingTheCrossScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.title}>መስቀል መሳለም</Text>
        <View style={styles.divider} />

        {/* 1 */}
        <Heading>የመስቀሉ መለኮታዊ ቅድስናና ኃይል</Heading>

        <Text style={styles.para}>
          ቅዱስ መስቀል የዘላለም ሕይወት ምልክት ሲሆን ፣ የጌታችንና የመድኃኒታችን የኢየሱስ ክርስቶስን ደመ መለኮት ተቀብሎ የተቀደሰ መሣሪያ ነው። በመሆኑም ፣ መስቀሉን መሳለም ወይም <T>መሳም</T> የምንፈጽመው እርሱ በክርስቶስ አካልና ደም የተቀደሰ በመሆኑ ነው። ብሉይ ኪዳን እንኳ የተቀደሱ ነገሮችን መዳሰስ ብቻ መቀደስን እንደሚያስከትል ያስተምራል ፤ ለምሳሌ በዘፀአት 30:29 ላይ ቅዱስ ቅባት የተቀባውን ዕቃ ሁሉ የሚነካ ይቀደሳል ተብሎ ተጽፏልና። ይህ የክርስቶስ <T>መስቀለ ብርሃን</T> የኃይልና የድል አርማ ሆኖ በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ልምምድ ውስጥ በከፍተኛ ደረጃ ይከበራል።
        </Text>

        <Text style={styles.para}>
          የመስቀሉ ቃል ለጠፉት ወገኖች ዘንድ <T>ሞኝነት</T> ተብሎ የሚቆጠር ቢሆንም ፣ ለእኛ ለምንድን ክርስቲያኖች ግን የመንፈስ ቅዱስ ኃይልና የድኅነት መሠረት ነው (1ኛ ቆሮ 1:18)። ይህ የእምነት መግለጫ መስቀልን እንደ ጣዖት ማምለክ ሳይሆን ፣ የጌታችንን መስዋዕትነት እና ፍቅር የመግለጫ መንገድ ነው። መሳም ወይም መሳለም ከፍቅር ፣ ከአክብሮትና ከናፍቆት የተነሳ የሚደረግ መንፈሳዊ ሥርዓት ነው እንጂ ለአምላክ ብቻ የሚገባው የአምልኮ ደረጃ አይደለም።
        </Text>

        <Text style={styles.para}>
          ሐዋርያው ቅዱስ ጳውሎስ የክርስቶስን መስቀል ጠላት የሆኑትን ሲገልጽ ፣ ፍጻሜያቸው ጥፋት እንደሆነና <T>ሆዳቸው አምላካቸው</T> እንደሆነ በግልጽ አስቀምጧል (ፊልጵ 3:18-19)። እነዚህ ወገኖች መስቀሉን ከመጥላት የተነሳ በረከትንና ሥርየትን የሚያመጣውን ይህንን ቅዱስ ሥርዓት ይነቅፋሉ። ነገር ግን ፣ ቅድስት ቤተ ክርስቲያናችን እንደምትመሰክረው ፣ ክርስቲያኖች መስቀልን የሚሳለሙት በኃይሉ ስለሚያምኑ እና የመስቀሉን ሰላም እንደሚሰብክ ስለምታምን ነው።
        </Text>

        {/* 2 */}
        <Heading>የመሳለም ሥርዓት እና መጽሐፍ ቅዱሳዊ ማስረጃ</Heading>

        <Text style={styles.para}>
          የመሳለም ተግባር በመጽሐፍ ቅዱስ ውስጥ የፍቅር ፣ የንስሐ እና የናፍቆት መግለጫ ሆኖ በተደጋጋሚ ተመዝግቧል። በቅዱስ ወንጌል ላይ ታሪኳ የተመዘገበላት ኃጢአተኛዋ ሴት (ሉቃ 7፡38) በእንባዋ እግሮቹን በማጠብ ፣ ሽቱ በመቀባትና በመሳም ለጌታ የነበራትን እጅግ የበዛ ፍቅርና ንስሐ ገልጻለች። ጌታችንም ፍቅሯን አይቶ ኃጢአቷን ይቅር ብሎ በሰላም አሰናብቷታል። በተመሳሳይ መልኩ ፣ የክርስቶስን ቅዱስ መስቀል መሳም ለጌታ ካለን መንፈሳዊ ፍቅርና ትእዛዙን ከመጠበቅ የመነጨ ሥርየተ ኃጢአትና በረከት የመቀበል መግለጫ ነው።
        </Text>

        <Text style={styles.para}>
          የመስቀሉን ቦታ ማክበር የጥንት የአባቶች ሥርዓት ነው። ታላቁ ዳዊት <T>እግሮቹ በቆሙበት ስፍራ እንሰግዳለን</T> በማለት መስክሯል (መዝ 132:7)። ይህ ቃል መስገድ ያለብን ለመስቀሉ እንዳልሆነ ሳይሆን ፣ ክርስቶስ የቆመበትን ወይም የተሰቀለበትን ቦታ እና ምልክት ከፍ ባለ አክብሮት መመልከት እንደሚገባን ያረጋግጣል። ቅዱሳት መጻሕፍትን ፣ ሥዕላትንና መስቀልን የምንሳለመውም ይህንን አክብሮት በዓይን ከማየት ባለፈ በስሜት ለመግለጽ ነው።
        </Text>

        <Text style={styles.para}>
          ከዚህም በላይ ፣ ሐዋርያው ቅዱስ ጳውሎስ የጥንት የሃይማኖት አባቶች የድኅነት ተስፋ ቃል ባይደርስላቸውም እንኳ <T>ከሩቅ ሆነው አዩትና ተሳለሙት</T> ብሎ ይመሰክራል (ዕብ 11:13)። ይህ የሚያሳየው መሳለም የሚወዱትን ነገር በቅርብ ብቻ ሳይሆን በሩቅ ሆነውም ቢሆን ፍቅርንና አክብሮትን የሚገልጹበት መንፈሳዊ ድርጊት መሆኑን ነው። በዚህ መሠረት ፣ የኢትዮጵያ ገጠራማ ክፍሎች በሚገኙ መንገዶች ላይ <T>መሳለሚያ</T> ተብለው የሚጠሩ ልዩ ቦታዎች መኖራቸው ፣ ክርስቲያኑ መስቀልን መሳለም እና ወደ ቤተ ክርስቲያን አቅጣጫ ዞሮ እጅ መንሳት በጥንት ልማድ የጸና መሆኑን ያስረዳል።
        </Text>

        {/* 3 */}
        <Heading>መስቀል መሳለም እና የተዋሕዶ ሥነ መለኮት</Heading>

        <Text style={styles.para}>
          የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የሥርዓተ አምልኮዋ ዋነኛ መለያ የክርስቶስ መስቀል ሲሆን ፣ የቤተ ክርስቲያኗም ታሪካዊና መንፈሳዊ ልምምድ በመስቀሉ ላይ የተመሰረተ ነው። መስቀሉ የኢየሱስ ክርስቶስን አንድ አካልና አንድ ባሕርይ መሠረት በማድረግ ፣ መለኮትነትና ሰብአዊነት የተዋሐዱበትን የድኅነት ሥራ አርማ ነው። ስለዚህ መስቀሉን መሳም ማለት የክርስቶስን <T>ተዋሕዶ</T> ዶክትሪን በእምነትና በፍቅር መቀበል ማለት ነው።
        </Text>

        <Text style={styles.para}>
          ቤተ ክርስቲያን ቅዱስ መስቀልን የምታከብረው <T>በመስቀል ላይ የተሰቀለው አካል</T> ራሱ አምላክ በመሆኑ ነው። በክርስቶስ ደም የተቀደሰውን መስቀል መሳለም በረከትና ተአምራትን እንደሚያመጣ ቅዱሳት መጻሕፍት ያስረዳሉ። በጥንት ዘመን መስቀሉን በመንካት ብቻ ድውያን ይፈወሱ እንደነበር እና ብዙዎችም ክርስቲያን እንደሆኑ የቤተ ክርስቲያን ታሪክ ይመሰክራል። በመሆኑም ፣ እኛም ዛሬ መስቀሉን በምናይበት ጊዜ አክብሮታችንን በመሳም በመግለጽ የዚያ የኃይል ምንጭ ተካፋዮች ለመሆን እንናፍቃለን።
        </Text>

        <Text style={styles.para}>
          ቅዱስ መስቀል በኢትዮጵያ ውስጥ <T>መስቀል</T> በሚል ስም ከሚከበረው ደማቅ ዓመታዊ በዓል ጋር ተቆራኝቶ የመታሰቢያ ብቻ ሳይሆን የአንድነትና የወንድማማችነት ምልክትም ሆኗል። የዚህ መንፈሳዊ ልምምድ መሠረት መስቀሉ የኢየሩሳሌምን አቅጣጫ መምረጥ (ዳን 6:10) ፣ ቅዱሳት ነገሮችን መሳለም እና ወደ ቤተ መቅደስ ወይም ወደ መስቀል ዞሮ መስገድ (መዝ 132:7) የሚገባ መሆኑን ከሚያስተምረው የኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ትምህርት ይመነጫል።
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = themedCreate({
  container: { flex: 1, backgroundColor: COLORS.bg },
  content: { paddingHorizontal: 16, paddingTop: 28, paddingBottom: 50 },
  title: { fontSize: 28, fontWeight: '700', lineHeight: 48, color: COLORS.teal, textAlign: 'center', marginBottom: 18 },
  divider: { height: 1, backgroundColor: COLORS.line, marginBottom: 34 },
  headingWrap: { flexDirection: 'row', alignItems: 'center', marginTop: 26, marginBottom: 22 },
  headingBar: { width: 5, alignSelf: 'stretch', borderRadius: 3, backgroundColor: COLORS.teal, marginRight: 14 },
  headingText: { flex: 1, fontSize: 26, fontWeight: '800', lineHeight: 52, color: COLORS.text },
  para: { fontSize: 18, lineHeight: 42, color: COLORS.text, textAlign: 'justify', marginBottom: 30 },
  term: {
    color: COLORS.tealDark,
    fontWeight: '700',
    textDecorationLine: 'underline',
    textDecorationStyle: 'dotted',
    textDecorationColor: COLORS.tealDark,
  },
});