import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'ቀደምት ቅጂዎች ስለጠፉ መጽሐፍ ቅዱስ ሊታመን ይችላል?';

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
  p(`ይህ ጥያቄ ከቀደመው ጋር የተያያዘ ሲሆን መልሱም ተመሳሳይ ነው። መጽሐፍ ቅዱስ እጅግ በጣም ሊታመን የሚችል ጥንታዊ መጽሐፍ ነው።`),

  b(`የማስረጃ ብዛትና ጥንታዊነት፦`, `ከላይ እንደተገለጸው ፣ እጅግ በጣም ብዙ (በሺዎች የሚቆጠሩ) እና በጣም ጥንታዊ የሆኑ (እስከ 2ኛው መቶ ክፍለ ዘመን የሚደርሱ) የመጽሐፍ ቅዱስ ቅጂዎች አሉን። ይህ ከማንኛውም ሌላ ጥንታዊ መጽሐፍ (ለምሳሌ ፦ የሆሜር ኢሊያድ ፣ የታሲተስ ታሪኮች ፣ የቄሳር ጽሑፎች) ካሉት ቅጂዎች ብዛትና ጥንታዊነት አንጻር ሲታይ እጅግ የላቀ ነው። የማንኛውም ጥንታዊ መጽሐፍ የመጀመሪያው የተጻፈበት ብራና ወይም ፓፒረስ ዛሬ የለም ፤ ይህ የመጽሐፍ ቅዱስ ብቻ ሳይሆን የቁርአንንም ጨምሮ የሁሉም ጥንታዊ ጽሑፎች እውነታ ነው። ዋናው ነገር ፣ ከዋናው ጽሑፍ የተገለበጡ አስተማማኝና ጥንታዊ ቅጂዎች መኖራቸው ነው። በዚህ ረገድ መጽሐፍ ቅዱስ ተወዳዳሪ የለውም።`),

  b(`የጽሑፍ ወጥነት ፦`, `የጽሑፍ ተቺዎች ያሉትን እጅግ በርካታ ቅጂዎች በማነጻጸር የመጀመሪያውን የአዲስ ኪዳን ጽሑፍ ምን ይመስል እንደነበር ከ99% በላይ በሆነ እርግጠኝነት መናገር ችለዋል። ያሉት ጥቃቅን ልዩነቶች በዋና ዋና አስተምህሮዎች ላይ ምንም ለውጥ አያመጡም።`),

  b(`ታሪካዊና አርኪዮሎጂያዊ ድጋፍ፦`, `የመጽሐፍ ቅዱስ ታሪካዊ ዘገባዎች ከሌሎች የታሪክ ምንጮችና ከአርኪዮሎጂ ግኝቶች ጋር የሚጣጣሙ መሆናቸው አስተማማኝነቱን የበለጠ ያረጋግጣል።`),

  b(`የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ቀኖና፦`, `ቤተ ክርስቲያናችን የራሷ የሆነ የመጽሐፍ ቅዱስ ቀኖና (81 መጻሕፍትን ያካተተ) ያላት ሲሆን ፣ እነዚህን መጻሕፍት በመንፈስ ቅዱስ ምሪት ለዘመናት ስትጠቀምባቸው ኖራለች። የእነዚህ መጻሕፍት ግዕዝ ትርጉሞችም እጅግ ጥንታዊና ለትክክለኛው ጽሑፍ ምስክር ናቸው። ስለዚህ “ቀደምት ቅጂዎች ጠፍተዋል” የሚለው ሀሳብ ትክክል አይደለም።`),

  p(`ምንም እንኳን የመጀመሪያዎቹ ጸሐፊዎች በእጃቸው የጻፏቸው ዋና ሰነዶች ባይኖሩንም ፣ ከእነርሱ የተገለበጡ እጅግ በጣም ጥንታዊ እና እጅግ በጣም ብዙ ቅጂዎች ስላሉን የመጽሐፍ ቅዱስን ይዘት በአስተማማኝ ሁኔታ ማወቅ እንችላለን። የመጽሐፍ ቅዱስ ጽሑፋዊ ማስረጃዎች አስተማማኝነቱን በማያሻማ ሁኔታ ያረጋግጣሉ። ቃሉን እንደሚጠብቅ የገባው አምላካዊ ቃል ኪዳን ደግሞ ዋስትናችን ነው።`),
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

export default function IslamAnswer29Screen({ navigation }) {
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