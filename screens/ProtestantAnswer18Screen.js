import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'ለሰውና ለፍጡር (ለቅዱሳን፣ ለታቦት፣ ለመስቀል) መስገድ ጣዖት አምልኮ አይደለም?';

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
  p('ቅድስት ኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን መስገድ (መጎንበስ / መደፋት) እና ማክበር የምትሰጠው በሁለት ዓይነት መንገድ ሲሆን ፣ አንደኛው **አምልኮ** ሲሆን ይህም ፈጽሞ ለፈጣሪ ለአንድ አምላክ ለእግዚአብሔር ብቻ የተገባ ነው (ስግደተ አምልኮ)። ሁለተኛው ደግሞ **አክብሮት** ወይም **ውዳሴ** ሲሆን ይህም ለእግዚአብሔር ወዳጆች ፣ አገልጋዮች ፣ ቅዱሳት ነገሮችና ቦታዎች የምንሰጠው ክብር ነው። ለቅዱሳን ፣ ለመላእክት ፣ ለስእል (ቅዱሳት ስዕላት) እና ለመስቀል የምናደርገው **መስገድ** ወይም **አክብሮት** የዚህ የጸጋ ስግደት (የአክብሮት ስግደት) ዓይነት እንጂ ፈጽሞ አምልኮ አይደለም።'),
  p('ማብራሪያ ኦርቶዶክሳውያን ለቅዱሳን ፣ ለመላእክት ፣ ለቅዱሳት ሥዕላት እና ለመስቀል ሲሰግዱ ወይም ሲያከብሩ ሲያዩ ፣ ይህንን **ለፍጡር መስገድ** ወይም **ጣዖት አምልኮ** ነው በማለት የሚከሱ አሉ። ይህ ክስ የሚመጣው በመጽሐፍ ቅዱስ ውስጥ **መስገድ** የሚለው ቃል ያለውን ሰፊ ትርጉም ካለመረዳት ነው። ይህ ቃል ለአምልኮ የሚሰጥ መስገድን ሊያመለክት እንደሚችል ሁሉ (ለምሳሌ ለእግዚአብሔር መስገድ - ዮሐንስ 4 ፥24) ፣ ለአክብሮት ፣ ለታላቅነት መግለጫ ፣ ለሰላምታ ወይም ለትሕትና የሚደረግ መጎንበስንና መደፋትንም ያመለክታል። መጽሐፍ ቅዱስ ይህንን በግልጽ ያስተምራል።'),
  p('በኦርቶዶክሳዊት ቤተ ክርስቲያን አምልኮ የሚሰጠው ለቅድስት ሥላሴ (አብ ፣ ወልድ ፣ መንፈስ ቅዱስ) ብቻ ነው። ቅዱሳት ምሥጢራት የሚፈጸሙት ፣ ቅዳሴ የሚቀደሰው ፣ የምንሰግደውና የምንዘምረው ሁሉ እርሱን ለማምለክ ነው። ለቅዱሳን ፣ ለመላእክት ፣ ለቅዱሳት ሥዕላትና ለመስቀል የምናደርገው ግን **አክብሮት** ነው። ይህ እንደማንኛውም ፍጡር አምላክ አድርጎ ማምለክ ሳይሆን ፣ የእግዚአብሔር ወዳጅ የሆኑትን ማክበር ፣ የእግዚአብሔርን ሥራ የሚያንጸባርቁትን ማክበር ፣ የድኅነታችንን ምልክት ማክበር ነው።'),

  h('መጽሐፍ ቅዱሳዊ ምሳሌዎች ስለ መስገድ ለአክብሮት ሲውል፦'),

  n('1. ለሰዎች መስገድ፦', 'በመጽሐፍ ቅዱስ ሰዎች ለሌሎች ሰዎች መስገዳቸውን ነገር ግን ሲያመልኩ አለመሆኑን በብዙ ቦታ እናያለን።'),
  b('አብርሃም፦', 'ሚስቱ ሳራን ሊቀብር ቦታ ሲፈልግ ለኬጢያውያን ልጆች ሰግዷል (ዘፍጥረት 23 ፥7 ፣ 12) - ይህ የንግድ ሥነ ሥርዓትና የአክብሮት መግለጫ ነበር።'),
  b('ያዕቆብ፦', 'ወንድሙን ዔሳውን ሲገናኘው ለርሱ ሰባት ጊዜ ሰግዷል (ዘፍጥረት 33 ፥3 ፣ 6-7) - ይህ የመታረቅና የአክብሮት ምልክት ነበር።'),
  b('የዮሴፍ ወንድሞች፦', 'ለርሱ ሁለት ጊዜ ሰግደዋል (ዘፍጥረት 42 ፥6 ፤ 43 ፥26 ፣ 28) - ይህ የንጉሥን ባለሥልጣን ማክበር ነበር።'),
  b('ሩት፦', 'ምሕረትን ስትለምን ለቦዔዝ ሰግዳለች (ሩት 2 ፥10) - የምስጋናና የትሕትና ምልክት ነበር።'),
  b('ዳዊት፦', 'ንጉሥ ሳኦልን ሲያከብር ሰግዷል (1ኛ ሳሙኤል 24 ፥8)።'),
  b('አቢግያ፦', 'የዳዊትን ቁጣ ለማብረድ ለርሱ ሰግዳለች (1ኛ ሳሙኤል 25 ፥23)።'),
  b('የሱነም ሴት፦', 'ነቢዩ ኤልሳዕ ልጇን ከሞት ባስነሣላት ጊዜ ለርሱ ሰግዳለች (2ኛ ነገሥት 4 ፥37) - የአክብሮትና የትሕትና ምልክት ነበር።'),
  b('በኢየሱስ ምሳሌ ላይ ያለው ባሪያ፦', 'ለጌታው ዕዳውን እንዲተው ሲለምን ሰግዷል (ማቴዎስ 18 ፥26) - የምሕረት ልመና ምልክት ነበር።'),
  b('ሰብአ ሰገል፦', 'ለሕፃኑ ኢየሱስ ሰግደውለታል (ማቴዎስ 2 ፥11) - ምንም እንኳ እርሱ አምላክ ቢሆንም ፣ በዚህ ቦታ የቀረበው እንደ ንጉሥ የአክብሮት ስግደት ሆኖም ጭምር ነው።'),
  b('ቆርኔሌዎስ፦', 'ቅዱስ ጴጥሮስን ባገኘው ጊዜ በፊቱ ወድቆ ሰግዷል ፤ ነገር ግን ጴጥሮስ **ተነሣ እኔም ሰው ነኝ** ብሎ ከልክሎታል (የሐዋርያት ሥራ 10 ፥25-26)። ጴጥሮስ የከለከለው የመለኮት አምልኮ መስሎት ነው። ነገር ግን ቆርኔሌዎስ የጀመረው ድርጊት (መጀመሪያ መስገዱ) በዚያን ዘመን ለአንድ ታላቅ ሰው የሚሰጥ የአክብሮት ምልክት ሊሆን እንደሚችል ያሳያል።'),
  p('እነዚህ ሁሉ ምሳሌዎች የሚያሳዩት **መስገድ** የሚለው ቃል በአምልኮ ብቻ እንደማይወሰን ነው።'),

  n('2. ለመላእክት መስገድ፦', 'በመጽሐፍ ቅዱስ ሰዎች ለመላእክት ሰግደዋል፦'),
  b('ሎጥ፦', 'ወደ ሰዶም ለመጡት ሁለት መላእክት በከተማይቱ ደጃፍ ላይ ሲያገኛቸው ሰግዷል (ዘፍጥረት 19 ፥1)።'),
  b('ኢያሱ፦', 'የአምላክ ሠራዊት አዛዥ መስሎ ለታየው መልአክ ሰግዷል (ኢያሱ 5 ፥14)።'),
  p('ምንም እንኳ በኋላ በራዕይ መጽሐፍ ላይ መላእክት ለሐዋርያው ዮሐንስ **ለእግዚአብሔር ብቻ ስገድ** በማለት አምልኮን ቢከለክሉም (ራዕይ 19 ፥10 ፤ 22 ፥9) ፣ ይህ የሚያሳየው ለመላእክት የሚገባው የአምልኮ ስግደት ሳይሆን የአክብሮት ስግደት መሆኑን ነው።'),

  n('3. ለተቀደሱ ነገሮች ወይም ቦታዎች መስገድ፦', 'በመጽሐፍ ቅዱስ ለእግዚአብሔር የተቀደሱና ከመገኘቱ ጋር የተያያዙ ነገሮችን ወይም ቦታዎችን ማክበር ተፈቅዷል።'),
  b('የቃል ኪዳኑ ታቦት፦', 'ይህ ታቦት እግዚአብሔር የሚገለጥበት የተቀደሰ ዕቃ ነበር (ዘጸአት 25 ፥22)። ኢያሱና የእስራኤል ሽማግሌዎች በአካን ኃጢአት ምክንያት በታቦቱ ፊት በምድር ላይ በግንባራቸው ወድቀው ሰግደዋል (ኢያሱ 7 ፥6) - ይህ ለእግዚአብሔርና ከመገኘቱ ጋር ለተያያዘው ቅዱስ ዕቃ የተሰጠ አክብሮት ነበር። መዝሙር 99 ፥5 ላይም፦'),
  q('አምላካችንን እግዚአብሔርን ከፍ ከፍ አድርጉ የእግሩንም መረገጫ ስፍራ ስገዱበት እርሱ ቅዱስ ነው።', 'መዝሙር 99 ፥5'),
  p('ይላል። የእግዚአብሔር **የእግሩ መረገጫ ስፍራ** ማለት የቃል ኪዳኑ ታቦት ወይም ከርሱ ጋር የተያያዙ ቅዱሳት ቦታዎች ናቸው። ለእነዚህ ቦታዎች **ስገዱ** መባሉ የሚያሳየው ለአካላዊ ቅዱስ ነገር መስገድ ተፈቅዶ እንደነበር ነው። ዳዊትም በታቦቱ ፊት በታላቅ መንፈሳዊ ቅንዓት ሲዘምርና ሲፈነድቅ ነበር (2ኛ ሳሙኤል 6 ፥14) ፤ ይህም የአክብሮት መገለጫ ነበር።'),
  b('ቤተ መቅደስ፦', 'ወደ ቤተ መቅደስ አቅጣጫ በመዞር ይጸለይና ይሰገድ ነበር (መዝሙር 5 ፥7 ፤ 138 ፥2)።'),
  b('የናሱ እባብ፦', 'እግዚአብሔር ሕዝቡን እባብ ሲነድፋቸው እንዲድኑበት ያዘዘው የናስ እባብ ምስል ፣ የእግዚአብሔር የመፈወስ ኃይል የተገለጠበት የተቀደሰ ዕቃ ነበር (ዘኍልቍ 21 ፥8-9)። ሰዎች ወደዚህ ምስል በመመልከት ይድኑ ነበር። ምንም እንኳ ይህ ምስል በኋላ ጣዖት እስኪመስል ድረስ ሕዝቡ ስሕተት ሲፈጽምበት ቢኖርም (2ኛ ነገሥት 18 ፥4) ፣ በመጀመሪያ እግዚአብሔር ለመንፈሳዊ ዓላማ የተጠቀመበትና ሰዎችም ወደ እርሱ በመመልከት የዳኑበት የተቀደሰ ዕቃ ነበር። ይህ ከመስቀል ጋር ይመሳሰላል ፤ መስቀል የድኅነታችን ምክንያት የሆነ የክርስቶስን መከራ የሚያስታውስ የተቀደሰ ምልክት ነው።'),
  b('ከቅዱሳን ጋር የተያያዙ ነገሮች፦', 'ሰዎች ከጳውሎስ አካል የነካውን ጨርቅ ወደ ሕሙማን በመውሰድ ይፈወሱ ነበር (የሐዋርያት ሥራ 19 ፥11-12)። ይህ የሚያሳየው የእግዚአብሔር ኃይል በቅዱሳኑ አማካይነት እንደሚሠራና ከነርሱ ጋር የተያያዙ ነገሮችም ክብርና መንፈሳዊ ኃይል ሊኖራቸው እንደሚችል ነው።'),

  // TODO: የዚህ መልስ ቀሪ ክፍል (ከመጨረሻው ስክሪንሾት በኋላ ያለው) እዚህ ይጨመር።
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

export default function ProtestantAnswer18Screen({ navigation }) {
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