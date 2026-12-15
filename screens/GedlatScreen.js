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

/* Bible verse card (soft teal background + teal left bar) */
function Verse({ children }) {
  return (
    <View style={styles.verseCard}>
      <Text style={styles.verseText}>{children}</Text>
    </View>
  );
}

export default function GedlatScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.title}>ገድላት</Text>
        <View style={styles.divider} />

        <Text style={styles.para}>
          <T>ገድል</T> ፡- "በቁሙ ትግል ፈተና ውጊያ ሰልፍ ድልና አክሊል እስኪገኝ ድረስ የሚደክሙት ድካም የሚሠሩት ሥራ የሚቀበሉት መከራ ማለት ነው" ልበ አምላክ ዳዊት "አቤቱ ወዳጆችህ ከፊት ይልቅ ብዙ ፡ ብቆጥራቸውም ከአሸዋ ይልቅ ይበዛሉ" መዝ 138:17 "አቤቱ ፥ ወዳጆችህ ለእኔ እንዴት ክቡራን ሆኑ! ራሶች (ብዛታቸው) እንዴት ታላቅ ነው!" እንዳለ የእግዚአብሔር ወዳጆች ቅዱሳን ብዙዎች ናቸው። የእነዚህም ተጋድሎና ጸጋ የአንዱ ካንዱ የተለየ ነው።
        </Text>

        <Text style={styles.para}>
          ቅዱስ ዮሐንስ ሐጺር እንዲህ አለ፡- "ቅዱሳን በአንድ የተክል ቦታ እንዳሉና ከአንድ ምንጭ እንደሚጠጡ ነገር ግን የተለያየ አበባና ፍሬ እንዳላቸው አትክልት ናቸው። የአንዱ ቅዱስ ሥራ ተጋድሎ ሕይወትና አኖኖር ከሌላው ይለያል ፡ ነገር ግን በሁሉም የሚሠራው ያው አንዱ መንፈስ ቅዱስ ነው።"
        </Text>

        <Text style={styles.para}>
          የ<T>ገድል</T> መጻሕፍት ጻድቃን ፣ ሰማዕታት ሊቃውንተ ቤተ ክርስቲያን ትእዛዘ እግዚአብሔር እንዲከበር ሥርዓተ ቤተ ክርስቲያን እንዲጠበቅ ከአላውያን ነገሥታት ፣ ከቢጽ ሐሳውያን ፣ ከጠላት ዲያብሎስና ከፈቃደ ሥጋ ጋር ያደረጉትን ተጋድሎ የሚያወሱ መጻሕፍት ናቸው ፡፡ ሃይማኖታቸው በኑሮአቸው እንዴት እንደተገለጠ የሚያሳዩ የሕይወታቸው መስተዋቶች ናቸው ፡፡ ስለዚህ <T>ገድል</T> ሲል የቅዱሳን ታሪክ ፣ ተአምራት ፣ ቃል ኪዳንና መልእክት የያዘ መጽሐፍ ነው ፡፡ ይህ እንዲህ ይሆናል ይቻላል ተብሎ የተነገረው ቃል በእውነት የሚኖር በቃልና በሥራም የሚገለጥ እንደሆነ የምናየው በቅዱሳን <T>ገድል</T> ነው ፡፡
        </Text>

        <Text style={styles.para}>
          ማቴ.10 ÷37 ፣ ሉቃ.14 ÷27 ፣ 1ቆሮ.11 ÷26-28
        </Text>

        <Verse>
          ማቴ.10 ÷37: ከእኔ ይልቅ አባቱን ወይም እናቱን የሚወድ ለእኔ ሊሆን አይገባውም ፤ ከእኔ ይልቅም ወንድ ልጁን ወይም ሴት ልጁን የሚወድ ለእኔ ሊሆን አይገባውም።
        </Verse>

        <Verse>
          ሉቃ.14 ÷27: መስቀሉንም የማይሸከም በኋላዬም የማይመጣ ለእኔ ደቀ መዝሙር ሊሆን አይችልም።
        </Verse>

        <Verse>
          1ቆሮ.11 ÷26: ይህንን እንጀራ በበላችሁ ጊዜ ይህንም ጽዋ በጠጣችሁ ጊዜ እርሱ እስኪመጣ ድረስ የጌታን ሞት ትናገራላችሁና።
        </Verse>

        <Verse>
          1ቆሮ.11 ÷27: ስለዚህ ማንም ሳይገባው ይህን እንጀራ ቢበላ ወይም የጌታን ጽዋ ቢጠጣ የጌታ አካልና ደም ዕዳ አለበት።
        </Verse>

        <Verse>
          1ቆሮ.11 ÷28: ሰው ግን ራሱን ይመርምር ፥ እንዲሁም ከእንጀራው ይብላ ከጽዋውም ይጠጣ።
        </Verse>

        <Text style={styles.para}>
          <T>ገድል</T> መጽሐፍ ቅዱሳዊ መሠረት አለው 2ቆሮ.11 ÷23-28 ዕብ.11 ÷32-40
        </Text>

        <Verse>
          2ቆሮ.11 ÷23: የክርስቶስ አገልጋዮች ናቸውን? እንደ እብድ ሰው እላለሁ ፥ እኔ እበልጣለሁ ፤ በድካም እጅግ ፣ በመገረፍ አብዝቼ ፣ በወህኒም አብዝቼ ፣ በመሞት ብዙ ጊዜ ሆንሁ።
        </Verse>

        <Verse>
          2ቆሮ.11 ÷24: አይሁድ አንድ ሲቀር አምስት ጊዜ አርባ አርባ ገረፉኝ።
        </Verse>

        <Verse>
          2ቆሮ.11 ÷25: ሦስት ጊዜ በበትር ተመታሁ ፥ አንድ ጊዜ በድንጋይ ተወገርሁ ፥ ሦስት ጊዜ መርከብ ሰበርሁ ፥ ሌሊትና ቀን በባሕር መካከል አሳለፍሁ።
        </Verse>

        <Verse>
          2ቆሮ.11 ÷26: ብዙ ጊዜ በመንገድ ሄድሁ ፥ በወንዝ ፍርሃት ፣ በዘራፊዎች ፍርሃት ፣ ከአገሬ ልጆች የሚመጣ ፍርሃት ፣ ከአሕዛብም የሚመጣ ፍርሃት ፣ በከተማ ፍርሃት ፣ በምድረ በዳም ፍርሃት ፣ በባሕርም ፍርሃት ፣ ከሐሰተኛ ወንድሞችም የሚመጣ ፍርሃት ደረሰብኝ።
        </Verse>

        <Verse>
          2ቆሮ.11 ÷27: በድካምም በጥረትም ብዙ ጊዜ እንቅልፍ በማጣት ፣ በረኃብና በጥም ፣ ብዙ ጊዜም በመጦም ፣ በብርድና በዕራቁትነትም ኖርሁ።
        </Verse>

        <Verse>
          2ቆሮ.11 ÷28: ከዚህም ሌላ በእኔ ላይ በየዕለቱ የሚጸናብኝ የአብያተ ክርስቲያናት ሁሉ ስብሰባ አለብኝ።
        </Verse>

        <Verse>
          ዕብ.11 ÷35: ሌሎችም የተሻለ ትንሣኤ እንዲያገኙ እስከ ሞት ድረስ ተደበደቡ ፥ ነፃ መውጣትንም እንቢ አሉ።
        </Verse>

        <Verse>
          ዕብ.11 ÷36: ሌሎችም መዘበቻ በመሆንና በመገረፍ ደግሞም በእስራትና በወህኒ ተፈተኑ።
        </Verse>

        <Verse>
          ዕብ.11 ÷37: በድንጋይ ተወገሩ ፥ ተፈተኑ ፥ በመጋዝ ተሰነጠቁ ፥ በሰይፍም ተገድለው ሞቱ ፥ ሁሉንም ነገር ጥለው በበግና በፍየል ሌጥ ተቅበዘበዙ ፥ ሲቸገሩና ሲጨነቁም ኖሩ።
        </Verse>

        <Verse>
          ዕብ.11 ÷38: ዓለም የማይገባቸው ሲሆኑ በምድረ በዳና በተራራዎች በዋሻዎችና በምድር ጉድጓዶች ተንከራተቱ።
        </Verse>

        <Text style={styles.para}>
          ራሱ የሐዋርያት ሥራ የምንለው የመጽሐፍ ቅዱስ ክፍል የሐዋርያትን ግብር (ሥራ) <T>ገድል</T>ና ዜና የሚያስረዳ መጽሐፍ ነው ፡፡ ከብሉይ ኪዳንም መጽሐፈ ጦቢት መጽሐፈ አስቴር ፣ መጽሐፈ ሶሳና ፣ የመሳሰሉት በሰዎቹ ኑሮ የተገለጠውን የእምነታቸውን ፍሬ የሚያሳዩ የ<T>ገድል</T> መጻሕፍት ናቸው ፡፡
        </Text>

        {/* የገድላት ክፍሎች */}
        <Heading>የገድላት ክፍሎች</Heading>

        <Text style={styles.para}>ገድላት በ3 ይከፈላሉ እነሱም ፡-</Text>

        <Text style={styles.para}>
          ገድለ ሰማዕታት ፡- ለምሳሌ ገድለ ጊዮርጊስ ፣ ገድለ ፋሲለደስ ፣ ገድለ ኢየሉጣ። እነዚህ መጻሕፍት ክርስቶስን አውቀው በእምነታቸው የጸኑ ፣ በአላውያን ነገሥታት መከራ የተቀበሉና ደማቸውን አፍሰው ለሃይማኖታቸው የመሰከሩ ቅዱሳንን ተጋድሎ ይዘግባሉ ፡፡
        </Text>

        <Text style={styles.para}>
          ገድለ ሐዋርያት ፡- በአንድነት የተሰበሰቡ የሐዋርያት አገልግሎት ተአምራት መከራ የያዙ መጽሐፍት። እነዚህ መጻሕፍት ቤተ ክርስቲያንን በማቋቋም እና በዓለም ዙሪያ የወንጌልን ብርሃን በማዳረስ ሐዋርያት የገጠሟቸውን ስደትና መከራ ይመዘግባሉ ፡፡
        </Text>

        <Text style={styles.para}>
          ገድለ ጻድቃን ፡- ገድለ አቡነ ተክለ ሃይማኖት ፣ ገድለ ገብረ መንፈስ ቅዱስና የመሳሰሉትን ነው ፡፡ እነዚህም በጾም ፣ በጸሎት ፣ በሰፊ ተጋድሎና በብሕትውና ከዓለም ተለይተው በጽድቅ የተጉ ፣ የጸጋ ደረጃ የደረሱ እና ምሳሌያዊ ሕይወት የኖሩ ቅዱሳን ታሪክ ያነሳሉ ፡፡
        </Text>

        <Text style={styles.para}>
          ስለሆነም የእያንዳንዱ ቅዱስ ሥራ ተጽፎ ከትውልድ ወደ ትውልድ ቢተላለፍ ከዚያ ቅዱስ በረከት ከማሰጠቱም ጋር ለሕይወት አስተማሪ ነው። ስለዚህ ይህንን የእያንዳንዱን ቅዱስ ሥራ የሚገልጸው መጽሐፍ <T>ገድል</T> ይባላል። ይህውም ከፍትወታት እኩያትና ከአጋንንት ጋር ያደረጉትን ተጋድሎና ያሸነፉበትን ሁኔታ የሚያሳይ ነው። ጠላት ሰይጣን እያንዳንዱን ሰው የሚፈትነው ሊያሸንፈው በሚችልበት መልኩ ስለሆነ የእያንዳንዱን ቅዱስ <T>ገድል</T> ማንበብ የሰይጣንን ልዩ ልዩ አመጣጥ ያስተምራል። ታሪክ መጻፍ ካለፈው ለመማር ነውና ከቅዱሳንም ሕይወት ጠቃሚ ትምህርት ይገኛል።
        </Text>

        <Text style={styles.para}>
          አንድ ሀገርና ሕዝብ በታሪኩ ውስጥ የነበሩትን ባለውለታዎቹን ስማቸው እንዳይረሳና ለተተኪ ትውልድም አርአያ እንዲሆኑ ሥራቸውን በመጻፍና በማስተማር ከትውልድ ወደ ትውልድ ያስተላልፋል። ለስማቸው መታሰቢያ እንዲሆን መንገዶችን ጎዳናዎችን አዳራሾቹን ሕንጻዎችንና የመሳሰሉትን በስማቸው ይሰየማል። ሐዋርያዊትና ቅድስት ኦርቶዶክሳዊት ተዋህዶ ቤተክርስትያንም <T>ቅዱሳን</T> ልጆቿ በሃይማኖት ያፈሩትን ፍሬ ለመታሰቢያቸው እንዲሁም ለትውልድ ትምህርት እንዲሆንና በረከትም እንዲያስገኝ ጽፋ ታስቀምጣለች።
        </Text>

        <Text style={styles.para}>
          ይህን የሚቃወሙ ቢኖሩ ሲሰርቅ ሄዶ ጅራቱን ወጥመድ የቆረጠበት ቀበሮ ሌሎቹም እንደርሱ ይሆኑ ዘንድ "ጅራት ትርፍ አካል ስለሆነ አይጠቅምምና ከዛሬ ጀምሮ ሁሉም ቀበሮ ጅራቱን ይቆረጥ" አለ የሚባለውን ይመስላሉ። ከሥጋዊ ዓለም መር ብለው ወጥተው መንፈሳዊ ተጋድሎ የተጋደሉ <T>ቅዱሳን</T> ስለሌሉአቸው እኛ ከሌለን እነርሱስ ለምን ይኖራቸዋል? የሚል ቅንዓትና ምቀኝነት የጨፈናቸው ናቸው።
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