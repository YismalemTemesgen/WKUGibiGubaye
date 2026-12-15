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

export default function CrossKillerOfFatherScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.title}>መስቀል ፡ የኃይልና የድል ምልክት</Text>
        <View style={styles.divider} />

        {/* 1 */}
        <Heading>የመስቀሉ ጠላቶች የዲያብሎስ መንፈስ ተናጋሪዎች ናቸው</Heading>

        <Text style={styles.para}>
          ጌታችን መድኃኒታችን ኢየሱስ ክርስቶስ ፍጹም ቤዛነትን የፈጸመበት ቅዱስ መስቀል ፣ ዘላለማዊ የድል አርማ ነው። ሰይጣን ግን በሥልጣኑ የተገፈፈበትን መሣሪያና የሽንፈቱንም መድረክ ዘወትር ሊያወግዝ ይሻል። የመስቀሉ ጠላቶች ፊልጵስዩስ 3:18 ላይ እንደተገለጸው ፣ መስቀልን እንደ ጣዖት ፣ ወይም ደግሞ የእግዚአብሔር ልጅ ገዳይ አድርገው ማቅረባቸው ፣ ከጥንት ጀምሮ የዲያብሎስ ልማድ የሆነውን ሐሰተኛ ትምህርት መደጋገማቸው ነው። እነዚህ ድምፆች የራሳቸውን መንፈሳዊ አባት የሆኑትን ዲያብሎስ በድል አድራጊነት የጨፈጨፈውን መሣሪያ ማውገዝ መርጠዋልና።
        </Text>

        <Text style={styles.para}>
          በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን አስተምህሮ ፣ መስቀል የሞት ምልክት ሳይሆን የሕይወት መሠረት ነው። በመስቀሉ ላይ የተከናወነው ፣ በፈቃደኝነት የታጀበ የባሕርይ አምላክ መስዋዕትነት እንጂ ፣ በፍጡራን የደረሰ ግድያ አይደለም። መስቀሉ የገደለው ፣ የእግዚአብሔርንና የሰውን ልጅ ለዘመናት የለያየውን ጥል እና የኃጢአት ዕዳን እንጂ ፣ ጌታችንን አይደለም። ስለዚህ መስቀሉን የሚጠላ ሁሉ ፣ ከጥልና ከዲያብሎስ ጋር ዕርቅ ያደረገ መሆኑን ሳያውቅ በቃሉ ይመሰክራል።
        </Text>

        <Text style={styles.para}>
          የቅዱስ መጽሐፍ እውነታ እንደሚያስረዳው ፣ በመስቀሉ የተደረገው ቤዛነት ፣ ዲያብሎስ በሰው ልጆች ላይ የያዘውን የዕዳ ጽሕፈት (ቆላስይስ 2:14) ሙሉ በሙሉ ደምስሶታል። ያ ጽሕፈት ተመትቶ በመንገዳችን ላይ እንዲጠፋ ተደርጓልና ፣ ሰይጣን በእግዚአብሔር ፍትሕ ፊት በሰው ልጆች ላይ የነበረው <T>አለቅነትና ሥልጣናት</T> ተገፎ ድል ተነሥቶበታል። መስቀሉ ለአዳም ዘር ሁሉ ሕይወትንና ነጻነትን ያመጣ የድል ዙፋን በመሆኑ ፣ ጠላትነቱ የሰይጣን እንጂ የመንፈስ ቅዱስ አባቱ የእግዚአብሔር የሆነ ሰው ጠላት ሊሆን አይችልም።
        </Text>

        {/* 2 */}
        <Heading>በመስቀሉ ላይ የተገደለውና የተደመሰሰው ማነው?</Heading>

        <Text style={styles.para}>
          ሐዋርያው ቅዱስ ጳውሎስ ወደ ኤፌሶን ሰዎች ሲጽፍ ፣ የክርስቶስ ዓላማ <T>ጥልን በመስቀሉ ገድሎ</T> በእርሱ ሁለታችንን በአንድ አካል ከእግዚአብሔር ጋር ለማስታረቅ እንደሆነ በግልጽ አስቀምጧል (ኤፌ 2:16)። በዚህ አንቀጽ መሠረት ፣ መስቀሉ የጥልን መንፈስ እና የጥል አባት የሆነውን ዲያብሎስን የመታው መሣሪያ ነው። ጌታችን በፈቃደኝነት ራሱን አሳልፎ ሰጥቷልና ፣ እርሱ የተገደለ ሳይሆን ፣ በሥጋው ሞትን በመቅመስ ሞትን የገደለ አምላክ ነው። መስቀሉ ለአምላክ የሞት መሣሪያ ሳይሆን ፣ የሰውን ልጅ ከዘላለማዊ ሞት ያዳነ የመዳን መገለጫ ነው።
        </Text>

        <Text style={styles.para}>
          ቆላስይስ 2:15 ላይ የተገለጸው ታላቅ የድል ዓዋጅ ፣ በመስቀል ላይ የሞተው ማን እንደሆነ ያረጋግጣል። ጌታችን <T>አለቅነትና ሥልጣናትን ገፎ ድል በመንሳት በእርሱ እያዞራቸው በግልጽ አሳያቸው</T> ይላል። አለቅነትና ሥልጣናት የተባሉት ፣ በሰው ልጆች ላይ በኃጢአት ምክንያት ሥልጣን የያዙት የጨለማ ኃይላት እና ዲያብሎስ ናቸው። እነርሱ ናቸው በቀራኒዮ አደባባይ ሥልጣናቸው የተገፈፈውና በሽንፈት ጦር የተመቱት። ስለዚህ ፣ መስቀልን የአባታችን ገዳይ ነው ብሎ መናገር ፣ ሳያውቁት በመስቀል ኃይል ራስ ራሱ የተቀጠቀጠው ዲያብሎስ የግብር አባታቸው መሆኑን መመሥከር ነው።
        </Text>

        <Text style={styles.para}>
          በሰው ልጆች ላይ የነበረው የሲኦል የባርነት ሕግ በመስቀል ላይ ተሰቅሎ ሲሻር ፣ የዲያብሎስ የመጨረሻ ውድቀት ተፈጸመ። እርሱ በሰውና በእግዚአብሔር መካከል የጥል ግድግዳ ሆኖ ቆይቶ ነበር ፤ ነገር ግን ያ ግድግዳ በክርስቶስ ሥጋ በመስቀል ተገንብሷል። በዚህም ምክንያት ፣ ከጥል የተገኘው ሞትና የሞት መንስኤ የሆነው ዲያብሎስ በዘላለማዊ ሽንፈት ተከናንበው በመስቀል ላይ ቀርተዋል። ቤዛነቱ ፍጹም በመሆኑ ፣ ሰይጣን በድጋሚ በሕግ ሊከስ ወይም ሊያሰለጥን አይችልም።
        </Text>

        {/* 3 */}
        <Heading>የአምልኮና የአክብሮት ልዩነት በኦርቶዶክሳዊት ትምህርት</Heading>

        <Text style={styles.para}>
          የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የቅዱስ መስቀልን ክብር በታላቅ ቦታ ታስቀምጣለች። ይሁን እንጂ ፣ ቅዱስ መስቀልን የምናቀርብለት ክብር <T>አክብሮት</T> እንጂ <T>አምልኮ</T> አይደለም። አምልኮ የሚገባው ለባሕርይ አምላክ ለሆነው ለአብ ፣ ለወልድና ለመንፈስ ቅዱስ ብቻ ነው። መስቀሉን የምናከብረው ደግሞ ፣ ጌታችን በሥጋ ተሰቅሎበት የዓለምን ድኅነት ያከናወነበት የቅድስናና የኃይል መሣሪያ በመሆኑ ነው። ይህ አክብሮት እንደ ቅዱሳን ሥዕላትና ታቦት ላሉ ቅዱሳን ነገሮች ሁሉ የምንሰጠው ክብር ነውና ፣ ጣዖት ሊባል አይችልም።
        </Text>

        <Text style={styles.para}>
          መስቀሉ የጌታ የድል ዙፋን ብቻ ሳይሆን ፣ ወደፊትም የክርስቶስን መምጣት የሚገልጽ <T>የሰው ልጅ ምልክት</T> (ማቴዎስ 24:30) ነው። እንደ ጣዖት የሚመለከቱት ሰዎች ፣ የመስቀሉን መሠረታዊ የክርስቶስን ፍቅርና የቤዛነት ትርጉም አልተረዱም ማለት ነው። በቅዳሴያችንና በጸሎታችን የምንጠራው የሕይወት እንጨት ነው። ይህም ኃይሉ ከመንፈሳዊ ይዘቱ እንጂ ከቁሳዊነቱ እንዳልመነጨ ያረጋግጣል። የቤተ ክርስቲያን ልጆች መስቀልን በመሳም እና በማመን የምናሳየው ፍቅር ፣ መስቀሉን ከመለኮት አምልኮ ጋር የሚያቀላቅል ሳይሆን ፣ ለታላቁ አዳኝ ሥራ አድናቆትን የምንገልጽበት መንፈሳዊ ሥርዓት ነው።
        </Text>

        <Text style={styles.para}>
          መስቀልን ጣዖት እያሉ የሚያወግዙት ወገኖች ፣ በራሳቸው የጸሎት መዋቅሮች ጣሪያ ላይ መስቀልን እንደ አርማ መትከላቸው ፣ የቃላቸውና የተግባራቸው ግጭት መገለጫ ነው። ጣዖት እንደሆነ ካመኑ ፣ የዲያብሎስ መሣሪያ መሆኑን ከተረዱ ፣ እንደ ክብር ምልክት ሊጠቀሙበት አይገባም ነበር። ይህ ድርጊት የሚያሳየው ፣ የመስቀሉን ኃይል ሳይሆን ፣ ለማስመሰል የተሞላ ዓላማን ነው። ኦርቶዶክሳዊት ቤተ ክርስቲያን ግን ፣ ለዘመናት ያቆየችውን የመስቀልን ክብር ፣ ፍጹም አክብሮት በመስጠት ፣ የድልና የነጻነት ምልክት አድርጋ ለዓለም ታስተምራለች።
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