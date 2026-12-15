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

export default function GeneralFaithAnswer2Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="ይሄ ሁሉ ሃይማኖት ከየት መጣ? መሠረቱ ምንድነው?"
    >
      <P>
        በዓለም ላይ እጅግ በርካታ ሃይማኖቶች አሉ። ታዲያ ይህ ሁሉ ልዩነትና ብዛት ከየት መጣ? የመሠረቱ ነገር ምንድነው? በእኛ በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ
        ቤተ ክርስቲያን እምነት ፣ የእውነተኛው ሃይማኖት መሠረት የሰው ፍልስፍና ወይም የባህል ውጤት ሳይሆን ፣ ከፈጣሪ ራሱ ከመለኮታዊ መገለጥ የመጣ ነው።
        እግዚአብሔር ከዘላለም የነበረ ፣ ሁሉን የፈጠረ ፣ ራሱን ለሰው ልጆች የገለጠ አምላክ ነው። የሃይማኖት አመጣጥ ታሪክ ሲጠና ፣ እግዚአብሔር ከጥንት
        ጀምሮ ራሱን ለሰው ልጅ ሲገልጥ እንደቆየ ቅዱሳት መጻሕፍት ያስረዳሉ። መጀመሪያ ለአዳም በገነት የሰጠው ትእዛዝና የቃል ኪዳን ተስፋ ፣ ከውድቀት በኋላ
        የድኅነት ተስፋ (ዘፍ. 3:15) ፣ ለኖኅ ፣ ለአብርሃም ፣ ለሙሴ የሰጠው ሕግና ሥርዓት ፣ በነቢያት የተናገረው ሁሉ የብሉይ ኪዳን እውነተኛ የሃይማኖት
        መሠረቶች ናቸው። እነዚህ ሁሉ ግን ፍጻሜያቸውን ያገኙትና ፍጹሙ የመለኮት መገለጥ የተከናወነው በጌታችን በመድኃኒታችን በኢየሱስ ክርስቶስ ነው። እርሱ
        ራሱ የመጣው የብሉይ ኪዳንን ትንቢት ለመፈጸምና የሐዲስ ኪዳንን ሃይማኖት ለመመሥረት ነው።
      </P>

      <Verse>ሕግና ነቢያት እስከ ዮሐንስ ነበሩ</Verse>

      <P>
        (ሉቃስ 16:16) ፣
      </P>

      <Verse>እኔ ሕግንና ነቢያትን ለመሻር አልመጣሁም ልፈጽም እንጂ</Verse>

      <P>
        (ማቴ. 5:17) በማለት እርሱ የሁሉ ነገር ፍጻሜ እንደሆነ አሳይቷል። ታዲያ ሌሎች ሃይማኖቶች ከየት መጡ? እነዚህ የመጡት ከእውነተኛው አምላካዊ
        መገለጥ በመራቅ ፣ በሰው ልጅ የተሳሳተ ግንዛቤና ፍልስፍና ፣ በባህላዊ ተጽዕኖዎች እንዲሁም ከሁሉ በላይ በሰይጣናዊ ተጽዕኖ ነው። ሰይጣን የሰው ልጅን
        ከእግዚአብሔር እውነት ለማራቅ የሐሰት አምልኮቶችን ከመጀመሪያ ጀምሮ ቀስቅሷል። የሰው ልጅም አእምሮውንና ስሜቱን ተከትሎ ፣ ወይም ደግሞ አጋንንታዊ
        ኃይሎች ተጽዕኖ አሳድረውበት የራሱን ሃይማኖቶችና የአምልኮ ሥርዓቶች ፈጥሯል። ሐዋርያው ቅዱስ ጳውሎስ ስለ ጣዖት አምልኮ ሲናገር
      </P>

      <Verse>አሕዛብ የሚሠዉት ለአጋንንት እንጂ ለፈጣሪ አይደለምና</Verse>

      <P>
        (1ቆሮ. 10:20) ብሎ ምንጩን በግልጽ አስቀምጧል። የእውነተኛው ሃይማኖት መሠረት የጌታችን የኢየሱስ ክርስቶስ አምላክነት ፣ ሰው መሆን ፣ ሞት ፣
        ትንሣኤና ዕርገት ነው። ቤተ ክርስቲያን የተመሠረተችው በዚህ መሠረት ላይ ነው (ኤፌ. 2:20)። የሐዋርያት ትምህርት ፣ የቅዱሳን አበው ትውፊት ፣
        ቅዱሳት መጻሕፍት የዚህ መሠረት ማስረጃዎችና ጠባቂዎች ናቸው። ስለዚህ የእኛ ቤተ ክርስቲያን የሃይማኖት መሠረቷ ይህ አምላካዊ እውነት ሲሆን ፣ የሌሎቹ
        ደግሞ ከዚያ የመነጩ ወይም ከሰው የተፈጠሩ በመሆናቸው ልዩነት አላቸው።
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
});