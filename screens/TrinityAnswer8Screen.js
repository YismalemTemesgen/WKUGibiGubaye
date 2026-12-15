import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import AnswerLayout, { P } from './AnswerLayout';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

/* Inline bold highlighted word(s) */
function B({ children }) {
  return <Text style={local.bold}>{children}</Text>;
}

/* Section heading */
function H({ children }) {
  return <Text style={local.heading}>{children}</Text>;
}

/* Numbered point title (1. 2. 3. ...) */
function Point({ n, children }) {
  return (
    <View style={local.pointRow}>
      <View style={local.pointBadge}>
        <Text style={local.pointNum}>{n}</Text>
      </View>
      <Text style={local.pointTitle}>{children}</Text>
    </View>
  );
}

/* Highlighted Bible verse box (teal bar on the left) with its reference */
function Verse({ children, cite }) {
  return (
    <View style={local.verseBox}>
      <Text style={local.verseText}>{children}</Text>
      {cite ? <Text style={local.verseCite}>{cite}</Text> : null}
    </View>
  );
}

/* Diamond bullet with an optional bold label */
function Bullet({ label, children }) {
  return (
    <View style={local.bulletRow}>
      <Text style={local.bulletMark}>◈</Text>
      <Text style={local.bulletBody}>
        {label ? <Text style={local.bold}>{label} </Text> : null}
        {children}
      </Text>
    </View>
  );
}

export default function TrinityAnswer8Screen({ navigation }) {
  return (
    <AnswerLayout
      navigation={navigation}
      question="መንፈስ ቅዱስ አምላክ ነው?"
    >
      <P>
        አዎን ፣ መንፈስ ቅዱስ ከአብና ከወልድ ጋር በባሕርይ ፣ በሥልጣንና በክብር እኩል የሆነ ፍጹም አምላክ ነው ፤ ይህንን እውነትም መጽሐፍ ቅዱስና የቤተ ክርስቲያን አስተምህሮት በግልጽ ይመሰክራሉ። መንፈስ ቅዱስ የቅድስት ሥላሴ ሦስተኛ ሕያው አካል ነው። እርሱ ግዑዝ ኃይል ወይም ግላዊ ያልሆነ ተጽእኖ አይደለም ፤ ይልቁንስ ፣ እንደ አብና እንደ ወልድ ፍጹም አምላክ ነው።
      </P>

      <H>መንፈስ ቅዱስ አምላክ መሆኑን የሚያስረዱ የመጽሐፍ ቅዱስ ማስረጃዎች</H>

      {/* 1 */}
      <Point n="1">መንፈስ ቅዱስን መዋሸት ማለት እግዚአብሔርን መዋሸት ማለት ነው</Point>
      <P>
        በሐዋርያት ሥራ ምዕራፍ 5 ላይ ፣ ሐናንያና ሰጲራ የሸጡትን ንብረት ዋጋ ደብቀው ሲዋሹ ፣ ሐዋርያው ቅዱስ ጴጥሮስ እንዲህ ብሏቸዋል፦
      </P>
      <Verse cite="(የሐዋርያት ሥራ 5:3-4)">
        ሐናንያ ሆይ ፥ መንፈስ ቅዱስን ታታልልና ከእርሻው ዋጋ ትቀንሰው ዘንድ ሰይጣን ልብህን ስለ ምን ሞላው? ሳይሸጥ የአንተ አልነበረምን? ከተሸጠስ በኋላ በሥልጣንህ አልነበረምን? ይህን ነገር በልብህ ስለ ምን አሰብህ? ሰውን አልዋሸህም ፥ እግዚአብሔርን እንጂ
      </Verse>
      <P>
        እዚህ ላይ ፣ መንፈስ ቅዱስን ማታለል ወይም መዋሸት በቀጥታ እግዚአብሔርን እንደመዋሸት መቆጠሩ ፣ መንፈስ ቅዱስ እግዚአብሔር (አምላክ) መሆኑን በግልጽ ያሳያል።
      </P>

      {/* 2 */}
      <Point n="2">መንፈስ ቅዱስ የሚኖርበት የእግዚአብሔር ቤተ መቅደስ ነው</Point>
      <P>ሐዋርያው ቅዱስ ጳውሎስ ለምእመናን ሲጽፍ እንዲህ ብሏል፦</P>
      <Verse cite="(1ኛ ቆሮንቶስ 3:16)">
        የእግዚአብሔር ቤተ መቅደስ እንደ ሆናችሁ የእግዚአብሔርም መንፈስ እንዲኖርባችሁ አታውቁምን?
      </Verse>
      <P>
        የእግዚአብሔር ቤተ መቅደስ የእግዚአብሔር ማደሪያ ነው። የመንፈስ ቅዱስ ማደሪያ የሆንን እኛ ፣ የእግዚአብሔር ቤተ መቅደስ ከተባልን ፣ መንፈስ ቅዱስ ራሱ እግዚአብሔር መሆን አለበት ማለት ነው። የሰው አካል የመንፈስ ቅዱስ ቤተ መቅደስ እንደሆነም ተጽፏል (1ኛ ቆሮንቶስ 6:19)።
      </P>

      {/* 3 */}
      <Point n="3">በጥምቀት ቀመር ውስጥ ከአብና ከወልድ ጋር በእኩል ስም መጠቀሱ</Point>
      <P>ጌታችን ኢየሱስ ክርስቶስ ከትንሣኤው በኋላ ለደቀ መዛሙርቱ ታላቅ ተልእኮ ሲሰጥ እንዲህ ብሏል፦</P>
      <Verse cite="(ማቴዎስ 28:19)">
        እንግዲህ ሂዱና አሕዛብን ሁሉ በአብ በወልድና በመንፈስ ቅዱስ ስም እያጠመቃችኋቸው...
      </Verse>
      <P>
        ጥምቀት አንድን ሰው ወደ እግዚአብሔር ህብረት የሚጨምር ታላቅ ምሥጢር ነው። በዚህ ሥርዓት ውስጥ ፣ የመንፈስ ቅዱስ ስም ከአብና ከወልድ ስም ጋር በአንድነት ፣ ያለ ልዩነት መጠቀሱ ፣ መንፈስ ቅዱስ ከአብና ከወልድ ጋር በባሕርይ ፣ በሥልጣንና በክብር እኩል የሆነ ፍጹም አምላክ መሆኑን ያረጋግጣል። በአንድ መለኮታዊ ስም መጠመቅ የምንችለው ሦስቱ አካላት አንድ መለኮታዊ ባሕርይ ያላቸው ከመሆኑ የተነሳ ነው።
      </P>

      {/* 4 */}
      <Point n="4">መለኮታዊ ሥራዎችን መፈጸሙ</Point>
      <P>መጽሐፍ ቅዱስ የአምላክ ብቻ የሆኑ ሥራዎችን ለመንፈስ ቅዱስ ይሰጣል፦</P>

      <Bullet label="ፍጥረት፦">ዓለም ሲፈጠር መንፈስ ቅዱስ ተሳትፏል።</Bullet>
      <Verse cite="(ዘፍጥረት 1:2)">
        ምድርም ባዶ ነበረች ትርጓምትም ፤ በጥልቅ ላይም ጨለማ ነበረ ፤ የእግዚአብሔርም መንፈስ በውኃ ላይ ሰፍኖ ነበር
      </Verse>
      <Verse cite="(መዝሙር 33:6)">
        በእግዚአብሔር ቃል ሰማያት ጸኑ ፥ ሠራዊታቸውም ሁሉ በአፉ እስትንፋስ (በመንፈስ ቅዱስ)
      </Verse>

      <Bullet label="መጻሕፍትን በመንፈስ መናገር/መጻፍ፦">
        የመጽሐፍ ቅዱስ ቃላት በሰዎች የተጻፉ ቢሆኑም ፣ የመንፈስ ቅዱስ መለኮታዊ እስትንፋስ ያለባቸው ናቸው።
      </Bullet>
      <Verse cite="(2ኛ ጴጥሮስ 1:21)">
        ትንቢት ከቶ በሰው ፈቃድ አልመጣምና ፥ ዳሩ ግን በእግዚአብሔር ተልከው ቅዱሳን ሰዎች በመንፈስ ቅዱስ ተነድተው ተናገሩ
      </Verse>

      <Bullet label="ዳግም ልደትን መስጠት፦">
        በውኃና በመንፈስ ዳግም ካልተወለደ በቀር ወደ እግዚአብሔር መንግሥት መግባት አይቻልም (ዮሐንስ 3:5)። አዳዲስ ፍጥረታት የምንሆነው በመንፈስ ቅዱስ አማካኝነት ነው።
      </Bullet>
      <Verse cite="(ቲቶ 3:5)">
        እንደ ምሕረቱ ብዛት ለአዲስ ልደት በሚሆነው መታጠብና በመንፈስ ቅዱስ በመታደስ አዳነን
      </Verse>

      <Bullet label="ከሙታን ማስነሳት፦">ሙታንን ማስነሳት የመለኮት ብቻ ሥራ ነው።</Bullet>
      <Verse cite="(ሮሜ 8:11)">
        የክርስቶስንም ሥጋ ከሙታን ያስነሣው የእርሱ መንፈስ በእናንተ ቢኖር ፥ በሚሞተው ሥጋችሁ ደግሞ በሚኖርባችሁ በመንፈሱ ሕይወትን ይሰጠዋል
      </Verse>

      <Bullet label="ኃጢአትን ማሳመን፦">
        የሰውን ልብ የመመርመርና ወደ ንስሐ የመምራት ሥራ የአምላክ ነው።
      </Bullet>
      <Verse cite="(ዮሐንስ 16:8)">
        እርሱም (መንፈስ ቅዱስ) ሲመጣ ስለ ኃጢአት ስለ ጽድቅም ስለ ፍርድም ዓለምን ይወቅሳል (ያሳምናል)
      </Verse>

      {/* 5 */}
      <Point n="5">መለኮታዊ ባሕርያት የመንፈስ ቅዱስ ናቸው</Point>
      <P>የአምላክ ብቻ የሆኑ ባሕርያት በመንፈስ ቅዱስ ላይ ተገልጸዋል፦</P>

      <Bullet label="ሁሉን አዋቂነት፦" />
      <Verse cite="(1ኛ ቆሮንቶስ 2:10-11)">
        መንፈስ ግን ሁሉን ፥ የእግዚአብሔርን ጥልቅ ነገር ስንኳ ሳይቀር ይመረምራል
      </Verse>
      <P>የእግዚአብሔርን ጥልቅ ነገር የሚያውቅ እርሱ ራሱ እግዚአብሔር ነው።</P>

      <Bullet label="በሁሉም ቦታ መኖር፦" />
      <Verse cite="(መዝሙር 139:7-10)">
        ከመንፈስህ ወዴት እሄዳለሁ? ከፊትህስ ወዴት እሸሻለሁ? ወደ ሰማይ ብወጣ አንተ በዚያ ነህ ፥ ወደ ሲኦልም ብወርድ በዚያ አለህ
      </Verse>

      <Bullet label="ዘላለማዊነት፦" />
      <Verse cite="(ዕብራውያን 9:14)">
        በዘላለም መንፈስ ራሱን ነውር የሌለበት አድርጎ ለእግዚአብሔር ባቀረበው
      </Verse>

      <H>የቤተ ክርስቲያን እምነትና የአበው ምስክርነት</H>
      <P>
        የኒቅያ-ቁስጥንጥንያ የሃይማኖት መግለጫ (ጸሎተ ሃይማኖት) የመንፈስ ቅዱስን አምላክነትና ከአብና ከወልድ ጋር ያለውን እኩልነት በማያሻማ ሁኔታ ያውጃል፦
      </P>
      <Verse>
        በመንፈስ ቅዱስም እናምናለን ፤ እርሱም ጌታ ሕይወት ሰጪ ፤ ከአብ የሰረጸ ፤ ከአብና ከወልድም ጋር በአንድነት የሚሰገድለትና የሚከበር ፤ በነቢያት የተናገረ ነው።
      </Verse>
      <P>
        ይህ መግለጫ የመንፈስ ቅዱስን አምላክነትና ለርሱ የሚገባውን አምልኮና ክብር በግልጽ ያስቀምጣል። ታላቁ ሊቅ ቅዱስ ባሲል ዘቂሳሪያ የመንፈስ ቅዱስን አምላክነት በዘመኑ የነበሩ መናፍቃንን ሲዋጋ ፣ በመጽሐፍ ቅዱስ ላይ ብቻ ተመሥርቶ አምላክነቱን ፣ ከአብና ከወልድ ጋር እኩል መሆኑን ፣ ለርሱም አምልኮ እንደሚገባው በሰፊው አስረድቷል። ቅዱስ አትናቴዎስም በሥላሴ አንድነትና ሦስትነት ላይ ሲያስተምር ፣ መንፈስ ቅዱስ ከአብና ከወልድ ጋር ፍጹም እኩል የሆነ አምላክ መሆኑን አረጋግጧል።
      </P>

      <H>ማጠቃለያ</H>
      <P>
        በማጠቃለያም ፣ ከመጽሐፍ ቅዱስ በግልጽ እንደተረዳነውና የቤተ ክርስቲያንም አስተምህሮ እንደሚያረጋግጠው ፣ መንፈስ ቅዱስ ግዑዝ ኃይል ሳይሆን ፣ የቅድስት ሥላሴ ሦስተኛ አካል የሆነ ፍጹም አምላክ ነው። እርሱ ከአብና ከወልድ ጋር አንዱን መለኮታዊ ባሕርይ የሚጋራ ፣ በአንድነት የሚመለክ ፣ ሕይወት ሰጪና ቅድስናን የሚሰጥ ነው።
      </P>
    </AnswerLayout>
  );
}

const local = themedCreate({
  bold: {
    fontWeight: '800',
    color: C.burgundy,
  },
  heading: {
    fontSize: 19,
    lineHeight: 34,
    fontWeight: '800',
    color: '#0F8B83',
    marginTop: 26,
    marginBottom: 6,
  },
  pointRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 24,
    marginBottom: 4,
  },
  pointBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#0F8B83',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    marginTop: 2,
  },
  pointNum: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '800',
  },
  pointTitle: {
    flex: 1,
    fontSize: 17,
    lineHeight: 30,
    fontWeight: '800',
    color: C.burgundy,
  },
  verseBox: {
    backgroundColor: '#F0FBFA',
    borderLeftWidth: 5,
    borderLeftColor: '#0F8B83',
    borderRadius: 10,
    paddingVertical: 16,
    paddingHorizontal: 18,
    marginVertical: 16,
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
  verseCite: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 24,
    fontWeight: '700',
    color: '#5B6B73',
    textAlign: 'right',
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