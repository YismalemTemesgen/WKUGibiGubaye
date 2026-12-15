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

export default function ApocryphaBooksScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.title}>አዋልድ መጻሕፍት</Text>
        <View style={styles.divider} />

        <Text style={styles.para}>
          <T>አዋልድ መጻሕፍት</T> የሁለት ቃላት ጥምር ሐረግ ሲሆን ቀጥተኛ ትርጉሙ የመጻሕፍት ልጆች ማለት ነው ፡፡ መጻሕፍት የተባሉትም በቀኖና ቤተ ክርስቲያን ተለይተውና ተቆጥረው የምናውቃቸው ሰማንያ አንዱ መጻሕፍት ብሉያትና ሐዲሳት ናቸው ፡፡ አዋልድ መጻሕፍት የአሥራው መጻሕፍት ምሥጢር ትርጓሜ ተብራርቶ የሚገኝባቸው መጻሕፍት ናቸው ፡፡
        </Text>

        <Text style={styles.para}>
          ቅዱሳን ነብያት እንዲሁም ሐዋርያት ፤ በየዘመናቱ የተነሡ መምህራንና ሊቃውንት አዋልድ መጻሕፍት መጠቀማቸው መጽሐፍ ቅዱስ ያስረዳል ፡፡ መጽሐፍ ቅዱስን ለማብራራት አዋልድ መጻሕፍት አስፈላጊ ናቸው ፡፡
        </Text>

        <Text style={styles.para}>
          ለዚህም ማሳያ ፦ "ፀሐይም ቆመ ጨረቃም ተንቀጠቀጠ ፤ ሕዝቡ ጠላቶቻቸውን እስከ ተበቀሉ ድረስ አልቸኰሉም። ይህ በያሻር መጽሐፍ ተጽፎ የለምን? ፀሐይ በሰማይ መካከል ቆመች ፥ ቀኑ ሙሉ ሊገባም አልቸኰለችም።" (ኢያሱ 10:13) "የይሁዳን ልጆች ቀስት የተባለውን እንዲያስተምሩ አዘዘ። እነሆ ፥ በያሻር መጽሐፍ ተጽፎአል።" (2ኛ ሳሙኤል 1:18)
        </Text>

        <Text style={styles.para}>
          ጌታችን አምላካችን መድኃኒታችን ኢየሱስ ክርስቶስ በአንድ ወቅት <T>ሕግን አውቃለሁ</T> ለሚል ሰው ወንበዴዎች ደብድበው በሞትና በሕይወት መካከል ጥለውት ስለሄዱ አንድ መንገደኛ በምሳሌ አስተምሮታል ፡፡ ይህን ቁስለኛ አንድ ሩኅሩኅ ሳምራዊ ወደ እንግዳ ማረፊያ ቤት ወስዶ ከጠበቀው በኋላ ለእንግዶች ማደሪያ ቤት ጠባቂው ሁለት ዲናር አውጥቶ ሰጠውና ፤ "ጠብቀው ፥ ከዚህ በላይ የምትከስረውን ሁሉ እኔ ስመለስ እከፍልሃለሁ" አለው ፡፡ (ሉቃስ 10:30-35)
        </Text>

        <Text style={styles.para}>
          የሩኅሩኅ ሳምራዊ ምሳሌም ፦ "ኢየሱስም መልስ እንዲህ አለ። አንድ ሰው ከኢየሩሳሌም ወደ ኢያሪኮ ሲወርድ በወንበዴዎች እጅ ወደቀ ፤ እነርሱም ገፈፉት ደበደቡትም ፥ በሕይወትና በሞት መካከልም ጥለውት ሄዱ። ምናልባትም አንድ ካህን በዚያ መንገድ ይወርድ ነበር ፥ አይቶትም ገለል ብሎ አለፈ። እንዲሁ ደግሞ አንድ ሌዋዊ ወደዚያ ቦታ መጣና አይቶት ገለል ብሎ አለፈ። ሳምራዊ የሆነ ግን ሲሄድ ወደ እርሱ ቀረበ ፥ አይቶትም አዘነለት ፤ ቀርቦም ዘይትና ወይን በማፍሰስ ቁስሎቹን አሰረለት ፥ በራሱ አህያም ላይ አስቀምጦት ወደ እንግዶች ማደሪያ ወሰደው ጠበቀውም ፤ በማግሥቱም ሁለት ዲናር አውጥቶ ለባለቤት ሰጠውና። ጠብቀው ፥ ከዚህም በላይ የምትከስረውን ሁሉ እኔ ስመለስ እከፍልሃለሁ አለው።"
        </Text>

        <Text style={styles.para}>
          ይህ ምሳሌ ነው ፡፡ በወንበዴዎች የቆሰለው ቁስለኛ ፤ በኃጢአት መርዝ የተለከፈና የቆሰለ የሰው ልጅ ሁሉ ሲሆን ፤ ወንበዴው ደግሞ ዲያብሎስ ነው ፡፡
        </Text>

        <Text style={styles.para}>
          የአዳምን ቁስል የፈወሰው ርኅሩኅ ሳምራዊ መድኃኒታችን ኢየሱስ ክርስቶስ ሲሆን ፤ ይህን ቁስለኛ ያሳደረበት የእንግዶች ማረፊያ ቤት የተባለች ቤተ ክርስቲያን ናት ፡፡ ቤተ ክርስቲያን በምድር ላይ ያለንበት <T>የመጻተኝነት</T> ማደሪያ ቤት መሆኗ በመጽሐፍ ቅዱስ ተጠቅሷል ፡፡
        </Text>

        <Text style={styles.para}>
          መጻተኝነትን የሚያመለክቱ ጥቅሶች ፥ "እንግዳ ነኝና ፥ በአባቶቼ ሁሉ ዘንድ እንደ ነበርሁ መጻተኛ ነኝና እንባዬን ተቀበል ፤" (መዝሙር 38:12) "ያዕቆብም ፈርዖንን። የጕብዝናዬ ዘመን ቀኖች መቶ ሠላሳ ዓመት ነው ፤ የጕብዝናዬም ዘመን ቀኖች ጥቂትና ክፉዎች ነበሩ ፥ የአባቶቼንም የጕብዝና ዘመን ቀኖች አልደረሱም አለ።" (ዘፍጥረት 47:9)
        </Text>

        <Text style={styles.para}>
          የእንግዶች ማረፊያ ቤት (የቤተ ክርስቲያን) ጠባቂዎች የተባሉት ደግሞ አባቶቻችን መምህራን ናቸው ፡፡ ይህም ኃላፊነት መንፈስ ቅዱስ የሰጣቸው ነው ፥ "በገዛ ደሙ የዋጃትን የእግዚአብሔርን ቤተ ክርስቲያን ትጠብቁአት ዘንድ መንፈስ ቅዱስ እናንተን ጳጳሳት አድርጎ ለሾመባት ለመንጋው ሁሉ ለራሳችሁም ተጠንቀቁ።" (የሐዋርያት ሥራ 20:28)
        </Text>

        <Text style={styles.para}>
          ራሱን በሩኅሩኅ ሳምራዊ የመሰለው ጌታችን ለቤተ ክርስቲያን መምህራን የሰጣቸው ሁለት ዲናር የተባሉት <T>መጻሕፍተ ብሉያትና መጻሕፍተ ሐዲሳት</T> ናቸው ፡፡ ሁለቱን ዲናር ከሰጠ በኋላ በነዚያ ብቻ ሳይወሰን "ከዚህም በላይ የምትከስረውን ሁሉ እኔ ስመለስ እከፍልሃለሁ" አለው ፡፡
        </Text>

        <Text style={styles.para}>
          ይህ ቃል የሚያመለክተው በሁለቱ ዲናሮች (በብሉያትና ሐዲሳት) ተመሥርተው የረቀቀውን አጉልተው ፣ የተሠወረውን ምሥጢር ገልጠው ምእመናንን የሚያስረዱ ልዩ ልዩ የትርጓሜ ፣ የምክር ፣ የተግሳጽ ፣ የታሪክና የመሳሰሉትን መጻሕፍትን ጽፈው እንዲያስተምሩና እነዚህም ተጨማሪ መጻሕፍት በመጻፋቸው የድካማቸው ዋጋ እንደማይጠፋባቸው ሲገልጽ ነው ፡፡ <T>እኔ ስመለስ እከፍልሃለሁ</T> ማለቱ በዳግም ምጽአቱ የድካማቸውን ዋጋ እንደሚከፍላቸው ያሳያል ፡፡
        </Text>

        <Text style={styles.para}>
          ሐዋርያው <T>ቅዱስ ጳውሎስ</T> "ነገር ግን እንደምታውቁት በፊልጵስዩስ አስቀድመን መከራ ተቀበልን ተንገላታንም ፥ በብዙ ገድል የእግዚአብሔርን ወንጌል ለእናንተ እንናገር ዘንድ በአምላካችን ደፈርን ፡፡" (1ኛ.ተሰ. 2:12) ብሏል ፡፡ ገድል ያለው መከራውን ነው ፡፡
        </Text>

        {/* አዋልድ መጻሕፍት አስፈላጊነት */}
        <Heading>አዋልድ መጻሕፍት አስፈላጊነት</Heading>

        <Text style={styles.para}>
          ፍቁረ እግዚእ የተባለ ወንጌላዊው <T>ቅዱስ ዮሐንስ</T> በወንጌሉ "ኢየሱስም በዚህ መጽሐፍ ያልተጻፈ ሌላ ብዙ ምልክት በደቀ መዛሙርቱ ፊት አደረገ ፤" ካለ በኋላ "ኢየሱስም ያደረገው ብዙ ሌላ ነገር ደግሞ አለ ፤ ሁሉ በእያንዳንዱ ቢጻፍ ለተጻፉት መጻሕፍት ዓለም ባልበቃቸው ይመስለኛል" (ዮሐንስ 20:30 ፤ 21:25) በማለት ተናግሯል ፡፡
        </Text>

        <Text style={styles.para}>
          ጌታችን መድኃኒታችን ኢየሱስ ክርስቶስ በዚህ ዓለም በአጭር ቁመት በጠባብ ደረት ተወስኖ ሠላሳ ሦስት ዓመት ከሦስት ወር ሲመላለስ ያደረጋቸው ተአምራት እያንዳንዳቸው እንዳልተመዘገቡ ሐዋርያው <T>ቅዱስ ዮሐንስ</T> በአጽንዖት አስረድቷል ፡፡ እነዚህም ያልተመዘገቡ ሥራዎች እና ትምህርቶች በቀኖና ቤተ ክርስቲያን የሚገኙትን አዋልድ መጻሕፍት (ትውፊትን) አስፈላጊነት ያሳያሉ ፡፡
        </Text>

        <Text style={styles.para}>
          በሌላ በኩል <T>ቅዱስ ጳውሎስ</T> "የእግዚአብሔር ሰው ፍጹምና ለበጎ ሥራ ሁሉ የተዘጋጀ ይሆን ዘንድ ፥ የእግዚአብሔር መንፈስ ያለበት መጽሐፍ ሁሉ ለትምህርትና ለተግሣጽ ልብንም ለማቅናት በጽድቅም ላለው ምክር ደግሞ ይጠቅማል።" በማለት የአዋልድ መጻሕፍት አስፈላጊነት ምን እንደሆነ ገልጦ ተናግሯል ፡፡
        </Text>

        <Text style={styles.para}>
          በዚህ የተነሣ በእግዚአብሔር መንፈስ ቅዱስ እየተመሩ ቅዱሳን ነቢያትና ሐዋርያት በልዩ ልዩ ጊዜና ቦታ ሆነው መጽሐፍ ቅዱስን ሲጽፉ አዋልድ መጻሕፍትን ለትርጓሜ ፣ ለምክር ፣ ለተግሳጽ ፣ ለታሪክ አስረጂነት እንደተጠቀሙባቸው አስረድተዋል ፡፡
        </Text>

        <Text style={styles.para}>
          ለምሳሌ ፣ ሐዋርያው ይሁዳ የአዋልድ መጽሐፍ የኾነው ስለ ሙሴ ሥጋ ንግግር ይነግረናል ፥ "የመላእክት አለቃ <T>ሚካኤል</T> ግን ከዲያብሎስ ጋር ሲከራከር ስለ ሙሴ ሥጋም ሲነጋገር። ጌታ ይገሥጽህ አለው እንጂ የስድብን ፍርድ ሊናገረው አልደፈረም።" (ይሁዳ 1:9)
        </Text>

        <Text style={styles.para}>
          እንግዲህ በነቢያትና በሐዋርያት መሠረት ላይ ከታነጽን በእነርሱ መንገድ መመራት ያሻናል ፡፡ አዋልድ መጽሐፍቱ ከትምህርት ሰጪነት ባሻገር በእለት እለት ሕይወታችን ለጸሎት የምንጠቀምባቸው ናቸው ፡፡ በገመድ ያለ የኤሌክትሪክ ኃይል የሚፈካውና የሚታየው በአምፖል ሲበራ እንደሆነ ሁሉ በአሥራው መጻሕፍት የሚገኝ ጥበብ ፣ ትምህርትና ምሥጢርም የሚረዳው የሚገለጠው በአዋልድ መጻሕፍት ተብራርቶ ሲታይ ነው ፡፡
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

  term: {
    color: COLORS.tealDark,
    fontWeight: '700',
    textDecorationLine: 'underline',
    textDecorationStyle: 'dotted',
    textDecorationColor: COLORS.tealDark,
  },
});