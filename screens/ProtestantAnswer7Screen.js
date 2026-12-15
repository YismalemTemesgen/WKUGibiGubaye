import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = "ማርያም ከክርስቶስ ተጨማሪ ሌሎች ልጆች የሏትም? ፣ 'ዘላለማዊ ድንግል ናት' የምትሉት በምን መሠረት ነው?";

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
  p('ቅድስት ኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን እመቤታችን ቅድስት ድንግል ማርያም ፣ ጌታችን ኢየሱስ ክርስቶስን በመንፈስ ቅዱስ ኃይል በድንግልና እንደ ፀነሰችው ፣ በድንግልና እንደ ወለደችው እና ከወለደችው በኋላም ድንግል ሆና እንደኖረች ታምናለች ፣ ታስተምራለች ፣ በዚህም ጸንታለች። ከጌታችን ከኢየሱስ ክርስቶስ በቀር ሌላ ልጅ ፈጽሞ የላትም። የዘላለማዊ ድንግልናዋ ትምህርት መጽሐፍ ቅዱሳዊ መሠረት ያለው ፣ በቅዱሳን አባቶች የተጠበቀና የቤተ ክርስቲያንም የማይናወጥ ትውፊት ነው።'),
  p('ማብራሪያ አንዳንድ ወገኖች ፣ በመጽሐፍ ቅዱስ ውስጥ ስለ ኢየሱስ **ወንድሞችና እህቶች** የሚናገሩ ክፍሎችን (ማቴዎስ 12 ፥46 ፣ ማርቆስ 6 ፥3 ፣ ዮሐንስ 7 ፥5 ፣ የሐዋርያት ሥራ 1 ፥14 ፣ 1ኛ ቆሮንቶስ 9 ፥5) በመጥቀስ ፣ እመቤታችን ከጌታችን በተጨማሪ ሌሎች ልጆች እንደወለደች በመገመት የዘላለማዊ ድንግልናዋን ትምህርት ይቃወማሉ። ነገር ግን እነዚህን ክፍሎች በትክክል መጽሐፍ ቅዱሳዊ አውድና በዚያን ዘመን የነበረውን ባሕል መሠረት አድርጎ መመርመር ያስፈልጋል።'),

  h('የመጽሐፍ ቅዱስን ትምህርት መመርመር፦'),

  n('1. የእመቤታችን ጥያቄ ለመልአኩ (ሉቃስ 1 ፥34)፦', 'ገብርኤል ሊወለድ ስላለው ልጅ የነገራት ጊዜ ፣ እመቤታችን'),
  q('ወንድ አላውቅምና ይህ እንዴት ይሆናል?'),
  p('(ወንድ አላውቅምና ይህ እንዴት ይሆናል?) ብላ ጠየቀች። እመቤታችን የእናቷ የቅድስት ሐና የስለት ልጅ ሆና ለእግዚአብሔር የተሰጠች ናት ፤ በሦስት ዓመቷ ወደ ቤተ መቅደስ ገብታ ዐሥራ ሁለት ዓመት በዚያ በንጽሕና ኖራለች። ከዚያም ካህናቱ በእግዚአብሔር ምልክት (ከበትሩ ነጭ ርግብ ወጥታ በራሱ ላይ በማረፍ) የመረጡት ጻድቁ አረጋዊ ዮሴፍ የተሰጣት ሊያገባት ሳይሆን ሊጠብቃት ነው (ስንክሳር ታኅሣሥ 3)። ወንጌል **እጮኛ** ብሎ የሚጠራውም በሰዎች ፊት የሚታየውን ይህን የጠባቂነት ሥርዓት ነው። ስለዚህ እመቤታችን'),
  q('ወንድ አላውቅምና'),
  p('ማለቷ ለትዳር የምትዘጋጅ ሴት ጥያቄ ሳይሆን ፣ በሥጋዋም በነፍሷም ድንግል ሆና ለእግዚአብሔር ብቻ የተሰጠች መሆኗን የሚገልጽ ቃል ነው። ይህም ድንግልናዋ በመልአኩ ብሥራት እንደማይለወጥ አምና የጠየቀችው ጥያቄ ነው።'),

  n('2. ዮሴፍ እስከ የወለደችበት ጊዜ (ማቴዎስ 1 ፥25)፦', ''),
  q('የበኵር ልጇንም እስከትወልድ ድረስ አላወቃትም ፤ ስሙንም ኢየሱስ አለው።'),
  p('የሚለው ክፍል ፣ ዮሴፍ ጌታ እስኪወለድ ድረስ ከእመቤታችን ጋር የትዳር ግንኙነት እንዳልፈጸመ ይናገራል። ነገር ግን እስከ... ድረስ የሚለው ቃል (በግሪክኛ ἕως οὗ - heōs hou) ከዚያ በኋላ ሁኔታው እንደተለወጠ አያመለክትም። መጽሐፍ ቅዱሳዊ አጠቃቀሙ የተወሰነ ጊዜ ድረስ አንድ ነገር እንደማይሆን ለመግለጽ እንጂ ፣ ከዚያ ጊዜ በኋላ የግድ እንደሚሆን ለማረጋገጥ አይደለም። ለምሳሌ፦'),
  q('...ውኆቹም ከምድር እስኪደርቁ ድረስ ቁራውን ሰደደ።', 'ዘፍጥረት 8 ፥7'),
  p('ቁራው ውኃው እስኪደርቅ ድረስ አልተመለሰም ፤ ውኃው ከደረቀ በኋላ ግን ተመልሷል ማለት አይደለም።'),
  q('...ጠላቶችህን ለእግርህ መቀመጫ እስካደርግልህ ድረስ በቀኜ ተቀመጥ።', 'መዝሙር 110 ፥1'),
  p('ክርስቶስ ጠላቶቹን ድል ካደረገ በኋላ በአብ ቀኝ መቀመጡን ያቆማል ማለት አይደለም። ስለዚህ ማቴዎስ 1 ፥25 ጌታ እስኪወለድ ድረስ ያለውን ሁኔታ ብቻ የሚገልጽ እንጂ ፣ ከዚያ በኋላ የዮሴፍና እመቤታችን የትዳር ሕይወት ጀመሩ ማለት አይደለም።'),

  n('3. ኢየሱስ እመቤታችንን ለዮሐንስ አደራ መስጠቱ (ዮሐንስ 19 ፥26-27)፦', 'ጌታችን በመስቀል ላይ ታላቅ ሥቃይ ላይ ሆኖ እንኳ ስለ እናቱ ተጨንቋል። በአጠገቡ የነበረችውን እናቱንና የሚወደውን ደቀ መዝሙሩን ቅዱስ ዮሐንስን አይቶ፦'),
  q('እናቱን፦ አንቺ ሴት ፥ እነሆ ልጅሽ አለው። ከዚህም በኋላ ደቀ መዝሙሩን፦ እነሆ እናትህ አለው።'),
  p('ብሎ አንደኛውን ለሌላኛው አደራ ሰጠ። እንደ አይሁድ ባሕል ፣ የአንድ እናት እንክብካቤ ኃላፊነት የሚወድቀው በታላቅ ልጇ ወይም በወንድ ልጆቿ ላይ ነው። እመቤታችን ሌሎች ባዮሎጂያዊ ልጆች በተለይም ወንዶች ልጆች ቢኖራት ኖሮ ፣ ጌታችን የመንከባከብ ኃላፊነቷን ለደቀ መዝሙር የሰጠበት ምንም ምክንያት አይኖርም። ይህ ድርጊት እመቤታችን ከጌታችን በቀር ሌላ ልጅ እንደሌላት ከሚያረጋግጡ ጠንካራ ማስረጃዎች አንዱ ነው።'),

  n('4. ወንድሞችና እህቶች የሚለው ቃል አጠቃቀም፦', 'በመጽሐፍ ቅዱስ ውስጥ **ወንድም** (በግሪክኛ ἀδελφός - adelphos) እና **እህት** (ἀδελφή - adelphē) የሚሉት ቃላት ባዮሎጂያዊ ወንድምና እህትን ብቻ ለማመልከት አይውሉም። ይልቁንም ለቅርብ ዘመዶች (የአጎት ልጆች ፣ ወንድማማቾች በወገን) ፣ በአንድ ማኅበረሰብ ውስጥ ላሉ ሰዎች ፣ ወይም በመንፈሳዊ ወንድማማችነት ለተሳሰሩ ሰዎችም ይውላል። ለምሳሌ፦'),
  b('', 'አብርሃም ለአጎቱ ልጅ ለሎጥ **ወንድሜ** ብሎታል (ዘፍጥረት 13 ፥8)።'),
  b('', 'ያዕቆብም ለአጎቱ ለላባ **ወንድሜ** ተብሎ ተጠርቷል (ዘፍጥረት 29 ፥15)።'),
  b('', 'በሐዋርያት ሥራ 1 ፥15 ላይ ቅዱስ ጴጥሮስ ወደ 120 የሚሆኑ አማኞችን ሲጠራ **ወንድሞች** ብሏቸዋል።'),
  p('ከዚህም በላይ ፣ ማቴዎስ 13 ፥55 እና ማርቆስ 6 ፥3 ላይ የተጠቀሱት የኢየሱስ **ወንድሞች** ያዕቆብ ፣ ዮሳ ፣ ስምዖን እና ይሁዳ ናቸው። ሆኖም ፣ ሌላ የመጽሐፍ ቅዱስ ክፍል (ማቴዎስ 27 ፥56 ፣ ማርቆስ 15 ፥40) በመስቀል ሥር ከነበሩት ሴቶች መካከል **የያዕቆብና የዮሳ እናት ማርያም** በማለት ይለያታል። ይህች ማርያም ከጌታ እናት ከድንግል ማርያም የተለየች ናት (የቀለዮጳ ሚስት እንደሆነች ይታመናል)። ይህ የሚያሳየው በወንጌል የተጠቀሱት ያዕቆብና ዮሳ የድንግል ማርያም ልጆች ሳይሆኑ የሌላ ማርያም ልጆች ፣ የኢየሱስ የአጎት ልጆች ሊሆኑ እንደሚችሉ ነው። ይህ የሚያጠናክረው **ወንድሞች** የሚለው ቃል የአጎት ልጆችን ለማመልከት እንደዋለ ነው።'),
  b('', 'በገላትያ 1 ፥19 ላይ ቅዱስ ጳውሎስ **የጌታ ወንድም ያዕቆብን** እንዳየ ይናገራል። ይህ ያዕቆብ የሐዋርያት ሥራ ምዕራፍ 15 ላይ በኢየሩሳሌም ጉባኤ የላቀ ቦታ የነበረው ያዕቆብ ሲሆን ፣ እርሱም የሐዋርያው የአልፋዮስ ልጅ ያዕቆብ (ትንሹ ያዕቆብ) እንደሆነ ቤተ ክርስቲያን ታምናለች።'),

  h('የቅዱሳን አባቶች ትምህርትና የማይቋረጥ ትውፊት፦'),
  p('የቤተ ክርስቲያን አባቶች ከሐዋርያት ዘመን ጀምሮ ፣ ይህንን ትምህርት በጽኑ ጠብቀዋል። እንደ ቅዱስ አትናቴዎስ ፣ ቅዱስ ባስልዮስ ታላቁ ፣ ቅዱስ ጎርጎርዮስ ዘኑሲስ ፣ ቅዱስ ኤጲፋንዮስ ፣ ቅዱስ ቄርሎስ ዘእስክንድርያ ፣ ቅዱስ ዮሐንስ አፈወርቅ ያሉ ታላላቅ አበው (እንዲሁም የምዕራብ ጸሐፊዎቹ ሄሮኒሞስና አውግስጢኖስ) እመቤታችን ዘላለማዊ ድንግል እንደሆነች በአንድ ድምፅ መስክረዋል። የጌታ ወንድሞችና እህቶች የሚለው አገላለጽ የዮሴፍን ልጆች ከቀድሞ ጋብቻው ወይም የአጎት ልጆችን ለማመልከት እንደዋለ በስፋት አስረድተዋል። ለምሳሌ ፣ ሄሮኒሞስ (ጀሮም) ይህንን ትምህርት የተቃወመውን ሄልቪድዮስን በጽኑ ተከራክሯል። የቤተ ክርስቲያን ቅዱስ ትውፊት ፣ ከሐዋርያት ዘመን ጀምሮ እስከ ዛሬ ድረስ ፣ በእመቤታችን ዘላለማዊ ድንግልና ያምናል። በቤተ ክርስቲያን ሥርዓተ አምልኮ ፣ በመዝሙራት ፣ በስብከቶችና በሥዕላት ሁሉ እመቤታችንን **ዘላለማዊ ድንግል** በማለት እናከብራታለን። ይህ ትውፊት በመንፈስ ቅዱስ የሚጠበቅ የሐዋርያት እምነት ቀጥታ ስርጭት ነው።'),

  h('የነገረ መለኮት ጠቀሜታው፦'),
  p('የእመቤታችን ዘላለማዊ ድንግልና ትምህርት የነገረ መለኮት ጠቀሜታ አለው። እርሷ የእግዚአብሔርን ልጅ ያለ ወንድ ዘር በድንግልና የፀነሰችበትና የወለደችበት ማኅፀን ፣ ከዚህ ድንቅና ልዩ ክስተት በኋላም ንጹሕና የተቀደሰ ሆኖ መቀጠሉ ተገቢነት አለው። ይህ የክርስቶስ ልደት ከተለመደው ሰብዓዊ ልደት የተለየና የእርሱን መለኮታዊ ማንነት የሚያሳይ ምልክት ነው። የእመቤታችን ዘላለማዊ ድንግልና ደግሞ ለእግዚአብሔር ያላትን ፍጹም መሰጠትና ቅድስና የሚያሳይ ነው። በመጽሐፍ ቅዱስ ውስጥ ስለ ኢየሱስ ወንድሞችና እህቶች የሚናገሩት ክፍሎች እመቤታችን ሌሎች ባዮሎጂያዊ ልጆች እንደነበሯት አያረጋግጡም። ይልቁንም ፣ የመጽሐፍ ቅዱስ የቃላት አጠቃቀም ፣ በዚያን ዘመን የነበሩ ልማዶች ፣ ኢየሱስ በመስቀል ላይ እናቱን ለቅዱስ ዮሐንስ አደራ መስጠቱ ፣ እንዲሁም የቅዱሳን አባቶች የማያቋርጥ ትምህርትና የቤተ ክርስቲያን የሁለት ሺሕ ዘመን ትውፊት እመቤታችን ቅድስት ድንግል ማርያም ዘላለማዊ ድንግል መሆኗን ያረጋግጣሉ። የፕሮቴስታንት ወገኖች በ**ወንድሞች** የሚለው ቃል ላይ ብቻ ተመርኩዘው የሚያነሱት ተቃውሞ ፣ ሰፋ ያለውን የመጽሐፍ ቅዱስን አውድ ፣ ታሪካዊና ባሕላዊ ዳራ እንዲሁም የጥንቷን ቤተ ክርስቲያን የማይናወጥ እምነት ከግምት ያላስገባ ነው። የእኛ እምነት የሐዋርያዊና ጥንታዊ እምነት ነው።'),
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

    default:
      return (
        <View style={s.quote}>
          <Rich text={block.text} style={s.quoteText} />
          {block.source ? <Text style={s.source}>({block.source})</Text> : null}
        </View>
      );
  }
}

export default function ProtestantAnswer7Screen({ navigation }) {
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
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 18 },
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