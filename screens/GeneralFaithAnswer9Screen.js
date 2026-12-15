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

export default function GeneralFaithAnswer9Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="ቅዱሳት መጻሕፍት የመለኮታዊ መገለጥ ምንጭነታቸው እንዴት ይታያል? የመለኮት ቃልስ ምን ማለት ነው?"
    >
      <P>
        ለእኛ ለኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ልጆች ፣ ቅዱሳት መጻሕፍት (ብሉይ ኪዳንና ሐዲስ ኪዳን) ከምንም ነገር በላይ ሥልጣን ያላቸው የመለኮታዊ እውነት ምንጮች ናቸው። የመለኮታዊ መገለጥ ዋነኛ ሰነዶች ናቸው። <B>መለኮታዊ መገለጥ</B> ማለት እግዚአብሔር ፣ የሰው ልጅ በገዛ አእምሮው ብቻ ሊያውቀው የማይችለውን ፣ ራሱንና ስለራሱ ያለውን እውነት እንዲሁም ፈቃዱን ለሰው ልጆች የገለጸበት መንገድ ነው። ቅዱሳት መጻሕፍት <B>በእግዚአብሔር መንፈስ የተጻፉ</B> ናቸው (2ጢሞ. 3:16)። ይህ ማለት የመጽሐፍ ቅዱስ ጸሐፊዎች ተራ ሰዎች ቢሆኑም ፣ የጻፉት ግን የራሳቸውን ሃሳብ ወይም ታሪክ ብቻ ሳይሆን ፣ የመንፈስ ቅዱስ በእነርሱ ላይ አድሮ የመራቸውን ፣ ያነሳሳቸውንና ያስተማራቸውን ነው። ጸሐፊዎቹ እንደ ሮቦት ቃላትን ብቻ የተየቡ ሳይሆኑ ፣ የየራሳቸውን ስብዕና ፣ የቋንቋ ችሎታና አጻጻፍ ስልት ተጠቅመዋል ፤ ነገር ግን የመዘገቡት እውነት የመለኮት መንፈስ ያደረባቸውን እውነት ነው። ቅዱስ ጴጥሮስ ይህንን ሲያረጋግጥ ፦-
      </P>

      <Verse>ትንቢት ከቶ በሰው ፈቃድ አልመጣምና ፥ ዳሩ ግን የእግዚአብሔር ቅዱሳን ሰዎች በመንፈስ ቅዱስ ተነድተው ተናገሩት</Verse>

      <P>
        (2ጴጥ. 1:21) ብሏል። ስለዚህ የመጻሕፍቱ ምንጭ መለኮታዊ ነው። <B>የመለኮት ቃል</B> ስንል ሁለት መሠረታዊ ትርጉሞች አሉት። በዋነኛነት ፣ <B>ቃል</B> ማለት የዘላለም አብ የሆነው ፣ ዓለምን የፈጠረው ፣ በኋላም ሰው ሆኖ በሥጋ የተገለጠው ጌታችን መድኃኒታችን ኢየሱስ ክርስቶስ ነው (ዮሐ. 1:1-3, 14)። እርሱ ራሱ የእግዚአብሔር ፍጹም መገለጥ ነው። በሁለተኛ ደረጃ ደግሞ ፣ <B>የመለኮት ቃል</B> ማለት እግዚአብሔር ለሰው ልጆች ያስተላለፈው መልእክት ፣ ትምህርትና ፈቃድ ማለት ሲሆን ፣ ይህ ደግሞ በቅዱሳት መጻሕፍት ተመዝግቦ ይገኛል። ቅዱሳት መጻሕፍት የቤተ ክርስቲያን እምነት ፣ ትምህርትና ሥርዓት መሠረት ናቸው። ከትውፊት ጋር አብረው የክርስትናን ሙሉ እውነት ይገልጣሉ። የመለኮት ቃል ሕያው ፣ የሚሠራና ሰውን የመለወጥ ኃይል አለው (ዕብ. 4:12)። ቅዱሳት መጻሕፍትን በማንበብ ፣ በማሰላሰልና በቤተ ክርስቲያን ትርጓሜ በመረዳት የእግዚአብሔርን ፈቃድ እንረዳለን ፣ በእምነትም እንጸናለን።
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