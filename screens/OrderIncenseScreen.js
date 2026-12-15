import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { themedCreate } from '../ThemeContext';

const COLORS = {
  bg: '#F7F9FA',
  teal: '#0F7B72',
  tealDark: '#0B6F78',
  text: '#1B2430',
  line: '#D9DEE2',
};

/* ---------------------------------------------------------------
   Content
   - Use [[text]] to highlight a term (teal, bold, dotted underline)
   - type: 'h2' = section heading, 'h3' = sub heading,
           'p' = paragraph, 'li' = bullet with a diamond marker
---------------------------------------------------------------- */
const TITLE = 'ስለ ዕጣን መንፈሳዊ አገልግሎት';

const CONTENT = [
  {
    type: 'p',
    text:
      'ዕጣን በቤተክርስቲያን መለኮታዊ አገልግሎት ውስጥ እጅግ ከፍተኛ ስፍራ ያለውና ምሥጢራዊ ትርጉም የሚገልጥ ንዋየ ቅድስ ነው። ዕጣን ለቤተመቅደስ አገልግሎት ብቻ የሚውል ሳይሆን ፣ የሰው ልጅ ጸሎትና ልመና ወደ እግዚአብሔር ዙፋን የሚያርግበት መንፈሳዊ መሣሪያ ተደርጎ ይወሰዳል። ዕጣንን የምንጠቀምበት ዋና ዓላማ የእግዚአብሔርን ቅድስና ለማብሰር ፣ የክርስቶስን ቤዛነት ለማሰብና የምእመናንን ጸሎት ከቅዱሳን መላእክት ጸሎት ጋር አዋሕዶ ለማቅረብ ነው። ሃያ አራቱ ካህናተ ሰማይ ዕጣንን የተመላ ሰማያዊ ማዕጠንት በእግዚአብሔር ዙፋን ፊት እየሰገዱ ለዓለም ድኅነት የሚለምኑበት ሲሆን ፣ ይህም በምድር ያለችው ቤተ ክርስቲያን ከሰማያዊቷ ቤተ ክርስቲያን ጋር የምትገናኝበት አንዱ ምስጢር ነው።',
  },
  {
    type: 'p',
    text: 'ዕጣን የምንጠቀምባቸው መሠረታዊ ምክንያቶችና ዓላማዎች የሚከተሉት ናቸው፦',
  },
  {
    type: 'li',
    text:
      'ለአምልኮ መግለጫ፦ ዕጣን ለአምላክ ብቻ የሚቀርብ የክብር ስጦታ ነው። ሰብአ ሰገል ለጌታ ዕጣን ማቅረባቸው አምላክነቱን ለመግለጥ እንደነበረ ሁሉ ፣ ዛሬም በቤተ መቅደስ የምናጥነው ዕጣን ለሥላሴ የምንሰጠውን አምልኮ ይገልጣል።',
  },
  {
    type: 'li',
    text:
      'ለጸሎት ማረጊያ፦ ጸሎት በራሱ ረቂቅ እንደመሆኑ ፣ ዕጣን ደግሞ የሚታይ ጭስ ሆኖ ወደ ላይ እንደሚወጣ ፣ የእኛም ልመና በረድኤት እግዚአብሔር ታጅቦ ወደ ሰማይ ማረጉን በአይነ ሥጋ እንድንረዳ ያደርገናል።',
  },
  {
    type: 'li',
    text:
      'ለመንፈሳዊ ደስታና ሰላም፦ የዕጣን መዓዛ የሰውን አእምሮ ከምድራዊ ጭንቀት አላቆ ወደ መንፈሳዊ ተመስጦ እንዲገባ ይረዳል። ይህም ቤተ ክርስቲያን የሰማይ ደጅ መሆኗን የምንረዳበት አንዱ መንገድ ነው።',
  },
  {
    type: 'li',
    text:
      'ለክህነት አገልግሎት ማኅተም፦ ካህኑ በሚያጥንበት ጊዜ በመካከላችን የእግዚአብሔር ረድኤት እንዳለና ኃጢአታችንን የሚሰርይበት የጸጋ ጊዜ መሆኑን ያበስራል።',
  },

  { type: 'h2', text: '1. የዕጣን መንፈሳዊ ምሥጢር' },
  {
    type: 'p',
    text:
      'ዕጣን የሚነድ እሳት ፣ የሚቀልጥ ሙጫና የሚወጣ መዓዛ ያለው ጭስ ጥምረት ነው። ይህም የሚከተሉትን ምሥጢራት ይገልጣል፦',
  },
  {
    type: 'li',
    text:
      'የጸሎት ምሳሌ፦ ዕጣን ከመሠዊያው ተነሥቶ ወደ ላይ እንደሚወጣ ፣ የቅዱሳንም ጸሎት ወደ እግዚአብሔር ያርጋል።',
  },
  {
    type: 'li',
    text:
      'የእግዚአብሔር መገኘት፦ በመጽሐፍ ቅዱስ የእግዚአብሔር ክብር በደመናና በጭስ ይገለጥ እንደነበረው ሁሉ ፣ ዕጣንም የመለኮት መገኘት ምልክት ነው።',
  },
  {
    type: 'li',
    text:
      'የኃጢአት ሥርየት፦ በብሉይ ኪዳን ዕጣን መቅሠፍትን ለማቆም እንደሚጠቅም ሁሉ (ዘኍ. 16:46-48) ፣ ዛሬም በምልጃ ጸሎት የታጀበ ዕጣን ከእግዚአብሔር ምሕረትን ያስገኛል።',
  },

  { type: 'h2', text: '2. ስለ ዕጣን መጽሐፍ ቅዱሳዊ ማስረጃዎች' },

  { type: 'h3', text: '2.1. በኦሪት ዘጸአት (የመሠዊያውና የቅመሙ ሥርዓት)' },
  {
    type: 'li',
    text:
      'ዘጸ 30:1፦ "የዕጣን መሠዊያውን ሥራ ከግራር እንጨት አድርገው።" (እግዚአብሔር ለዕጣን ብቻ የሚሆን ልዩ መሠዊያ እንዲሠራ ማዘዙ የዕጣንን ክብር ያሳያል)።',
  },
  {
    type: 'li',
    text:
      'ዘጸ 30:34፦ "እግዚአብሔርም ሙሴን አለው፦ ጣፋጭ ሽቱ ውሰድ የሚንጠባጠብ ሙጫ ፥ በዛጎል ውስጥ የሚገኝ ሽቱ ፥ የሚሸትትም ሙጫ ፥ ጥሩም ዕጣን ውሰድ የሁሉም መጠን ትክክል ይሁን።"',
  },
  {
    type: 'li',
    text:
      'ዘጸ 30:35፦ "በቀማሚ ብልሃት እንደ ተሠራ ፥ በጨው የተቀመመ ንጹሕና ቅዱስ ዕጣን አድርገው።"',
  },
  {
    type: 'li',
    text:
      'ዘጸ 40:5፦ "ለዕጣንም የሚሆነውን የወርቅ መሠዊያ በምስክሩ ታቦት ፊት ታኖራለህ።"',
  },
  {
    type: 'li',
    text: 'ዘጸ 40:27፦ "የጣፋጩን ሽቱ ዕጣን ዐጠነበት።"',
  },

  { type: 'h3', text: '2.2. በኦሪት ዘሌዋውያንና ዘኍልቍ (የካህናት አገልግሎት)' },
  {
    type: 'li',
    text:
      'ዘሌ 10:1፦ የአሮንም ልጆች ናዳብና አብዩድ በየራሳቸው ጥናውን ወሰደው እሳት አደረጉበት ፥ በላዩም ዕጣን አኖሩበት... (ይህ ጥቅስ ዕጣን በሥርዓትና በተፈቀደላቸው ካህናት ብቻ መቅረብ እንዳለበት ያስተምራል)።',
  },
  {
    type: 'li',
    text:
      'ዘሌ 16:12፦ "በእግዚአብሔርም ፊት ካለው መሠዊያ ላይ የእሳት ፍም አምጥቶ ጥናውን ይሞላል ፥ ከተወቀጠውም ከጣፋጭ ዕጣን እጁን ሙሉን ይወስዳል..."',
  },
  {
    type: 'li',
    text: 'ዘኍ 16:7፦ "ነገም በእግዚአብሔር ፊት እሳት አድርጉባቸው ፥ ዕጣንም ጨምሩባቸው..."',
  },

  { type: 'h3', text: '2.3. በነቢያትና በመዝሙር መጻሕፍት' },
  {
    type: 'li',
    text:
      'ዘዳ 33:10፦ "ፍርድህን ለያዕቆብ ፥ ሕግህንም ለእስራኤል ያስተምራሉ ፤ በፊትህ ዕጣንን ፥ በመሠዊያህም የሚቃጠል መሥዋዕት ይሠዋሉ።"',
  },
  {
    type: 'li',
    text:
      '2ኛ ዜና 26:16፦ ንጉሥ ዖዝያን ካህን ሳይሆን ዕጣን ለማጠን በመድፈሩ ስለደረሰበት መቅሠፍት ይገልጻል ፤ ይህም የዕጣን ማጠን አገልግሎት የክህነት ሥልጣን እንደሚፈልግ ያረጋግጣል።',
  },
  {
    type: 'li',
    text:
      'መዝ 140:2፦ "ጸሎቴን በፊትህ እንደ ዕጣን ተቀበልልኝ ፥ እጅ መንሣቴም እንደ ሠርክ መሥዋዕት ትሁን።"',
  },
  {
    type: 'li',
    text:
      'ሚልክ 1:11፦ "ከፀሐይ መውጫ ጀምሮ እስከ መግቢያዋ ድረስ ስሜ በአሕዛብ ዘንድ ታላቅ ይሆናልና በየስፍራውም ለስሜ ዕጣን ያጥናሉ..." (ይህ ጥቅስ ዕጣን በሐዲስ ኪዳንም በአማኞች ዘንድ እንደሚቀጥል ትንቢታዊ ምስክርነት ነው)።',
  },

  { type: 'h3', text: '2.4. በሐዲስ ኪዳንና በራእይ ዮሐንስ' },
  {
    type: 'li',
    text:
      'ማቴ 2:11፦ ሰብአ ሰገል ለሕፃኑ ጌታ ካቀረቡት ስጦታ አንዱ ዕጣን ነበረ። ይህም ጌታችን የባሕርይ አምላክና የሰማይ ካህን መሆኑን ያመለክታል።',
  },
  {
    type: 'li',
    text: 'ሉቃ 1:10፦ "በዕጣንም ጊዜ ሕዝቡ ሁሉ በውጭ ቆመው ይጸልዩ ነበር።"',
  },
  {
    type: 'li',
    text:
      'ራእ 5:8፦ "ሀያ አራቱ ሽማግሌዎች በበጉ ፊት ወደቁ ፥ እያንዳንዳቸውም በገናንና የቅዱሳን ጸሎት የሆነ ዕጣን የሞላበትን የወርቅ ዕቃ ያዙ።"',
  },
  {
    type: 'li',
    text:
      'ራእ 8:3፦ "ሌላም መልአክ መጣና የወርቅ ጥና ይዞ በመሰዊያው አጠገብ ቆመ ፤ ... ለቅዱሳን ሁሉ ጸሎት እንዲጨምረው ብዙ ዕጣን ተሰጠው።"',
  },

  { type: 'h2', text: '3. ማጠቃለያ' },
  {
    type: 'p',
    text:
      'ዕጣን ከብሉይ ኪዳን እስከ ሐዲስ ኪዳን ፣ ከምድራዊቷ ቤተክርስቲያን እስከ ሰማያዊቷ እየሩሳሌም ድረስ የቀጠለ የአምልኮ መግለጫ ነው። በቤተክርስቲያን የምናጥነው ዕጣን ጸሎታችንን ከቅዱሳን ጸሎት ጋር አዋሕዶ ወደ ፈጣሪ የሚያሳርግ ፣ ልባችንን ለመንፈሳዊ ተጋድሎ የሚያነቃቃና መለኮታዊ ሰላምን የሚሰጥ ሰማያዊ ስጦታ ነው።',
  },
];

/* ---------------------------------------------------------------
   Renders a string with [[highlighted]] terms
---------------------------------------------------------------- */
function RichText({ text, style }) {
  const parts = text.split(/(\[\[.*?\]\])/g).filter((p) => p !== '');
  return (
    <Text style={style}>
      {parts.map((part, i) => {
        if (part.startsWith('[[') && part.endsWith(']]')) {
          return (
            <Text key={i} style={styles.term}>
              {part.slice(2, -2)}
            </Text>
          );
        }
        return <Text key={i}>{part}</Text>;
      })}
    </Text>
  );
}

export default function OrderIncenseScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.title}>{TITLE}</Text>
        <View style={styles.divider} />

        {CONTENT.map((block, i) => {
          if (block.type === 'h2') {
            return (
              <View key={i} style={styles.h2Wrap}>
                <Text style={styles.h2}>{block.text}</Text>
              </View>
            );
          }
          if (block.type === 'h3') {
            return (
              <Text key={i} style={styles.h3}>
                {block.text}
              </Text>
            );
          }
          if (block.type === 'li') {
            return (
              <View key={i} style={styles.liRow}>
                <Ionicons
                  name="diamond-outline"
                  size={14}
                  color={COLORS.teal}
                  style={styles.liIcon}
                />
                <RichText text={block.text} style={styles.liText} />
              </View>
            );
          }
          return <RichText key={i} text={block.text} style={styles.paragraph} />;
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = themedCreate({
  container: { flex: 1, backgroundColor: COLORS.bg },
  content: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 48 },

  title: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.teal,
    textAlign: 'center',
    lineHeight: 46,
    letterSpacing: 1,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.line,
    marginTop: 18,
    marginBottom: 28,
  },

  h2Wrap: {
    borderLeftWidth: 5,
    borderLeftColor: COLORS.teal,
    paddingLeft: 16,
    marginTop: 26,
    marginBottom: 14,
  },
  h2: {
    fontSize: 21,
    fontWeight: '800',
    color: COLORS.text,
    lineHeight: 44,
  },
  h3: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    lineHeight: 36,
    marginTop: 10,
    marginBottom: 12,
  },

  paragraph: {
    fontSize: 17.5,
    lineHeight: 40,
    color: COLORS.text,
    textAlign: 'justify',
    marginBottom: 22,
  },

  liRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  liIcon: { marginTop: 13, marginRight: 12 },
  liText: {
    flex: 1,
    fontSize: 17.5,
    lineHeight: 40,
    color: COLORS.text,
    textAlign: 'justify',
  },

  term: {
    color: COLORS.tealDark,
    fontWeight: '800',
    textDecorationLine: 'underline',
    textDecorationStyle: 'dotted',
    textDecorationColor: COLORS.tealDark,
  },
});