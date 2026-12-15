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

/* Diamond bullet with a bold teal label */
function Bullet({ label, children }) {
  return (
    <View style={local.bulletRow}>
      <Text style={local.bulletMark}>◈</Text>
      <Text style={local.bulletBody}>
        <Text style={local.bold}>{label}</Text>
        {children}
      </Text>
    </View>
  );
}

export default function GeneralFaithAnswer12Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="ሃይማኖታዊ ሥርዓቶች በእምነት ሕይወት ውስጥ ያላቸው ፋይዳ ምንድነው?"
    >
      <P>
        በብዙ ሃይማኖቶች ውስጥ የተለያዩ ሥርዓቶችና አምልኮዎች አሉ። በእኛ በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ደግሞ ምሥጢራተ ቤተ ክርስቲያን እጅግ ትልቅ ሥነ-መለኮታዊ ፋይዳ አላቸው። እነዚህ ሥርዓቶች የእምነት ሕይወት ልብ ናቸው። የተቀደሱት ምሥጢራት ተራ ሥርዓቶች ወይም ምልክቶች ብቻ አይደሉም። በኦርቶዶክስ አስተምህሮ ፣ ምሥጢራቱ በእግዚአብሔር የተቋቋሙ ፣ የማይታየው የመለኮት ጸጋ በሚታዩ ምልክቶች አማካኝነት የሚሰጥባቸው ሰርጦች ናቸው። ምሥጢራት የጸጋ ማስተላለፊያ መንገዶች ናቸው። ጌታችን ኢየሱስ ክርስቶስ ራሱ ምሥጢራትን አስፈጻሚ ነው። ካህናት በክርስቶስ ስም ሆነው ምሥጢራትን ሲፈጽሙ ፣ መንፈስ ቅዱስ በዚያ ሥርዓት ውስጥ ይሠራል ፣ የመለኮት ጸጋም ለተቀባዩ ይሰጣል። በምሥጢራት አማካኝነት ነው የድኅነት ጸጋ የሚተላለፈው ፣ የኃጢአት ሥርየት የሚገኘው ፣ መንፈስ ቅዱስ የሚሰጠው ፣ ከክርስቶስ አካልና ደም ጋር ህብረት የሚደረገው። ለምሳሌ ፦-
      </P>

      <Bullet label="ጥምቀት፦ ">ወደ ክርስትና ሕይወት የምንገባበት ፣ ከኃጢአት ሞት ወጥተን አዲስ ሕይወት የምናገኝበት ፣ የእግዚአብሔር ቤተሰብ የምንሆንበት ምሥጢር ነው።</Bullet>

      <Verse>ያላገባ ግን ከውኃና ከመንፈስ ካልተወለደ ወደ እግዚአብሔር መንግሥት ሊገባ አይችልም</Verse>

      <P>
        (ዮሐ. 3:5)።
      </P>

      <Bullet label="ቍርባን፦ ">የክርስቶስን እውነተኛ ሥጋና ክቡር ደም የምንቀበልበት ፣ ከእርሱ ጋር አንድ የምንሆንበትና የዘላለም ሕይወት የምናገኝበት ታላቅ ምሥጢር ነው።</Bullet>

      <Verse>ሥጋዬን የማይበላ ደሜንም የማይጠጣ የዘላለም ሕይወት የለውም...</Verse>

      <P>
        (ዮሐ. 6:53)።
      </P>

      <Bullet label="ንስሐ፦ ">በኃጢአት ከወደቅን በኋላ ወደ እግዚአብሔር የምንመለስበትና ኃጢአታችን የሚሰረይልንበት ምሥጢር ነው። ጌታችን ለሐዋርያቱ</Bullet>

      <Verse>ኃጢአትን የሠራችሁበት ሁሉ ይሰረይላችኋል የያዛችሁበትም ሁሉ ይያዝባችኋል</Verse>

      <P>
        (ዮሐ. 20:23) ብሎ ሥልጣን ሰጥቷል። ምሥጢራቱ እምነትን የሚያጸኑ ፣ መንፈሳዊ ሕይወትን የሚያሳድጉና ለበጎ ሥራ የሚያበረቱ ናቸው። እምነት ያለ ምሥጢራት እንደ ምግብ እንደሌለው ሰው ይደክማል ፤ ምሥጢራቱም ያለ እምነት የሚፈጸሙ ከሆነ ውጤት የላቸውም። ስለዚህ ምሥጢራቱ የጸጋ ምንጮች ሲሆኑ ፣ በእምነት ሕይወት ውስጥ መሠረታዊ ሥነ-መለኮታዊ ፋይዳ አላቸው።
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