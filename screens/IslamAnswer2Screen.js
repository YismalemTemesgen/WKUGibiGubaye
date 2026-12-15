import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = "ኢየሱስ በግልጽ 'እኔ አምላክ ነኝና አምልኩኝ' የሚል ቃል የት ተናገረ?";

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
  p("ይህ ጥያቄ **አምላክ ነኝና አምልኩኝ** የሚል ትእዛዝ በቃላት ደረጃ ብቻ የሚፈልግ ሲሆን ፣ የመጽሐፍ ቅዱስን የአጻጻፍ ስልትና የክርስቶስን መለኰታዊ ተግባራት ሆን ብሎ ችላ ይላል። እግዚአብሔር አምላክነቱን የሚገልጸው እንደ ሰው በማንነት መታወቂያ ሳይሆን በሥልጣኑና በባሕርዩ ነው። ክርስቶስ አምላክነቱን በቃላት ብቻ ሳይሆን ፣ አምላክ ብቻ ሊያደርጋቸው በሚችላቸው ሥራዎች በተግባር አረጋግጧል።"),

  /* 1 */
  n("1. የመለኮታዊ ስም ባለቤትነትና የባሕርይ አምላክነት (The Eternal **I AM**)", "ክርስቶስ በዮሐንስ ወንጌል ላይ"),
  q("እውነት እውነት እላችኋለሁ ÷ አብርሃም ሳይወለድ እኔ አለሁ (I Am)"),
  p("(ዮሐ 8:58) በማለት ፣ እግዚአብሔር ለሙሴ የገለጠውን **እኔ ነኝ** የሚለውን ዘላለማዊ ስም ለራሱ ወስዷል። ይህ አገላለጽ በራዕይ መጽሐፍ ላይ"),
  q("ፊተኛውና መጨረሻው ሕያውም እኔ ነኝ"),
  p("(ራዕ 1:17) ከሚለው መለኮታዊ አዋጅ ጋር በቀጥታ ይገናኛል። ተጨማሪ ማስረጃዎች፦"),
  q("እኔና አብ አንድ ነን", 'ዮሐ 10:30'),
  q("እኔን ያየ አብን አይቷል", 'ዮሐ 14:9'),
  q("ቃልም እግዚአብሔር ነበረ", 'ዮሐ 1:1'),
  q("ሁሉ በእርሱ ሆነ", 'ዮሐ 1:3'),

  /* 2 */
  n("2. አምልኮን መቀበሉና የአምልኮ ባለቤትነቱ", "ክርስቶስ **አምልኩኝ** የሚል ቃል በቃላት ደረጃ ባይናገርም ፣ ሰዎችና መላእክት ሲሰግዱለት ግን በሙሉ ሥልጣን ተቀብሏል።"),
  q("ጌታዬና አምላኬ", 'ዮሐ 20:28'),
  q("በእውነት የእግዚአብሔር ልጅ ነህ ብለው ሰገዱለት", 'ማቴ 14:33'),
  q("ጌታ ሆይ አምናለሁ አለው ፤ ሰገደለትም", 'ዮሐ 9:38'),
  q("የእግዚአብሔር መላእክት ሁሉ ለእርሱ ይስገዱ", 'ዕብ 1:6'),
  q("በኢየሱስ ስም ይንበረከኩ ዘንድ", 'ፊል 2:10'),

  /* 3 */
  n("3. ኃጢአትን ይቅር የማለትና የፈራጅነት ሥልጣን", "ኃጢአትን ይቅር የሚል አምላክ ብቻ እንደሆነ መጽሐፍ ቅዱስም ቁርአንም (ሱራ 3:135) ይስማማሉ። ክርስቶስ ግን የአምላክን ብቸኛ ሥልጣን ለራሱ አድርጓል፦"),
  q("ኃጢአትህ ተሰረየችልህ", 'ማር 2:5'),
  q("ኃጢአትን ይቅር የማለት ሥልጣን እንዳለኝ ታውቁ ዘንድ", 'ማቴ 9:6'),
  q("ፍርድን ሁሉ ለወልድ ሰጠው", 'ዮሐ 5:22'),
  q("በሕያዋንና በሙታን ላይ ሊፈርድ ያለው", '2 ጢሞ 4:1'),
  q("ሁላችን በክርስቶስ የፍርድ ወንበር ፊት ልንቆም ይገባናልና", '2 ቆሮ 5:10'),

  /* 4 */
  n("4. በዮሐንስ ራዕይ የተገለጠው ፍጹም አምላክነት", "በራዕይ መጽሐፍ ላይ ክርስቶስ ራሱን የሚገልጽባቸው ስሞች **ለአምላክ ብቻ** የሚገቡ ናቸው፦"),
  q("አልፋና ኦሜጋ ÷ መጀመሪያውና መጨረሻው ÷ ፊተኛውና ኋለኛው እኔ ነኝ", 'ራዕ 22:13'),
  q("ፊተኛውና መጨረሻው ሕያውም እኔ ነኝ", 'ራዕ 1:17'),
  q("የነገሥታት ንጉሥና የጌታዎች ጌታ", 'ራዕ 19:16'),
  q("በዙፋኑ ላይ ለተቀመጠው (ለአብ) ለበጉም (ለወልድ) ምርቃትና ክብር ምስጋናም ኃይልም ይሁን", 'ራዕ 5:13'),

  /* 5 */
  n("5. ተጨማሪ መጽሐፍ ቅዱሳዊ ማስረጃዎች", ""),
  q("በእርሱ የመለኰት ሙላት ሁሉ በሰውነት ተገልጦ ይኖራልና", 'ቆላ 2:9'),
  q("እርሱ ከሁሉ በላይ ሆኖ ለዘላለም የተባረከ አምላክ ነው", 'ሮሜ 9:5'),
  q("እውነተኛ አምላክና የዘላለም ሕይወት ነው", '1 ዮሐ 5:20'),
  q("ታላቁን የአምላካችንንና የመድኃኒታችንን የኢየሱስ ክርስቶስን ክብር መገለጥ", 'ቲቶ 2:13'),

  /* 6 */
  n("6. የማጠቃለያ ሞጋች ጥያቄ", "ሙስሊሞች **እኔ አምላክ ነኝ** የሚል ቃል በቃላት ደረጃ ካልተጻፈ አንቀበልም ይላሉ። ሆኖም ግን አላህ በቁርአን **እኔ አምላክ ነኝ** ስላለ ብቻ ሳይሆን ፣ ሰማይና ምድርን በመፍጠሩና በመፍረዱ አምላክነቱ ይታወቃል። ክርስቶስ ደግሞ ዓለም በእርሱ እንደተፈጠረ (ዮሐ 1:3) ፣ ነፋሳትን እንደሚገስጽ (ማቴ 8:26) እና ሙታንን እንደሚያስነሳ (ዮሐ 11:43) ተጽፏል። እነዚህን ሁሉ አምላካዊ ሥራዎች እየሠራ **አምላክ ነኝ አላለም** ማለት እውነትን መሸፈን ነው። ክርስቶስ አምላክ ካልሆነ አምልኰን መቀበሉና ኃጢአትን ይቅር ማለቱ ታላቅ ስድብ በሆነ ነበር ፤ እርሱ ግን እውነተኛ አምላክ ስለሆነ በሥልጣን አደረጋቸው።"),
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
          <Rich text={block.title} style={s.lead} />
          {block.text ? <Text> </Text> : null}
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

export default function IslamAnswer2Screen({ navigation }) {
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