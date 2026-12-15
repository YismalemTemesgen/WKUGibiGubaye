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

export default function GeneralFaithAnswer13Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="በእምነት እና በምክንያት መካከል ያለው ግንኙነት ምንድነው?"
    >
      <P>
        እግዚአብሔር ለሰው ልጅ ሁለት ታላላቅ ስጦታዎችን ሰጥቷል—እምነትንና ምክንያትን (አእምሮን)። እነዚህ ሁለት ስጦታዎች እርስ በእርስ ይጣላሉ ወይስ ይናበባሉ? በኦርቶዶክሳዊት ቤተ ክርስቲያን አስተምህሮ መሠረት ፣ እምነትና ምክንያት የሚጣሉ ሳይሆኑ ፣ እርስ በእርስ የሚደጋገፉና የሰው ልጅ እውነትን ለመረዳት የሚጠቀሙባቸው መንገዶች ናቸው። ምክንያት ማለት የሰው ልጅ በተፈጥሮ የተሰጠው የማሰብ ፣ የማስተዋል ፣ የማገናዘብና የመመራመር ችሎታ ነው። በዚህም ችሎታው በተፈጥሮ ዓለም ውስጥ ያለውን ሥርዓትና ሕግ ለማወቅ ይሞክራል ፣ ፍልስፍናዊ እውነቶችን ይመረምራል ፣ የዕለት ተለት ችግሮችን ይፈታል። ምክንያትን በአግባቡ በመጠቀም ስለ እግዚአብሔር መኖር በተፈጥሮ በኩል መረዳት ይቻላል ፤ ለምሳሌ በፍጥረት ሥርዓትና ውበት የእግዚአብሔርን ጥበብ ማየት (ሮሜ 1:20)። ሆኖም የሰው ልጅ አእምሮ በራሱ ብቻ የእግዚአብሔርን ሙሉ ማንነት ፣ የሥላሴን ምሥጢር ፣ የክርስቶስን ተዋሕዶ ፣ ወይም የድኅነትን ጥልቀት ለመረዳት በቂ አይደለም። እነዚህ መለኮታዊ እውነቶች የሰው አእምሮ ሊደርስባቸው ከሚችለው በላይ ናቸው። እዚህ ላይ ነው እምነት የሚያስፈልገው። እምነት ከምክንያት <B>በላይ</B> ነው ሲባል ፣ ምክንያትን ይሽራል ወይም አእምሮን መጠቀም አይቻልም ማለት አይደለም። ይልቁንም ፣ እምነት የሰው አእምሮ በራሱ ሊደርስባቸው የማይችላቸውን መለኮታዊ እውነቶች በመገለጥ አማካኝነት ለመቀበል ያስችላል። እምነት አእምሮን ወደ ከፍ ወዳለ መንፈሳዊ እውቀት ደረጃ ያደርሰዋል። ቅዱሳን አበው <B>እምነት አእምሮን ያበራል</B> ብለው ያስተምራሉ። አእምሮ በእምነት ሲመራ የእግዚአብሔርን ቃል በተሻለ መንገድ ይረዳል ፣ ሥነ-መለኮታዊ እውነቶችን ይመረምራል ፣ የቤተ ክርስቲያንን ትምህርት ያስረዳል። ሐዋርያው ቅዱስ ጳውሎስ
      </P>

      <Verse>አእምሮአችንን ለክርስቶስ ለመታዘዝ ሁሉን እንማርካለን</Verse>

      <P>
        (2ቆሮ. 10:5) ሲል ፣ ምክንያትን ለእምነት ማስገዛትን ያሳያል። ስለዚህ እምነትና ምክንያት አይጋጩም ፤ ይልቁንም ይደጋገፋሉ። ምክንያት ለእምነት መንገድ ያዘጋጃል ፣ እምነት ደግሞ ምክንያትን ያበራል ፣ ይመራዋል እንዲሁም ገደቡን ያሳያል። ሁለቱም ከእግዚአብሔር የተሰጡ ስጦታዎች በመሆናቸው በአግባቡ ጥቅም ላይ መዋል አለባቸው።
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