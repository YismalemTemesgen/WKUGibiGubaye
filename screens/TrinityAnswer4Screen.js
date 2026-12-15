import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import AnswerLayout, { P } from './AnswerLayout';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

/* Inline bold highlighted word(s) */
function B({ children }) {
  return <Text style={local.bold}>{children}</Text>;
}

/* Highlighted Bible verse box (teal bar on the left) */
function Verse({ children }) {
  return (
    <View style={local.verseBox}>
      <Text style={local.verseText}>{children}</Text>
    </View>
  );
}

/* Round bullet with a bold label */
function Bullet({ label, children }) {
  return (
    <View style={local.bulletRow}>
      <Text style={local.bulletMark}>•</Text>
      <Text style={local.bulletBody}>
        <Text style={local.bold}>{label}</Text>
        {children}
      </Text>
    </View>
  );
}

export default function TrinityAnswer4Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question={
        'ሥላሴ የሚለው ቃል በቀጥታ በመጽሐፍ ቅዱስ ውስጥ ተጽፎ ይገኛል? ካልተጻፈ ለምን እናምናለን? "ሥላሴ" (በግሪኩ Τριας ፣ በላቲኑ Trinitas) የሚለው ቃል ራሱ በቀጥታ በመጽሐፍ ቅዱስ ገጾች ውስጥ እንደማይገኝ እውነት ነው። ሆኖም ግን ፣ ቃሉ ባይኖርም ቃሉ የሚገልጸው እውነታ ወይም አስተምህሮ በመላው መጽሐፍ ቅዱስ (ብሉይ ኪዳንና አዲስ ኪዳን) ውስጥ በግልጽና በተደጋጋሚ ተገልጧል። ቤተ ክርስቲያን ይህንን ቃል (ሥላሴ) የፈጠረችው በመንፈስ ቅዱስ መሪነት ፣ በመጽሐፍ ቅዱስ ውስጥ የተበተኑትን የአምላክን አንድነትና ሦስትነት የሚያሳዩ መለኮታዊ መገለጦችን በአንድ ሥነ-መለኮታዊ ቃል ለመጠቅለልና ለመግለጽ ፣ እንዲሁም ከተነሱ የተሳሳቱ ትምህርቶች ለመከላከል ነው። ለምሳሌ "ሥጋዌ" የሚለውም ቃል በመጽሐፍ ቅዱስ ባይገኝም ፣ ወልድ ሰው የመሆኑን መጽሐፍ ቅዱሳዊ እውነት (ዮሐ 1:14) ለመግለጽ እንጠቀምበታለን። የሥላሴን እውነታ የሚያሳዩ የመጽሐፍ ቅዱስ ክፍሎች ብዙ ናቸው ፤ ከላይ በጥያቄ 1 የተጠቀሱትን ጨምሮ፦'
      }
    >
      <Bullet label="ኢሳይያስ 6:3፦">
        {' '}ሱራፌል "ቅዱስ ፣ ቅዱስ ፣ ቅዱስ ፣ የሠራዊት ጌታ እግዚአብሔር" እያሉ ይጮኻሉ። "ቅዱስ" የሚለው ቃል ሦስት ጊዜ መደገሙ በብዙ አባቶች ዘንድ የሥላሴን ምሥጢር እንደሚያመለክት ይታመናል።
      </Bullet>

      <Bullet label="ማቴዎስ 3:16-17፦">
        {' '}በጌታችን ጥምቀት ወቅት ፣ ወልድ በዮርዳኖስ ቆሞ ፣ መንፈስ ቅዱስ በርግብ አምሳል ሲወርድ ፣ የአብ ድምፅ ከሰማይ "በእርሱ ደስ የሚለኝ የምወደው ልጄ ይህ ነው" ሲል ተሰማ። ሦስቱም አካላት በአንድ ጊዜና ቦታ ተገልጠዋል።
      </Bullet>

      <Bullet label="ዮሐንስ 1:1, 14፦">
        {' '}"በመጀመሪያው ቃል ነበረ ÷ ቃልም በእግዚአብሔር ዘንድ ነበረ ÷ ቃልም እግዚአብሔር ነበረ። ... ቃልም ሥጋ ሆነ ፤ ጸጋንና እውነትንም ተመልቶ በእኛ አደረ።" ይህ ወልድን (ቃልን) ከመጀመሪያ የነበረና እግዚአብሔር እንደሆነ ይናገራል።
      </Bullet>

      <Bullet label="ዮሐንስ 14-16፦">
        {' '}ኢየሱስ ክርስቶስ በስፋት ስለ አብ ፣ ስለ ራሱ (ወልድ) ፣ እና አብ በልጁ ስም ስለሚልከው ረዳት (መንፈስ ቅዱስ) ያስተምራል።
      </Bullet>

      <Bullet label="ሐዋርያት ሥራ 5:3-4፦">
        {' '}ሐናንያ በመንፈስ ቅዱስ ላይ መዋሸቱ በእግዚአብሔር ላይ እንደ መዋሸት ተቆጥሯል ፤ ይህም የመንፈስ ቅዱስን አምላክነት ያሳያል።
      </Bullet>

      <P>
        ስለዚህ ፣ "ሥላሴ" የሚለው ቃል ባይኖርም ፣ አስተምህሮው ሙሉ በሙሉ መጽሐፍ ቅዱሳዊ መሠረት ያለውና ከሐዋርያት የተቀበልነው እምነት ነው።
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
    color: C.burgundy,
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
    color: '#1B2430',
    marginRight: 10,
  },
  bulletBody: {
    flex: 1,
    fontSize: 17,
    lineHeight: 34,
    color: '#1B2430',
  },
});