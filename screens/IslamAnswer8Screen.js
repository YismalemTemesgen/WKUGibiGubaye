import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'መጽሐፍ ቅዱስ በየዘመኑ የተበረዘ (ተህሪፍ) መሆኑን ልዩነቶቹ አያሳዩም?';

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
  p("መጽሐፍ ቅዱስ አልተበረዘም ፤ **ተህሪፍ** የሚለው ክስ ታሪካዊና ሳይንሳዊ ማስረጃ የሌለው የኋለኛው ዘመን ክስ ነው። በመጀመሪያ ደረጃ ፣ መጽሐፍ ቅዱስ ከመሐመድ በፊት በዓለም ዙሪያ ተሰራጭቶ ነበር። በላቲን ፣ በግሪክ ፣ በኮፕቲክ ፣ በግዕዝና በሶሪያ ቋንቋዎች ተተርጉሞ በየአህጉሩ በሚገኙ ቤተ ክርስቲያናት ውስጥ ይገኝ ነበር። እነዚህን ሁሉ መጻሕፍት ሰብስቦ በአንድ ዓይነት ለመለወጥ የሚችል ምድራዊ ኃይል አልነበረም።"),

  p("ሁለተኛ ፣ በ1947 ዓ.ም በሙት ባሕር አቅራቢያ (Dead Sea Scrolls) የተገኙት ጥንታውያን ጥቅልሎች ፣ ዛሬ በእጃችን ያለው መጽሐፍ ቅዱስ ከ2000 ዓመት በፊት ከነበረው ጋር አንድ መሆኑን አረጋግጠዋል።"),

  p("ሦስተኛ ፣ የወንጌል ልዩነቶች የምንላቸው **ተቃርኖዎች** ሳይሆኑ **የአመለካከት ልዩነቶች** ናቸው። ለምሳሌ አራት ሰዎች የአንድን ንጉሥ ታሪክ ቢጽፉ ፣ አንዱ ስለ ንግግሩ ፣ ሌላው ስለ ጦርነቱ ፣ ሌላው ስለ ደግነቱ ቢያተኩሩና ጥቃቅን ዝርዝሮች ቢለያዩ ታሪኩ ተበረዘ አይባልም ፤ ይልቁንም ታሪኩን ከተለያዩ አቅጣጫዎች ያጠናክሩታል። መጽሐፍ ቅዱስ በሺዎች የሚቆጠሩ ጥንታውያን ቅጂዎች (Manuscripts) አሉት። በእነዚህ ቅጂዎች መካከል የሚታዩት ልዩነቶች የፊደላት ወይም የቃላት አቀማመጥ እንጂ መሠረታዊውን ዶግማ የሚቀይሩ አይደሉም።"),

  p("እግዚአብሔር ቃሉን የመጠበቅ ኃይል አለው ፤ **ሰማይና ምድር ያልፋሉ ፣ ቃሌ ግን አያልፍም** ብሏልና። መጽሐፍ ቅዱስ ተበርዟል ካልን ፣ አምላክ ቃሉን መጠበቅ አልቻለም ማለታችን ስለሆነ ለአምላክ ስድብ ነው። በተጨማሪም ቁርአን ራሱ መጽሐፍ ቅዱስን **ብርሃንና መመሪያ** (ሂዳያህ) በማለት ይጠራዋል (ሱራ 5:44, 46)። ቁርአን በወረደበት ዘመን መጽሐፍ ቅዱስ ተበርዞ ቢሆን ኖሮ ፣ ቁርአን ሰዎች ወደ መጽሐፍ ቅዱስ እንዲሄዱ ባላዘዘ ነበር። ስለዚህ የመጽሐፍ ቅዱስ መበረዝ የፖለቲካ ክስ እንጂ እውነት አይደለም።"),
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

export default function IslamAnswer8Screen({ navigation }) {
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