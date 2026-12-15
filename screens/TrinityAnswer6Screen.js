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

export default function TrinityAnswer6Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="የአብ ፣ የወልድና የመንፈስ ቅዱስ ልዩ ልዩ ባሕርያት ወይም ሥራዎች ምንድን ናቸው? አንድነታቸውስ እንዴት ነው የሚገለጠው?"
    >
      <P>
        በመለኮት አንድ የሆኑት አብ ፣ ወልድና መንፈስ ቅዱስ በአካላት ያላቸው ልዩነት የሚገለጠው በመገኛቸው ወይም እርስ በርሳቸው ባላቸው ዘላለማዊ ግንኙነት ሲሆን ፣ አንድነታቸው ደግሞ በባሕርይ ፣ በፈቃድ ፣ በሥልጣንና በመለኮታዊ ሥራዎች ሁሉ የጋራ መሆናቸው ይታያል። በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን እምነት ፣ በአንዱ መለኮታዊ ባሕርይ ውስጥ በሚኖሩት ሦስቱ አካላት (አብ ፣ ወልድ ፣ መንፈስ ቅዱስ) መካከል ልዩነት ቢኖርም ፣ ይህ ልዩነት የባሕርይ መለያየት ሳይሆን ፣ የየራሳቸው አካላዊ መገለጫዎች ላይ የተመሠረተ ነው። እነዚህ ልዩ መገለጫዎች አንዱን አካል ከሌላው ለመለየት ያስችሉናል ፤ አንድነታቸው ደግሞ በመለኮታዊ ባሕርይና በሥራቸው ይታያል። <B>የአካላት ልዩ ልዩ መገለጫዎች ፡</B>
      </P>

      <P>
        እያንዳንዱ አካል የራሱ የሆነ ፣ ከዘላለም የነበረና የማይለወጥ አካላዊ መገለጫ አለው።
      </P>

      <Bullet label="አብ ፡">
        {' '}የአብ ልዩ መገለጫ እርሱ <B>ምንጭ አልባ</B> መሆኑ ነው። እርሱ ከማንም አልተገኘም ፣ የተወለደም አይደለም። ነገር ግን እርሱ የወልድ የዘላለም ወላዲ ሲሆን ፣ የመንፈስ ቅዱስ የዘላለም አስራጊ/አውጪ ነው። ስለዚህ ፣ አብ
      </Bullet>

      <Verse>የሥላሴ ምንጭ</Verse>

      <P>
        የሚባለው ፣ እርሱ የመገኛ ምክንያት ሳይኖረው ፣ የወልድ የመወለድ ፣ የመንፈስ ቅዱስ የመሰረጽ መገኛ ስለሆነ ነው። የፍጥረት ሥራ በዋነኝነት ከእርሱ ጋር ይያያዛል ፤ ዓለምን የፈጠረው አብ ነው (1ኛ ቆሮንቶስ 8:6)።
      </P>

      <Bullet label="ወልድ ፡">
        {' '}የወልድ ልዩ መገለጫ ከአብ ከዘላለም የተወለደ (ተወላዲ) መሆኑ ነው። ይህ ልደት የጊዜ ጉዳይ ሳይሆን ፣ ከመጀመሪያው የነበረ የዘላለም ግንኙነት ነው። እርሱ
      </Bullet>

      <Verse>ከዘላለም ከአብ ጋር የነበረው ቃል</Verse>

      <P>
        ነው (ዮሐንስ 1:1)። እርሱ የአብ ፍጹም አምሳልና ክብር ነው (ቆላስይስ 1:15 ፣ ዕብራውያን 1:3)። ለሰው ልጅ ድኅነት ሲል የሰው ሥጋ የለበሰ እርሱ ወልድ ነው። የማዳን (ቤዛነት) ሥራ በዋነኝነት ከእርሱ ጋር ይያያዛል ፤ እርሱ ስለ ዓለም ኃጢአት ቤዛ ሆኗልና (1ኛ ዮሐንስ 2:2)።
      </P>

      <Bullet label="መንፈስ ቅዱስ ፡">
        {' '}የመንፈስ ቅዱስ ልዩ መገለጫ ከአብ የዘላለም ሰርጸትን <B>የሰረጸ/የወጣ</B> መሆኑ ነው። የመሰረጽ ባሕርይ ከልደት ባሕርይ የተለየ ነው። መንፈስ ቅዱስ አጽናኝ ፣ ሕይወት ሰጪ ፣ መምህር ፣ አቅም ሰጪና እውነትን ገላጭ ነው። እርሱ በወልድ በኩል ወደ ዓለም የተላከው ነው (ዮሐንስ 14:26 ፣ 15:26)። የቅድስና ሥራ በዋነኝነት ከእርሱ ጋር ይያያዛል ፤ እርሱ ምእመናንን ይቀድሳል ፣ ያጸናል (ሮሜ 15:16)።
      </Bullet>

      <P>
        <B>የሥላሴ አንድነት እንዴት ነው የሚገለጠው?</B>
      </P>

      <P>
        እነዚህ ልዩ አካላዊ መገለጫዎች ቢኖሩም ፣ አብ ፣ ወልድና መንፈስ ቅዱስ በፍጹም አይለያዩም ፤ በመካከላቸውም መከፋፈል ወይም መራራቅ የለም። አንድነታቸው በብዙ መልኩ ይገለጻል፦
      </P>

      <Bullet label="አንድ ባሕርይ ፡">
        {' '}ሦስቱም አካላት በትክክል አንድ ዓይነት መለኮታዊ ባሕርይ ፣ ፈቃድ ፣ ኃይልና ክብር አላቸው። የአንዱ ባሕርይ የሦስቱም ነው። በመለኮትነት እኩል ናቸው ፤ የአብ አምላክነት ፣ የወልድ አምላክነት ፣ የመንፈስ ቅዱስ አምላክነት አንድ ነው።
      </Bullet>

      <Bullet label="የጋራ ሥራ ፡">
        {' '}በአምላካዊ ሥራዎች ሁሉ ሦስቱም አካላት በጋራና በአንድነት ይሠራሉ። ፍጥረት የአብ ሥራ ቢባልም ፣ በወልድ አማካኝነት በመንፈስ ቅዱስ ኃይል ነው (ዘፍጥረት 1:1-3 ፣ ዮሐንስ 1:3 ፣ መዝሙር 33:6)። ማዳን የወልድ ሥራ ቢመስልም ፣ የአብ ፈቃድ (ዮሐንስ 3:16) እና የመንፈስ ቅዱስ ተሳትፎ (ቲቶ 3:5) አለበት። ቅድስና የመንፈስ ቅዱስ ሥራ ቢባልም ፣ የአብ (1ኛ ጴጥሮስ 1:2) እና የወልድ (ዕብራውያን 10:10) ተሳትፎ አለበት። ይህም የሚያሳየው የአንድ ሥራ መፈጸም የሦስቱም መሆኑን ነው።
      </Bullet>

      <Bullet label="Perichoresis/Circumincessio (የጋራ መኖር/መሰለፍ) ፡">
        {' '}ሦስቱም አካላት እርስ በእርሳቸው ውስጥ ይኖራሉ ፤ አንዱ ባለበት ሌሎቹም አሉ። ይህ የማይነጣጠል ህብረት ነው። ጌታችን
      </Bullet>

      <Verse>እኔ በአብ እንዳለሁ አብም በእኔ እንዳለ እመኑኝ</Verse>

      <P>(ዮሐንስ 14:11) ፣</P>

      <Verse>እኔና አብ አንድ ነን</Verse>

      <P>(ዮሐንስ 10:30) በማለት ይህንን የጋራ መኖር ገልጿል።</P>

      <Bullet label="የአንድ አምልኮ ተቀባይነት፦">
        {' '}አምልኮ የሚገባው ለአንዱ መለኮታዊ ባሕርይ ሲሆን ፣ ይህ አምልኮ ለአብ ፣ ለወልድና ለመንፈስ ቅዱስ በአንድነትና በእኩልነት ይቀርባል። ይህ የአንድነትና የልዩነት ምሥጢር በቤተ ክርስቲያን በጉባኤያት ተብራርቷል። የኒቅያ የሃይማኖት መግለጫ ወልድን ሲገልጽ
      </Bullet>

      <Verse>
        ብርሃን ከብርሃን ፣ እውነተኛ አምላክ ከእውነተኛ አምላክ ፣ የተወለደ እንጂ ያልተፈጠረ ፣ ከአብ ጋር በባሕርይ አንድ የሆነ
      </Verse>

      <P>
        በማለት ፣ የወልድን ከአብ ጋር ያለውን የባሕርይ አንድነትና አካላዊ ልዩነት በግልጽ አስቀምጧል። በማጠቃለያም ፣ የአብ ፣ የወልድና የመንፈስ ቅዱስ ልዩነት በየራሳቸው ዘላለማዊ አካላዊ መገለጫዎች ሲሆን ፣ አንድነታቸው ደግሞ በአንድ መለኮታዊ ባሕርይ ፣ በጋራ ፈቃድ ፣ በጋራ ሥራና እርስ በእርስ ባላቸው ፍጹም ህብረት ይገለጻል። ይህ እውነት የሥላሴን ምሥጢር ጥልቀትና ውበት የሚያሳይ ነው።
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