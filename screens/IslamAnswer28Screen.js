import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'መጽሐፍ ቅዱስ ተበርዟል?';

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
  p(`ይህ ክስ ምንም ዓይነት ታሪካዊና ጽሑፋዊ መረጃ የሌለው ውንጀላ ነው። በመጀመሪያ ደረጃ ፣ እግዚአብሔር ቃሉን እንደሚጠብቅ ቃል ገብቷል (ኢሳ 40፥8 ፤ ማቴ 24፥35 ፤ 1ጴጥ 1፥25)። ሁሉን ማድረግ የሚችለው አምላክ ቃሉ እንዳይበረዝ መጠበቅ እንዴት ያቅተዋል?`),

  p(`በሁለተኛ ደረጃ ፣ የመጽሐፍ ቅዱስ የጽሑፍ ማስረጃዎች እጅግ በጣም ብዙና አስተማማኝ ናቸው።`),

  b(`የብሉይ ኪዳን አስተማማኝነት፦`, `አይሁድ የብሉይ ኪዳንን ቅዱሳት መጻሕፍት በከፍተኛ ጥንቃቄና ትጋት ሲገለብጡ ኖረዋል። በ1947 የተገኙት የሙት ባሕር ጥቅልሎች ከክርስቶስ ልደት በፊት ከ250 ዓ.ዓ. ጀምሮ የነበሩ የብሉይ ኪዳን ክፍሎችን የያዙ ሲሆን ፣ ይዘታቸው ዛሬ ካለን የብሉይ ኪዳን ቅጂዎች ጋር ሲነጻጸር አስደናቂ ተመሳሳይነት አለው። ይህም ብሉይ ኪዳን ለዘመናት ሳይበረዝ በትክክል መተላለፉን ያረጋግጣል።`),

  b(`የአዲስ ኪዳን አስተማማኝነት፦`, `በሺዎች የሚቆጠሩ (ከ5,800 በላይ) የግሪክኛ የአዲስ ኪዳን ቅጂዎች አሉን። በተጨማሪም በአስር ሺዎች የሚቆጠሩ የጥንት ትርጉሞች (ላቲን ፣ ሶርያ ፣ ቅብጢ ፣ አርመንኛ ፣ ግዕዝ ወዘተ) አሉን። ከእነዚህ መካከል ጥንታዊ የሆኑት የ2ኛው መቶ ክፍለ ዘመን መጀመሪያ አካባቢ የተገኙ የብራና ቁርጥራጮች (ለምሳሌ P52 John Rylands Papyrus) እና ከ4ኛውና 5ኛው መቶ ክፍለ ዘመን የሆኑ ሙሉ መጻሕፍት ይገኙበታል። የኢትዮጵያ ቤተ ክርስቲያን የምትኮራባቸው የጋሮማ ገዳም ወንጌላትም ከ4ኛው-6ኛው መቶ ክፍለ ዘመን ሊሆኑ እንደሚችሉ ጥናቶች ያሳያሉ። እነዚህ ሁሉ ቅጂዎች በመካከላቸው ከፍተኛ የሆነ የይዘት ስምምነት ያሳያሉ። ያሉት ልዩነቶች በአብዛኛው ጥቃቅን የስህተት ግድፈቶች ወይም የቃላት ቅደም ተከተል መለዋወጥ ሲሆኑ ፣ እነዚህ ልዩነቶች ምንም ዓይነት መሠረታዊ የክርስትና አስተምህሮን (የክርስቶስን አምላክነት ፣ የሥላሴን አንድነትና ሥስትነት ፣ የትንሣኤ እውነተኝነት ፣ የመዳንን መንገድ ወዘተ) አይለውጡም።`),

  b(`የቤተ ክርስቲያን አባቶች ምስክርነት፦`, `ከ2ኛው እስከ 4ኛው መቶ ክፍለ ዘመን የነበሩ የቤተ ክርስቲያን አባቶች (ለምሳሌ ፦ ቀሌምንጦስ ዘሮም ፣ ኢግናጥዮስ ዘአንጾኪያ ፣ ፖሊካርፕ ዘሰምርኔስ ፣ ጀስቲን ማርተር ፣ አይሬኒየስ ፣ ተርቱሊያን ፣ አትናቴዎስ ፣ አውግስጢኖስ) በጽሑፎቻቸው ውስጥ አዲስ ኪዳንን በስፋት ጠቅሰዋል። የእነዚህ አባቶች ጥቅሶች ዛሬ ካለን የአዲስ ኪዳን ጽሑፍ ጋር ተመሳሳይ ናቸው። ይህም የሚያሳየው አዲስ ኪዳን ከእስልምና መምጣት ከብዙ መቶ ዓመታት በፊት ዛሬ ባለበት ይዘት ይታወቅና ጥቅም ላይ ይውል እንደነበር ነው።`),

  p(`በሦስተኛ ደረጃ ፣ የመበረዝ ክስ አመክንዮአዊ አይደለም።`),

  b(``, `መጽሐፍ ቅዱስ ተበርዟል የሚለው ክስ መቼ ፣ የት ፣ በማን ፣ እና የትኛው ክፍል እንደተበረዘ ማስረጃ ማቅረብ ይጠይቃል። እስካሁን ለዚህ የቀረበ አንዳችም ታሪካዊ መረጃ የለም።`),

  b(``, `ክርስትና ገና ከጅምሩ በተለያዩ የዓለም ክፍሎች (ሶርያ ፣ ግብጽ ፣ ፍልስጤም ፣ ግሪክ ፣ ሮም ፣ ኢትዮጵያ ፣ አርመን ወዘተ) ተሰፋፍቶ ነበር። እነዚህ ሁሉ የተለያዩ አብያተ ክርስቲያናት የያዟቸውን በሺዎች የሚቆጠሩ ቅጂዎች ሁሉ በአንድ ጊዜ ፣ በአንድ ሴራ ፣ ተመሳሳይ በሆነ መንገድ መለወጥ እንዴት ይቻላል? ይህ ፈጽሞ የማይቻል ነገር ነው።`),

  b(``, `ቁርአን ራሱ (ከላይ እንደተጠቀሰው በሱራ 5:47 እና 5:68) ክርስቲያኖችና አይሁዶች በወቅቱ የነበራቸውን መጻሕፍት እንዲከተሉና በእነርሱም እንዲፈረዱ ያናግራል። መጻሕፍቱ በወቅቱ ተበርዘው ከነበሩ ይህ እንዴት ትርጉም ይሰጣል? ስለዚህ የመጽሐፍ ቅዱስ መበረዝ ክስ ታሪካዊ ፣ ጽሑፋዊና አመክንዮአዊ መሠረት የሌለው ነው።`),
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

export default function IslamAnswer28Screen({ navigation }) {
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