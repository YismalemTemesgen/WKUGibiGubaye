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

export default function GeneralFaithAnswer10Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="ድኅነት ወይም መዳን በሃይማኖቶች እንዴት ይገለጻል? የሚገኘውስ በመለኮታዊ ጸጋ ነው ወይስ በሰው ሥራ እና ጥረት?"
    >
      <P>
        ድኅነት የክርስትና እምነት ማዕከል ሲሆን ፣ የሰው ልጅ ከኃጢአት ባርነትና ከዘላለም ሞት ነጻ ወጥቶ ወደ እግዚአብሔር ልጅነትና ህብረት የሚመለስበት ታላቅ የመለኮት ሥራ ነው። በኦርቶዶክሳዊት ተዋሕዶ ሥነ-መለኮት ፣ ድኅነት ማለት የሰው ልጅ የመጀመሪያውን ክብር መልሶ የሚያገኝበት ፣ በክርስቶስ አምሳል የሚታደስበት ሂደት ነው። ይህ ድኅነት የተከናወነው በጌታችን በኢየሱስ ክርስቶስ የመስቀል ላይ ሞትና በትንሣኤው ነው። እርሱ የዓለምን ኃጢአት በራሱ ላይ ጭኖ ሞተልን ፣ የሞትን ሥልጣን ሰበረ ፣ የዘላለም ሕይወትንም ከፈተልን። ታዲያ ይህ ድኅነት የሚገኘው እንዴት ነው? በጸጋ ወይስ በሥራ? ቅዱሳት መጻሕፍት ድኅነት በመለኮታዊ ጸጋ እንደሆነ በግልጽ ያስተምራሉ። ጸጋ የእግዚአብሔር በጎ ፈቃድና ያልተገባ ስጦታ ነው። እኛ ሳንገባው ወይም በሥራችን ሳናገኘው እርሱ በቸርነቱ የሚሰጠን ነው።
      </P>

      <Verse>ጸጋው በእምነት አድኖአችኋልና ፤ ይህንም ከእግዚአብሔር ነው እንጂ ከእናንተ አይደለም ፤ ማንም እንዳይመካ ከሥራ አይደለም</Verse>

      <P>
        (ኤፌ. 2:8-9)። ይህ ቁጥር ድኅነት ከሰው ሥራ እንዳልሆነና በእግዚአብሔር ጸጋ እንደሆነ ያሳያል። ሆኖም ይህ ማለት የሰው ልጅ ምንም ጥረት አያደርግም ማለት አይደለም። ጸጋው የሚሠራው በሰው ፈቃድና ትብብር ነው። እግዚአብሔር በጸጋው ይጠራል ፤ ሰው ደግሞ በነጻ ፈቃዱ ለዚያ ጥሪ ምላሽ ይሰጣል። ይህ ምላሽ ንስሐ መግባት ፣ ማመን ፣ መጠመቅና በቤተ ክርስቲያን ሕይወት መኖር ነው። የሰው ሥራዎች የእግዚአብሔርን ጸጋ የምንገዛበት ዋጋ አይደሉም ፤ ነገር ግን ከጸጋው ጋር የምንተባበርባቸውና ያለ እነርሱ ድኅነት የማይፈጸምባቸው የክርስቲያን ሕይወት መንገዶች ናቸው። ቅዱስ ያዕቆብ
      </P>

      <Verse>እምነት ያለ ሥራ የሞተ ነው</Verse>

      <P>
        (ያዕ. 2:17) ሲል ፣ እውነተኛ እምነት ሁልጊዜም በበጎ ሥራ (ትእዛዛትን በመጠበቅ ፣ ፍቅርን በመግለጥ...) እንደሚታጀብ ያሳያል። ቅድስት ቤተ ክርስቲያንም
      </P>

      <Verse>ሃይማኖት ያለ ምግባር ፣ ምግባርም ያለ ሃይማኖት አያድንም</Verse>

      <P>
        ብላ ታስተምራለች። ስለዚህ ድኅነት የሚገኘው በመለኮታዊ ጸጋ ነው ፤ ይህ ጸጋ ደግሞ በቅድስት ቤተ ክርስቲያን ውስጥ በምናሳየው ሕያው እምነት የሚሠራና በበጎ ሥራ የሚገለጥ ነው። የሰው ጥረት የሚያስፈልገው የጸጋውን ስጦታ ለመቀበልና በዚያም ለመኖር ነው። ድኅነት የጸጋ ፣ የእምነትና የሥራ ውህደት ውጤት ነው ፤ ነገር ግን መነሻውና መሠረቱ የመለኮት ጸጋ ነው።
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