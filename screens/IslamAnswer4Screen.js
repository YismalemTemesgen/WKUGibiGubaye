import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = "ኢየሱስ 'አምላኬ አምላኬ ለምን ተውኸኝ' ብሎ መጮኹ አምላክነቱን አይሽርም?";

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
  p("ክርስቶስ በመስቀል ላይ ሆኖ **አምላኬ አምላኬ ለምን ተውኸኝ** ማለቱ አምላክነቱን የሚክድ ሳይሆን ፣ ፍጹም ሰው መሆኑንና የሰውን ልጅ የውድቀት ዋጋ እየከፈለ መሆኑን የሚያሳይ ነው። በመጀመሪያ ደረጃ ፣ ክርስቶስ እየደገመው ያለው መዝሙር 21ን (በአንዳንድ ትርጉሞች 22) ነው። ይህ መዝሙር መሲሁ የሚቀበለውን መከራ በጥልቀት የሚተነብይ ሲሆን ፣ አይሁድ ይህን ቃል ሲሰሙ ትንቢቱ በእርሱ ላይ እየተፈጸመ መሆኑን እንዲረዱ የታሰበ ነው። **መተው** ሲባል መለኮት ከትስብእት ተለየ ማለት አይደለም ፤ መለኮት በሞቱ ጊዜ እንኳ ከሥጋውም ከነፍሱም አልተለየምና። አብም ከወልድ አልተለየም ፤"),

  q("እኔና አብ አንድ ነን", "ዮሐንስ 10፥30"),

  p("ብሏልና። ሊቃውንት ቤተ ክርስቲያን እንደሚያስተምሩት ፣ ጌታችን ይህንን የተናገረው በአዳም ቦታ ሆኖ ስለ አዳምና ስለ ልጆቹ ነው። አዳም በበደሉ ምክንያት ከገነት ተሰዶ አምስት ሺሕ አምስት መቶ ዘመን በሞትና በሲኦል ተይዞ ነበር ፤ ጌታችን የአዳምን ባሕርይ ተዋሕዶ ያንን የሰውን ልጅ የመከራ ጩኸት በራሱ አፍ አሰማ። ይህ ጩኸት የአቅም ማነስ ሳይሆን የድል ጩኸት ነው ፤ በዚያ መከራ ሞትን በሞቱ ደምስሶ የሰውን ልጅ ወደ ቀድሞ ክብሩ መልሶታልና።"),

  p("በኦርቶዶክስ ተዋሕዶ ትምህርት መሠረት ፣ ክርስቶስ ከሁለት ባሕርይ አንድ ባሕርይ ፣ ከሁለት አካል አንድ አካል ነው (አንዲት የሥግው ቃል ባሕርይ ፤ One Incarnate Nature of God the Word)። መለኮት በባሕርዩ ሕማምና ሞት የማይሰማማው ቢሆንም ፣ በተዋሕዶ የሥጋ ገንዘብ ለቃል ስለሆነ **አምላክ በሥጋ ተሰቀለ ፣ በሥጋ ሞተ** እንላለን። ይህ ፍጹም ፍቅር እንጂ የአምላክነት መጉደል አይደለም። አምላክነቱና ሰውነቱ ሳይቀላቀሉ ፣ ሳይለወጡና ሳይከፋፈሉ አንድ ሆነዋል። በመሆኑም በመስቀል ላይ የጮኸው ያው አንዱ ክርስቶስ ነው። ይህ ጩኸት የሰውነቱን ድካም በመለኮቱ ኃይል ቀድሶ ፣ እኛን ከአምላክ ጋር ያስታረቀበት ታላቅ የቤዛነት ምሥጢር ነው። አምላክ ራሱን አይተውም ፤ ነገር ግን ሰው የሆነው አምላክ የተተወውን የሰውን ልጅ ጩኸት ተካፍሎ ከወደቀበት ሊያነሣው መጣ።"),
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

export default function IslamAnswer4Screen({ navigation }) {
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