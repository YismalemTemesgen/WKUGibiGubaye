import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { themedCreate } from '../ThemeContext';

const COLORS = {
  bg: '#FFFFFF',
  teal: '#0F9488',
  tealDark: '#0F6F8A',
  text: '#1B2430',
  line: '#DDE3E6',
};

/* ---------- Small building blocks ---------- */

// Highlighted term (teal, bold, dotted underline)
const T = ({ children }) => <Text style={styles.term}>{children}</Text>;

// Paragraph
const P = ({ children }) => <Text style={styles.para}>{children}</Text>;

// Numbered / list line (tighter spacing, left aligned)
const C = ({ children }) => <Text style={styles.creed}>{children}</Text>;

// Section heading (teal bar on the left)
const H = ({ children }) => (
  <View style={styles.headingBox}>
    <Text style={styles.heading}>{children}</Text>
  </View>
);

/* ---------- Screen ---------- */

export default function CouncilConstantinopleScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Title */}
        <Text style={styles.title}>ሁለተኛው ዓለም ዐቀፍ ጉባዔ (ጉባኤ ቁስጥንጥንያ)</Text>
        <View style={styles.divider} />

        <P>
          ሁለተኛው ዓለም ዐቀፍ ጉባዔ (ጉባኤ ቁስጥንጥንያ) በ381 ዓ.ም በቁስጥንጥንያ ተካሄዷል ፡፡ የዚህ ጉባኤ መሠረታዊ
          ምክንያት መቅዶንዮስ <T>መንፈስ ቅዱስ</T> ፍጡር ነው በማለት ያስተማረው ክህደት ነው ፡፡ ይህ ኑፋቄ ሲነሳ
          የቁስጥንጥንያ ንጉሥ <T>ቴዎዶስዮስ ቀዳማዊ</T> የቤተክርስቲያንን ችግር በጉባኤ እንዲፈታ ባስተላለፈው መልእክት
          መሠረት 150 ሊቃውንት ተሰብስበው ተወያይተዋል ፡፡
        </P>

        {/* ---------- የጉባዔው መሠረታዊ ውይይቶች ---------- */}
        <H>የጉባዔው መሠረታዊ ውይይቶች</H>

        <P>
          በዚህ ጉባኤ ሊቃውንት ቤተክርስቲያን የተወያዩባቸው መሠረታዊ ጉዳዮችም የሚከተሉት ናቸው።
        </P>

        <P>መቅዶንዮስና ትምህርቱን ለማውገዝ</P>

        <P>
          አቡሊናርዮስንና ትምህርቱን (በምሥጢረ ሥጋዌ ቃል እግዚአብሔር ሰው በሆነ ጊዜ ሥጋን እንጂ ነፍስን
          አልተዋሃደም የሚለውን ክህደት) ለማውገዝ
        </P>

        <P>
          ወልድ የተዋሃደው የአዳምን ሥጋ አይደለም ሌላ በቅድምና የነበረ ሥጋ ነው እንጂ የሚሉ መናፍቃንን
          ለማውገዝ ፡፡
        </P>

        <P>
          በኒቅያ ጉባኤ ላይ በተረቀቀው ጸሎተ ሃይማኖት ላይ የተጨመሩ 5ቱን የሃይማኖት ቀኖናዎችን ማርቀቅ
        </P>

        {/* ---------- የመቅዶንዮስ ክህደት ውግዘት ---------- */}
        <H>የመቅዶንዮስ ክህደት ውግዘት</H>

        <P>
          በዚህ ጉባኤ ላይ መቅዶንዮስ <T>መንፈስ ቅዱስ</T> ሕፁጽ ፣ ፍጡር ነው ያለበትን ምክንያት ሲጠየቅ መጽሐፍ
          ቅዱሳዊ ማስረጃ አላቀረበም ፡፡ ሊቃውንት የ<T>መንፈስ ቅዱስን</T> አምላክነት ለማስረዳት ከቅዱሳት መጻሕፍት
          አስረድተውታል ፡፡ በመጀመሪያ በኢሳይያስ 6:3 ላይ:- "ይህም ለዚያ ሲጮህ:- ቅዱስ ፥ ቅዱስ ፥ ቅዱስ ፥
          የሠራዊት ጌታ እግዚአብሔር ፤ ምድር ሁሉ ከክብሩ ተሞልታለች እያለ ተናገረ።" እንዲሁም በማቴዎስ 28:19:-
          "እንግዲህ ሂዱና አሕዛብን ሁሉ በአብ በወልድና በመንፈስ ቅዱስ ስም እያጠመቃችኋቸው ፥ ያዘዝኋችሁንም ሁሉ
          እንዲጠብቁ እያስተማራችኋቸው ደቀ መዛሙርት አድርጓቸው ፤ እነሆም እኔ እስከ ዓለም ፍጻሜ ድረስ ሁልጊዜ
          ከእናንተ ጋር ነኝ።" በሚለው የመጽሐፍ ቅዱስ ክፍል አንድነትንና ሦስትነትን በማስረዳት ቢነገረው ከኑፋቄው
          አልመለስም በማለቱ 150ው ሊቃውንት የክህደት ትምህርቱንና እርሱን አውግዘው ለይተውታል ፡፡
        </P>

        {/* ---------- የአቡሊናርዮስ ክህደት ውግዘት ---------- */}
        <H>የአቡሊናርዮስ ክህደት ውግዘት</H>

        <P>
          ሌላው ጉባኤው የአቡሊናርዮስን በ<T>ምሥጢረ ሥጋዌ</T> ቃል እግዚአብሔር ሰው በሆነ ጊዜ ሥጋን እንጂ{' '}
          <T>ነፍስን</T> አልተዋሃደም የሚለውን የክህደት ትምህርት አውግዟል ፡፡ ይህ ክህደት ጌታችን መድኃኒታችን
          ኢየሱስ ክርስቶስ ሙሉ ሰው ሆኖ ነፍስና ሥጋችንን የማዳን ሥራውን ይክዳል ፡፡ ለዚህም በዮሐንስ 1:14 ላይ
          "ቃልም ሥጋ ሆነ ፤ ጸጋንና እውነትንም ተመልቶ በእኛ አደረ ፥ አንድ ልጅም ከአባቱ ዘንድ እንዳለው ክብር
          የሆነው ክብሩን አየን።" የሚለውን በመጥቀስ በትክክል የቃልና የሥጋን ውህደትና መጽሐፍ ቅዱሳዊነት
          ሊቃውንት አስረድተዋል ፡፡
        </P>

        <P>
          ቅዱስ ጎርጎሪየስ ዘእንዝናዙ ይህን ክህደት ሲመልስ ፡- "ሰው ማለት ነፍስና ሥጋ ነው ፡፡ ኢየሱስ ክርስቶስ
          ሥጋን እንጂ ነፍስ አልነሳም ከተባለ ያዳነው ሥጋን እንጂ ነፍስን አይደለም" ብሎ በመመለስ የአቡሊናርዮስን
          ክህደት ተናግሯል ፡፡
        </P>

        {/* ---------- በጉባኤ ቁስጥንጥንያ የተጨመሩት የሃይማኖት አንቀጾች ---------- */}
        <H>በጉባኤ ቁስጥንጥንያ የተጨመሩት የሃይማኖት አንቀጾች</H>

        <P>
          ከዚህም በማያያዝ ጉባኤው በኒቅያ ጉባኤ አንቀጸ ሃይማኖት ከተጠቀሱት ተጨማሪ 5 አንቀጾችን አስቀምጧል ፡፡
          እነዚህ አምስት አንቀጾች በተለይም የ<T>መንፈስ ቅዱስን</T> አምላክነት ፣ የቤተ ክርስቲያንን ምንነት እና
          የመጨረሻውን የትንሣኤ ተስፋ በማስረዳት የሃይማኖት ቀኖናውን አጠናክረዋል ፡፡ እነርሱም፦
        </P>

        <C>
          1. በጌታ በአዳኝ ከአብ በሠረፀ ከአብና ከወልድ ጋር በነቢያት በተናገረ በመንፈስ ቅዱስ እናምናለን ፣
          እንሰግድለት እናመሰግነው
        </C>
        <C>2. በሁሉ ባለች በሐዋርያት ጉባኤ በአንዲት ቤተ ክርስቲያን እናምናለን ፡፡</C>
        <C>3. ለኃጥያት ማስተሰርያ በምትሆን በአንዲት ጥምቀት እናምናለን</C>
        <C>4. የሙታንን ትንሳኤ ተስፋ እናደርጋለን</C>
        <C>5. የሚመጣውንም ሕይወት እንጠባበቃን ለዘለዓለሙ አሜን ፡፡</C>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = themedCreate({
  container: { flex: 1, backgroundColor: COLORS.bg },
  content: { paddingHorizontal: 16, paddingTop: 24, paddingBottom: 50 },

  title: {
    fontSize: 30,
    fontWeight: '600',
    color: COLORS.teal,
    textAlign: 'center',
    marginBottom: 14,
    lineHeight: 48,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.line,
    marginBottom: 22,
  },

  para: {
    fontSize: 17,
    lineHeight: 38,
    color: COLORS.text,
    textAlign: 'justify',
    marginBottom: 18,
    letterSpacing: 0.3,
  },
  creed: {
    fontSize: 17,
    lineHeight: 38,
    color: COLORS.text,
    textAlign: 'left',
    marginBottom: 14,
    letterSpacing: 0.3,
  },

  headingBox: {
    borderLeftWidth: 6,
    borderLeftColor: COLORS.teal,
    paddingLeft: 14,
    marginTop: 14,
    marginBottom: 16,
  },
  heading: {
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 42,
    color: COLORS.text,
  },

  term: {
    color: COLORS.tealDark,
    fontWeight: '800',
    textDecorationLine: 'underline',
    textDecorationStyle: 'dotted',
    textDecorationColor: COLORS.teal,
  },
});