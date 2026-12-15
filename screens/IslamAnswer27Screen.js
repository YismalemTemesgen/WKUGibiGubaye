import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'ቁርአን መጽሐፍ ቅዱስን ለመተካት የመጣ ነው?';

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
  p(`ይህ ፍጹም ስህተት የሆነና መሠረት ቢስ የሆነ መረዳት ነው። መጽሐፍ ቅዱስ ራሱ የእግዚአብሔር ቃል ዘላለማዊና የማይለወጥ መሆኑን ይመሰክራል። ጌታችንና መድኃኒታችን ኢየሱስ ክርስቶስ በማቴዎስ ወንጌል 5፥17-18 ላይ`),

  q(`“እኔ ሕግንና ነቢያትን ለመሻር የመጣሁ አይምሰላችሁ ፤ ልፈጽም እንጂ ለመሻር አልመጣሁም። እውነት እላችኋለሁ ÷ ሰማይና ምድር እስኪያልፍ ድረስ ÷ ከሕግ አንዲት የውጣ ወይም አንዲት ነጥብ ከቶ አታልፍም ÷ ሁሉ እስኪፈጸም ድረስ።”`),

  p(`በማለት ተናግሯል። ይህም የሚያሳየው የቀደመው ኪዳን በአዲስ ኪዳን መፈጸሙን እንጂ መሻሩን ወይም መተካቱን አይደለም። በተጨማሪም በማቴዎስ 24፥35`),

  q(`ሰማይና ምድር ያልፋሉ ቃሌ ግን አያልፍም`),

  p(`በማለት የቃሉን ዘላለማዊነት አረጋግጧል። ነቢዩ ኢሳይያስም በትንቢቱ 40፥8 ላይ`),

  q(`ሣሩ ይደርቃል አበባውም ይረግፋል የአምላካችን ቃል ግን ለዘላለም ጸንታ ትኖራለች።`),

  p(`ብሏል። ሐዋርያው ጴጥሮስም ይህንኑ ቃል በመጀመሪያ መልእክቱ 1፥24-25 ላይ በመጥቀስ`),

  q(`ለእናንተ የተሰበከው ቃል ይኸው ነው።`),

  p(`በማለት የጌታ ቃል ሕያውና ለዘላለም የሚኖር መሆኑን አጽንቷል።`),

  p(`በተጨማሪም ቁርአን ራሱ መጽሐፍ ቅዱስን (ተውራትና ኢንጂልን) ከመምጣቱ በፊት እንደ`),

  q(`መመሪያና ብርሃን`),

  p(`አድርጎ ይጠቅሳቸዋል። ለምሳሌ`),

  q(`በሱራ 5፥44 ላይ ስለ ተውራት ሲናገር “We revealed the Torah with guidance and light...” ይላል ፤ በሱራ 5፥46 ላይ ስለ ኢንጂል ሲናገርም “...We gave him the Gospel with guidance and light, confirming the Torah before it...” ይላል። እንዲያውም በዚሁ ሱራ 5፥47 ላይ “Let the People of the Gospel judge by what Allah has revealed therein.” በማለት የወንጌል ሰዎች (ክርስቲያኖች) በወንጌል እንዲፈረዱ ያዛል። በሱራ 5፥68 ላይ ደግሞ “Say, "O People of the Scripture, you stand on nothing until you uphold the Torah and the Gospel and what has been revealed to you from your Lord."” በማለት የአይሁድና የክርስቲያኖችን መጻሕፍት ካልተከተሉ በቀር በምንም ላይ እንዳልቆሙ ይናገራል።`),

  p(`እነዚህ የቁርአን አንቀጾች የሚያሳዩት መጽሐፍ ቅዱስ በቁርአን ጊዜ እንደ ትክክለኛና መመሪያ ሰጪ የእግዚአብሔር ቃል ይታይ እንደነበር ነው። ለመተካት የመጣ ቢሆን ኖሮ ወይም የተበረዘ ቢሆን ኖሮ`),

  q(`በውስጡ ባለው ፍረዱ`),

  p(`ወይም`),

  q(`እስክታጸኑት ድረስ በምንም ላይ አልቆማችሁም`),

  p(`ተብሎ ባልተነገረም ነበር። በሱራ 10፥94 ላይ መሐመድ በተገለጠላቸው ነገር ላይ ጥርጣሬ ካደረባቸው ከእርሳቸው በፊት መጽሐፍን የሚያነቡትን (ክርስቲያኖችንና አይሁዶችን) እንዲጠይቁ ይነግራቸዋል ፤`),

  q(`So if you are in doubt, [O Muhammad], about that which We have revealed to you, then ask those who have been reading the Scripture before you.`),

  p(`ይህ እንዴት ሊሆን ይችላል የተበረዘና የተተካ መጽሐፍ የሚያነቡ ሰዎችን እውነትን እንዲጠይቁ መታዘዝ? ስለዚህ ቁርአን መጽሐፍ ቅዱስን ሊተካ አልመጣም ፤ ይልቁንም በቀደሙት መጻሕፍት ላይ እምነት የነበረው ይመስላል። ክርስትና የብሉይ ኪዳንን ፍጻሜ በአዲስ ኪዳን እንጂ መሻርን አያስተምርም።`),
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

export default function IslamAnswer27Screen({ navigation }) {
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