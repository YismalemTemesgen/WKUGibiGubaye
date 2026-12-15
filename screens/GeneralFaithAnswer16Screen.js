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

export default function GeneralFaithAnswer16Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="በእምነት እና በሰው አእምሮ/ ምክንያት መካከል ያለው ሥነ-መለኮታዊ ግንኙነት ምንድነው?"
    >
      <P>
        እምነት ከምክንያት በላይ ነው ወይስ አብረው መሄድ ይችላሉ? ይህ ጥያቄ በእምነትና በእውቀት መካከል ስላለው ግንኙነት የሚጠይቅ ሲሆን ፣ ለዘመናት በነገረ መለኮት ውስጥ ሲ የኖረ ጉዳይ ነው። በእኛ በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን አስተምህሮ መሠረት ፣ እምነትና ምክንያት እግዚአብሔር ለሰው ልጅ የሰጠው ሁለት አስፈላጊ ስጦታዎች ናቸው ፤ የሚጣሉ ሳይሆኑ እርስ በእርስ የሚደጋገፉና እውነትን ለመረዳት የሚረዱ ናቸው። የሰው አእምሮ እግዚአብሔር የሰጠን የማሰብ ፣ የመመርመር ፣ የማገናዘብና የመማር ችሎታ ነው። በዚህ ችሎታችን ተፈጥሮን እናጠናለን ፣ ሂሳብ እንሠራለን ፣ ፍልስፍናዊ ሃሳቦችን እንመረምራለን ፣ የዕለት ተለት ችግሮችን እንፈታለን። እስከ አንድ ደረጃ ድረስ ፣ የሰው አእምሮ የፍጥረትን ሥርዓትና ውበት በመመልከት የእግዚአብሔርን መኖርና ታላቅነት መረዳት ይችላል። ነገር ግን የሰው አእምሮ ብቻውን የእግዚአብሔርን ሙሉ ማንነት ፣ የመለኮታዊ ምሥጢራትን ጥልቀት ለመረዳት አይችልም። ለምሳሌ ፣ የሥላሴ አንድነትና ሥስትነት ፣ የአምላክ ሰው የመሆን ምሥጢር (ተዋሕዶ) ፣ ወይም የትንሣኤ ነገር የሰው አእምሮ በራሱ ሊደርስባቸው ወይም ሙሉ በሙሉ ሊያብራራቸው የማይችላቸው እውነቶች ናቸው። እግዚአብሔር ከሰው አእምሮ ገደብ በላይ ነው። እዚህ ላይ ነው እምነት የሚያስፈልገው። እምነት የሰው አእምሮ በራሱ ሊያገኛቸው የማይችላቸውን መለኮታዊ እውነቶች በመገለጥ አማካኝነት ለመቀበልና ለመረዳት የሚያስችል የመንፈስ ስጦታ ነው። እምነት ከምክንያት <B>በላይ</B> ነው ሲባል ፣ ምክንያትን ይሽራል ወይም አእምሮን መጠቀም አይቻልም ማለት አይደለም። ይልቁንም ፣ እምነት አእምሮን ከፍ ወዳለ መንፈሳዊ እውቀትና ግንዛቤ ደረጃ ያደርሰዋል። እምነት ለአእምሮ ብርሃን ይሰጣል። ቅዱሳን አበው
      </P>

      <Verse>እምነት አእምሮን ያበራል</Verse>

      <P>
        በማለት ያስተምራሉ። አእምሮ በእምነት ሲመራ ፣ የእግዚአብሔርን ቃል በተሻለ መንገድ መረዳት ይችላል ፣ የመለኮትን እውነቶች ለመመርመርና ለማስረዳትም ይጠቀማል። ስለዚህ እምነትና ምክንያት አይጣሉም። አብረው መሄድ ብቻ ሳይሆን ፣ አብረው መሄድ አለባቸው። ምክንያት ለእምነት መንገድ ሊያዘጋጅና ሊረዳ ይችላል ፣ እምነት ደግሞ ምክንያትን ያበራል ፣ ከስሕተት ይጠብቃል እንዲሁም ወደ ፍጹም እውነት ይመራዋል። ሐዋርያው ቅዱስ ጳውሎስ
      </P>

      <Verse>አእምሮአችንን ለክርስቶስ ለመታዘዝ ሁሉን እንማርካለን</Verse>

      <P>
        (2ቆሮ. 10:5) ሲል ፣ የሰው አእምሮ ለእምነት መገዛት እንዳለበት ያሳያል። እምነት ያለ ምክንያት ዕውር ሊሆን ይችላል ፣ ምክንያት ያለ እምነት ደግሞ ትዕቢተኛና ከእውነት የራቀ ሊሆን ይችላል። ሁለቱም የሰው ልጅ እግዚአብሔር የገለጠውን እውነት ለመረዳት የሚረዱ እርስ በእርስ የሚደጋገፉ መንገዶች ናቸው።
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