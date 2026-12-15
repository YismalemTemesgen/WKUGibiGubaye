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

export default function GeneralFaithAnswer8Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="የተለያዩ ሃይማኖቶች በመካከላቸው ያለው ልዩነት የመጣው ከየት ነው? ሁሉም ወደ አንድ እውነት ነው የሚያመሩት ወይንስ የተለያየ እውነት አላቸው?"
    >
      <P>
        በዓለማችን ላይ በሃይማኖቶች መካከል ያለው ሰፊ ልዩነት እጅግ ግልጽ ነው። በአምላክ ማንነት ፣ በዓለም አፈጣጠር ፣ በሰው ልጅ ባሕርይ ፣ በኃጢአት ፣ በድኅነት መንገድ ፣ ከሞት በኋላ ባለው ሕይወት ላይ ያላቸው እምነት ይለያያል። ታዲያ ይህ ሁሉ ልዩነት ከየት መጣ? ሁሉም ሃይማኖቶች ወደ አንድ እውነት ነው የሚያመሩት የሚባለውስ እስከ ምን ድረስ እውነት ነው? በኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን አስተምህሮ መሠረት ፣ እውነት አንድ ናት። ያቺም እውነት እግዚአብሔር ራሱ ነው። ይህ አንድ የሆነ እውነት ሙሉ በሙሉና ፍጹም በሆነ መንገድ የተገለጠው ደግሞ በጌታችን በመድኃኒታችን በኢየሱስ ክርስቶስ ነው። እርሱ
      </P>

      <Verse>እኔ መንገድና እውነት ሕይወትም ነኝ</Verse>

      <P>
        (ዮሐ. 14:6) በማለት ራሱን ገልጿል። ስለዚህ ፣ ሁሉም ሃይማኖቶች ወደ አንድ እውነት ያመራሉ የሚለው አስተሳሰብ በኦርቶዶክስ እምነት ተቀባይነት የለውም። መንገዱም ፣ እውነቱም ፣ ሕይወትም አንድ ነውና። ታዲያ ልዩነቶቹ ከየት መጡ? የመጡት ከእግዚአብሔር ከሆነው የመጀመሪያ መገለጥ በሰው ልጅ በተለያየ ምክንያት በመራቅ ነው።
      </P>

      <P>
        1. ከኃጢአት የተነሳ የመጣ ስሕተትና መዛባት፦ አዳም በኃጢአት ከወደቀ በኋላ ፣ የሰው ልጅ አእምሮ በእግዚአብሔር እውቀት ላይ የጨለመበት ፣ የመንፈሳዊ እውነቶችን የመረዳት ችሎታው የተጎዳበት ሁኔታ ተፈጠረ። ይህም እግዚአብሔርን በተሳሳተ መንገድ እንዲረዳና እንዲተረጉም አደረገው።
      </P>

      <P>
        2. በሰው አእምሮና ፍልስፍና እግዚአብሔርን ለመድረስ መሞከር፦ አምላካዊ መገለጥ ሲደበዝዝ ፣ ሰው የራሱን አእምሮና ፍልስፍና ብቻ በመጠቀም እግዚአብሔርንና የሕይወትን ምሥጢር ለመረዳት ሞከረ። ይህም ወደ ተለያዩ የፍልስፍናና የሃይማኖት ሥርዓቶች መራ።
      </P>

      <P>
        3. ባህላዊ ተጽዕኖዎች፦ የተለያየ ባህልና ጂኦግራፊያዊ አቀማመጥ የሃይማኖታዊ አምልኮቶችና እምነቶች መልክ እንዲይዙ ተጽዕኖ አሳድረዋል።
      </P>

      <P>
        4. ሰይጣናዊ ጣልቃ ገብነት፦ ሰይጣን የሰው ልጅን ለማጥፋት ከመጀመሪያ ጀምሮ ይሠራል። የሐሰት አስተምህሮዎችንና የሐሰት አምልኮቶችን በመቀስቀስ ሰውን ከእውነተኛው መንገድ ያሳስታል።
      </P>

      <Verse>ዲያብሎስ ዓለሙንም ሁሉ ያሳታል</Verse>

      <P>
        (ራዕይ 12:9)። ስለዚህ የተለያዩ ሃይማኖቶች ወደ አንድ እውነት አያመሩም። አንዳንዶቹ ከእውነተኛው መገለጥ ከፊል እውነት ይዘው ይሆናል (ለምሳሌ ስለ ፈጣሪ መኖር ፣ ስለ በጎ ሥነ ምግባር) ፣ ነገር ግን የድኅነት መንገድና ፍጹሙ እውነት ያለው በጌታችን በኢየሱስ ክርስቶስ እና በሐዋርያት ቤተ ክርስቲያን ብቻ ነው። የሰው ልጅ በነጻ ፈቃዱ እውነተኛውን መንገድ የመምረጥ ኃላፊነት አለበት።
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