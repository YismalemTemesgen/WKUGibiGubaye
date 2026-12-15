import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'ኢየሱስ ክርስቶስ ለእስራኤላውያን ብቻ ነው የመጣው?';

/* Block types
   p = paragraph            q = scripture / quotation (+ source)
   h = bold heading line    n = numbered item (bold lead-in + text, full width)
   b = bullet with diamond (bold lead-in optional)
   Text between ** ** is emphasised. */
const p = (text) => ({ type: 'p', text });
const q = (text, source) => ({ type: 'q', text, source });
const h = (text) => ({ type: 'h', text });
const n = (title, text) => ({ type: 'n', title, text });
const b = (title, text) => ({ type: 'b', title, text });

const CONTENT = [
  p("ይህ ከእስልምና ወገን የሚነሣ የተለመደ መከራከሪያ ሲሆን ፣ ጌታችን ኢየሱስ ክርስቶስ ራሱ የተናገራቸውን ቃላት (ለምሳሌ ማቴዎስ 15 ÷24 ፣ **እኔ የተላክሁት ከእስራኤል ቤት ወደ ጠፉት በጎች ብቻ ነው**) እና ለሐዋርያቱ የሰጠውን የመጀመሪያ መመሪያ (ማቴዎስ 10 ÷5-6 ፣ **በአሕዛብ መንገድ አትሂዱ... ይልቅስ ከእስራኤል ቤት ወደ ጠፉት በጎች ሂዱ**) መሠረት በማድረግ ፣ ተልዕኮው በእስራኤል ልጆች ብቻ የተወሰነ እንደነበር ለማሳየት ይሞክራሉ። ይህንን መከራከሪያ በዝርዝር እንመልከት፦"),

  h("ሀ. ለምን መጀመሪያ ትኩረቱ በእስራኤል ላይ ሆነ?"),

  p("ጌታችን ኢየሱስ ክርስቶስ በምድራዊ አገልግሎቱ መጀመሪያ ላይ ትኩረቱ በእስራኤል ሕዝብ ላይ ማድረጉ እውነት ነው። ይህ ግን ተልዕኮው በእነርሱ ብቻ ተወስኖ እንዲቀር ታስቦ ሳይሆን ፣ የእግዚአብሔር የማዳን ታላቅ ዕቅድ በታሪክ ውስጥ በሥርዓትና በደረጃ የተገለጠ ስለነበር ነው፦"),

  b("የቃል ኪዳን ቅደም ተከተል፦", "እግዚአብሔር ዓለምን ለማዳን የመረጠው መንገድ በቃል ኪዳን ላይ የተመሠረተ ነበር። ለአብርሃም በገባው ቃል ኪዳን መሠረት (ዘፍጥረት 12 ÷1-3 ፤ 17 ÷4-8) ፣ እስራኤልን የመረጠው የመሲሑ መምጫ መስመር እንዲሆንና በቅዱሳት መጻሕፍት (በሕግና በነቢያት) አማካኝነት ዓለምን ለመሲሑ መምጣት እንዲያዘጋጁ ነበር። ስለዚህ መሲሑ ሲመጣ በመጀመሪያ ቃል ኪዳን ለተገባላቸውና ለተዘጋጁት ሕዝብ ራሱን መግለጡና የመንግሥቱን ወንጌል መስበኩ ተገቢና የቃል ኪዳኑን ቅደም ተከተል የጠበቀ ነበር። ሐዋርያው ጳውሎስም **አስቀድሞ ለአይሁዳዊ ÷ ደግሞም ለግሪክ ሰው** (ሮሜ 1 ÷16) በማለት ይህንን ቅደም ተከተል ይጠቅሳል።"),

  b("የማዳን ሥራ መነሻ ነጥብ፦", "ኢየሩሳሌምና ይሁዳ የእግዚአብሔር የማዳን ሥራ የሚጀመርበትና ከዚያም ወደ ዓለም ሁሉ የሚዳረስበት መነሻ ነጥብ እንዲሆኑ በእግዚአብሔር ዕቅድ የተመረጡ ነበሩ (ኢሳይያስ 2 ÷3 ፤ ሉቃስ 24 ÷47 ፤ የሐዋርያት ሥራ 1 ÷8)።"),

  h("ለ. ነገር ግን የመጨረሻው ዓላማና ተልዕኮ ዓለም አቀፋዊ ነው፦"),

  p("የጌታችን የመጀመሪያ ትኩረት በእስራኤል ላይ ቢሆንም ፣ የመጨረሻው ዓላማው ፣ የተልዕኮው ሙሉ ስፋትና የድኅነቱ ፍሬ ለመላው የሰው ዘር እንደሆነ የሚያረጋግጡ እጅግ በርካታና የማያሻሙ ማስረጃዎች ከመጀመሪያው ጀምሮ አሉ፦"),

  b("የብሉይ ኪዳን ግልጽ ትንቢቶች፦", "መሲሑ ለአሕዛብም (ለእስራኤል ላልሆኑ ሕዝቦችም) ንጉሥ ፣ ብርሃንና መድኃኒት እንደሚሆን በብሉይ ኪዳን በስፋትና በግልጽ ተተንብዮአል፦"),

  q("○ እግዚአብሔር ለአብርሃም “የምድር አሕዛብ ሁሉ በአንተ [በዘርህ] ይባረካሉ” (ዘፍጥረት 12 ÷3 ፤ ገላትያ 3 ÷8, 16) ብሎታል ፤ ይህም በክርስቶስ በኩል የሚመጣውን ዓለም አቀፍ በረከት ያመለክታል።\n○ “የእሴይ ሥር ለአሕዛብ ምልክት ሆኖ ይቆማል ፤ አሕዛብም እርሱን ይፈልጋሉ ÷ ማረፊያውም የተከበረ ይሆናል።” (ኢሳይያስ 11 ÷10 ፤ ሮሜ 15 ÷12)።\n○ “እነሆ ባሪያዬ... በአሕዛብም ላይ ፍርድን ያወጣል። ... ለአሕዛብም ሕግን ያስተምራል። አሕዛብም በስሙ ተስፋ ያደርጋሉ።” (ኢሳይያስ 42 ÷1-4 ፤ ማቴዎስ 12 ÷18-21)።\n○ “የያዕቆብን ነገዶች እንዳስነሣ... ባሪያዬ ትሆን ዘንድ ቀላል ነገር ነውና ፤ ለአሕዛብም ብርሃን እንድትሆን እስከ ምድር ዳርም ድረስ መድኃኒቴ ትሆን ዘንድ ሰጥቼሃለሁ።” (ኢሳይያስ 49 ÷6 ፤ የሐዋርያት ሥራ 13 ÷47)።\n○ “አሕዛብ ወደ ብርሃንሽ ነገሥታትም ወደ መውጫሽ ጸዳል ይመጣሉ።” (ኢሳይያስ 60 ÷3)።\n○ “ጽዮን ሆይ ÷ እጅግ ደስ ይበልሽ ፤ ኢየሩሳሌም ሆይ ÷ እልል በዪ ፤ እነሆ ÷ ንጉሥሽ ወደ አንቺ ይመጣል ፤... ለአሕዛብም ሰላምን ይናገራል ፤ ግዛቱም ከባሕር እስከ ባሕር ÷ ከወንዙም እስከ ምድር ዳርቻ ድረስ ይሆናል።” (ዘካርያስ 9 ÷9-10)።\n○ “ከፀሐይ መውጫ ጀምሮ እስከ መግቢያዋ ድረስ ስሜ በአሕዛብ ዘንድ ታላቅ ይሆናልና ÷ በየስፍራውም ለስሜ ዕጣን ያጥናሉ ÷ ንጹሕም ቍርባን ያቀርባሉ” (ሚልክያስ 1 ÷11)።"),

  b("የክርስቶስ ቃሎች ፣ ሥራዎችና ምሳሌዎች፦", "ጌታችን በምድራዊ አገልግሎቱ ወቅትም እንኳ ተልዕኮው ከእስራኤል ወሰን በላይ እንደሚዘልቅና አሕዛብም የመንግሥቱ ተካፋዮች እንደሚሆኑ በተደጋጋሚ አስተምሯል ፣ በተግባርም አሳይቷል፦"),

  q("○ የመቶ አለቃውን (ሮማዊ አሕዛብ) እምነት ባደነቀ ጊዜ “እውነት እላችኋለሁ ÷ በእስራኤል እንኳ እንዲህ ያለ ትልቅ እምነት አላገኘሁም። እላችኋለሁም ÷ ብዙዎች ከምሥራቅና ከምዕራብ ይመጣሉ ከአብርሃምና ከይስሐቅ ከያዕቆብም ጋር በመንግሥተ ሰማያት ይቀመጣሉ ፤ የእነዚያ መንግሥት ልጆች ግን [የማያምኑት እስራኤላውያን] ወደ ውጭ ጨለማ ይጣላሉ።” (ማቴዎስ 8 ÷10-12) አለ። ይህ ለአሕዛብ ግልጽ ጥሪና ተስፋ ነው።\n○ “ለሕዝብም ሁሉ ምስክር እንዲሆን ይህ የመንግሥት ወንጌል በዓለም ሁሉ ይሰበካል ÷ በዚያን ጊዜም መጨረሻው ይመጣል።” (ማቴዎስ 24 ÷14) በማለት የወንጌሉን ዓለም አቀፋዊ ስርጭት ተናግሯል።\n○ የከነዓናዊቷን (ሶርያዊት ፊንቄያዊት) ሴት ልጅ መፈወሱ (ማቴዎስ 15 ÷21-28) ፣ ምንም እንኳን መጀመሪያ ላይ “ከእስራኤል ቤት ወደ ጠፉት በጎች ብቻ ነው የተላክሁት” ቢላትም ፣ በመጨረሻ በእምነቷ ምክንያት ልመናዋን መቀበሉ ፣ የድኅነት በረከት በእምነት ለአሕዛብም እንደሚዳረስ ያሳያል።\n○ የሮማዊውን የመቶ አለቃ ባሪያ መፈወሱ (ማቴዎስ 8 ÷5-13) ፣ ከአሥሩ ለምጻሞች ፈውስ አግኝቶ ሊያመሰግን የተመለሰው ሳምራዊ ብቻ መሆኑ (ሉቃስ 17 ÷11-19) ፣ እንዲሁም ከሳምራዊቷ ሴት ጋር መነጋገሩና በሳምራውያን ዘንድ ማስተማሩ (ዮሐንስ 4) ፣ ልቡናውና ተልዕኮው ለአሕዛብም ክፍት እንደነበር ያሳያል።\n○ በወራሾቹ ገበሬዎች ምሳሌ (ማቴዎስ 21 ÷33-43) ፣ የወይኑን ቦታ (መንግሥተ ሰማያትን) ከተነጠቁት (ከማያምኑት አይሁድ) ወስዶ ፍሬዋን ለሚያመጡ ለሌሎች ሕዝቦች (ለሚያምኑ አሕዛብን ጨምሮ) እንደሚሰጥ በግልጽ ተናግሯል (ማቴዎስ 21 ÷43)።\n○ በታላቁ እራት ምሳሌ (ሉቃስ 14 ÷15-24) ፣ መጀመሪያ የተጠሩት (እስራኤላውያን) እምቢ ሲሉ ፣ አገልጋዮቹን ወደ መንገድና ወደ ቅጥር ዳር ልኮ ያገኙትን ሁሉ (አሕዛብን) እንዲያስገቡ ማዘዙ ፣ የመንግሥቱ ጥሪ ዓለም አቀፋዊ መሆኑን ያሳያል።"),

  b("ታላቁ ተልዕኮ - የማያሻማው ዓለም አቀፋዊ ትእዛዝ፦", "ከትንሣኤው በኋላ ለደቀ መዛሙርቱ የሰጠው የመጨረሻና ግልጽ ትእዛዝ ምንም ዓይነት ጥርጣሬ በማይፈጥር መልኩ ዓለም አቀፋዊ ነበር፦"),

  q("እንግዲህ ሂዱና አሕዛብን ሁሉ በአብ በወልድና በመንፈስ ቅዱስ ስም እያጠመቃችኋቸው ÷ ያዘዝኋችሁንም ሁሉ እንዲጠብቁ እያስተማራችኋቸው ደቀ መዛሙርት አድርጓቸው።", "ማቴዎስ 28 ÷19"),

  q("ወደ ዓለም ሁሉ ሂዱ ወንጌልንም ለፍጥረት ሁሉ ስበኩ።", "ማርቆስ 16 ÷15"),

  q("በኢየሩሳሌምም ጀምሮ በአሕዛብ ሁሉ ንስሐና የኃጢአት ስርየት በስሙ ይሰበካል ተብሎ እንዲሁ ተጽፎአል።", "ሉቃስ 24 ÷47"),

  p("ይህ ከትንሣኤ በኋላ የተሰጠ ትእዛዝ ፣ የመጀመሪያውን (ለእስራኤል ብቻ የነበረውን) መመሪያ የሚሽርና የተልዕኮውን ሙሉ ስፋት የሚገልጥ ነው።"),

  b("የሐዋርያት ሥራና የቤተክርስቲያን ታሪክ፦", "ሐዋርያት በመንፈስ ቅዱስ መሪነት ይህንን ዓለም አቀፋዊ ተልዕኮ ተረድተው ተግባራዊ አድርገዋል። መንፈስ ቅዱስ በወረደ ጊዜ ከተለያዩ አሕዛብ የተሰበሰቡ ሰዎች በየቋንቋቸው ሲሰሙ (የሐዋርያት ሥራ 2) ፣ የጴጥሮስ ራእይና ወደ ቆርኔሌዎስ (አሕዛብ) መሄዱ (የሐዋርያት ሥራ 10) ፣ የኢትዮጵያዊው ጃንደረባ መጠመቅ (የሐዋርያት ሥራ 8) ፣ የጳውሎስ በዋናነት ለአሕዛብ ሐዋርያ ሆኖ መመረጡና አገልግሎቱ (ገላትያ 2 ÷7-8 ፤ ሮሜ 1 ÷16 ፤ ሮሜ 11 ÷13) ፣ ወንጌል ከኢየሩሳሌም ተነስቶ እስከ ዓለም ዳርቻ መዳረሱ ፣ ሁሉም የጌታችን ተልዕኮ ዓለም አቀፋዊ መሆኑን በተግባር ያረጋገጡ ታሪካዊ እውነታዎች ናቸው።"),

  h("ሐ. የቁርኣን ጥቅሶች፦"),

  p("ቁርኣን ዒሳ (ኢየሱስ) ለእስራኤል ልጆች እንደተላከ የሚናገሩትን ጥቅሶች (ሱራ 3 ÷49 ፤ 61 ÷6) ስንመለከት ፣ እነዚህ ጥቅሶች የጌታችንን የመጀመሪያ ተልዕኮ አውድ የሚገልጹ እንጂ ፣ የመጨረሻና አጠቃላይ ተልዕኮውን የሚገድቡ ወይም የሚክዱ ተደርገው መወሰድ የለባቸውም። መጽሐፍ ቅዱስ እንደሚመሰክረው ፣ ጌታችን በመጀመሪያ ወደ እስራኤል መጣ ፤ ነገር ግን ይህ ለዓለም ሁሉ የሚሆነውን ታላቅ የማዳን ሥራ ለመጀመር ነበር። ቁርኣን ይህንን ቀጣይና ዓለም አቀፋዊ የሆነውን የተልዕኮውን ክፍል በግልጽ አለመጥቀሱ ፣ የክርስትናን መጽሐፍ ቅዱሳዊ ምስክርነት ውድቅ አያደርገውም። በተጨማሪም ፣ ቁርኣን ራሱ ዒሳንና እናቱን **ለዓለማት ተዓምር** (āyatan lil-ʿālamīn) አድርገናል ማለቱ (ሱራ 21 (አል-አንቢያእ) ÷ 91) ፣ የእርሱ ማንነትና ሥራ ፋይዳ ከእስራኤል ወሰን እጅግ ያለፈ ዓለም አቀፋዊ አንድምታ ሊኖረው እንደሚችል ጠቋሚ ነው። **ለዓለማት** የሚለው አገላለጽ እስራኤልን ብቻ ያመለክታል ለማለት አያስችልም።"),

  p("**ማጠቃለያ፦** ስለዚህ ፣ ጌታችን ኢየሱስ ክርስቶስ ለእስራኤል ብቻ የተላከ ነው የሚለው መከራከሪያ ፣ የእግዚአብሔርን የማዳን ዕቅድ ሙሉ ስዕልና የመጽሐፍ ቅዱስን አጠቃላይ ምስክርነት ያላገናዘበ ነው። የማዳን ሥራው በእስራኤል ቢጀመርም ፣ ዓላማውና ግቡ ግን ከመጀመሪያውኑ ዓለም አቀፋዊ ነበር። የብሉይ ኪዳን ትንቢቶች ፣ የራሱ የክርስቶስ ቃሎችና ሥራዎች ፣ ከትንሣኤ በኋላ የሰጠው ታላቅ ተልዕኮ ፣ እንዲሁም የሐዋርያት አገልግሎትና የቤተክርስቲያን ታሪክ በማያሻማ ሁኔታ እንደሚያረጋግጡት ፣ የጌታችን የኢየሱስ ክርስቶስ ተልዕኮና የድኅነት ስጦታው ለእስራኤል ብቻ ሳይሆን ለመላው የሰው ዘር - ለአይሁድም ለአሕዛብም - ነው። እርሱ **የዓለም ብርሃን** (ዮሐንስ 8 ÷12) እና **የዓለም መድኃኒት** (ዮሐንስ 4 ÷42 ፤ 1ኛ ዮሐንስ 4 ÷14) ነው።"),
];

/* Splits on ** so that every odd piece is emphasised */
function Rich({ text, style }) {
  return (
    <Text style={style}>
      {text.split('**').map((part, i) => (
        <Text key={i} style={i % 2 ? s.strong : undefined}>
          {part}
        </Text>
      ))}
    </Text>
  );
}

function Block({ block }) {
  switch (block.type) {
    case 'p':
      return <Rich text={block.text} style={s.body} />;

    case 'h':
      return <Text style={s.heading}>{block.text}</Text>;

    case 'n':
      return (
        <Text style={s.body}>
          <Text style={s.lead}>{block.title} </Text>
          <Rich text={block.text} />
        </Text>
      );

    case 'b':
      return (
        <View style={s.bulletRow}>
          <MaterialCommunityIcons name="rhombus-outline" size={16} color={C.gold} style={s.bulletIcon} />
          <Text style={s.bulletBody}>
            {block.title ? <Text style={s.lead}>{block.title} </Text> : null}
            <Rich text={block.text} />
          </Text>
        </View>
      );

    case 'q':
    default:
      return (
        <View style={s.quote}>
          <Rich text={block.text} style={s.quoteText} />
          {block.source ? <Text style={s.source}>({block.source})</Text> : null}
        </View>
      );
  }
}

export default function IslamAnswer22Screen({ navigation }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={s.container}>
      <StatusBar barStyle="dark-content" backgroundColor={C.hero} />

      <View style={[s.header, { paddingTop: insets.top + 8 }]}>
        <Pressable
          onPress={() => navigation.goBack()}
          hitSlop={10}
          style={s.back}
          accessibilityRole="button"
          accessibilityLabel="ተመለስ"
        >
          <MaterialCommunityIcons name="arrow-left" size={22} color={C.ink} />
        </Pressable>
        <Text style={s.headerTitle}>ኦርቶዶክሳዊ መልሶች</Text>
        <View style={s.back} />
      </View>

      <ScrollView contentContainerStyle={[s.content, { paddingBottom: insets.bottom + 40 }]}>
        <View style={s.questionBox}>
          <Text style={s.label}>ጥያቄ</Text>
          <Text style={s.question}>{QUESTION}</Text>
        </View>

        <Text style={s.answerLabel}>ምላሽ</Text>

        {CONTENT.map((block, i) => (
          <Block key={i} block={block} />
        ))}
      </ScrollView>
    </View>
  );
}

const s = themedCreate({
  container: { flex: 1, backgroundColor: C.parchment },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingBottom: 10,
    backgroundColor: C.hero,
    borderBottomWidth: 1,
    borderBottomColor: C.hairline,
  },
  back: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 17, fontWeight: '700', color: C.ink },
  content: { paddingHorizontal: 20, paddingTop: 20 },
  questionBox: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.hairline,
    borderRadius: 16,
    padding: 18,
  },
  label: { fontSize: 13, fontWeight: '700', color: C.burgundy, marginBottom: 6 },
  question: { fontSize: 18, lineHeight: 31, fontWeight: '700', color: C.ink },
  answerLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: C.burgundy,
    marginTop: 26,
    marginBottom: 12,
  },
  body: { fontSize: 16.5, lineHeight: 31, color: C.ink, marginBottom: 18 },
  strong: { fontWeight: '700', color: C.burgundy },
  heading: {
    fontSize: 16.5,
    lineHeight: 31,
    fontWeight: '700',
    color: C.burgundy,
    marginTop: 6,
    marginBottom: 12,
  },
  lead: { fontWeight: '700', color: C.burgundy },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  bulletIcon: { marginTop: 7, marginRight: 8 },
  bulletBody: { flex: 1, fontSize: 16.5, lineHeight: 31, color: C.ink },
  quote: {
    backgroundColor: C.burgundySoft,
    borderLeftWidth: 3,
    borderLeftColor: C.gold,
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 18,
  },
  quoteText: { fontSize: 16, lineHeight: 30, color: C.ink },
  source: { marginTop: 8, textAlign: 'right', fontSize: 13.5, color: C.muted },
});