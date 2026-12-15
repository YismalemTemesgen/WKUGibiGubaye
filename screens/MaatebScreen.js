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

export default function MaatebScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.title}>The Covenant of the Cross: The Ma'eteb in Tewahedo Theology</Text>
        <View style={styles.divider} />

        {/* 1 */}
        <Heading>የመስቀል ማዕተብ ትርጓሜና ምልክታዊነት</Heading>

        <Text style={styles.para}>
          ማዕተብ የሚለው ቃል ከግዕዝ ግስ <T>አተበ</T> የመነጨ ሲሆን ፣ ቀጥተኛ መንፈሳዊ ትርጓሜው <T>አመለከተ</T> ወይም <T>ማኅተም አደረገ</T> ማለት ነው። ይህ በአንገት የሚታሰር የተቀደሰ የመስቀል ገመድ ለኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ምእመናን የመለያ ምልክት ብቻ ሳይሆን ፣ በጥምቀት የተቀበልነው የክርስትና ቃል ኪዳን የማይሻር ማኅተም ነው። ልክ ቅዱስ ጳውሎስ ለአብርሃም ግዝረት <T>የጽድቅ ማኅተም</T> እንደሆነች እንደተናገረ ሁሉ ፣ ማዕተብም እኛ የኢየሱስ ክርስቶስ የተዋሕዶ ልጆች ለመሆናችን የሰማያዊ ጸጋ ማኅተም ነው። መስቀሉን በአንገት መያዝ ማለትም የክርስቶስን ሞት እና ትንሣኤ ዘወትር ማሰብ ፣ እና ዓለምን በክርስቶስ መስቀል መመካት ማለት ነው።
        </Text>

        <Text style={styles.para}>
          ይህ የተቀደሰ ገመድ የክርስትናን ኃይልና የድል አርማ ነው። ጌታችንና መድኃኒታችን ኢየሱስ ክርስቶስ የተሰቀለበት መስቀል ለቅዱስ ጳውሎስ ትምክህቱ እንደነበረ, ለተዋሕዶ ልጆችም ከምንም በላይ ታላቅ ክብርና ኃይል ነው። ከዓለማዊ ሽንገላና ትምክህት ርቀን ትምክህታችንን ክርስቶስ በተሰቀለበት መስቀል ላይ ብቻ ማድረጋችንን ይመሰክራል። በሥርዓተ ቤተ ክርስቲያን ውስጥ ፣ ከጥምቀት በኋላ ወዲያውኑ ማዕተብ በእያንዳንዱ ክርስቲያን አንገት ላይ ይታሰራል። ይህ ከልጅነት ጀምሮ እስከ ዕረፍት ድረስ የማይለይ መለያ ፣ ከአምላክ ጋር የገባነውን የሕይወት ቃል ኪዳን እና ከክፉ መንፈስ ጥቃት ለመጠበቅ ያለውን መለኮታዊ ጋሻ ይወክላል።
        </Text>

        <Text style={styles.para}>
          ማዕተብ የአብዛኞቹ የዓለም ኃይማኖቶች መለያ ምልክቶች ከሆኑት እንደ ጨረቃ ፣ ኮከብ ፣ ወይም ሌሎች ምድራዊ ምልክቶች ይለያል። የክርስትናው ማኅተም መስቀል ነው ፣ እሱም የድልና የሕይወት ምንጭ ነው። አባቶቻችን በሰማዕትነት ዘመን ፣ መስቀሉን ማዕተብ አድርገው በማሰር ለሃይማኖታቸው ጸንተው በመቆማቸው መከራና እንግልት እንደደረሰባቸው ታሪክ ያስረዳናል። ይህም ማዕተብ ቀላል ጌጥ ሳይሆን ፣ እስከ ሞት ድረስ ለክርስትናው ቃል ኪዳን የታመነ መሆንን የሚያስገድድ የሕይወት ሸክም እና ክብር መሆኑን ያመለክታል። ልክ የመንግሥት ሰንደቅ ዓላማ አገርንና ዜጎችን እንደሚወክል ፣ መስቀልም መላውን የክርስትና ኅብረተሰብ እና የኃይማኖት አንድነትን ይወክላል።
        </Text>

        {/* 2 */}
        <Heading>ምሳሌያዊ ትስስር ከጥምቀትና ምሳሌ 3:3 ጋር</Heading>

        <Text style={styles.para}>
          ማዕተቡ በቀጥታ ከጥምቀተ ክርስቶስ ምሥጢር ጋር የተያያዘ ነው። ጥምቀት በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ከሚገኙ አምስቱ ዓምደ ምሥጢራት አንዱ ሲሆን ፣ ዳግም ልደትንና የቤተ ክርስቲያን አባልነትን የሚሰጥ ሥርዓት ነው። ማዕተብ የጥምቀቱን መንፈሳዊ ጸጋ በአንገት ላይ በማሰር ፣ ይህንን ቃል ኪዳን ዘወትር የሚታይ እና የሚታወስ ያደርገዋል። ፊያታዊ በፈሰሰው የክርስቶስ ደምና ውኃ በመጠመቅ ነጻነትንና ልጅነትን እንዳገኘ ሁሉ ፣ እኛም በጥምቀት ከኃጢአት ባርነት ነጻ ወጥተን የሕይወት ማኅተምን በአንገታችን ላይ እናስራለን።
        </Text>

        <Text style={styles.para}>
          መጽሐፈ ምሳሌ 3፥3 ላይ የተሰጠው መለኮታዊ ትእዛዝ የማዕተቡን መንፈሳዊ ዓላማ በጥልቀት ያሳያል። ጥቅሱ <T>ምሕረትና እውነት ከአንተ አይራቁ ፤ በአንገትህ እሰራቸው ፤ በልብህ ጽላትም ጻፋቸው</T> ይላል። <T>ምሕረትና እውነት</T> (በአማርኛ <T>ምሕረትና ርትዕ</T> ተብሎም ይተረጎማል) የሚለው የሕግና የጸጋ መሠረት ነው። ማዕተቡ የክርስቶስን ምሕረትና እውነት በአንገታችን ላይ የምናስርበት ፣ ማለትም ሕይወታችን ሁሉ በእነዚህ መለኮታዊ መርሆች እንዲመራ የምንፈቅድበት ተጨባጭ መግለጫ ነው። ማኅተሙን በአንገት መያዝ ማለት የእግዚአብሔርን ቃል በልባችን ጽላት ላይ የመጻፍ ውስጣዊ ተግባር ውጫዊ መግለጫ ነው።
        </Text>

        <Text style={styles.para}>
          ማዕተብ ገመድ መሆኑ ራሱ ልዩ ትርጉም አለው። ገመድ አንድነትን ፣ ትስስርን እና ዘላለማዊነትን ያመለክታል። ልክ የሠርግ ቀለበት ቃል ኪዳንን እንደሚያመለክት ሁሉ ፣ ማዕተብም ከሥላሴ ጋር የገባነውን የማይበጠስ የ<T>ተዋሕዶ</T> ቃል ኪዳን ያሳያል። እግዚአብሔር ለአብርሃም የሰጠው የጽድቅ ማኅተም ለዘመናት ሁሉ የሚሠራ የቃል ኪዳን ምልክት እንደሆነ ፣ ማዕተብም የዘመነ ሐዲስ የጸጋ ማኅተም ነው።
        </Text>

        {/* 3 */}
        <Heading>የፊያታዊ ቃል ኪዳን እና የማዕተብ ትምህርት</Heading>

        <Text style={styles.para}>
          የቀኙ ወንበዴ (ቅዱስ ፊያታዊ) ታሪክ የማዕተብን የመጨረሻውን መንፈሳዊ ኃይል የሚያሳይ ነው። ፊያታዊ በጥምቀት ያልተገለጠለት ወይም በሥጋዊ መንገድ ማዕተብ ያላሰረ ቢሆንም ፣ በሕይወቱ የመጨረሻ ሰዓት የክርስቶስን አምላክነት አምኖ <T>በመንግሥትህ በመጣህ ጊዜ አስበኝ</T> በማለት ልባዊ ቃል ኪዳን ገብቷል። ጌታችንም <T>ዛሬ ከእኔ ጋራ በገነት ትሆናለህ</T> በማለት ለንስሐውና ለእምነቱ ተስፋውን ሰጠው። ይህ የሚያሳየው የክርስትና ማኅተም ምንጩ ሥጋዊ ሳይሆን መንፈሳዊ ፣ መሠረቱም ጥልቅ ንስሐ እና እምነት መሆኑን ነው።
        </Text>

        <Text style={styles.para}>
          በኢትዮጵያ ቤተ ክርስቲያን አስተምህሮ ፣ ክርስቶስ ለፊያታዊ የሕይወትን መጽሐፍ እንደጻፈለት እና በከበረ ደሙ እንዳተመለት ይነገራል። ይህም <T>የብርሃን መክፈቻ</T> ተብሎ የተገለጸው መንፈሳዊ ማኅተም ፣ የገነትን የእሳት ባሕር ተሻግሮ ወደ ሰላም አደባባይ እንዲገባ አስችሎታል። ፊያታዊ በጌታ ደም ታትሞ ወደ ገነት መግባቱ ፣ ማዕተብ የንስሐን ፣ የዕምነትን እና የክርስቶስን መስዋዕትነት በመታመን የድል በር የመክፈት መለኮታዊ ሥልጣን እንዳለው ያመለክታል። የማዕተብ ገመዱ መስቀሉን እንደያዘው ፣ እኛም በልባችን የክርስቶስን እምነት ስንይዝ ፣ የድኅነት ማኅተም ወደ ገነት ይመራናል።
        </Text>

        <Text style={styles.para}>
          የማዕተብ ትምህርት ዓለም ሁሉ በኃጢአት መኖር የነበረበትን ዘመን አይመለከትም ፤ ይልቁንም በክርስቶስ ፍቅር የታደሰውን እና በምሕረቱ የተለወጠውን ሕይወት ይቆጥራል። ልክ ፊያታዊ የሕይወት መጽሐፉ በጌታ ደም ታትሞ <T>ከበደሌ ሁሉ ነጻኝ</T> ብሎ እንደመሰከረ ፣ ማዕተብ በየቀኑ የምንለብሰው የጸጋ ልብስ ነው። መልኩ ኃጢአት የነበረበት ወንበዴ በቅጽበት የእግዚአብሔር ልጅነትን እንደተቀበለ ፣ ማዕተብ የሰው ልጅ በማንኛውም ሰዓት ንስሐ ከገባ የክርስቶስን ምሕረትና ማኅተም ሊያገኝ እንደሚችል የሚያረጋግጥ ዘላለማዊ ማስረጃ ነው።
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