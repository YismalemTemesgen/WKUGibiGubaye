import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import AnswerLayout, { P } from './AnswerLayout';

/* Highlighted Bible verse box (teal bar on the left) */
function Verse({ children }) {
  return (
    <View style={local.verseBox}>
      <Text style={local.verseText}>{children}</Text>
    </View>
  );
}

export default function GeneralFaithAnswer5Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="የሚያድነው ሃይማኖት ነው ወይንስ እምነት?"
    >
      <P>
        ይህ ጥያቄ በብዙዎች ዘንድ ግልጽ ያልሆነና የክርክር ርዕስ ሆኖ የሚቀርብ ነው። የሚያድነው ሃይማኖት ነው ወይስ እምነት? የመለኮት ጸጋ ነው ወይስ የሰው
        ሥራ? በኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን እምነት ፣ ድኅነት እጅግ ጥልቅ የሆነ የመለኮት ሥራ ሲሆን ፣ የሚገኘውም በመለኮታዊ ጸጋ ነው። መዳን
        ማለት የሰው ልጅ በኃጢአት ምክንያት ከደረሰበት የሞትና የባርነት ሁኔታ ነጻ ወጥቶ ወደ እግዚአብሔር ልጅነትና ህብረት መመለስ ነው። ይህ ታላቅ ሥራ
        የሰው ልጅ በገዛ ሥራው ሊያገኘው የሚችለው አይደለም። መሠረቱና አስባቡ የጌታችን የኢየሱስ ክርስቶስ የመስቀል ላይ የቤዛነት መሥዋዕትነት ነው። ሐዋርያው
        ቅዱስ ጳውሎስ ይህንን በግልጽ ሲናገር ፦-
      </P>

      <Verse>ጸጋው በእምነት አድኖአችኋልና ፤ ይህንም ከእግዚአብሔር ነው እንጂ ከእናንተ አይደለም ፤ ማንም እንዳይመካ ከሥራ አይደለም</Verse>

      <P>
        (ኤፌ. 2:8-9) ብሏል። ስለዚህ ድኅነት የእግዚአብሔር ስጦታ ነው ፤ የሚገኘውም በጸጋ ነው። ታዲያ የጸጋው ድርሻ ይህ ከሆነ ፣ እምነት የት ገባ?
        እምነት የዚያን የእግዚአብሔር ጸጋ ለመቀበል የሚያስችል ቁልፍ ነው። ጸጋው በሰው ሕይወት የሚሠራው በእምነት አማካኝነት ነው። በክርስቶስ የሚያምን ሁሉ
        የዘላለም ሕይወት አለው (ዮሐ. 3:16)። ይህ እምነት ግን በቃል ብቻ ሳይሆን ፣ ሕያውና የሚሠራ እምነት መሆን አለበት። የሞተ እምነት ማዳን አይችልም
        (ያዕ. 2:17)። እምነት ሕያውነቱ የሚገለጥበትና የሚመገብበት ደግሞ በቤተ ክርስቲያን ሕይወትና ምሥጢራት ውስጥ ነው። ሃይማኖት ማለትም ቅድስት ቤተ
        ክርስቲያን ፣ ምሥጢራተ ቤተ ክርስቲያንን (ጥምቀት ፣ ቊርባን...) በማስፈጸም የጸጋው ሥራ የሚከናወንበት ሥርዓት ናት። በጥምቀት በክርስቶስ ሞትና
        ትንሣኤ ተባብረን አዲስ ሕይወት ስናገኝ የጸጋው ሥራ ነው። ነገር ግን ለመጠመቅ እምነት ያስፈልጋል። በቊርባን የክርስቶስን ሥጋና ደም ስንቀበል የዘላለም
        ሕይወት እናገኛለን ፤
      </P>

      {/* TODO: የቀረውን የመልስ 5 ጽሑፍ እዚህ ጨምር (ቀጣዩ ክፍል የሚጀምረው «ይህ የመለኮት ...» ብሎ ነው) */}
    </AnswerLayout>
  );
}

const local = StyleSheet.create({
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