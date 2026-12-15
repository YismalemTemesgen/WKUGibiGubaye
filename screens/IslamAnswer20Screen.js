import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'ሥላሴ ማለት ሦስት አማልክት ማምለክ አይደለም?';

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
  p("ሙስሊሞች ስለ ቅድስት ሥላሴ ያለውን ትምህርት እየሰሙ በእውነት ክርስቲያኖች በአንድ አምላክ ያምናሉ? የሚያምኑስ ከሆነ አብ ፣ ወልድ መንፈስ ቅዱስ ማለት ምንድር ነው? ብለው ይጠይቃሉ ፡፡ በተዛባ ግንዛቤም የተነሳ ክርስቲያኖች ብዙ አማልክትን ያመልካሉ ብለው ይከሳሉ ፡፡ የዚህም ምንጩ **ሥላሴ** የሚለውን ሦስት አማልክት ብለው ማሰባቸው ነው ፡፡ በክርስትና እምነት ይህ የተሳሳተ አመለካከት ነው ፡፡ በክርስትና እምነት በብዙ አማልክት ማምለክ የተከለከለ ነው ፡፡ የክርስትና እምነት ማዕከሉ በአንድ አምላክ ማመን ነው ፡፡ ጌታችን አምላካችን መድኃኒታችን ኢየሱስ ክርስቶስ"),

  q(
    "ከትእዛዛቱ ሁሉ ፊተኛይቱ። እስራኤል ሆይ ÷ ስማ ፤ ጌታ አምላካችን አንድ ጌታ ነው ÷ አንተም በፍጹም ልብህ በፍጹምም ነፍስህ በፍጹምም እሳብህ በፍጹምም ኃይልህ ጌታ አምላክህን ውደድ የምትል ናት። ፊተኛይቱ ትእዛዝ ይህች ናት።",
    'ማር 12፥29-30'
  ),

  p("ብሎ ነግሮናል ፡፡ የስህተቱ መጀመሪያ ቁራኑ ክርስቲያኖች ሶስት አማልክትን ያመልካሉ ከሚል ሃሰተኛ ክስ መነሻነት ነው። ይህም ሥላሴ የሚለውን ትምህርት ለኢሳ ፣ ለአላህና ለመርየም በመስጠት ነው።"),

  q(
    "አላህም ፡- የመርየም ልጅ ዒሳ [ኢየሱስ] ሆይ አንተ ለሰዎቹ ፡- እኔንና [ኢየሱስ ራሱንና] እናቴን [ማሪያምን] ከአላህ ሌላ ሁለት አምላኮች አድርጋችሁ ያዙ ብለሃልን በሚለዉ ጊዜ (አስታዉስ) ፤ ጥራት ይገባህ ፤ ለኔ ተገቢዬ ያልሆነን ነገር ማለት ለኔ አይገባኝም ፤ ብዬዉ እንደ ኾነም በእርግጥ ዐዉቀኸዋል ፤ በነፍሴ ውስጥ ያለውን ሁሉ ታውቃለህ ፤ ግን አንተ ዘንድ ያለውን አላውቅም ፤ አንተ ሩቆችን ሁሉ በጣም ዐዋቂ አንተ ብቻ ነህና ይላል ፡፡\nAnd behold! God will say: O Jesus the son of Mary, didst thou say unto men, worship me and my mother as gods in derogation of God?",
    'ሱረቱ አል-ማኢዳህ (5) ፡116'
  ),

  q(
    "እነዚያ አላህ የሦስት ሦስተኛ ነዉ ያሉ በእርግጥ ካዱ ፣ ከአምላከም አንድ አምላክ እንጅ ሌላ የለም ፣ ከሚሉትም ነገር ባይከለከሉ ፣ ከነሱ እነዚያን የካዱትን አሳማሚ ቅጣት በእርግጥ ያነካቸዋል ፡፡\nThey do blaspheme who say God is one of three in a trinity; for there is no god except on God.",
    'ሱረቱ አል-ማኢዳህ (5) ፡73'
  ),

  p("አስቀድምን እንደጠቀስነው ቁራኑ መጽሐፍ ቅዱስ የማያስተምረውን ክርስቲያኖችም የማያምኑትን እምነት እንደሚያምኑ አድርጎ በሀሰት መክሥሰ በሙስሊሙ ዘንድ ትምህርተ ሥላሴን በተሰሳሰ መንገድ እንዲረዱ ሆናል። መጽሐፍ ቅዱሳችንም ሆነ ክርስቲያኖች አምልካችን እግዚአብሄር አንድ አምላክ ብለን እናምናለን እንጂ ሶስት አማልክት ብለን አናስተምርም።"),

  q(
    "እግዚአብሔርም አምላክ እንደ ሆነ ታውቅ ዘንድ ይህ ለአንተ ተገለጠ ፤ ከእርሱም ሌላ አምላክ የለም። ዘዳግም 4 ፥35 እሥራኤል ሆይ ፣ ስማ ፤ አምላካችን እግዚአብሔር አንድ እግዚአብሔር ነው ፤ ዘዳግም 6 ፥4 ኢየሱስም መልሶ እንዲህ አለው። ከትእዛዛቱ ሁሉ ፊተኛይቱ። እሥራኤል ሆይ ፣ ስማ ፤ ጌታ አምላካችን አንድ ጌታ ነው ፣ ማርቆስ 12 ፥29"
  ),

  h('ታዲያ ሥላሴ ምን ማለት ነው?'),

  p("**ሥላሴ** ማለት ሶስትነት ማለት ሲሆን ፤ የአብ የወልድና የመንፈስ ቅዱስ የሶስትነት ጥቅል ስም ነው ።"),

  p("**ሥላሴ** በምን ልበት ጊዜ አብ ፤ ወልድ ፤ መንፈስ ቅዱስ ፤ ማለታችን ነው ። <<ሥላሴ>> የሚለው ቃል <<ሠለሰ ፤ ሦስት አደረገ>> ከሚለው የግእዝ ግሥ የተገኘ ሲሆን ትርጉሙ ሦስትነት ማለት ነው ፡፡ በትምህርተ ሃይማኖት ሥላሴ በቅድምና ፣ በፈጣሪነት ፣ በሥልጣን ፣ በመስገን ፣ በክብር ፣ በፈቃድ አንድ / እግዚአብሔር/ ሲሆኑ በስም ፣ በአካል ፣ በግብር ሦስት መሆናቸውን ይገልጻል ፡፡"),

  p("**የስም ሦስትነት** የቅድስት ሥላሴ የስም ሦስትነት አብ ፣ ወልድ ፣ መንፈስ ቅዱስ ተብለው መጠራታቸው ነው ፡፡ አብ በራሱ ስም አብ ይባላል እንጂ ወልድ ፣ መንፈስ ቅዱስ አይባልም ፡፡ ወልድም ወልድ ይባላል እንጂ አብ ወይንም መንፈስ ቅዱስ አይባልም ፡፡ መንፈስ ቅዱስም መንፈስ ቅዱስ ቢባል እንጂ አብ ወይንም ወልድ አይባልም ፤ ስማቸው ፈጽሞ የማይፋለስ ነውና ፡፡ አብ ፡ ወልድ ፡ መንፈስ ቅዱስ ፡በመባል ነው ።"),

  q(
    "“ሂዱና በአብ በወልድና በመንፈስ ቅዱስ ስም አጥምቋቸው” ማቴ 28 ÷ 19 ። የአብ ፍቅር ፤ የወልድ ፀጋ ፤ የመንፈስ ቅዱስ ኅብረት ። 2ቆሮ 13 ÷ 14 ። ስሙ (የወልድ) ፤ የአባቱ ስም ፤ የመንፈስ ቅዱስ ስም ፤ የተጻፈባቸው ። ራዕ 14 ÷ 1 ።"
  ),

  p("ከላይ የተገለጹት የእግዚአብሔርን የስም ሶስትነት ያሰረዳል ። አብ ፤ በራሱ ሥም አብ ይባላል እንጅ ወልድ መንፈስ ቅዱስ አይባልም ። ሶስቱም በየስማቸው ይጠራሉ ።"),

  p("**የግብር ሶስትነት** ግብር ሥራ ማለት ሲሆን ፤ በዚህ ትምህርት የእግዚአብሔርን የግብር ሶስትነት አብ አባት ፤ ወልድ ልጅ ፤ መንፈስ ቅዱስ ሰራጺ መሆናቸውን እናያለን ። አብ ማለት አባት (ወልድን የወለደ) ። ማቴ 3 ÷17 ። አሰራጺ ፡ መንፈስ ቅዱስን ያሰረጸ ። ዮሐ 15 ÷26 ። ወልድ ፤ ተወላዲ (ከአብ የተወለደ) ። ሉቃ 1 ÷ 35 ። መንፈስ ቅዱስ ማለት ፤ ሰራጺ (ከአብ የሰረጸ) ። ዮሐ 15 ÷ 26 ። ማለት ነው ። አብ አባት ፤ ወልድ ልጅ ፤ መንፈስ ቅዱስ እስትንፋስ (ሕይወት) ፤ በማለቱ ። የግብር ሶስትነቱ የስሙን ሶስትነት ይገልጻል ።"),

  p("ይህ ማለት ግን አብ አባትና አሰገኝ ፤ ስለተባለ ከአብና ከወልድ አይቀድምም አይበልጥም ፤ ወልድም ከአብ አያንስም ፤ ከመንፈስ ቅዱስ አያንስም ፤ መንፈስ ቅዱስም ከአብ ከወልድ አያንስም ። ሁሉም እኩል በአንድነትና በሶስትነት ይመሰገናሉ ።"),

  p("**የአካል ሶስትነት** ለአብ ፤ ለወልድ ፤ ለመንፈስ ቅዱስ ለየራሳቸው ፍፁም ገጽ ፍፁም መልክ ፤ ፍፁም አካል ፤ አላቸው ። ገጽ ፊት ማለት ሲሆን ፤ ከአንገታችን በላይ የሚታዩት የሰውነት ክፍሎቻችንን ዓይን ፤ ጆሮ.... የመሳሰሉትን ያጠቃልላል ። መልክ በእያንዳንዳቸው የሰውነታችን ክፍሎች (እግር ፤ እጅ ፤ ራስ ፤ ፀጉር ፤ ዓይን ፤ ጆሮ.....) ተብለው ሲቆጠሩ ነው ። አካል በአጠቃላይ ሙሉው የሰውነታችን ክፍል ነው ።"),

  p("የፍጡራን አካል የሚታይ ፤ የሚዳሰስ ፤ የሚመጠን ፤ የሚወሰን ፤ ሲሆን የሥላሴ አካል ግን ፤ የማይታይ ፤ በእጅ የማይዳሰስ ፤ በቦታ የማይወሰን ፤ በሁሉም ሙሉ ነው ። መዝ 138 ÷ 7 ። የእግዚአብሔር የአካል ሶስትነት ። በማቴ 3 ÷16 ። እንደተገለጠው አብ በደመና ፤ ወልድ በለበሰው ሥጋ ፤ መንፈስ ቅዱስ በርግብ አምሳል በመሆን በግልጽ ታይቷል ። በሌላም በኩል ለአብርሐም በሶስት ሰዎች አምሳል የተገለጠለት ፤ በአካል ሶስት መሆኑን ሲያስረዳው ነው ።"),

  p("የሥላሴ ሶስትነት ከሰዎች የሂሳብ ቀመር ልዩ ስለሆነ (ቅድስት ሥላሴ) ልዩ ሶስትነት ይባላል ። በሂሳብ ህግ አንድ ሲሆን ሶስት.... የሚሆን ነገር የለምና ። የየራሳቸው የሶስትነት ፤ ሥም ፤ ግብር ፤ አካል ፤ አላቸው ።"),

  p("**የእግዚአብሔር አንድነት** የእግዚአብሔር ሶስትነት በሶስት ነገሮች በስም ፣ በግብር ፣ በአካል ፤ ብቻ ሲሆን በሌላው ሁሉ ለምሳሌ በባህርይ በህልውና ዮሐ 14 ÷ 8 ። በፈቃድ ፤ በሥልጣን ፤ በመፍጠር... ፤ አንድ ነው ። ለአብ ለወልድና ለመንፈስ ቅዱስ በተለያየሥራና ደረጃ ተጽፎ ብናገኝም የስማቸውን የግብራቸውንና የአካላቸውን ሶስትነት ለመግለጽ እንጅ በአንዱ ሥራ ሁሉም አሉበት ። ዓለምን ፈጥሮ እየገዛ ያለ ፤ ሰው ሆኖ ዓለምን ያዳነ ፤ አምላክ አንድ ብቻ ነው ። ኤፌ 4 ÷ 5 ።"),

  p("**ኩነት (ከዊን)** ኩነት ወይም ከዊን ማለት ሁኔታ ወይም መሆን ማለት ሲሆን ፤ ይህም በሰው ነፍስ ምሳሌ ይገለጻል ። ነፍስ አንዲት ስትሆን ሶስት ባህርያት (ኩነታት) አሏት ፤ እነሱም ፤ ልብ (ማሰብ) ፤ ቃል (መናገር) ፤ እስትንፋስ (ሕይወት) ናቸው ። ከሶስቱ ባህርያት አንዱ ከተንደለ ነፍስ የሚለውን ስም ልታገኝ አትችልም ።"),

  p("የእግዚአብሔር ሶስትነት በሰው ነፍስ ምሳሌ ሆኖ ቀርቧል ። ይኸውም አብ በልብ (ማሰብ) ፤ ወልድ በቃል (መናገር) ፤ መንፈስ ቅዱስ በእስትንፋስ (ሕይወት) ሲሆን አብ ለራሱ ልብ ሆኖ ለወልድና ለመንፈስ ቅዱስ ልባቸው ነው ። ወልድም ለራሱ ቃል ሆኖ ለአብና ለመንፈስ ቅዱስ ቃላቸው ነው ። መንፈስ ቅዱስም ለራሱ ሕይወት ሆኖ ለአብና ለወልድ ሕይወታቸው ነው ። በእግዚአብሔርነቱ ፤ ልብ ፤ ቃል ፤ ሕይወት አለ ።"),

  p("ነፍስ ሶስት ባህርያት ቢኖራትም አንድ እንደምትባል እግዚአብሔርም ሶስት ስም ፤ ሶስት ግብር ፤ ሶስት አካል ፤ ቢኖረውም አንድ አምላክ እንጅ ሶስት አማልክት አይባልም ። ዘዳ 6 ÷ 4 ። ሚል 2 ÷ 10 ።"),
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

export default function IslamAnswer20Screen({ navigation }) {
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