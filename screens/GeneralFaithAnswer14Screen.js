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

export default function GeneralFaithAnswer14Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="ሳይንስ በእምነት ላይ ምን ተጽዕኖ አለው?"
    >
      <P>
        እምነትስ በሳይንስ ላይ? በዘመናችን በሳይንስና በሃይማኖት (እምነት) መካከል ግጭት እንዳለ አድርገው የሚያቀርቡ ወገኖች አሉ። ታዲያ እውነተኛው ግንኙነታቸው ምንድነው? ሳይንስ በእምነት ላይ ተጽዕኖ ያሳድራል? እምነትስ በሳይንስ ላይ? በኦርቶዶክሳዊት ቤተ ክርስቲያን እይታ ፣ እውነተኛ ሳይንስና እውነተኛ ሃይማኖት አይጋጩም። ምክንያቱም የሁለቱም ምንጭ አንድ ነው። እግዚአብሔር የፍጥረት ዓለምን በሥርዓትና በሕግጋት ፈጠረ ፤ ሳይንስ ይህንን የፍጥረት ሥርዓትና ሕግ ያጠናል (ለምሳሌ የስበት ኃይል ፣ የኬሚካል ውህዶች)። እምነት ደግሞ የዚያን የፍጥረት ሁሉ ፈጣሪ ማንነት ፣ ፈቃዱንና ከሰው ጋር ያለውን ግንኙነት ይመለከታል። ሳይንስ ስለ ተፈጥሮ <B>እንዴት</B> እንደሆነ በጥናትና ምርምር ሲያስረዳ ፣ እምነት ደግሞ <B>ለምን</B> እንደሆነና <B>በማን</B> እንደተፈጠረ መልስ ይሰጣል። ሳይንስ በእምነት ላይ ያለው በጎ ተጽዕኖ ፣ የእግዚአብሔርን የፍጥረት ታላቅነትና ውስብስብነት በማሳየት በእግዚአብሔር ላይ ያለንን አድናቆትና እምነት ማጠናከር መቻሉ ነው። በቴሌስኮፕ የሩቅ ጋላክሲዎችን ፣ በአጉሊ መነጽር ደግሞ የሕያዋን ፍጥረታትን ውስጣዊ አሠራር ስናይ ፣ የእግዚአብሔርን የፈጠራ ጥበብና ኃይል እናያለን።
      </P>

      <Verse>ሰማያት የእግዚአብሔርን ክብር ይናገራሉ ፥ የሰማይም ጠፈር የእጁን ሥራ ያወራል</Verse>

      <P>
        (መዝ. 19:1)። ሳይንስ የፍጥረትን ድንቅነት በማሳየት ወደ ፈጣሪ ሊመራን ይችላል። እምነት ደግሞ በሳይንስ ላይ ያለው ተጽዕኖ የሞራል መሠረትና አቅጣጫ መስጠት ነው። ሳይንስ ኃይለኛ መሣሪያ ነው ፤ ለመልካምም ለክፋም ሊውል ይችላል። እምነት የሳይንስ ውጤቶች ለሰው ልጅ ጥቅም ፣ ለፍቅርና ለእግዚአብሔር ክብር መዋል እንዳለባቸው ያስተምራል። የሳይንስን የዕውቀት ገደብም ያሳያል ፤ ሁሉም ነገር በቤት ሙከራ ሊለካ እንደማይችል ፣ ከመጨረሻው እውነት (እግዚአብሔር) አንጻር መታየት እንዳለበት ያስገነዝባል። ግጭት ሲፈጠር ፣ ብዙ ጊዜ ችግሩ ከሳይንስ ወይም ከሃይማኖት ሳይሆን ፣ ከፍልስፍናዊ አመለካከቶች ነው። ለምሳሌ ፣ ሳይንሳዊ ግኝቶችን ከቁስ አካል ውጪ ምንም የለም ከሚለው ፍልስፍና ጋር ማገናኘት ወይም የሃይማኖትን መጻሕፍት በጥሬው ብቻ በመተርጎም ከሳይንስ ጋር ማጋጨት። ቤተ ክርስቲያናችን ሁለቱም ፣ ሳይንስም እምነትም ፣ ከእግዚአብሔር የተሰጡ ስጦታዎች እንደሆኑ ታስተምራለች ፤ አንዱ የፍጥረትን ዓለም ሲመለከት ፣ ሌላኛው ደግሞ የፈጣሪን እውነት ይመለከታል። በትክክል ሲረዱና በአግባቡ ሲጠቀሙባቸው ይደጋገፋሉ።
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