import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AnswerLayout, { P } from './AnswerLayout';
import { themedCreate } from '../ThemeContext';

const Hl = ({ children }) => <Text style={styles.hl}>{children}</Text>;

const Bullet = ({ children }) => (
  <P>
    <Hl>◈  </Hl>
    {children}
  </P>
);

/* Highlighted verse / quote box */
const Verse = ({ children }) => (
  <View style={styles.verseBox}>
    <Text style={styles.verseText}>{children}</Text>
  </View>
);

export default function ChurchAnswer11Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="የቤተ ክርስቲያን ሥርዓቶችና ደንቦች ለምንድነው አስፈላጊ የሆኑት? በክርስቲያናዊ ሕይወትስ ያላቸው ሚና ምንድነው?"
    >
      <P>የቤተ ክርስቲያን ሥርዓቶችና ደንቦች (ቀኖናዎች) የቤተ ክርስቲያንን ሕይወት በአግባቡ ለመምራት ፣ ምእመናን በመንፈሳዊ ሕይወት እንዲያድጉና የእምነት አንድነት እንዲጠበቅ እጅግ አስፈላጊ ናቸው። እነዚህ ደንቦች የመጡት ከመጽሐፍ ቅዱስ ፣ ከሐዋርያት ፣ ከቅዱሳን አበውና ከቤተ ክርስቲያን ጉባኤያት ውሳኔዎች ነው። የቤተ ክርስቲያን ሥርዓቶችና ደንቦች አስፈላጊነትና በክርስትና ሕይወት ያላቸው ሚና የሚከተሉት ናቸው፦</P>

      <P>1. <Hl>ሥርዓትንና አንድነትን ለመጠበቅ፦</Hl> ሥርዓቶችና ደንቦች በቤተ ክርስቲያን ውስጥ ትርምስ እንዳይፈጠርና ነገሮች ሁሉ በሥርዓት እንዲከናወኑ ይረዳሉ።</P>

      <Verse>ሁሉ ግን በአግባብና በሥርዓት ይሁን</Verse>

      <P>(1 ቆሮንቶስ 14:40) የሚለው ሐዋርያዊ ትእዛዝ የሥርዓትን አስፈላጊነት ያሳያል። ቀኖናዎች የእምነትን አንድነት ለመጠበቅም ወሳኝ ናቸው።</P>

      <P>2. <Hl>እምነትን ለመጠበቅ፦</Hl> ቀኖናዎች ከምንፍቅናና ከተሳሳቱ ትምህርቶች ቤተ ክርስቲያንን ለመጠበቅ የተሠሩ አጥር ናቸው። ቅዱሳን አበው በየዘመናቱ ለተነሱ መናፍቃን መልስ በመስጠትና ቀኖናዎችን በመሥራት ኦርቶዶክሳዊ እምነትን ጠብቀዋል። ሐዋርያው ቅዱስ ጳውሎስ</P>

      <Verse>አንተ ግን በተማርኸውና በተረዳኸው ጽና</Verse>

      <P>(2 ጢሞቴዎስ 3:14) በማለት ፣ በትክክለኛው እምነትና ትምህርት መጽናት እንደሚያስፈልግ ያሳስባል።</P>

      <P>3. <Hl>የመንፈሳዊ ሕይወት መመሪያ ለመሆን፦</Hl> ሥርዓቶችና ደንቦች ምእመናን እንዴት መኖር እንዳለባቸው ፣ እንዴት መጸለይ እንዳለባቸው ፣ መቼ መጾም እንዳለባቸው ፣ ምሥጢራትን እንዴት መቀበል እንዳለባቸው መመሪያ ይሰጣሉ። የቤተ ክርስቲያን ሥርዓቶች የክርስትና ሕይወትን በጎዳና ይመራሉ።</P>

      <P>4. <Hl>ቅድስናን ለማስተማር፦</Hl> ሥርዓቶችና ደንቦች ምእመናን ለቅድስና ሕይወት እንዴት መዘጋጀት እንዳለባቸውና በቅድስና ለመኖር ምን ማድረግ እንዳለባቸው ያስተምራሉ።</P>

      <Verse>ዳሩ ግን ቅዱስ እንደ ጠራችሁ እናንተ ደግሞ በኑሮአችሁ ሁሉ ቅዱሳን ሁኑ</Verse>

      <P>(1 ጴጥሮስ 1:15)። የቤተ ክርስቲያን ሥርዓት ምእመናን ቅድስናን ገንዘብ እንዲያደርጉ ይረዳቸዋል።</P>

      <P>5. <Hl>ለቤተ ክርስቲያን አስተዳደር፦</Hl> ቀኖናዎች የቤተ ክርስቲያንን አስተዳደር ያደራጃሉ ፤ የጳጳሳትን ፣ የካህናትንና የዲያቆናትን ሹመት ፣ ሥልጣንና ኃላፊነት ይወስናሉ። ጌታችን ኢየሱስ ክርስቶስ</P>

      <Verse>ሕግንና ነቢያትን ለመሻር የመጣሁ አይምሰላችሁ ፤ ልፈጽም እንጂ ለመሻር አልመጣሁም</Verse>

      <P>(ማቴዎስ 5:17) በማለት ፣ ለሕግና ለሥርዓት ያለውን አክብሮት አሳይቷል። የቤተ ክርስቲያን ሥርዓቶችና ደንቦችም የእግዚአብሔርን ፈቃድ ለመፈጸም የሚረዱ መሣሪያዎች ናቸው። ቅዱስ ዮሐንስ አፈወርቅ</P>

      <Verse>ቤተ ክርስቲያን መርከብ ስትሆን ሥርዓት ደግሞ መቅዘፊያዋ ነው ፤ ያለ መቅዘፊያ መርከብ መጓዝ አትችልም</Verse>

      <P>በማለት ፣ የሥርዓትን ወሳኝነት በምሳሌ ያስረዳል። በማጠቃለያም ፣ የቤተ ክርስቲያን ሥርዓቶችና ደንቦች በቅዱሳት መጻሕፍትና በቅዱሳን አበው ትውፊት ላይ የተመሠረቱ ናቸው። እነርሱም በቤተ ክርስቲያን ውስጥ ሥርዓትን ፣ አንድነትንና እምነትን ለመጠበቅ ፣ ምእመናንን ለመንፈሳዊ ሕይወት ለመምራትና ቅድስናን ለማስተማር እጅግ አስፈላጊ ናቸው።</P>
    </AnswerLayout>
  );
}

const styles = themedCreate({
  hl: { color: '#00897B', fontWeight: '700' },
  verseBox: {
    backgroundColor: '#F0FAF8',
    borderLeftWidth: 4,
    borderLeftColor: '#00897B',
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginVertical: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  verseText: { color: '#00897B', fontWeight: '700', fontSize: 17, lineHeight: 30 },
});