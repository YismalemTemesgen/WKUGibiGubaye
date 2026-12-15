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

export default function MonasticBooksScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.title}>መጻሕፍት መነኮሳት</Text>
        <View style={styles.divider} />

        <Text style={styles.para}>
          መጻሕፍተ መነኮሳት የመነኮሳትን ሥራቸውን ፣ ታሪካቸውን ፣ ጸጋቸውንና ክብራቸውን የሚናገር መጽሐፍ ነው። መጽሐፍተ መነኮሳት ተብለው የሚጠሩት ሦስት መጽሐፍት በአንድ ላይ ነው። እነዚህም <T>ማር ይስሐቅ</T>, <T>ፊልክስዮስ</T> እና <T>አረጋዊ መንፈሳዊ</T> ናቸው።
        </Text>

        {/* 1. ማር ይስሐቅ */}
        <Heading>1. ማር ይስሐቅ</Heading>

        <Text style={styles.para}>
          ማር ይስሐቅ የቅዱስ ኤፍሬም (ውዳሴ ማርያምን የደረሰው) ደቀ መዝሙር በመሆኑና በብሉይና ሐዲስ እንዲሁም ሥርዓተ ቤተ ክርስቲያን ተምሮአል። ከዚህ በኋላ ከአባ እብሎይ ገዳም ገብቶ ሃያ አምስት አመት ረዳ። አባ እብሎይ ሲያርፍ አናምርት አክይስት አቃርብት ካሉበት ነቅዓ ማይ ልምላሜ ዕፅ ከሌለበት በረሃ ሄዶ ተባህትዎ ያዘ። በብሕትውና እያለ እግዚአብሔር የገለጸለትን ከሦስቱ መጽሕፍት መነኮሳት አንዱ የሆነውንና <T>ማር ይስሐቅ</T> ተብሎ የሚጠራውን መጽሐፍ ጻፈ።
        </Text>

        <Text style={styles.para}>
          መጽሐፍ ማር ይስሐቅ የመነኮሳትን ዋና ትሩፋት ለመሥራት የሚያስፈልጉ ነገሮችና መንፈሳዊ ጥበብን ፣ ሰይጣን ትሩፋት የሚሰሩ መነኮሳትን እንዴት እንደሚተናኮላቸውና እነርሱም እንዴት መዘጋጀትና መጠንቀቅ እንዳለባቸው በአጠቃላይ ፈጣሪያቸውን ለማገልገል የገቡትን ቃል ኪዳን እንዴት አድርገው መጠበቅ እንዳለባቸው የሚገልጽ በድንቅ መንፈሳዊ ጥበብ የተዋበ መጽሐፍ ነው። በውስጡም ልዩ ልዩ ንዑስ ክፍሎችን የያዘ ነው። ለምሳሌም ስለ <T>ትጋሃ ሌሊት</T>, ስለ ጾም, ስለ ተጋድሎ, ስለ ጸዋትወ መከራ, ስለ ጸሎት, ስለ ትህትና, ስለ <T>አጽንኦ በዓት</T>, ስለ ትዕግስት እና ስለ ሌሎችም ብዙ ነገሮች የሚገልጽና ራሳቸውን ለመንፈሳዊ ሥራ ለማሰማራት ለሚፈልጉ ሁሉ ከእግዚአብሄር የተሰጠ መካሪ መጽሐፍ ነው።
        </Text>

        {/* 2. ፊልክስዮስ */}
        <Heading>2. ፊልክስዮስ</Heading>

        <Text style={styles.para}>
          ፊልክስዮስ ከሦስቱ መጻሕፍት መነኮሳት አንዱ ሲሆን የሚገልጸውም ስለ ገዳማውያን ታሪክና ተጋድሎ ነው። የመጽሐፉ ዋና ትኩረት አባቶች ትሩፋት በሚሰሩበት ጊዜ የሚያጋጥማቸውን ጦርነትና የመንፈስ ቅዱስን ጸጋ እንዴት እንደሚቀበሉ ማስተማር ነው። ይህ መጽሐፍ ከሌሎቹ የመነኮሳት መጻሕፍት ጋር በመሆን የብሕትውናን ፍኖት በስፋት የሚገልጽ ነው።
        </Text>

        <Text style={styles.para}>
          ፊልክስዮስ በዜና አበው ከተጻፈውና በቃል ሲነገር ከመጣው የአበው ብሂል ያልተተረጎመውን እየተረጎመ ያልተመሰለውን እየመሰለ ጽፎአል። አኃው ከቃለ አበው የሚለያይና የሚቃረን የሚመስላቸውን እየጠየቁት እንዲሁም እርሱ መተርጎምና መታረቅ ያለበትን ከብሉይና ከሐዲስ እየጠቀሰ አስማምቶ ተርጉሞአል። ሲተረጎምም በመጀመሪያ ከብሉይና ከሐዲስ ማስረጃ እያወጣ ካስረዳ በኋላ ከዚያ ደግሞ ከቃለ አበው እየጠቀሰ ነው።
        </Text>

        {/* 3. አረጋዊ መንፈሳዊ */}
        <Heading>3. አረጋዊ መንፈሳዊ</Heading>

        <Text style={styles.para}>
          አረጋዊ መንፈሳዊ ዮሐንስ ከሚባል የአንድ ገዳም አበምኔት ከነበረ ወንድሙ ጋር ይኖር ነበር። አረጋዊ ከገዳሙ ሲኖር በትሕትና ነበር። ጽሕፈት ያውቃልና ጻፍ ሲሉት እኔስ ብርዑን ቀርጬ ቀለሙን በጥብጬ ብራናውን ዳምጬ አቀርባለሁ እናንተ ጻፉ ይላል። ንባብ ያውቃልና አንብብ ሲሉት እኔስ አትሮኖስ አቀርባለሁ መጽሀፍ አወጣለሁ መብራት አበራለሁ እናንተ አንብቡ ይላል። ቅዳሴ ያውቃልና ቀድስ ሲሉት እኔስ ጥላ አሰፍራለሁ ቃጭል እመታለሁ ማዩን ቀድቼ መሥዋዕቱን ሠርቼ አቀርባለሁ እናንተ ቀድሱ ይል ነበር።
        </Text>

        <Text style={styles.para}>
          ከለታት አንድ ቀን ቀዳሽ ታጥቶ ቀድስ ብለውት ሊቀድስ ገባ። ጸዋትውን ጨርሶ ከፍሬ ቅዳሴው ሲደርስ መሥዋዕቱን እንደ ደብረ ሲና በአምሳለ እሳት ፣ እንደ ደብረ ታቦር በአምሳለ ብርሃን ፣ በአምሳለ በግዕ ፣ በአምሳለ ሕጻን ተለውጦ አየው። ከዚህ በኋላ ከራዕዩ ተመልሶ ቅዳሴውን ቀድሶ ወጥቶ "ከሰው ሳልለይ እንዲህ ያለ ምሥጢር የተገለጸልኝ ከሰው ብለይማ እንደምን ያለ ምሥጢር በተገለጸልኝ ኑሮአል" ብሎ ከገዳሙ ወጥቶ አክይስት አቃርብት አናምርት ካሉበት ፣ ነቅዓ ማይ ልምላሜ ዕፅ ከሌለበት ፣ ዘር ተክል ከማይገኝበት ከጽኑ በረሃ ሂዶ ተቀመጠ።
        </Text>

        <Text style={styles.para}>
          ዮሐንስም ወንድሙ ጠፍቶበት እያዘነ ሲኖር በኋላ ያለበትን ቦታ በማወቁ ወደ ገዳም እንዲመጣ ላከበት። አረጋዊ ግን ተባሕትዎን ትቶ ለመምጣት ፈቃደኛ ስላልሆነ ዮሐንስም የማትመጣ ከሆነ ባይሆን ከዚያው ካለህበት ሲደክምህ የምታርፍበት ጎጆ ላሰራልህ ቢለው የሚከተለውን መለሰለት።
        </Text>

        <Text style={styles.para}>
          ዮሐንስ ጎጆ ላሰራልህ ቢለው ፥ "ምዕራፈ ኩሉ ጌታ ለእኔ ማደርያ አነሰኝን እሱ ይበቃኛልና ይህንንስ አልፈልግም" አለው።
        </Text>

        <Text style={styles.para}>
          ዮሐንስ የሚያነጋግርህ ሰው ልላክልህ ቢለው ፥ "ለኑሃዝየስ የአክሉኒ ዕፅወ ዝንቱ ደብር - ለመነጋገርስ የዚህ የበርሃው ዕፅዋት ይበቁኛል" አለው።
        </Text>

        <Text style={styles.para}>
          ዮሐንስ ስትታመም የሚያስታምምህ ሰው ልላክልህ ቢለው ፥ "ከእግዚአብሔር ዘንድ የምመኘው እንጂ ይህ ነው ብታመም የሚያስተምመኝ ብትሞትም የሚያሞሙተኝ አጥቼ ባፊ በግንባሬ ተደፍቼ ጉንዳን ፈልቶብኝ ጭጫን ወርሶኝ እንድናገኝ ነውና ፈቃዴ ለዚህም አታስብ" አለው። ያንም ያንም ቢለው ሁሉንም የማይቀበል ሆነ።
        </Text>

        <Text style={styles.para}>
          ከዚህ በኋላ ሁሉም በያሉበት ሆነው ሲላላኩ ኖረዋል። ዮሐንስ ያየውን ራዕይና የሚጠይቀውን ጥያቄ ይልክለታል። አረጋዊ ደግሞ የሚተረጉመውን እየተረጎመ ይልክለታል። ይልቁንም ራዕይን አትመነው "እውነትም አለ ሐሰትም አለ" እያለ ይጽፍለታል። ሲጽፍለትም "ከምድረ በዳ አውሬ የተላከ መእክት" እያለ ነበር። ዮሀንስ ግን ለውጦ "አረጋዊ መንፈሳዊ እንጂ የምድረ በዳ አውሬ ሊሉህ አይገባም" ብሎታል። ስለዚህ የመጽሐፉም ስም <T>አረጋዊ መንፈሳዊ</T> ተብሎአል። ዮሐንስም አርጋዊ የላከለትን ተመልክቶ ሲያበቃ እየሰበሰበ ያስቀምጠዋል። ኃላም መልእክታቱን ሁሉ ከአንድ ላይ ሰብስቦ ሠላሳ አምስት ድርሳን አርባ ስድስት መልእክትን አድርጎታል።
        </Text>

        <Text style={styles.para}>
          አረጋዊ መንፈሳዊ በአጠቃላይ የሚናገረው ቅዱሳን ከዚህ ዓለም ተለይተው ትሩፋት ሠርተውና መከራ ተቀብለው የሚያገኙትን ጸጋና የሚቀምሱትን <T>ጣዕመ መንፈስ ቅዱስ</T> ነው። አረጋዊ መንፈሳዊ በቤተመንግስት ያደገ ሰው ይመስላል። በቤተመንግስት ያደገ ሰው የተመከረውን ምክርና የሰማውን ምሥጢር ሰምቶ ይውጣና ለሚመስሉት ለወዳጆቹና ለባልንጀሮቹ ያጫውታል። አረጋዊ መንፈሳዊም እርሱ ከብቃት ደረጃ ደርሶ ያየውንና የሰማውን ረቂቅ ምሥጢር በዚህ ዓለም ላሉት ለደጋጎቹ ያስረዳልና። በመጠኑም ቢሆን የጸጋ እግዚአብሔርን ሁኔታ ላላወቀና <T>ጣዕመ መንፈስ ቅዱስን</T> ላልቀመሰ ሰው <T>አረጋዊ መንፈሳዊን</T> ለመረዳት ያስቸግራል።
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