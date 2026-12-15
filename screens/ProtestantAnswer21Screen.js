import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'መስቀልን ማምለክና ማማተብ መጽሐፍ ቅዱሳዊ መሠረት አለው?';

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
  p('ቅድስት ኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን መስቀልን **አምልኮ** አታደርገውም። መስቀል ፈጣሪ ሳይሆን የእግዚአብሔር ፍጡር ነው። እኛ መስቀልን የምናደርገው **አክብሮት** ወይም **ውዳሴ** (ፕሮስኪኒሲስ/ቲሜ) ነው። መስቀል የጌታችን የመድኃኒታችን የኢየሱስ ክርስቶስ የሞቱበት ፣ ድኅነታችንን የፈጸመበት ፣ በሞት ላይ ድል የተቀዳጀበት ታላቅና የተቀደሰ መሣሪያ ነው። እርሱን የምናከብረው ለዚህ ታላቅ መንፈሳዊ ትርጉሙ ብለን እንጂ ፣ በራሱ አምላክ ስለሆነ አይደለም።'),

  h('ማብራሪያ'),
  p('አንዳንድ ወገኖች ኦርቶዶክሳውያን ለመስቀል ሲሰግዱና ሲያከብሩ ሲያዩ ፣ መስቀልን እንደሚያመልኩ ይከሳሉ። ይህ ግን **አምልኮ** እና **አክብሮት** መካከል ያለውን ጥልቅ ልዩነት ካለመረዳት የመጣ ነው። አምልኮ በፍጹም ልብ ፣ በፍጹም ነፍስና በፍጹም ኃይል ለብቻው ለእውነተኛው አምላክ ለእግዚአብሔር የሚሰጥ ነው። አክብሮት ግን ለተቀደሱ ነገሮች ፣ ቦታዎችና ሰዎች በሚገባቸው መጠን የሚሰጥ ክብር ነው።'),

  h('መጽሐፍ ቅዱስ ስለ መስቀል ታላቅነት የሚያስተምረው፦'),
  n('1. ድኅነታችን የተፈጸመበት መሣሪያ፦', 'የመድኃኒታችን የኢየሱስ ክርስቶስ መከራና ሞት በመስቀል ላይ ነበር። በመስቀሉ ሞት ሰላምን አድርጎ የተጣላነውን ከእግዚአብሔር ጋር አስታረቀን (ቆላስይስ 1 ፥20 ፣ ኤፌሶን 2 ፥16)።'),
  q('እርሱም በዛፍ ላይ ራሱ በሥጋው ኃጢአታችንን ተሸከመ ፥...', '1ኛ ጴጥሮስ 2 ፥24'),
  p('መስቀል የኃጢአት ሥርየትና የድኅነት ቦታ ነው። በምድረ በዳም ሙሴ ያነሣው የናስ እባብ ፣ ለመስቀል ምሳሌ ሆኖ ፣ የተነደፉትን ሁሉ ያድን ነበር (ዘኍልቍ 21 ፥8-9)።'),
  q('ሙሴም በምድረ በዳ እባቡን እንዳነሣ እንዲሁ የሰው ልጅ ደግሞ ሊነሣ ይገባዋል።', 'ዮሐንስ 3 ፥14'),

  n('2. የክርስቶስ ምልክት፦', 'ጌታችን ዳግም ሲመጣ'),
  q('...የሰው ልጅ ምልክት በሰማይ ይታያል...', 'ማቴዎስ 24 ፥30'),
  p('ብሏል። ይህ ምልክት ደግሞ የመስቀል ምልክት እንደሆነ ቤተ ክርስቲያን ታምናለች።'),

  n('3. የደቀ መዝሙርነት ምልክት፦', 'ጌታችን ደቀ መዛሙርቱን'),
  q('...እኔን ሊከተል የሚወድ ቢኖር ራሱን ይካድ መስቀሉንም ተሸክሞ ይከተለኝ።', 'ማቴዎስ 16 ፥24'),
  p('ብሏል። መስቀል የክርስቲያናዊ ሕይወት ፣ የራስን መካድና የክርስቶስን ፈለግ የመከተል ማዕከላዊ ምልክት ነው።'),

  n('4. የሐዋርያው ጳውሎስ ትምክህት፦', 'ሐዋርያው ቅዱስ ጳውሎስ በመስቀል እንደሚመካ ተናግሯል፦'),
  q('ነገር ግን ዓለም ለእኔ የተሰቀለበት እኔም ለዓለም የተሰቀልሁበት ከጌታችን ከኢየሱስ ክርስቶስ መስቀል በቀር ሌላ ትምክህት ከእኔ ይራቅ።', 'ገላትያ 6 ፥14'),
  p('ጳውሎስ የሚመካው በክስተቱ (መስቀል ላይ በመሞቱ) ብቻ ሳይሆን ፣ መስቀሉ በራሱ ባለው የድኅነት ትርጉም ነው።'),

  n('5. የእግዚአብሔር ኃይልና ጥበብ፦', 'ቅዱስ ጳውሎስ የመስቀሉን ቃል ሲገልጽ፦'),
  q('የመስቀሉ ቃል ለሚጠፉት ሞኝነት ለእኛ ለምንድን ግን የእግዚአብሔር ኃይል ነውና።', '1ኛ ቆሮንቶስ 1 ፥18'),
  p('ይላል። ደግሞም፦'),
  q('...እኛ ግን የተሰቀለውን ክርስቶስን እንሰብካለን ፥... ለተጠሩት ግን አይሁድም ቢሆኑ የግሪክ ሰዎችም ቢሆኑ የክርስቶስ የእግዚአብሔር ኃይልና የእግዚአብሔር ጥበብ ነው።', '1ኛ ቆሮንቶስ 1 ፥23-24'),
  p('መስቀል ለዓለም ሞኝነትና ውርደት ቢመስልም ፣ ለአማኞች ግን የእግዚአብሔር የመቤዠት ኃይል የተገለጠበት ምልክት ነው።'),

  n('6. በብሉይ ኪዳን ምሳሌው፦', 'በምድረ በዳ ሕዝቡ በእባብ በተነደፈ ጊዜ ፣ እግዚአብሔር ሙሴን የናስ እባብ እንዲሰራና በዓርማ ላይ እንዲሰቅለው አዘዘው። የተነደፈውም ሁሉ ወደዚያ ምስል በመመልከት ይድን ነበር (ዘኍልቍ 21 ፥8-9)። ጌታችንም ራሱን ከዚህ ጋር አያይዞ፦'),
  q('ሙሴም በምድረ በዳ እባብን እንደሰቀለ እንዲሁ የሰው ልጅ ሊሰቀል ይገባዋል ፥ በርሱ የሚያምን ሁሉ የዘላለም ሕይወት እንዲኖረው።', 'ዮሐንስ 3 ፥14-15'),
  p('ብሏል። ይህ የሚያሳየው እግዚአብሔር አካላዊ ነገሮችን (ምሳሌ የናስ እባብ ፣ በአዲስ ኪዳን ደግሞ መስቀል) የመዳን ሥራውን መፈጸሚያ ወይም መገለጫ አድርጎ እንደሚጠቀምበት ነው። ለናሱ እባብ ምስል መልካም አመለካከት (ማየት/መመልከት በእምነት) መዳንን እንደሚያመጣ ሁሉ ፣ ለመስቀልም የሚሰጠው አክብሮት በክርስቶስ ላይ ያለንን እምነት መግለጫ ነው።'),

  h('ለምን መስቀልን እናከብራለን?'),
  p('መስቀልን የምናከብረው (የምንሰግድለት) በራሱ ቁሳዊ ነገርነቱ ሳይሆን ፣ እርሱ ለሚያመለክተውና ለተፈጸመበት ታላቅ የድኅነት ሥራ ነው።'),
  b(null, 'የክርስቶስ የፍቅሩ መገለጫ ነው።'),
  b(null, 'የድሉ ምልክት ነው ፤ ክርስቶስ ኃጢአትን ፣ ሞትንና ዲያብሎስን የረታበት መሣሪያ ነው።'),
  b(null, 'የእኛ ክርስቲያናዊ ማንነት ምልክት ነው።'),
  b(null, 'ጸጋና በረከት የሚገኝበት ነው። በስመ ሥላሴ ስናማትብ በፊታችን ላይ መስቀል እንሳላለን።'),

  h('ለመስቀል መስገድና ማክበር፦'),
  p('በመጽሐፍ ቅዱስ እግዚአብሔር የተገለጠባቸውንና የተቀደሱ ነገሮችን ማክበር ይታያል። ሙሴ በሚቃጠለው ቁጥቋጦ ፊት ጫማውን አውልቆ ነበር (ዘጸአት 3 ፥5) ፤ ኢያሱም በታቦቱ ፊት በግምባሩ ወድቆ ሰግዷል (ኢያሱ 7 ፥6)። ይህም ለአምልኮ ሳይሆን ለተቀደሰው ነገር የተሰጠ አክብሮት ነው። ለቤተ መቅደስና ለቅዱሳት ዕቃዎች የሚሰጠው ክብር እንደዚሁ ሁሉ ፣ ለድኅነታችን መሣሪያ የሆነው መስቀልም ይከበራል። ክብሩ ወደ ተሰቀለበት ጌታ ይሸጋገራል እንጂ በእንጨቱ ወይም በብረቱ ላይ አይቆምም።'),

  h('ማማተብ (የመስቀል ምልክት ማድረግ)፦'),
  p('ማማተብ ማለት በእጃችን የመስቀልን ምልክት በራሳችን ላይ ማድረግ ነው። ይህም በአብ በወልድና በመንፈስ ቅዱስ አንድ አምላክ ስም (የሥላሴን ስም በመጥራት) እና በክርስቶስ መስቀል ላይ መሞት ማመናችንን የምንመሰክርበት ነው።'),
  b('መጽሐፍ ቅዱሳዊ ጥላ፦', 'በሕዝቅኤል 9 ፥4 ላይ እግዚአብሔር በሚያዝኑት ሰዎች ግምባር ላይ ምልክት እንዲደረግ ያዛል። በራእይ 7 ፥3 እና 14 ፥1 ላይም የእግዚአብሔር ባሮች በግምባራቸው ላይ እንደሚታተሙና የስሙ ማኅተም እንደሚኖራቸው ተጽፏል። ቤተ ክርስቲያን የመስቀል ምልክት የዚህ ማኅተም መገለጫ እንደሆነ ትረዳለች።'),
  b('የሐዋርያት ትውፊት፦', 'ማማተብ ከሐዋርያት የተላለፈ ትውፊት ነው። ቅዱስ ጳውሎስ ራሱ የሰው ትውፊት ሳይሆን ከእርሱ የተቀበሉትን ትውፊት እንዲጠብቁ አዟል (2ኛ ተሰሎንቄ 2 ፥15)።'),
  b('መንፈሳዊ ጥቅም፦', 'ማማተብ የእምነት መግለጫ ፣ ከክፉ መከላከያና በእግዚአብሔር ጥበቃ ሥር መሆናችንን የምናስታውስበት መንገድ ነው። ጌታችንም በጸሎትና በእምነት ከክፉ ኃይል እንደምንጠበቅ አስተምሯል።'),

  h('የቅዱሳን አባቶች ትምህርትና ቅዱስ ትውፊት፦'),
  p('የቤተ ክርስቲያን አባቶች ሁሉ መስቀልን በታላቅ አክብሮት ተመልክተውታል።'),
  b('ተርቱሊያኖስ (3ኛው ክፍለ ዘመን መጀመሪያ)፦', 'ክርስቲያኖች በእያንዳንዱ እንቅስቃሴያቸው ግምባራቸውን በመስቀል ምልክት እንደሚያማትቡ መስክሯል።'),
  b('ቅዱስ አትናቴዎስ ዘእስክንድርያ (4ኛው ክፍለ ዘመን)፦', 'በመጽሐፉ **የሰው ልጅ ሥጋ መልበሱ** የመስቀል ምልክት በአጋንንት ላይ ያለውን ኃይልና እንዴት ከክርስቶስ ድል ጋር እንደተያያዘ በሰፊው አስረድቷል። የመስቀል ምልክት የክርስቶስ ድል ዓለም ሁሉ ያየው ምልክት እንደሆነ ገልጿል።'),
  b('ቅዱስ ቄርሎስ ዘኢየሩሳሌም (4ኛው ክፍለ ዘመን)፦', 'በጥምቀት ትምህርቱ የመስቀል ምልክት ታላቅ ኃይልና ክብር እንዳለው አስተምሯል። በተሰቀለው ክርስቶስ ለማመን ሳናፍር የመስቀልን ምልክት በድፍረት በግምባራችን ላይ እንድናደርግ አስተምሯል።'),
  b('ዮሐንስ ዘደማስቆ (8ኛው ክፍለ ዘመን)፦', 'መስቀልን የምናከብረው እርሱ የክርስቶስ መከራ መሣሪያ ስለሆነ እንጂ በራሱ አምላክ ስለሆነ እንዳልሆነ በግልጽ አስረድቷል። በአምልኮ እና በአክብሮት መካከል ያለውን ልዩነት ሲያስረዳ ፣ መስቀል የሚገባው የአክብሮት ስግደት እንጂ የአምልኮ ስግደት እንዳልሆነ አጽንቷል።'),
  p('የኦርቶዶክስ ቤተ ክርስቲያን የማያቋረጥ ትውፊት ፣ ከሐዋርያት ዘመን ጀምሮ የመስቀል ምልክትን መጠቀም ፣ መስቀልን መሳለምና መስገድ የሕይወቷ አካል ነው። ይህ በሁሉም የቤተ ክርስቲያን ሥርዓቶች ፣ በቅዱሳት ሥዕላትና በሕንጻዎች ውስጥ ሁሉ ይታያል።'),

  h('ማጠቃለያ፦'),
  p('ኦርቶዶክሳውያን መስቀልን **አናመልክም** ፤ **እናከብራለን**። መስቀል የክርስቶስ ፍቅር ፣ መከራና ድል ምልክት ፣ የድኅነታችን መሣሪያ ፣ የእግዚአብሔርም ኃይል መገለጫ በመሆኑ ታላቅ ክብር ይገባዋል። ክብራችን ለመስቀል እንጨት ሳይሆን በመስቀሉ ላይ ለተሰቀለውና ድኅነታችንን ለፈጸመው ለጌታችን ለኢየሱስ ክርስቶስ ነው። ማማተብም የሥላሴንና የክርስቶስን የመስቀል ሞት የምንመሰክርበት ፣ ከሐዋርያት የተላለፈ መንፈሳዊ ትውፊትና የእምነት መግለጫ ነው።'),
  p('ይህ አክብሮት በመጽሐፍ ቅዱስ መሠረት ያለው ፣ በአባቶች የተጠበቀና የቤተ ክርስቲያንም የዘመናት ልምምድ ነው። መስቀልን ማክበር ጣዖት አምልኮ አይደለም ፤ የክርስቶስን የድኅነት ሥራ ማክበር ነው።'),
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

export default function ProtestantAnswer21Screen({ navigation }) {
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