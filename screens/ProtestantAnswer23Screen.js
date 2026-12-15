import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'ሰው ለመዳን ሃይማኖት ያስፈልገዋል? ለእግዚአብሔር ለመቅረብ የግል እምነት ብቻ በቂ አይደለምን?';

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
  p('ቅድስት ኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን ፣ አንድ ሰው ለመዳን የግል እምነት በጌታችን በኢየሱስ ክርስቶስ ላይ ያስፈልገዋል ብላ ታምናለች። ሆኖም ይህ እምነት ብቻውን ለመዳን በቂ ነው ማለት አይደለም። መዳን የግል እምነትን የሚጠይቅ ቢሆንም ፣ ይህ እምነት የሚገለጽውና የሚያድገው እንዲሁም የመዳን ጸጋ የሚገኝበት መደበኛ መንገድ በሆነችው በቤተ ክርስቲያን ውስጥ ነው። ቤተ ክርስቲያን የክርስቶስ አካል ፣ የእውነት ዓምድና መሠረት ፣ የመዳን መርከብ ናትና።'),

  h('ማብራሪያ'),
  p('አንዳንድ ወገኖች ለመዳን የግል እምነት በኢየሱስ ክርስቶስ ላይ ብቻ በቂ ነው ፤ የትኛውም ሃይማኖት ወይም ቤተ ክርስቲያን አያስፈልግም ፤ ለእግዚአብሔር ለመቅረብም የግል እምነት ብቻ ይበቃል የሚል አመለካከት አላቸው። ይህ አመለካከት ግን መጽሐፍ ቅዱስ ስለ ቤተ ክርስቲያን ያለውን አስተምህሮ ፣ ስለ ድኅነት ሂደት እና ስለ ጸጋ መገኛነት ካለመረዳት የመጣ ነው።'),

  h('መጽሐፍ ቅዱስ ስለ እምነት እና ስለ ቤተ ክርስቲያን የሚያስተምረው፦'),

  n('1. የግል እምነት አስፈላጊነት፦', 'በመጽሐፍ ቅዱስ መሠረት መዳን የሚጀምረው በኢየሱስ ክርስቶስ በማመን ነው፦'),
  q('በጌታ በኢየሱስ ክርስቶስ እመን ትድናለህ አንተና ቤተ ሰዎችህም።', 'የሐዋርያት ሥራ 16 ፥31'),
  q('በእርሱ የሚያምን ሁሉ የዘላለም ሕይወት እንዲኖረው እንጂ እንዳይጠፋ እግዚአብሔር አንድ ልጁን እስኪሰጥ ድረስ ዓለሙን እንዲሁ ወዶአልና።', 'የዮሐንስ 3 ፥16'),
  p('እምነት የመዳን መጀመሪያና መሠረት ነው።'),

  n('2. እምነት ወደ ቤተ ክርስቲያን ያመራል፦', 'በአዲስ ኪዳን ሰዎች በኢየሱስ ክርስቶስ ሲያምኑ ወደ አማኞች ማኅበረሰብ ማለትም ወደ ቤተ ክርስቲያን ይቀላቀሉ ነበር። በጰንጠቆስጤ ዕለት ጴጥሮስ ከሰበከ በኋላ ያመኑት ሰዎች'),
  q('...በቃሉ የተቀበሉትንም አጠመቁ ፥ በዚያም ቀን ሦስት ሺህ የሚያህል ነፍስ ጨመሩ።', 'የሐዋርያት ሥራ 2 ፥41'),
  p('በመቀጠልም'),
  q('...ጌታም የሚድኑትን ዕለት ዕለት ወደ ቤተ ክርስቲያን ይጨምር ነበር።', 'የሐዋርያት ሥራ 2 ፥47'),
  p('እምነት ሰውን ከዓለም ለይቶ ወደ ቤተ ክርስቲያን ይቀላቅላል።'),

  n('3. ቤተ ክርስቲያን የክርስቶስ አካል መሆኗ፦', 'መዳን ማለት ከክርስቶስ ጋር መዋሐድ ነው። ቤተ ክርስቲያን ደግሞ የክርስቶስ አካል ናት (1ኛ ቆሮንቶስ 12 ፥12-27 ፣ ኤፌሶን 1 ፥22-23)። ከአካል ውጪ ሆኖ ከራስ (ከክርስቶስ) ጋር ህብረት ማድረግ አይቻልም። መዳን ከክርስቶስ አካል አባል መሆን ነው።'),

  n('4. ቤተ ክርስቲያን የእግዚአብሔር ቤተሰብ መሆኗ፦', 'አማኞች'),
  q('...ከቅዱሳንም ጋር የአገር ሰዎች ፣ የእግዚአብሔርም ቤት ሰዎች ናችሁ።', 'ኤፌሶን 2 ፥19'),
  p('መዳን ማለት ወደ እግዚአብሔር ቤተሰብ መቀላቀል ሲሆን ይህም ቤተ ክርስቲያን ናት።'),

  n('5. የጸጋ መገኛና የእውነት ዓምድ፦', 'ጌታችን የመዳን ጸጋ የሚገኝባቸውን ምሥጢራትና የእውነት ትምህርቱን ለቤተ ክርስቲያን አደራ ሰጥቷል። ቤተ ክርስቲያን'),
  q('...የሕያው እግዚአብሔር ዓምድና መሠረት ናት።', '1ኛ ጢሞቴዎስ 3 ፥15'),
  p('እውነት የሚጠበቀው በቤተ ክርስቲያን ውስጥ ነው። ጸጋ የሚገኘው ደግሞ በቤተ ክርስቲያን ምሥጢራት አማካይነት ነው (ጥምቀት ፣ ቁርባን ፣ ንስሐ ወዘተ.)። የግል እምነት እነዚህን ጸጋዎች ለመቀበል በር ይከፍታል እንጂ ጸጋው የሚገኘው በቤተ ክርስቲያን ሥርዓት ነው።'),

  n('6. በክርስቶስ በኩል ወደ አብ መቅረብ፦', 'ጌታችን'),
  q('እኔ መንገድና እውነት ሕይወትም ነኝ ፤ በእኔ በቀር ወደ አብ የሚመጣ የለም።', 'ዮሐንስ 14 ፥6'),
  p('ብሏል። ወደ እግዚአብሔር ለመቅረብ ብቸኛው መንገድ ክርስቶስ ነው። ክርስቶስ ደግሞ አካሉን (ቤተ ክርስቲያንን) መሥርቶ የመዳን መንገዱን በእርሷ ውስጥ አስቀምጧል። ስለዚህ በክርስቶስ በኩል ወደ አብ መቅረብ ማለት እርሱ ባስቀመጠው ሥርዓት በቤተ ክርስቲያን በኩል መቅረብን ያጠቃልላል።'),

  n('7. ህብረትና መተሳሰብ፦', 'ክርስቲያናዊ ሕይወት ብቻውን የሚኖር አይደለም። አማኞች እርስ በእርስ መተሳሰብ ፣ መደጋገፍና አንዱ የአንዱ ሸክም መሸከም አለባቸው (ገላትያ 6 ፥2)። ከህብረት መለየት የመንፈሳዊ ሕይወትን ያዳክማል (ዕብራውያን 10 ፥25)።'),

  h('የግል እምነት ብቻ በቂ አይደለም?'),
  p('የግል እምነት ለመዳን አስፈላጊ መሠረት ነው። ያለ እምነት በእግዚአብሔር ለመቅረብ አይቻልም። ነገር ግን ይህ እምነት ብቻውን **በቂ** የሚሆነው ፣ ከክርስቶስ አካል ፣ ከጸጋ መገኛ ምሥጢራትና ከህብረት ተለይቶ ነው ማለት አይደለም። መጽሐፍ ቅዱሳዊ እምነት ሰውን ወደ እግዚአብሔር መንግሥት ፣ ወደ ቤተሰቡ ፣ ወደ አካሉ ይቀላቅለዋል። የግል እምነት በቤተ ክርስቲያን ውስጥ በሕይወት ይኖራል ፣ ያድጋል ፣ ፍሬም ያፈራል። ከቤተ ክርስቲያን ውጪ የሆነ **የግል እምነት** በቀላሉ ወደ ስሕተት ትምህርት ፣ ወደ መንፈሳዊ መድረቅና ከድኅነት ጸጋ መራቅ ሊያመራ ይችላል።'),

  h('የቅዱሳን አባቶች ትምህርትና ቅዱስ ትውፊት፦'),
  p('የቤተ ክርስቲያን አባቶች ለመዳን በቤተ ክርስቲያን ውስጥ መሆን ያለውን አስፈላጊነት አጽንተዋል።'),
  b('ቅዱስ ቆጵርያኖስ ዘቀርጣግና፦', ''),
  q('ቤተ ክርስቲያንን እናት ያላደረገ እግዚአብሔርን አባት ሊያደርግ አይችልም።', null),
  p('የሚለው ቃል የቤተ ክርስቲያንን ለመዳን ያላትን ወሳኝ ቦታ የሚያሳይ ነው።'),
  b('ቅዱስ ኢግናጥዮስ ዘአንጾኪያ፦', 'ከኤጲስ ቆጶስ (የቤተ ክርስቲያን መሪ) ጋር አንድነት ሳይኖር ማንኛውንም ነገር ማድረግ ትክክል እንዳልሆነ በማስተማር ፣ የቤተ ክርስቲያንን ህብረትና ሥርዓት አስፈላጊነት ገልጿል።'),
  b('ቅዱስ ኢሬኔዎስ ዘልዮን፦', 'እውነተኛ እምነት የሚገኘው በቤተ ክርስቲያን ውስጥ መሆኑንና ቤተ ክርስቲያን የሐዋርያዊ እውነት ጠባቂ እንደሆነች አስተምሯል።'),

  p('የቤተ ክርስቲያን የዘመናት ሁሉ ትውፊት የሚያሳየው ፣ ድኅነት በክርስቶስ በኩል በቤተ ክርስቲያን አማካይነት የሚገኝ የጸጋ ስጦታ መሆኑን ነው። ጥምቀት ሰውን ወደ ቤተ ክርስቲያን ያስገባል ፤ ቁርባን በክርስቶስ ያጸናል ፤ ንስሐ ያድሳል ፤ ክህነት ያስተዳድራል ፤ እነዚህ ሁሉ የሚፈጸሙት በቤተ ክርስቲያን ውስጥ ነው። ለመዳን የግል እምነት በኢየሱስ ክርስቶስ ላይ ወሳኝ ነው። ነገር ግን ይህ እምነት ብቻውን ፣ ከቤተ ክርስቲያን ህይወት ፣ ከምሥጢራትና ከህብረት ተለይቶ ለመዳን በቂ አይደለም። መጽሐፍ ቅዱስ የሚያስተምረው በእምነት ወደ ቤተ ክርስቲያን መቀላቀልን ፣ በክርስቶስ አካል ውስጥ መኖርን ፣ በዚያም የመዳን ጸጋን መቀበልን ነው። የግል እምነት በቤተ ክርስቲያን ውስጥ ሲኖር ይጠበቃል ፣ ያድጋል ፣ ፍሬም ያፈራል። ስለዚህ ሰው ለመዳን በክርስቶስ በማመን በቤተ ክርስቲያን ውስጥ መሆን ያስፈልገዋል።'),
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

export default function ProtestantAnswer23Screen({ navigation }) {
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