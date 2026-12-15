import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'ኢየሱስ ክርስቶስ ተሰቅሏል ወይንስ አልተሰቀለም?';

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
  p("ለዚህ ጥያቄ የማያወላውል ፣ በማስረጃ የተደገፈና ግልጽ መልስ፦ **አዎን!** ጌታችንና መድኃኒታችን ኢየሱስ ክርስቶስ በጴንጤናዊው ጲላጦስ ዘመን ፣ በአይሁድ መሪዎች ግፊትና በሮማውያን ወታደሮች እጅ በመስቀል ላይ ተሰቅሎ ሞቷል። ይህ ክስተት ታሪካዊ ሀቅ እንጂ የፈጠራ ወሬ ወይም የተሳሳተ ግንዛቤ አይደለም። ይህንን የምንለው በምክንያት ነው ፤ በማስረጃ እንጂ በጭፍን እምነት አይደለም። እስልምና የሚያቀርበውን የክህደት መከራከሪያም ነጥብ በነጥብ እንመልከት። ክርስቶስ መሰቀሉን የሚያረጋግጡ የማያሻሙ ማስረጃዎች፦"),

  h("1. የአይን እማኞች ምስክርነት (ወንጌላት)፦"),

  p("አራቱም ወንጌላት (ማቴዎስ ፣ ማርቆስ ፣ ሉቃስ ፣ ዮሐንስ) የክርስቶስን መከራ ፣ የፍርድ ሂደት ፣ የስቅለት ቦታ (ቀራንዮ/ጎልጎታ) ፣ በመስቀል ላይ የተናገራቸውን ቃላት ፣ የሞቱን ሁኔታ እና የቀብሩን ዝርዝር ሁኔታ በአንድ ድምጽ ይመሰክራሉ። እነዚህን የጻፉት ሐዋርያትና የሐዋርያት ደቀ መዛሙርት የሆኑ ፣ ክስተቱን በቅርብ የተከታተሉ ወይም ከአይን እማኞች በቀጥታ መረጃ ያገኙ ሰዎች ናቸው። ይህ ዓይነቱ በርካታ ፣ ገለልተኛ ሆኖም ተስማሚ ምስክርነት በጥንታዊ ታሪክ መዝገብ ውስጥ እጅግ ከፍተኛ ተአማኒነት አለው። (ማቴዎስ 27 ፣ ማርቆስ 15 ፣ ሉቃስ 23 ፣ ዮሐንስ 19)"),

  h("2. የቀደምት ቤተክርስቲያን ስብከትና ጽሑፎች፦"),

  b("የሐዋርያት ሥራ፦", "ሐዋርያት ከትንሣኤው በኋላ ወዲያውኑ የሰበኩት ዋና መልእክት “እናንተ የሰቀላችሁትን ኢየሱስ እግዚአብሔር ጌታም ክርስቶስም አደረገው” (ሐዋ. 2:36) የሚል ነበር። ሞቱና ትንሣኤው የስብከታቸው ማዕከል ነበር።"),

  b("የቅዱስ ጳውሎስ መልእክታት፦", "ሐዋርያው ቅዱስ ጳውሎስ ከክርስቶስ ስቅለት ጥቂት ዓመታት በኋላ በጻፋቸው መልእክታቱ የስቅለቱን እውነታና ሥነ-መለኮታዊ ጠቀሜታ ደጋግሞ አጽንዖት ሰጥቷል። “እኛ ግን የተሰቀለውን ክርስቶስን እንሰብካለን” (1ቆሮ. 1:23) ፤ “በመካከላችሁ ሳለሁ ከኢየሱስ ክርስቶስ በቀር እርሱም እንደተሰቀለ ሌላ ነገር እንዳላውቅ ቆርጬ ነበርና” (1ቆሮ. 2:2) ፤ “መጽሐፍ እንደሚል ክርስቶስ ስለ ኃጢአታችን ሞተ ÷ ተቀበረም ÷ በሦስተኛውም ቀን ተነሣ” (1ቆሮ. 15:3-4)። ይህ የመጨረሻው ጥቅስ በቀደምት ክርስቲያኖች ዘንድ እንደ ዋና የእምነት ቀመር ይነገር የነበረ ፣ ጳውሎስ ራሱ ከእርሱ በፊት ከነበሩ ሐዋርያት የተቀበለው ጥንታዊ ምስክርነት ነው።"),

  b("የቤተክርስቲያን አባቶች፦", "ከሐዋርያት ቀጥለው የመጡ እንደ ቅዱስ ኢግናጥዮስ ዘአንጾኪያ (በ110 ዓ.ም. አካባቢ “በእውነት በጲላጦስ ዘመን ተሰቀለ” ብሎ የጻፈ) ፣ ፖሊካርፕ ፣ ጀስቲን ማርተር እና ሌሎችም ሁሉ የክርስቶስን ስቅለት እንደ ታሪካዊ ሀቅና የእምነት መሠረት ጽፈዋል።"),

  h("3. ከክርስትና ውጪ ያሉ የታሪክ ማስረጃዎች፦"),

  b("ኮርኔሊዎስ ታሲተስ፦", "ታላቁ የሮማ ታሪክ ጸሐፊ በ116 ዓ.ም. ገደማ በጻፈው “Annals” መጽሐፉ ላይ ፣ በንጉሥ ኔሮ ዘመን በሮም ስለተከሰተው የእሳት ቃጠሎ ሲተርክ ፣ ቃጠሎውን አስነስተዋል ተብለው የተወነጀሉትን “ክርስቲያኖች” ይጠቅሳል። ስለነዚህ ክርስቲያኖች ምንጭ ሲናገር “ስማቸውን ያገኙበት ክርስቶስ በጢባርዮስ ዘመነ መንግሥት በገዥያችን በጴንጤናዊው ጲላጦስ እጅ ከፍተኛ ቅጣት (ተገድሏል) ተቀብሏል” በማለት ይመሰክራል። ይህ ከክርስትና ውጪ ያለ ፣ ለክርስትና ወገንተኝነት የሌለው የታሪክ ምሁር ምስክርነት እጅግ ጠንካራ ማስረጃ ነው።"),

  b("ጆሴፈስ፦", "የአይሁድ ታሪክ ጸሐፊ በ1ኛው መቶ ክፍለ ዘመን መጨረሻ አካባቢ በጻፈው “Antiquities of the Jews” መጽሐፉ ላይ ስለ ኢየሱስ ፣ ስለ ጥበቡ ፣ ስለ ተከታዮቹ እና በጲላጦስ ትዕዛዝ “በመስቀል ላይ ስለመቀጣቱ” ይጠቅሳል።"),

  b("ማራ ባር-ሴራፒዮን፦", "ከ73 ዓ.ም. በኋላ ብዙም ሳይቆይ ለልጁ ከሶርያ እስር ቤት የጻፈ ሶርያዊ ፈላስፋ ፣ አይሁድ “ጥበበኛ ንጉሣቸውን” በመግደላቸው ስለደረሰባቸው ጥፋት ሲጠቅስ ፣ ከሶቅራዋስና ከፓይታጎረስ ግድያ ጋር በማነጻጸር ይጠቅሰዋል። ብዙ ምሁራን ይህ “ጥበበኛ ንጉሥ” ኢየሱስ ክርስቶስን እንደሚያመለክት ይስማማሉ።"),

  h("4. አርኪኦሎጂና ታሪካዊ አውድ፦"),

  p("ስቅለት በሮማውያን ዘንድ በተለይ ለአመጸኞችና ለባሪያዎች ይጠቀሙበት የነበረ የታወቀ የቅጣት ዓይነት ነበር። የአርኪኦሎጂ ግኝቶች (ለምሳሌ በ1968 በኢየሩሳሌም የተገኘው የስቅለት ሰለባ የነበረው የየሆሃናን አጽም ፣ ተረከዙ ላይ ትልቅ የብረት ሚስማር የተመታበት) የመስቀል ላይ ስቅለት መኖሩን ያረጋግጣሉ። ወንጌላት የሚገልጹት የስቅለት ሂደት ከዚህ ታሪካዊ አውድ ጋር ሙሉ በሙሉ ይስማማል።"),

  h("5. ሥነ-መለኮታዊ አስፈላጊነት (በተዋሕዶ አስተምህሮ)፦"),

  b("", "የክርስቶስ ስቅለት የክርስትና እምነት እምብርት ነው። እርሱ በመስቀል ላይ የከፈለው መሥዋዕትነት የሰው ልጆችን ኃጢአት ለማስተሰረይና ከእግዚአብሔር ጋር ለማስታረቅ (ቤዛነት) አስፈላጊ ነበር። ያለ ደም ይቅርታ የለም (ዕብ. 9:22)።"),

  b("", "ስቅለቱ ከትንሣኤው ጋር የተያያዘ ነው። ክርስቶስ በመስቀል ላይ በእውነት ካልሞተና ካልተቀበረ ፣ ትንሣኤው ትርጉም ያጣል። ሞትን ድል አድርጎ የተነሣው ፣ በመጀመሪያ ሞትን ስለቀመሰ ነው።"),

  b("", "የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተክርስቲያን ቅዳሴና የቅዱስ ቁርባን ምሥጢር በሙሉ የሚያተኩረው በክርስቶስ መሥዋዕታዊ ሞትና ትንሣኤ ላይ ነው። ስቅለቱ ከተካደ ፣ የቤተክርስቲያናችን አምልኮ መሠረቱ ይናዳል።"),

  h("የእስልምናን ክህደት፦"),

  p("ቁርአን በሱራ 4 ፥157 ላይ “...አልገደሉትም አልሰቀሉትምም ነገር ግን ለእነርሱ (የተሰቀለው ሰው በዒሳ) ተመሰለላቸው... በእርግጥም እነዚያ በእርሱ ነገር የተለያዩት ከእርሱ (መገደል) ነገር በመጠራጠር ውስጥ ናቸው ፡ ፡ ጥርጣሬን ከመከተል በስተቀር በእርሱ ነገር ምንም ዕውቀት የላቸውም ፡ ፡ በእርግጥም አልገደሉትም ፡ ፡” ይላል። ይህንን አቋም ስንመረምረው፦"),

  h("1. “ተመሰለላቸው” (ሹቢሀ ለሁም - Shubbiha Lahum) ለሚለው፦"),

  p("ይህ ሐረግ የተለያዩ ትርጓሜዎች ተሰጥተውታል ፤ ዋናዎቹም፦ (ሀ) ኢየሱስ ሳይሆን በእርሱ ቦታ ሌላ ሰው (ለምሳሌ ይሁዳ) ተሰቀለ የሚል (የምትክ ጽንሰ-ሐሳብ - Substitution Theory) ወይም (ለ) ሊሰቅሉት ሲሉ አላህ ወደ ሰማይ አነሳውና የተሰቀለ መሰላቸው የሚል።"),

  b("ችግሩ ምንድን ነው?", "ለእነዚህ ትርጓሜዎች ከቁርአን ውጪ ምንም ዓይነት ታሪካዊ ማስረጃ የለም። ኢየሱስ ከተሰቀለበት ጊዜ ጀምሮ በነበሩት የመጀመሪያዎቹ 600 ዓመታት (ቁርአን ከመጻፉ በፊት) አንድም የታሪክ መዝገብ ፣ አንድም የቤተክርስቲያን አባት ፣ አንድም የአይሁድ ወይም የሮማ ምንጭ “ኢየሱስ አልተሰቀለም ፣ የተሰቀለው ሌላ ሰው ነው” ወይም “ሊሰቀል ሲል ከሰማይ ተነጠቀ” ብሎ አልጻፈም። ሁሉም ምንጮች (የሚወዱትም የሚጠሉትም) እንደተገደለ/እንደተሰቀለ ነው የሚመሰክሩት። እንዲህ ያለ ትልቅ ክስተት ተለውጦ ቢሆን ኖሮ ፣ በተለይ የክርስትና ጠላቶች የነበሩ አይሁድና ሮማውያን ይህንን እንደ ትልቅ መማሪያ ይጠቀሙበት ነበር ፤ ነገር ግን አላደረጉትም።"),

  b("", "ይህ “ተመሰለላቸው” የሚለው ክስተት እንዴት ሊሆን ቻለ? ማን ነው የተመሰለው? የኢየሱስ ደቀ መዛሙርት ፣ እናቱ ፣ ሌሎች ተከታዮቹ በሙሉ በመስቀል ሥር ቆመው ያዩትን ሰው መለየት አቃታቸው? ጲላጦስና የሮማ ወታደሮች የሰቀሉትን ሰው ማንነት አላወቁም? አይሁድ መሲሕ ነኝ ያለውን ጠላታቸውን ሲሰቅሉ የተሳሳተ ሰው ሰቀሉ? ይህ እጅግ የማይመስልና ከታሪክ ጋር የሚጣረስ ነው።"),

  h("2. የመለኮታዊ ማታለል ጥያቄ፦"),

  p("አላህ (እግዚአብሔር) ሰዎች ሁሉ (ደቀ መዛሙርቱ ፣ ጠላቶቹ ፣ ዓለም ሁሉ) ኢየሱስ እንደተሰቀለ እንዲያስቡ አድርጎ “ያታለላቸው” ከሆነ ፣ ይህ ከእግዚአብሔር ፍጹም እውነተኛነት ጋር እንዴት ይስማማል? ክርስትና የተመሠረተው በክርስቶስ ሞትና ትንሣኤ ላይ ነው። ይህ መሠረት ውሸት ወይም ማታለል ከሆነ ፣ ለምን እግዚአብሔር ይህ እንዲሆን ፈቀደ ወይም አደረገ?"),

  h("3. የማስረጃ ንጽጽር፦"),

  p("በአንድ በኩል ፣ የዓይን እማኞች ምስክርነት ፣ የቀደምት ሐዋርያት ስብከት ፣ የቤተክርስቲያን አባቶች ጽሑፍ ፣ የውጪ ታሪክ ጸሐፊዎች ማስረጃ አለን ፤ ሁሉም ኢየሱስ እንደተሰቀለ ይመሰክራሉ። በሌላ በኩል ፣ ከክስተቱ ከ600 ዓመታት በኋላ የተጻፈ አንድ መጽሐፍ (ቁርአን) “አልተሰቀለም ፣ የተሰቀለ መሰላቸው” ይላል። የቱ ማስረጃ የበለጠ ክብደት አለው? ታሪክ የሚጻፈውና የሚረጋገጠው በዘመኑ በነበሩ ወይም ለዘመኑ ቅርብ በሆኑ በርካታ ማስረጃዎች እንጂ ፣ ከብዙ መቶ ዓመታት በኋላ በመጣ አንድ ዘገባ አይደለም።"),

  p("**ማጠቃለያ፦** ኢየሱስ ክርስቶስ በእውነት ተሰቅሏል ፣ ሞቷል ፣ ተቀብሯል ፣ ደግሞም ሞትን አሸንፎ ተነስቷል። ይህንን መካድ ታሪክን መካድ ነው ፤ የክርስትናን እምነት መሠረት መንቀል ነው። ስቅለቱ የጥላቻ ውጤት ብቻ ሳይሆን ፣ የሰው ልጆችን ለማዳን የተከፈለ መለኮታዊ የፍቅር መሥዋዕትነት ነው። ከዚህ ስቅለትና ሞት በኋላ የመጣው ትንሣኤ ደግሞ የክርስትና እምነት ድልና የተስፋችን ማረጋገጫ ነው። የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተክርስቲያን ይህንን ከሐዋርያት የተቀበለችውን ሕያው እውነት ለ2000 ዓመታት ስታስተምር ኖራለች ፤ ወደፊትም ታስተምራለች። ቁርአን የሚያቀርበው ክህደት ከታሪካዊና መጽሐፍ ቅዱሳዊ መረጃዎች አንጻር ሲመዘን ፈጽሞ ተቀባይነት የለውም።"),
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

export default function IslamAnswer26Screen({ navigation }) {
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