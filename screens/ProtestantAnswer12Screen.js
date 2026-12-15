import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'ኃጢአትን መናዘዝ ያለብን በቀጥታ ለእግዚአብሔር ብቻ አይደለምን?';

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
  p('የኃጢአት ሥርየት የሚገኘው ከእግዚአብሔር ብቻ መሆኑን ቅድስት ኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን አጥብቃ ታምናለች። ነገር ግን ኃጢአት የሚያስከትለውን ሞትና ከእግዚአብሔር መለየትን ለማስወገድ ፣ ንስሐ ከገባን በኋላ ኃጢአታችንን ለካህን መናዘዝ ፣ ክርስቶስ ራሱ ለመረጣቸው ሐዋርያትና በዘመናት ሁሉ ለተተኳቸው የመሠረተው ፣ ለመዳንና ከእግዚአብሔር ጋር ለመታረቅ ፈጽሞ አስፈላጊ የሆነ የጸጋ መንገድ ነው።'),
  p('ማብራሪያ አንዳንድ ወገኖች ፣ እያንዳንዱ ሰው በቀጥታ ወደ እግዚአብሔር መቅረብና መናዘዝ ይችላልና ፣ ለምን ለካህን እንናዘዛለን? ካህን እንዴት ኃጢአት ይሰርያል? ይህ መጽሐፍ ቅዱሳዊ አይደለም በሚል አመለካከት የምሥጢረ ንስሐን አስፈላጊነት ይጠይቃሉ። ኦርቶዶክሳዊት ቤተ ክርስቲያን ግን ፣ ኃጢአት የሚሰርየው እግዚአብሔር ብቻ መሆኑን አምና ፣ ነገር ግን ኃጢአታችንን የምንናዘዝበትንና ሥርየትን የምንቀበልበትን መንገድ ራሱ ክርስቶስ በቤተ ክርስቲያኑ ውስጥ እንዳስቀመጠ ታስተምራለች።'),

  h('መጽሐፍ ቅዱስ ስለ ንስሐ ምሥጢርና ስለ ካህናት ሥልጣን የሚናገረው፦'),

  n('1. ክርስቶስ ለሐዋርያት የሰጠው ሥልጣን፦', 'ጌታችን ኢየሱስ ክርስቶስ ከሙታን ከተነሳ በኋላ ለደቀ መዛሙርቱ ተገልጦ እንዲህ አላቸው፦'),
  q('ይህንም ብሎ እፍ አለባቸውና፦ መንፈስ ቅዱስን ተቀበሉ። የኃጢአታቸውን ይቅር ያላችሁ ሁሉ ይቅር ይደረግላቸዋል ፤ የኃጢአታቸውን ያላስረዳችሁባቸው ሁሉ አልተፈቀደላቸውም አላቸው።', 'ዮሐንስ 20 ፥22-23'),
  p('ይህ ክፍል ለምሥጢረ ንስሐ መሠረት ነው። ጌታችን ራሱ ለሐዋርያት (በእነርሱም አማካይነት ለተተኳቸው ካህናት) ኃጢአትን የመፍታትና የማሰር ሥልጣን ሰጣቸው። ይህ ሥልጣን የካህናት የራሳቸው ሳይሆን ፣ ክርስቶስ የሰጣቸውና በመንፈስ ቅዱስ ኃይል የሚፈጽሙት ነው። ካህኑ የክርስቶስ ወኪል ሆኖ ይሠራል።'),

  n('2. የመንግሥት ቁልፎች፦', 'ጌታችን ለቅዱስ ጴጥሮስ፦'),
  q('...የመንግሥተ ሰማያትንም መክፈቻዎች እሰጥሃለሁ ፤ በምድር የምታስረው ሁሉ በሰማይ የታሰረ ይሆናል ፥ በምድርም የምትፈታው ሁሉ በሰማይ የተፈታ ይሆናል።', 'ማቴዎስ 16 ፥19'),
  p('ብሎታል። ይህ የማሰርና የመፍታት ሥልጣን ከኃጢአት ይቅርታ ጋር የተያያዘ ሲሆን ፣ ለቤተ ክርስቲያን (በሐዋርያትና በካህናት አማካይነት) የተሰጠ ነው። በማቴዎስ 18 ፥18 ላይ ደግሞ ለሁሉም ደቀ መዛሙርት በተመሳሳይ መልኩ ተሰጥቷል።'),

  n('3. እርስ በእርስ መናዘዝ፦', 'ሐዋርያው ያዕቆብ እንዲህ ይላል፦'),
  q('እርስ በእርሳችሁ ኑዛዜ ተናዘዙ ፥ ትፈወሱም ዘንድ እርስ በእርሳችሁ ጸልዩ...', 'ያዕቆብ 5 ፥16'),
  p('ይህ ክፍል ስለ መናዘዝ ሲናገር ለካህን መሆኑን በግልጽ ባይገልጽም ፣ ኃጢአትን ለሌላ ሰው መናዘዝ ከመጽሐፍ ቅዱስ ውጪ እንዳልሆነና ለመንፈሳዊ ፈውስ እንደሚረዳ ያሳያል። የምሥጢረ ንስሐ መናዘዝ የዚህ መጽሐፍ ቅዱሳዊ መርህ የተወሰነና በክርስቶስ ሥልጣን በተሰጣቸው ሰዎች ፊት የሚፈጸም ነው።'),

  n('4. ኃጢአትን ወደ ብርሃን ማምጣት፦', 'ኃጢአት በድብቅ ሲኖር ሥልጣን ያገኛል። ኃጢአትን በመናዘዝ ወደ ብርሃን ማምጣት የኃጢአትን ኃይል ይሰብራል፦'),
  q('እውነትን የሚያደርግ ግን ወደ ብርሃን ይመጣል...', 'ዮሐንስ 3 ፥21'),
  p('ለካህን መናዘዝ ፣ ኃጢአትን በመደበቅ ዲያብሎስ በእኛ ላይ የሚያገኘውን ሥልጣን ያሽራል።'),

  h('ለምን ለካህን እንናዘዛለን? (ነገረ መለኮታዊና ተግባራዊ ምክንያቶች)፦'),
  b('የሥርየት ማረጋገጫ፦', 'ንስሐ ከገባንና ከተጸጸትን በኋላ ፣ የእግዚአብሔርን ይቅርታ በካህኑ አፍ **ተሰርዮልሃል** ወይም **ተፈትተሃል** ተብሎ ሲነገረን ፣ መንፈሳዊ ማረጋገጫና ሰላም እናገኛለን። በቀጥታ ለእግዚአብሔር ስንናዘዝ የእርሱን ድምፅ ላንሰማ ወይም በይቅርታው ልንጠራጠር እንችላለን። በካህኑ አማካይነት የሚሰጠው ሥርየት ግን ተጨባጭና ከጥርጣሬ የሚያድን ነው።'),
  b('መንፈሳዊ መሪነትና ምክር፦', 'ካህናት የቤተ ክርስቲያን እረኞችና መንፈሳዊ አባቶች ናቸው። ኃጢአታችንን ስንናዘዝ ፣ ካህኑ በእግዚአብሔር ቃልና በቤተ ክርስቲያን ትምህርት መሠረት ተገቢውን ምክር ፣ ተግሳጽና መፍትሔ ይሰጠናል። ኃጢአትን ለማሸነፍ የሚረዳንን መንፈሳዊ ትምህርትና ተግባር እናገኛለን። በቀጥታ ለእግዚአብሔር ብቻ ስንናዘዝ ይህንን የሰው በሰው የመረዳዳትና የመመከር ዕድል እናጣለን።'),
  b('ተጠያቂነትና ትሕትና፦', 'ኃጢአትን ለሌላ ሰው መናዘዝ ትሕትናን ያስተምራል ፣ ድብቅ ኃጢአትንም ይዋጋል። በካህኑ ፊት በመናዘዝ ፣ ዳግመኛ ወደዚያ ኃጢአት ላለመመለስ የውስጥ ቁርጠኝነት ይፈጠራል። የኃጢአትን ኃይል ይሰብረዋል።'),
  b('ከቤተ ክርስቲያን ጋር መታረቅ፦', 'አብዛኛው ኃጢአት በእግዚአብሔር ላይ የሚፈጸም ጥፋት ቢሆንም ፣ በቤተ ክርስቲያን አካል ውስጥ ያለንን ህብረትም ያጎድፋል። ለካህኑ መናዘዝ ማለት ፣ በክርስቶስ አካል ውስጥ ያለውን ኃጢአት አምኖ ለቤተ ክርስቲያን መሪ በመናገር ፣ ከቤተ ክርስቲያንም ጋር መታረቅ ማለት ነው።'),

  h('የቅዱሳን አባቶች ትምህርትና ቅዱስ ትውፊት፦'),
  p('የቤተ ክርስቲያን አባቶች ሁሉ የምሥጢረ ንስሐን አስፈላጊነትና ኃጢአትን ለካህን መናዘዝ የሐዋርያዊ ትውፊት መሆኑን አጽንተዋል። ቅዱስ ዮሐንስ አፈወርቅ ስለ ካህናት ሥልጣን ሲናገር ፣ ጌታ የሰጣቸው የማሰርና የመፍታት ሥልጣን ከሰማያትም ይበልጣል እስከ ማለት ደርሷል። ቅዱስ ባስልዮስ ዘቂሳርያ ኃጢአትን መናዘዝ ያለብን በእግዚአብሔር ምሥጢራት ላይ ሥልጣን በተሰጣቸው ሰዎች ፊት እንደሆነ አስተምሯል። አውግስጢኖስም ኃጢአት ይቅር የሚሰረየው በቤተ ክርስቲያን ሥርዓት አማካይነት እንደሆነ ገልጿል። የጥንቷ ቤተ ክርስቲያን ታሪክ የሕዝብ ንስሐ እና በኋላም የግል ንስሐ መኖሩን ያሳያል ፣ ይህም የሚያሳየው መናዘዝ ሁልጊዜም የቤተ ክርስቲያን ልምምድ መሆኑን ነው።'),
  p('በቀጥታ ለእግዚአብሔር መጸለይና መናዘዝ አስፈላጊ ቢሆንም ፣ ለድኅነታችን ራሱ ክርስቶስ የመሠረተው መንገድ አለ። ዮሐንስ 20 ፥22-23 ላይ የሰጠው ሥልጣን ኃጢአትን መናዘዝ ለካህናት መሆኑን ያረጋግጣል። ለካህን መናዘዝ እግዚአብሔርን መተው ሳይሆን ፣ እርሱ ራሱ ባስቀመጠው ሥርዓት አማካይነት ወደ እርሱ መቅረብ ነው። ልክ በጥምቀትና በቁርባን ጸጋውን እንደሚሰጠን ሁሉ ፣ በንስሐ ምሥጢርም ኃጢአት ሥርየትን የሚሰጠን እርሱ ነው። ካህኑ የዚህ ምሥጢር አገልጋይ ነው። ይህ ትምህርት መጽሐፍ ቅዱሳዊ መሠረት ያለው ፣ በቅዱሳን አባቶች የተጠበቀና የቤተ ክርስቲያንም የማይቋረጥ ትውፊት ነው።'),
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

export default function ProtestantAnswer12Screen({ navigation }) {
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