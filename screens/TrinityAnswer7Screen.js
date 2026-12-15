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

/* Diamond bullet with a bold label */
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

export default function TrinityAnswer7Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="መንፈስ ቅዱስ ማነው? ግዑዝ ኃይል ወይስ ሕያው አካል ?"
    >
      <P>
        መንፈስ ቅዱስ በባሕርይ ከአብና ከወልድ ጋር እኩል የሆነ የቅድስት ሥላሴ ሦስተኛ ሕያው አካል ነው ፤ ግዑዝ ወይም ግላዊ ያልሆነ ኃይል አይደለም። ይህ ጥያቄ የመንፈስ ቅዱስን መለኮታዊ ማንነትና ህልውና በተመለከተ እጅግ መሠረታዊ ነው። በመጽሐፍ ቅዱስም ሆነ በቤተ ክርስቲያን አስተምህሮት መሠረት ፣ መንፈስ ቅዱስ ከአብና ከወልድ ጋር በአንድነት የሚመለክ ፣ የራሱ የሆነ አካላዊ መታወቂያ ያለው ፍጹም አምላክ ነው። እርሱ ግዑዝ ፣ ዕውቀት ወይም ፈቃድ የሌለው ፣ በራሱ የማይሠራ ፣ በቀላሉ የሚገለጽ ኃይል ወይም ተጽእኖ አይደለም ፤ ይልቁንስ ሕያው ፣ የሚያስብ ፣ የሚሠራ ፣ የሚያስተምርና የራሱ ፈቃድ ያለው አካል ነው። <B>መንፈስ ቅዱስ ሕያው አካል መሆኑን የሚያስረዱ ማስረጃዎች (ከመጽሐፍ ቅዱስ) ፡</B>
      </P>

      <P>
        መጽሐፍ ቅዱስ የመንፈስ ቅዱስን ማንነት ሲገልጽ ፣ ግላዊ ባሕርያትን እና ድርጊቶችን እንደሚፈጽም በግልጽ ያስተምራል። እነዚሁም እርሱ አካል መሆኑን የሚያሻሙ ማስረጃዎች ናቸው። የግዑዝ ኃይል ተፈጥሮ የሌላቸውን ድርጊቶች ይፈጽማልና፦ 1. <B>ያስተምራል ፤ ያስታውሳል፦</B>
      </P>

      <Verse>
        አብ በስሜ የሚልከው ግን መንፈስ ቅዱስ የሆነው አጽናኝ እርሱ ሁሉን ያስተምራችኋል እኔም የነገርኋችሁን ሁሉ ያሳስባችኋል
      </Verse>

      <P>
        (ዮሐንስ 14:26)። ማስተማርና ማስታወስ የዕውቀትና የልቡና ተግባራት ሲሆኑ ፣ የሚፈጸሙት በሕያው አካል እንጂ ግዑዝ ኃይል ሊያስተምር ወይም ሊያስታውስ አይችልም።
      </P>

      <P>
        2. <B>ይመሰክራል፦</B>
      </P>

      <Verse>
        እኔ ከአብ ዘንድ የምልክላችሁ አጽናኝ እርሱም ከአብ የሚወጣ የእውነት መንፈስ በመጣ ጊዜ ፥ እርሱ ስለ እኔ ይመሰክራል
      </Verse>

      <P>
        (ዮሐንስ 15:26)። መመስከር ዕውነትን የሚገልጽ የሕያው አካል ባሕርይ ነው።
      </P>

      <P>
        3. <B>ይመራል ፤ ያናግራል ፤ ይልካል፦</B>
      </P>

      <Verse>በእግዚአብሔር መንፈስ የሚመሩ ሁሉ እነዚህ የእግዚአብሔር ልጆች ናቸውና</Verse>

      <P>(ሮሜ 8:14)።</P>

      <Verse>መንፈስ ቅዱስም፦ በርናባስንና ሳውልን ለጠራኋቸው ሥራ ለዩልኝ አለ</Verse>

      <P>
        (የሐዋርያት ሥራ 13:2)። መምራት ፣ መናገርና መላክ የፈቃድና የሥልጣን ድርጊቶች ናቸው ፤ እነዚህም የሚፈጸሙት በአካል እንጂ በኃይል አይደለም።
      </P>

      <Verse>መንፈስም ለፊልጶስ፦ ቅረብና ይህችን ሰረገላ ያዛት አለው</Verse>

      <P>(የሐዋርያት ሥራ 8:29)።</P>

      <P>
        4. <B>ይፈልጋል ፤ ያዝናል ፤ ሊቈጣ ይችላል፦</B>
      </P>

      <Verse>መንፈስ ግን ሁሉን ፥ የእግዚአብሔርን ጥልቅ ነገር ስንኳ ሳይቀር ይመረምራል</Verse>

      <P>(1ኛ ቆሮንቶስ 2:10)። መመርመር የአእምሮ ተግባር ነው።</P>

      <Verse>ለቤዛም ቀን የታተማችሁበትን ቅዱሱን የእግዚአብሔርን መንፈስ አታሳዝኑ</Verse>

      <P>
        (ኤፌሶን 4:30)። ማዘን ስሜት ነው ፤ ግዑዝ ኃይል አያዝንም።
      </P>

      <Verse>
        በአሥር ቀን ጸሎት /ምልጃ/ በእስራኤላውያን ታስቦ የነበረውን መቅሰፍት እንደተገታ ተገልጾአል
      </Verse>

      <P>
        (ኤርምያስ 42:1-17) - ምንም እንኳ ይህ ክፍል ስለ ነቢይ ምልጃ ቢሆንም ፣ መቅሰፍት መላኩ ከመለኮታዊ ቁጣ የመነጨ ሲሆን ፣ መንፈስ ቅዱስም የዚህ መለኮታዊ ቁጣ አካል ነው። ኢሳይያስ 63:10 ላይ እስራኤላውያን መንፈስ ቅዱስን እንዳሳዘኑት ተጽፏል።
      </P>

      <P>
        5. <B>በፈቃዱ ስጦታዎችን ያካፍላል፦</B>
      </P>

      <Verse>ይህን ሁሉ ግን ያ አንዱ መንፈስ እንደሚፈቅድ ለእያንዳንዱ ለብቻው እያካፈለ ያደርጋል</Verse>

      <P>
        (1ኛ ቆሮንቶስ 12:11)። መፍቀድ ፣ መወሰንና ማከፋፈል የራሱ ፈቃድ ያለው አካል ድርጊት ነው።
      </P>

      <P>
        6. <B>ይሰማል ፤ ያናግራል ፤ ያወራል፦</B> ጌታችን ኢየሱስ ክርስቶስ ስለ መንፈስ ቅዱስ ሲናገር
      </P>

      <Verse>እርሱ ግን የሚሰማውን ሁሉ ይናገራል ፥ የሚመጣውንም ይነግራችኋል</Verse>

      <P>
        (ዮሐንስ 16:13) ብሏል። መስማትና መናገር የሕያው አካል ግልጽ መገለጫዎች ናቸው። እነዚህ ሁሉ ድርጊቶችና ባሕርያት የግዑዝ ወይም ግላዊ ያልሆነ ኃይል ሊፈጽማቸው የማይችሉ ናቸው። የሚያስብ ፣ የሚወስን ፣ የሚያዝን ፣ የሚያስተምር ፣ የሚመሰክር አካል እንጂ ሌላ ሊሆን አይችልም። <B>የአበው አስተምህሮና የመንፈስ ቅዱስ አምላክነት፦</B>
      </P>

      <P>
        የቤተ ክርስቲያን ታላላቅ ሊቃውንት የመንፈስ ቅዱስን አካልነትና አምላክነት በጽናት አስተምረዋል ፤ በተለይም አርዮሳውያንና መቄዶንዮሳውያን (የመንፈስ ቅዱስን አምላክነት የሚክዱ) በተነሱበት ዘመን። ታላቁ ቅዱስ ባሲል ዘቂሣርያ በጻፈው
      </P>

      <Verse>በመንፈስ ቅዱስ ላይ</Verse>

      <P>
        በሚለው መጽሐፉ የመንፈስ ቅዱስን ከአብና ከወልድ ጋር ያለውን የባሕርይ እኩልነትና ፍጹም አምላክነት በሰፊው አስረድቷል። የመንፈስ ቅዱስን ስም ከአብና ከወልድ ስም ጋር በአንድነት መጥራት (ማቴዎስ 28:19) ፣ በአንድነት መስገድና ማገልገል (2ኛ ቆሮንቶስ 13:14) ፣ እርሱን መዋሸት እግዚአብሔርን መዋሸት መሆኑ (የሐዋርያት ሥራ 5:3-4) የመንፈስ ቅዱስ አምላክነት ማሳያዎች መሆናቸውን አስረድተዋል። የኒቅያ - ቁስጥንጥንያ የሃይማኖት መግለጫም የመንፈስ ቅዱስን አምላክነትና አካልነት በግልጽ ያስቀምጣል፦
      </P>

      <Verse>
        በመንፈስ ቅዱስም እናምናለን ፤ እርሱም ጌታ ሕይወት ሰጪ ፤ ከአብ የሰረጸ ፤ ከባሕርይ አብዮል ከወልድም ጋር በክብር በአምልኮ የተካከለ ፤ በነቢያት የተናገረ ነው።
      </Verse>

      <P>
        <B>የመንፈስ ቅዱስ ሥራ በሕይወታችን፦</B>
      </P>

      <P>
        የመንፈስ ቅዱስ ሕያው አካልነትና መለኮትነት በሕይወታችንና በቤተ ክርስቲያን በሚያከናውናቸው ሥራዎች በግልጽ ይታያል፦
      </P>

      <Bullet label="ያድሳል ፤ ዳግም ልደትን ይሰጣል">
        {' '}(ዮሐንስ 3:5)።
      </Bullet>

      <Bullet label="በውስጣችን ያድራል">
        {' '}(1ኛ ቆሮንቶስ 3:16)።
      </Bullet>

      <Bullet label="ለአገልግሎት ስጦታን ያድላል">
        {' '}(1ኛ ቆሮንቶስ 12:4-11)።
      </Bullet>

      <Bullet label="ወደ እውነት ይመራል">
        {' '}(ዮሐንስ 16:13)።
      </Bullet>

      <Bullet label="ይቀድሳል">
        {' '}(ሮሜ 15:16)። እነዚህ ሁሉ ሥራዎች የሚፈጸሙት በሕያውና በመለኮታዊ አካል እንጂ በግዑዝ ኃይል አይደለም። በማጠቃለያም ፣ መንፈስ ቅዱስ የቅድስት ሥላሴ ሦስተኛ አካል የሆነ ፍጹም አምላክ ነው። እርሱ ግዑዝ ኃይል ሳይሆን ፣ የራሱ ፈቃድ ፣ ዕውቀትና ስሜት ያለው ፣ ከአብና ከወልድ ጋር በአንድነት የሚመለክ ሕያው አካል መሆኑን መጽሐፍ ቅዱስና የቤተ ክርስቲያን አስተምህሮት በግልጽ ያስተምራሉ።
      </Bullet>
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