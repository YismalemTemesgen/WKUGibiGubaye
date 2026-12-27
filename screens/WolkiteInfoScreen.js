import React from 'react';
import { Text, View, ScrollView, Pressable, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themedCreate, tc } from '../ThemeContext';

const PARAGRAPHS = [
  'የወልቂጤ ዩኒቨርሲቲ የተመሠረተው በኢትዮጵያ ፌዴራላዊ ዲሞክራሲያዊ ሪፐብሊክ የሚኒስትሮች ምክር ቤት አዋጅ ቁጥር 1097/2011 መሠረት ሲሆን፤ ይህም ሀገሪቱ ማህበራዊና ኢኮኖሚያዊ ሽግግርን ለማፋጠን ካቀደችው የከፍተኛ ትምህርት ስትራቴጂካዊ ማስፋፊያ አካል አንዱ ነው። ዩኒቨርሲቲው ብቁና ተወዳዳሪ ተማሪዎችን በማፍራት፣ ችግር ፈቺ ምርምሮችን በማካሄድ እና ማህበረሰብ አቀፍ አገልግሎቶችን በመስጠት ረገድ የራሱን አዎንታዊ አስተዋጽኦ እንዲያበረክት ግልጽ ተልዕኮ ተሰጥቶታል።',
  'የወልቂጤ ዩኒቨርሲቲ አደረጃጀት ከተግባር ተኮር ትምህርት፣ ከጠንካራ የኢንዱስትሪ ትስስር፣ በፈጠራ ከተደገፈ ማስተማር እና ከሥራ ገበያ ፍላጎት ጋር ከተጣጣመው የተግባራዊ ሳይንስ ዩኒቨርሲቲዎች (Universities of Applied Sciences - UAS) ዓለም አቀፋዊና ሀገራዊ እቅድ ጋር ሙሉ በሙሉ የሚስማማ ነው። በዚህ ማዕቀፍ ውስጥ በተግባር ላይ የተመሠረተ ትምህርትን፣ በክህሎት ላይ የተመሠረተ ሥርዓተ-ትምህርትን፤ እንዲሁም የማስተማር፣ የምርምር እና የማህበረሰብ አገልግሎት ትስስርን በማጠናከር በእውነተኛው ዓለም የሚገጥሙ ተግዳሮቶችን ለመፍታት ይሰራል።',
  'ለዩኒቨርሲቲው መመሥረት መሠረት የተጣለው በ2003 ዓ.ም (2010 እ.ኤ.አ) ሲሆን፤ ይህም በዋናነት የማህበረሰቡን ጥያቄና ሀገሪቱ ለሰለጠነ የሰው ኃይል ያላትን ፍላጎት ለማሟላት የተደረገ ጥረት ነው። በኢትዮጵያ በሦስተኛ ትውልድ የመንግሥት ዩኒቨርሲቲዎች ምድብ ውስጥ የተካተተውና በተግባራዊ ሳይንስ ዘርፍ የተመደበው የወልቂጤ ዩኒቨርሲቲ፤ ሕጋዊ የትምህርት ሥራውን በይፋ የጀመረው ኅዳር 15 ቀን 2005 ዓ.ም (November 24, 2012) ነው። የመጀመሪያው ዙር የማስተማር ሥራ የተከናወነው በወልቂጤ ኢንዱስትሪ ኮሌጅ ውስጥ ሲሆን፤ በወቅቱ 551 ተማሪዎች በሦስት ኮሌጆች (ኢንጂነሪንግና ቴክኖሎጂ፤ የተፈጥሮና ኮምፒውቴሽናል ሳይንስ፤ እንዲሁም ኮምፒውቲንግና ኢንፎርማቲክስ) ተመዝግበው ትምህርታቸውን ጀምረዋል።',
  'ዩኒቨርሲቲው ሥራ በጀመረበት ወቅት በተግባራዊ እና ቴክኖሎጂ ተኮር ዘርፎች ላይ ያተኮሩ 13 የመጀመሪያ ዲግሪ (Undergraduate) ፕሮግራሞችን አቅርቦ ነበር። ከእነዚህም መካከል ሲቪል ኢንጂነሪንግ፣ መካኒካል ኢንጂነሪንግ፣ ኤሌክትሪካል ኢንጂነሪንግ፣ ኮምፒውተር ሳይንስ፣ ኢንፎርሜሽን ቴክኖሎጂ፣ አፕላይድ ባዮሎጂ እና አፕላይድ ፊዚክስ ይገኙበታል። እነዚህ ፕሮግራሞች የተግባራዊ ሳይንስ ተቋማትን መገለጫዎች—በተለይም የቴክኒክ ብቃትን፣ የተግባር ክህሎት ማደግን እና ከኢንዱስትሪና ማህበረሰብ ፍላጎት ጋር መጣጣምን—ያንጸባርቃሉ።',
  'የመጀመሪያው ምዕራፍ የመሠረተ-ልማት ግንባታ ከተጠናቀቀ በኋላ፤ ዩኒቨርሲቲው ከወልቂጤ ከተማ 14 ኪሎ ሜትር እንዲሁም ከአዲስ አበባ 174 ኪሎ ሜትር ርቀት ላይ ወደሚገኘው ዋናው ግቢው (ጉብሬ) ተዛውሯል። ይህ ሽግግር ለተቋሙ እድገት ትልቅ ምዕራፍ የነበረ ሲሆን፤ የትምህርት ጥራትን ለማሻሻል፣ የምርምር ሥራዎችን ለማስፋፋትና የማህበረሰብ ተሳትፎን ለማጠናከር ያለውን አቅም በእጅጉ አሳድጎታል።',
  'ከሀገራዊ ቅድሚያ ከሚሰጣቸው ጉዳዮች ጋር በተጣጣመ መልኩ የወልቂጤ ዩኒቨርሲቲ ፈጣን የአካዳሚክ እና መዋቅራዊ ማስፋፊያዎችን አድርጓል። በ2006 ዓ.ም (2013 እ.ኤ.አ) አጠቃላይ የፍላጎት ዳሰሳ ጥናቶችን ካካሄደና ከትምህርት ሚኒስቴር እንዲሁም ከዩኒቨርሲቲው ሴኔት ፈቃድ ካገኘ በኋላ፤ አራት ተጨማሪ ኮሌጆች ተመስርተዋል፦ የጤና ሳይንስና ሕክምና፤ የማህበራዊ ሳይንስና ሁማኒቲስ፤ የግብርና፤ እንዲሁም ቢዝነስና ኢኮኖሚክስ ኮሌጆች ናቸው። በ2007 ዓ.ም (2014 እ.ኤ.አ) የሕግ ትምህርት ቤት መከፈት የዩኒቨርሲቲውን የአካዳሚክ ይዘት የበለጠ ያበለጸገው ሲሆን፤ አጠቃላይ የኮሌጆቹን ቁጥር ወደ ሰባት፤ የትምህርት ቤቱን ቁጥር ወደ አንድ አሳድጎታል። በወቅቱ በ32 የመጀመሪያ ዲግሪ ፕሮግራሞች 2,227 ተማሪዎች ተመዝግበው ነበር። በ2010 ዓ.ም (2018 እ.ኤ.አ) የባሕር ሳይንስ ኮሌጅ መመሥረትን ተከትሎ አጠቃላይ የኮሌጆች ቁጥር ወደ ስምንት አድጓል።',
  'ከተመሠረተበት ጊዜ ጀምሮ ዩኒቨርሲቲው ለሀገሪቱ ኢኮኖሚ በተለያዩ ዘርፎች አስተዋጽኦ ማበርከት የሚችሉ ብቁ የሰው ኃይሎችን ለማፍራት ከፍተኛ ቁርጠኝነት አሳይቷል። የመጀመሪያው ዙር ምርቃት ከአፕላይድ ባዮሎጂ እና አፕላይድ ፊዚክስ ትምህርት ክፍሎች የወጡ 65 ተማሪዎች ነበሩ። ባለፉት አስር ዓመታት ውስጥ ዩኒቨርሲቲው ከ17,000 በላይ ተማሪዎችን ያስመረቀ ሲሆን፤ ይህም ተቋሙ ለሀገር ግንባታ፣ ለቴክኖሎጂ እድገትና ለሰለጠነ የሰው ኃይል መፈጠር እያበረከተ ያለውን የጎላ ሚና ያሳያል።',
];

export default function WolkiteInfoScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#004D40" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={[styles.hero, { paddingTop: insets.top + 10 }]}>
          <Pressable
            onPress={() => navigation.goBack()}
            hitSlop={10}
            style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.6 }]}
            accessibilityRole="button"
            accessibilityLabel="ተመለስ"
          >
            <MaterialCommunityIcons name="arrow-left" size={22} color="#FFFFFF" />
          </Pressable>

          <View style={styles.heroIcon}>
            <MaterialCommunityIcons name="school-outline" size={34} color="#FFD76A" />
          </View>
          <Text style={styles.heroTitle}>ስለ ወልቂጤ ዩኒቨርሲቲ</Text>
          <View style={styles.heroLine} />
          <Text style={styles.heroSub}>ማጠቃለያ እና ታሪካዊ ዳራ</Text>
        </View>

        <View style={styles.pill}>
          <MaterialCommunityIcons name="book-open-variant" size={20} color={tc('#004D40')} />
          <Text style={styles.pillText}>ታሪካዊ ዳራ</Text>
        </View>

        {PARAGRAPHS.map((text, i) => (
          <View key={i} style={styles.card}>
            <Text style={styles.paragraph}>{text}</Text>
          </View>
        ))}

        <Pressable
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [styles.returnBtn, pressed && { opacity: 0.85 }]}
          accessibilityRole="button"
        >
          <MaterialCommunityIcons name="arrow-left" size={20} color="#FFD76A" />
          <Text style={styles.returnText}>ወደ ንኡስ ምርጫ ተመለስ</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = themedCreate({
  container: { flex: 1, backgroundColor: '#FAF9F6' },
  content: { paddingBottom: 36 },

  hero: {
    backgroundColor: '#004D40',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    borderBottomWidth: 3,
    borderBottomColor: '#D4A82C',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 44,
  },
  backBtn: {
    alignSelf: 'flex-start',
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 1.5,
    borderColor: '#FFD76A',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  heroTitle: { color: '#FFFFFF', fontSize: 24, fontWeight: 'bold', marginTop: 12, textAlign: 'center' },
  heroLine: { width: 56, height: 2, backgroundColor: '#D4A82C', marginVertical: 10 },
  heroSub: { color: '#CDE5E0', fontSize: 13, lineHeight: 21, textAlign: 'center' },

  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    paddingVertical: 14,
    marginHorizontal: 20,
    marginTop: -26,
    marginBottom: 16,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },
  pillText: { marginLeft: 8, fontSize: 15, fontWeight: 'bold', color: '#004D40' },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderLeftWidth: 5,
    borderLeftColor: '#D4A82C',
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  paragraph: { fontSize: 15, lineHeight: 27, color: '#222222' },

  returnBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#004D40',
    borderRadius: 28,
    paddingVertical: 14,
    marginHorizontal: 16,
    marginTop: 8,
  },
  returnText: { marginLeft: 8, fontSize: 14, fontWeight: 'bold', color: '#FFFFFF' },
});