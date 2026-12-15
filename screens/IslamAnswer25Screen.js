import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'ኢየሱስ ክርስቶስ ሊመለክ ይገባዋል?';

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
  p("አዎን! በፍጹም አዎን! ጌታችንና መድኃኒታችን ኢየሱስ ክርስቶስ ሊመለክ ይገባዋል። እርሱ ሰው የሆነው አምላክ ፣ የአብ አንድያ ልጅ ፣ የሥላሴ ሁለተኛው አካል ነው። አምልኮና ስግደት ለእርሱ ይገባል። “ኢየሱስ ክርስቶስ ሊመለክ ይገባዋል ወይንስ አይገባውም?” ወደ መጽሐፍ ቅዱሳዊና ታሪካዊ ማስረጃዎቹ ከመግባታችን በፊት ፣ ይህ ጥያቄ መሠረታዊ መሆኑንና በክርስትና እና በእስልምና መካከል ያለውን ዋና የአመለካከት ልዩነት የሚነካ መሆኑን ማስገንዘብ ያስፈልጋል።"),

  p("ይህ ጥያቄ በቀላሉ የሚታይ ሳይሆን ፣ የማንነትን ፣ የመለኮትንና የአምልኮን ምንነት የሚመረምር እጅግ ጥልቅና ወሳኝ ጥያቄ ነው። በአንድ በኩል ፣ በነቢይነት ደረጃ ብቻ ልናከብረው የሚገባ ታላቅ ሰው ነው ወይስ በሌላ በኩል ፣ ከዚህ የላቀ ማንነት ያለውና አምልኮ የሚገባው አካል ነው? የሚለውን መሠረታዊ ልዩነት ያንግሣል። ከኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተክርስቲያን አንጻር ፣ ለዚህ ጥያቄ የምንሰጠው መልስ ግልጽና የማያሻማ ነው፦ አዎን ፣ ጌታችንና መድኃኒታችን ኢየሱስ ክርስቶስ አምልኮና ስግደት ይገባዋል። ይህን ስንል ግን ፣ እርሱን እንደ አንድ ተራ ነቢይ ወይም ቅዱስ ሰው ብቻ ከፍ አድርገን ስለምናየው አይደለም። የኛ እምነት እጅግ ከዚህ የጠለቀ ነው።"),

  p("እኛ ክርስቲያኖች ኢየሱስ ክርስቶስን የምናመልከው ፣ እርሱ የዘላለም አምላክ የባሕርይ ልጅ ፣ ዓለም ሳይፈጠር ከእግዚአብሔር አብ ጋር የነበረው መለኮታዊው “ቃል” እንደሆነና ፣ በጊዜው ፍጻሜ የሰውን ልጅ ለማዳን ሲል ከቅድስት ድንግል ማርያም ፍጹም ሰብዓዊ ተፈጥሮን ነስቶ ፣ ፍጹም አምላክ ፍጹም ሰው ሆኖ እንደተገለጠ (ሥጋዌ - የአምላክን ሰው መሆን) ስለምናምን ነው። ስለዚህ በኢየሱስ ክርስቶስ የምናየው ፣ ሰው የሆነውን እግዚአብሔርን ነው። የአምላክ መገለጥ ፣ የእግዚአብሔር የፍቅሩ ጥግ በክርስቶስ ተገልጧል ብለን እናምናለን።"),

  p("በእስልምና አስተምህሮ ክርስቲያኖች ኢየሱስን ሲያመልኩ ከአንዱ አምላክ ጋር ሌላን እንደሚያጋሩ ይታሰባል። ነገር ግን የእኛ እምነት ይህ አይደለም። እኛ የምናመልከው አንድ አምላክ ነው። ይህ አንድ አምላክ በራሱ ማንነት በሦስት አካላት (አብ ፣ ወልድ ፣ መንፈስ ቅዱስ - ቅድስት ሥላሴ) የተገለጠ መሆኑን እናምናለን። ስለዚህ ወልድ የሆነውን ኢየሱስ ክርስቶስን ስናመልክ ፣ ከአብ የተለየ ሌላ ሁለተኛ አምላክ እያመለክን ሳይሆን ፣ በወልድ በኩል ራሱን የገለጠልንን ያንኑ አንድ አምላክ እያመለክን ነው። አምልኮአችን የሚሄደው ለአንዱ መለኮታዊ ባሕርይ ነው። ይህ እምነታችንና አምልኮአችን ደግሞ እንዲሁ በአጋጣሚ የመጣ ወይም በሰዎች ፍላጎት የተፈጠረ ሳይሆን ፣ እግዚአብሔር ራሱ በመጽሐፍ ቅዱስ በገለጸው ቃል ላይ እና ከጥንት ጀምሮ በቤተክርስቲያን አባቶች በታማኝነት በተላለፈው አስተምህሮ ላይ የተመሠረተ ነው። እንግዲህ ይህንን በአእምሮህ ይዘህ ፣ ለምን ኢየሱስ ክርስቶስ አምልኮ እንደሚገባው የምናምንበትን መጽሐፍ ቅዱሳዊ ፣ ታሪካዊና ሥነ-መለኮታዊ ማስረጃዎችን አንድ በአንድ እንመልከት፦"),

  b("ከሐዲስ ኪዳን፦", ""),

  q("○ ዮሐንስ 1 ፥1, 14፦ “በመጀመሪያው ቃል ነበረ ÷ ቃልም በእግዚአብሔር ዘንድ ነበረ ÷ ቃልም እግዚአብሔር ነበረ። ... ቃልም ሥጋ ሆነ ፤ ጸጋንና እውነትንም ተመልቶ በእኛ አደረ ÷” ይህ ቃል የተባለው አካል እግዚአብሔር እንደሆነና ሥጋም እንደለበሰ (ሰው እንደሆነ) በግልጽ ያስረዳል። እግዚአብሔር ከሆነ ደግሞ አምልኮ ይገባዋል።\n○ ዮሐንስ 20 ፥28፦ ሐዋርያው ቶማስ ከትንሣኤ በኋላ ክርስቶስን ባየው ጊዜ “ጌታዬ አምላኬም!” ብሎ መስክሯል። ጌታችን ኢየሱስ ክርስቶስም ይህንን ምስክርነት ተቀብሎታል እንጂ **አምላክ አይደለሁም አታምልከኝ** አላለውም።\n○ ፊልጵስዩስ 2 ፥9-11፦ “በዚህ ምክንያት ደግሞ እግዚአብሔር ያለ ልክ ከፍ ከፍ አደረገው ÷ ከስምም ሁሉ በላይ ያለውን ስም ሰጠው ፤ ይኸውም በሰማይና በምድር ከምድርም በታች ያሉት ሁሉ በኢየሱስ ስም ይንበረከኩ ዘንድ ÷ መላስም ሁሉ ለእግዚአብሔር አብ ክብር ኢየሱስ ክርስቶስ ጌታ እንደ ሆነ ይመሰክር ዘንድ ነው።” ይህ ለእግዚአብሔር ብቻ የሚገባው ክብርና ስግደት ለኢየሱስ ክርስቶስ እንዲሰጥ ያዛል።\n○ ዕብራውያን 1 ፥6፦ “ደግሞም በኵርን ወደ ዓለም ሲያገባ፦ የእግዚአብሔር መላእክት ሁሉ ለእርሱ ይስገዱለት ይላል።” መላእክት ለእግዚአብሔር ብቻ የሚሰግዱ ፍጥረታት ናቸው ፤ ነገር ግን ለክርስቶስ እንዲሰግዱ ታዘዋል። ይህም አምላክነቱን ያረጋግጣል።\n○ ከዚህም በተጨማሪ ደቀ መዛሙርቱ (ማቴ 28 ፥17) ፣ ዓይነ ሥውሩ (ዮሐ 9 ፥38) እና ሌሎችም በወንጌል እንደተመዘገበው ለክርስቶስ ሰግደውለታል።"),

  b("ከብሉይ ኪዳን (ትንቢት)፦", ""),

  q("○ ኢሳይያስ 9 ፥6፦ “ሕፃን ተወልዶልናልና ÷ ወንድ ልጅም ተሰጥቶናልና ፤ አለቅነትም በጫንቃው ላይ ይሆናል ፤ ስሙም ድንቅ መካር ÷ ኃያል አምላክ ÷ የዘላለም አባት ÷ የሰላም አለቃ ተብሎ ይጠራል።” ይህ ትንቢት ስለ ክርስቶስ መወለድ ሲናገር “ኃያል አምላክ” የሚል ስያሜ ሰጥቶታል ፤ ይህም መለኮታዊ ባሕርዩን ያመለክታል።"),

  b("ከቤተክርስቲያን አባቶች፦", ""),

  b("ቅዱስ አትናቴዎስ ዘእስክንድርያ፦", "በአራተኛው መቶ ክፍለ ዘመን የአርዮስን ክህደት (ክርስቶስ ፍጡር ነው የሚለውን) በመቃወም የወልድን ከአብ ጋር ያለውን የአንድነት ባሕርይ በኒቅያ ጉባኤ (325 ዓ.ም.) እንዲጸና የተጋደለ አባት ነው። እርሱ “God became man so that man might become god” (ሰው አምላክን የመምሰል ክብር ያገኝ ዘንድ እግዚአብሔር ሰው ሆነ) በማለት የክርስቶስን አምላክነትና የሥጋዌውን ዓላማ አስተምሯል።"),

  b("ቅዱስ ቄርሎስ ዘእስክንድርያ፦", "በአምስተኛው መቶ ክፍለ ዘመን የንስጥሮስን ክህደት (በክርስቶስ ሁለት የተለያዩ አካላት/persons አሉ የሚለውን) በመቃወም የተዋሕዶን ምሥጢር በኤፌሶን ጉባኤ (431 ዓ.ም.) ያስተማረና ያጸና አባት ነው። ስለዚህ አምልኮ የሚቀርበው ለተዋሐደው አንድ የክርስቶስ አካል ፣ ለሥግው አምላክ ነው።"),

  p("**ከእስልምና አንጻር ላለው ጥያቄ፦** እስልምና አላህ ብላችሁ በሚጠራው አንድነት (ተውሒድ) ላይ የተመሠረተ እንደሆነና ዒሳን እንደ ታላቅ ነቢይ እንጂ እንደ አምላክ እንደማይቆጥረው እናውቃለን። ክርስቲያኖች በሥላሴ ስናምን ሦስት አማልክትን እናመልካለን ማለት አይደለም። የምናመልከው አንድ አምላክ ነው ፤ ይህ አንድ አምላክ ደግሞ በአካል ሦስትነት (አብ ፣ ወልድ ፣ መንፈስ ቅዱስ) ራሱን ገልጧል። ወልድ (ኢየሱስ ክርስቶስ) ሌላ አምላክ ሳይሆን ፣ የባሕርይ አምላክ ሆኖ ሳለ የሰውን ሥጋ የተዋሐደ ፣ ቃል ሥጋ የሆነ እርሱ ነው። ቁርኣን እንኳን ለዒሳ ልዩ የሆኑ ስሞችን ይሰጠዋል ፤ ለምሳሌ “ከአላህ የሆነ ቃል” (ከሊመቱላህ - Kalimatullah, ሱራ 3:45, 4:171) ፣ “ከእርሱ የሆነ መንፈስ” (ሩሑን ሚንሁ - Ruhun minhu, ሱራ 4:171) ፣ ከድንግል መወለዱንና በተአምራት መገለጡን ይመሰክራል። እነዚህ ስያሜዎችና ክስተቶች ፣ ምንም እንኳ ፍቺያቸው በእኛና በሙስሊሞች ዘንድ ቢለያይም ፣ ክርስትና “ሥግው ቃል” ብሎ የሚያስተምረውን የክርስቶስን ልዩ ማንነት የሚጠቁሙ ናቸው። ስለዚህ እኛ የምናመልከው ይህንን በኢየሱስ ክርስቶስ ራሱን የገለጠውን አንዱን እውነተኛ አምላክ ነው።"),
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

export default function IslamAnswer25Screen({ navigation }) {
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