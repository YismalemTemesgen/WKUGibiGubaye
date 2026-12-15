import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import AnswerLayout, { P } from './AnswerLayout';
import { themedCreate } from '../ThemeContext';

/* Highlighted Bible verse box (teal bar on the left) */
function Verse({ children }) {
  return (
    <View style={local.verseBox}>
      <Text style={local.verseText}>{children}</Text>
    </View>
  );
}

/* Bold teal inline highlight */
function B({ children }) {
  return <Text style={local.bold}>{children}</Text>;
}

export default function GeneralFaithAnswer15Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="ኃጢአት ምንድነው? ምንጩስ ከየት ነው?"
    >
      <P>
        የሰውን ተፈጥሮስ እንዴት ጎዳው? ኃጢአት የሰው ልጅን ከፈጣሪው የለየ ፣ የሞትና የጥፋት ምንጭ የሆነ ፣ በዓለም ላይ የምናያቸው የችግሮች ሁሉ ዋነኛ ምክንያት ነው። ታዲያ ኃጢአት ምንድነው? ከየትስ መጣ? በሰው ተፈጥሮ ላይ ያደረሰውስ ጉዳት ምን ያህል ነው? ኃጢአት ማለት የእግዚአብሔርን ፈቃድ መተላለፍ ፣ ሕጉን መቃወም ፣ ከእግዚአብሔር መለየት ፣ የጽድቅን መንገድ መሳት ማለት ነው።
      </P>

      <Verse>ኃጢአትም ዓመፅ ነው</Verse>

      <P>
        (1ዮሐ. 3:4)። ኃጢአት በቃል ፣ በሃሳብና በሥራ ሊፈጸም ይችላል። መሠረቱ ደግሞ እግዚአብሔርን አለመታዘዝ ፣ ራስ ወዳድነትና ፍቅር ማጣት ነው። የኃጢአት ምንጭ እግዚአብሔር አይደለም ፤ እርሱ ፍጹም ቅዱስና ከኃጢአት የራቀ ነው። የኃጢአት መጀመሪያ የመጣው ከሰይጣን ነው። ሰይጣን በመጀመሪያ ከላዕላይ መላእክት አንዱ የነበረ መልአክ ነበር። ነገር ግን በትዕቢት ተነሳስቶ ፣ እንደ እግዚአብሔር መሆን ፈለገ ፤ በዚህም ከእግዚአብሔር ላይ በማመፅ ወድቆ ዲያብሎስ ሆነ። ከዚያም የሰውን ልጅ እንዲወድቅ ቀሰቀሰው። የሰው ልጅ የመጀመሪያው ኃጢአት የተፈጸመው በአዳምና በሔዋን አማካኝነት ነው። እግዚአብሔር በኤደን ገነት ውስጥ ከሁሉም ዛፎች እንዲበሉ ፈቅዶላቸው ፣ ከአንዲት ዛፍ ግን እንዳይበሉ አዟቸው ነበር። ነገር ግን ሰይጣን በእባብ አድሮ ባታለላቸው ጊዜ ፣ የሰው ልጅ እግዚአብሔርን ባለመታዘዝ ከእርሱ ጋር እኩል የመሆንን ፈተና ተቀበለ ፤ ከዛፉም በላ (ዘፍ. 3)። ይህ አለመታዘዝ ፣ በትዕቢት የተነሳ የእግዚአብሔርን ትእዛዝ መተላለፍ ፣ የመጀመሪያው ኃጢአት ነው። ይህ የመጀመሪያ ኃጢአት የሰውን ተፈጥሮ በእጅጉ ጎድቶታል።
      </P>

      <P>
        1. <B>ከእግዚአብሔር ጋር የነበረው ህብረት ተቋረጠ፦</B> ሰው ከአምላካዊ ጸጋ ተራቆተ ፤ መንፈሳዊ ሞት ሞተ።
      </P>

      <P>
        2. <B>ሞት ወደ ዓለም ገባ፦</B> አካላዊ ሞት የኃጢአት ቅጣት ውጤት ነው (ሮሜ 6:23)። የሰው ልጅ ሟች ሆነ።
      </P>

      <P>
        3. <B>የሰው ባሕርይ ተበላሸ፦</B> የሰው ልጅ ተፈጥሮ ወደ ኃጢአት የመዘንበል ዝንባሌ በዘር ተላለፈ። አእምሮው በኃጢአት ምክንያት ለመንፈሳዊ እውነቶች የጨለመበት ፣ ፈቃዱ ለኃጢአት ተገዥ የሆነበት ፣ ስሜቱም የተበላሸበት ሁኔታ ተፈጠረ። ቅዱስ ጳውሎስ
      </P>

      <Verse>እኔ የማልወደውን ያንን አደርጋለሁና</Verse>

      <P>
        (ሮሜ 7:15) በማለት ይህንኑ የተፈጥሮ ዝንባሌ ገልጿል። ሆኖም ኦርቶዶክሳዊት አስተምህሮ የሰው ልጅ ሙሉ በሙሉ በኃጢአት እንደተበላሸ አያስተምርም። የሰው ልጅ እግዚአብሔርን የማወቅና የመምረጥ ችሎታው ተጎድቷል እንጂ ሙሉ በሙሉ አልጠፋም። ይህ የተጎዳ ተፈጥሮ የሚታደሰው በጌታችን በኢየሱስ ክርስቶስ የድኅነት ሥራ ፣ በጥምቀት ምሥጢርና በቤተ ክርስቲያን ሕይወት ነው። ኃጢአት አሁንም ድረስ በሰው ሕይወት ውስጥ የሚታገል ፣ ንስሐና ትግል የሚጠይቅ ክፋት ነው።
      </P>

    </AnswerLayout>
  );
}

const local = themedCreate({
  verseBox: {
    backgroundColor: '#F0FBFA',
    borderLeftWidth: 5,
    borderLeftColor: '#0F8B83',
    borderRadius: 10,
    paddingVertical: 18,
    paddingHorizontal: 18,
    marginVertical: 22,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  verseText: {
    fontSize: 17,
    lineHeight: 34,
    fontWeight: '700',
    fontStyle: 'italic',
    color: '#0B6F69',
  },
  bold: {
    fontWeight: '800',
    color: '#0F8B83',
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: 8,
    paddingLeft: 6,
  },
  bulletMark: {
    fontSize: 18,
    lineHeight: 34,
    color: '#0F8B83',
    marginRight: 10,
  },
  bulletBody: {
    flex: 1,
    fontSize: 17,
    lineHeight: 34,
    color: '#1B2430',
  },
});