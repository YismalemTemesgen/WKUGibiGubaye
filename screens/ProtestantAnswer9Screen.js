import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'ሕፃናትን ማጥመቅ በመጽሐፍ ቅዱስ የት ተጽፏል?';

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
  p('ሰዎች አስቀድመው ማመን ካለባቸው ሕፃናት እንዴት ሊጠመቁ ይችላሉ? ቤተ ክርስቲያን ሕፃናትን የምታጠምቀው ከሐዋርያት ዘመን ጀምሮ በመጣውና እስከ ዛሬ ድረስ ባልተቋረጠው የቤተ ክርስቲያን ትውፊት መሠረት ነው። ምንም እንኳ ሕፃናትን እግዚአብሔር በዚህ ቀን በዚህ ቦታ አጥምቁ አታጥምቁ የሚል ቀጥተኛ ቃል በመጽሐፍ ቅዱስ ባይኖርም ፣ ሕፃናት የመዳንና የቤተ ክርስቲያን አካል የመሆን መብት እንዳላቸው ከሚያሳዩ በርካታ የመጽሐፍ ቅዱስ ክፍሎችና የሐዋርያት ልምምዶች በመነሳት እና የጥምቀትን ነገረ መለኮት ጠልቆ በመረዳት ነው።'),
  p('ማብራሪያ አንዳንድ የፕሮቴስታንት ወገኖች ሕፃናትን ማጥመቅን የሚቃወሙበት ዋናው ምክንያት ፣ መጽሐፍ ቅዱስ በአንድ ቦታ **ሕፃናትን አጥምቁ** የሚል ግልጽ ትእዛዝ ስለሌለ እና ጥምቀት ከአማኞች ንስሐና እምነት ቀጥሎ የሚፈጸም ተግባር ስለሆነ ነው በሚል ነው። ኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን ግን ይህንን አመለካከት አትቀበልም።'),

  h('ሕፃናትን ማጥመቅ መጽሐፍ ቅዱሳዊ መሠረት አለው (ቀጥተኛ ባይሆንም)፦'),

  n('1. የመላ ቤተሰብ ጥምቀት፦', 'አዲስ ኪዳን ሲያስተምር ፣ ሐዋርያት ሰዎች ሲያምኑ የመላ ቤተሰባቸውን ሲያጠምቁ እናያለን። ለምሳሌ፦'),
  b('ሊድያና ቤተ ሰዎቿ፦', ''),
  q('...እርሷም ከቤተ ሰዎቿ ጋር ከተጠመቀች በኋላ፦ በጌታ ታምኛ ብትቆጥሩኝ ወደ ቤቴ ገብታችሁ ኑሩ ብላ ለመነችን ፤ አስገደደችንም።', 'የሐዋርያት ሥራ 16 ፥15'),
  b('የፊልጵስዩስ ወኅኒ ጠባቂና ቤተ ሰዎቹ፦', ''),
  q('...በዚያም ሰዓት ወስዶ ቍስላቸውን አጠበ ፤ ያንጊዜም እርሱ ከቤተ ሰዎቹ ሁሉ ጋር ወዲያው ተጠመቀ።', 'የሐዋርያት ሥራ 16 ፥33'),
  b('የእስጢፋኖስ ቤተሰብ፦', ''),
  q('...የእስጢፋኖስን ቤተ ሰዎች ደግሞ አጥምቄአለሁና...', '1ኛ ቆሮንቶስ 1 ፥16'),
  b('የክርስጶስ ቤተሰብ፦', ''),
  q('የምኵራብ አለቃ የሆነ ክርስጶስ ከቤተ ሰዎቹ ሁሉ ጋር በጌታ አመነ...', 'የሐዋርያት ሥራ 18 ፥8'),
  p('ቤተሰቡ ሁሉ አመነና ተጠመቀ። በዚያን ዘመን የነበረው **ቤተሰብ** የሚለው አገላለጽ ታናናሽ ሕፃናትንም የሚያካትት ነበር። የመጽሐፍ ቅዱስ ቃል እነዚህን ሕፃናት ከጥምቀት እንደተለዩ አይገልጽም። ሐዋርያት ሙሉ ቤተሰብን ሲያጠምቁ ፣ ሕፃናትን እንዳላጠመቁ የሚል መረጃ የለም።'),

  n('2. ጥምቀት የአዲስ ኪዳን ግዝረት ነው፦', 'በመጽሐፍ ቅዱስ ውስጥ ግዝረትና ጥምቀት እርስ በእርስ ተያይዘው ቀርበዋል፦'),
  q('በእርሱም ደግሞ ፣ ክርስቶስን በመልበስ ከተቀበላችሁት እውነተኛ ጥምቀት ጋር ፣ ኃጢአተኛ ሥጋን ከሰውነት በማስወገድ ፣ በሥጋ ባልተሠራ እጅ ፣ ከሰው ባልተሠራ ግዝረት ተገረዛችሁ። በጥምቀት ከእርሱ ጋር ተቀብራችኋልና ፣ በጥምቀትም ከሙታን ባነሳው በእግዚአብሔር ሥራ በማመናችሁ ከእርሱ ጋር ተነሥታችኋል።', 'ቆላስይስ 2 ፥11-12'),
  p('ግዝረት የብሉይ ኪዳን የቃል ኪዳን ምልክት ሲሆን ፣ በስምንተኛው ቀን በሕፃናት ወንዶች ላይ ይፈጸም ነበር (ዘፍጥረት 17 ፥10-12)። ጥምቀት ደግሞ የአዲስ ኪዳን የቃል ኪዳን ምልክትና ወደ እግዚአብሔር ቤተሰብ የመግቢያ መንገድ ነው። ሕፃናት የብሉይ ኪዳን አካል የሆኑት በሕፃንነታቸው በቃል ኪዳኑ ምልክት (ግዝረት) እንደተካተቱ ሁሉ ፣ የአዲስ ኪዳንም አካል የሆኑ ሕፃናት በቃል ኪዳኑ ምልክት (ጥምቀት) የሚካተቱበት መብት አላቸው። አዲስ ኪዳን ከብሉይ ኪዳን ይበልጥ inclusive (አቀፋፊ) እንጂ exclusive (አግላላይ) አይደለም።'),

  n('3. ኢየሱስ ሕፃናትን መባረኩና መንግሥትን የነርሱ ማለቱ፦', 'ጌታችን ኢየሱስ ክርስቶስ ሕፃናትን ወደ እርሱ ከመጡ አልከለከለም ፣ እጁንም ጭኖ ባርኳቸዋል፦'),
  q('ኢየሱስም ሕፃናቱን፦ ሕፃናትን ወደ እኔ ይመጡ ዘንድ ተዉ አትከልክሉአቸውም ፣ መንግሥተ ሰማያት እንደነዚህ ባሉት ናትና አለ።', 'ማቴዎስ 19 ፥14'),
  p('እንዲሁም'),
  q('...የእግዚአብሔር መንግሥት እንደነዚህ ላሉት ናትና ሕፃናትን ወደ እኔ ይመጡ ዘንድ ተዉ አትከልክሉአቸውም አላቸው።', 'ማርቆስ 10 ፥14'),
  p('መንግሥተ እግዚአብሔር የሕፃናት ከሆነች ፣ ወደ መንግሥት መግቢያ የሆነው ጥምቀት (ዮሐንስ 3 ፥5) ከነርሱ ሊከለከል አይገባም።'),

  n('4. ቃል ኪዳኑ ለልጆችም ጭምር መሰጠቱ፦', 'ቅዱስ ጴጥሮስ በጰንጠቆስጤ ዕለት ንስሐ ግቡና ተጠመቁ ካለ በኋላ ፣ ይህ ቃል ኪዳን ለማን እንደተሰጠ ሲናገር፦'),
  q('...ቃል ኪዳኑ ለእናንተና ለልጆቻችሁ ፥ ሩቅ ላሉት ሁሉ ደግሞ ጌታ አምላካችን ወደ እርሱ ለሚጠራቸው ነውና።', 'የሐዋርያት ሥራ 2 ፥39'),
  p('ብሏል። የኃጢአት ሥርየት ፣ መንፈስ ቅዱስ መቀበልና ድኅነትን የሚያካትተው ይህ ቃል ኪዳን ለወላጆች ብቻ ሳይሆን ለልጆቻቸው ጭምር እንደሆነ ተናግሯል። ቃል ኪዳኑ ለልጆች ከተሰጠ የቃል ኪዳኑ ምልክት የሆነው ጥምቀትም ሊሰጣቸው ይገባል።'),

  h('እምነትስ? ሕፃናት ማመን ካልቻሉ እንዴት ይጠመቃሉ?'),
  p('ይህ በሕፃናት ጥምቀት ላይ የሚነሳ ዋነኛ ጥያቄ ነው። መጽሐፍ ቅዱስ ስለ እምነት ሲናገር ፣ የሰውን የአዕምሮ ውሳኔ ብቻ ሳይሆን ፣ የእግዚአብሔርን ድርጊትና የቤተ ክርስቲያንን የጋራ እምነትም ያካትታል። አንድ ሕፃን ሲጠመቅ የሚጠመቀው በወላጆቹና በአባቶቹ (አጥማቂዎች) እምነት አማካይነት ነው። ቤተ ክርስቲያን የአማኞች ማኅበረሰብ ናት ፤ ሕፃናት የሚጠመቁት በዚህች እምነት ባለው ማኅበረሰብ ውስጥ ነው። ወላጆችና አባቶች ሕፃኑን በክርስትና እምነት ለማሳደግ ፣ ለመማርና ለማስተማር ፣ ወደ ቤተ ክርስቲያን ለማምጣት ኃላፊነት ይወስዳሉ። ሕፃኑ ሲያድግ ይህንን የሌሎች እምነት የራሱ ያደርገዋል። በጥምቀት የሚሰጠው ጸጋ የእግዚአብሔር በነፃ ፈቃድ ስጦታ እንጂ በሰው ብቃት ወይም በዕውቀት የሚገኝ አይደለም። ሕፃናት የራሳቸው የሆነ ኃጢአት ባይኖራቸውም በአዳም በኩል የመጣውን የኃጢአት ውጤት ይሸከማል ፤ በጥምቀትም ከዚህ ውጤት ነፃ ይወጣል ፣ ዳግም ይወለዳል ፣ መንፈስ ቅዱስን ይቀበላል።'),

  h('የቅዱሳን አባቶች ትምህርትና ቅዱስ ትውፊት፦'),
  p('የቤተ ክርስቲያን አባቶች ከጥንት ጀምሮ ሕፃናትን ማጥመቅ የሐዋርያት ትውፊት እንደሆነ ያስተምራሉ። በ2ኛው መቶ ክፍለ ዘመን የነበረው ቅዱስ ኢራኔዎስ ሕፃናት መወለዳቸውን አስተምሯል። በ3ኛው መቶ ክፍለ ዘመን የነበረው ኦሪገን ደግሞ ሕፃናትን ማጥመቅ ከሐዋርያት የመጣ ትውፊት መሆኑን በጽሑፍ አስቀምጧል። ቅዱስ ቆጵርያኖስና በ3ኛው መቶ ዘመን አጋማሽ የነበሩ የሰሜን አፍሪካ ኤጲስ ቆጶሳት ጉባኤ ሕፃናትን በተቻለ ፍጥነት ማጥመቅ እንደሚገባ ወስነዋል። አውግስጢኖስ ደግሞ ሕፃናትን ማጥመቅን በጽኑ በመከላከል የጥምቀት ኃጢአትን እንደሚያስተሰርይ ፣ ሕፃናትም የአዳም ኃጢአት ውጤት ተካፋዮች በመሆናቸው ጥምቀት እንደሚያስፈልጋቸው አስረድቷል።'),
  p('እነዚህ ሁሉ ማስረጃዎች የሚያሳዩት ሕፃናትን ማጥመቅ በቤተ ክርስቲያን ውስጥ ሁልጊዜ የነበረ ልምምድ መሆኑን ነው። የቤተ ክርስቲያን የሁለት ሺሕ ዘመን ታሪክ ሕፃናትን ማጥመቅን የሚያቋርጥ ሥርዓት አድርጎ ይዟል። ይህ ልምምድ ከሐዋርያት ካልመጣ በቤተ ክርስቲያን ታሪክ መጀመሪያ ላይ በየትኛው ዘመን እንደተጀመረ የሚያሳይ መረጃ የለም ፤ ይህ ራሱ የሐዋርያት ትውፊት መሆኑን ያረጋግጣል።'),
  p('ሕፃናትን ማጥመቅ በመጽሐፍ ቅዱስ ውስጥ በቀጥታ **አጥምቁ** የሚል ቃል ባይኖርም ፣ ከመላ ቤተሰብ ጥምቀት ፣ ጥምቀት የአዲስ ኪዳን ግዝረት መሆኑ ፣ ጌታ ሕፃናትን መባረኩና መንግሥተ ሰማያት የነርሱ ናት ማለቱ ፣ እንዲሁም ቃል ኪዳኑ ለልጆችም ጭምር መሰጠቱ ከሚሉ የመጽሐፍ ቅዱስ ክፍሎች ጠንካራ መሠረት አለው። ሕፃናት የሚጠመቁት በቤተ ክርስቲያን የጋራ እምነትና ወላጆች/አባቶች ሕፃኑን በሃይማኖት ለማሳደግ በሚገቡት ቃል ኪዳን ነው። የቅዱሳን አባቶች ትምህርትና የቤተ ክርስቲያን የማያቋርጥ ትውፊት ደግሞ ሕፃናትን ማጥመቅ የሐዋርያት ልምምድ መሆኑን ያረጋግጣል። ሕፃናትን ጥምቀት መከልከል ፣ ጌታ ወደ እርሱ እንዳይመጡ አትከልክሉአቸው ያላቸውን ከመከልከልና መንግሥተ ሰማያት ለነርሱ የሆነላቸውን ጸጋ ከመንፈግ የተለየ አይደለም።'),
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

export default function ProtestantAnswer9Screen({ navigation }) {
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