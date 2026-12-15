import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'ኢየሱስ ክርስቶስ ነብይ ብቻ አይደለም?';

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
  p("ይህንን ጥያቄ ስንመልስ ፣ በመጀመሪያ አንድ መሠረታዊ ነገር ግልጽ ማድረግ ያስፈልጋል፦ እኛ ክርስቲያኖች ጌታችን ኢየሱስ ክርስቶስን ነቢይ ብለን ስንጠቅስ ፣ ይህ ከእስልምና ወገን እንደሚታሰበው እርሱን ነቢይ ብቻ አድርገን ደረጃውን ዝቅ ለማድረግ ፍጹም አይደለም። እንዲያውም መጽሐፍ ቅዱስ ራሱ እርሱ የነቢይነትን ሥራ እንደሠራና በሕዝቡም ዘንድ እንደ ነቢይ እንደታየ ይመሰክራል፦"),

  q("ሙሴ “አምላክህ እግዚአብሔር ከአንተ መካከል ከወንድሞችህ እንደ እኔ ያለ ነቢይ ያስነሣልሃል ፤ እርሱን ትሰሙታላችሁ።” (ዘዳግም 18 ÷15) በማለት የተናገረው ትንቢት በጌታችን እንደተፈጸመ እናምናለን (የሐዋርያት ሥራ 3 ÷22)።\n• ሕዝቡም ተአምራቱን ሲያዩ “ታላቅ ነቢይ በእኛ መካከል ተነሥቶአል” (ሉቃስ 7 ÷16) ብለዋል።\n• ሳምራዊቷ ሴትም ማንነቱን ስላልተረዳች “ጌታ ሆይ ÷ አንተ ነቢይ እንደ ሆንህ አያለሁ” (ዮሐንስ 4 ÷19) ብላለች።"),

  p("ነገር ግን ፣ ይህ የነቢይነት ገጽታ የጌታችንን ሙሉና እውነተኛ ማንነት ፈጽሞ አይገልጽም። እርሱ የነቢይነትን ሚና ተወጥቷል ፤ ነገር ግን ማንነቱ ከዚህ እጅግ የላቀና የከበረ ነው።"),

  p("ከእስልምና ወገን የሚነሣው ዋነኛ መከራከሪያ ኢየሱስ ልክ እንደ ሙሴ ፣ እንደ ኢብራሂም ወይም እንደ ነቢዩ ሙሐመድ ያለ ነቢይ ብቻ ነው የሚል ነው። ይህ ግን የክርስትናን አስተምህሮና የመጽሐፍ ቅዱስን ሙሉ ምስክርነት የሚጻረር ነው። ጌታችን ኢየሱስ ክርስቶስ ከማናቸውም ነቢይ ማንነት እጅግ የላቀ ፣ የከበረና ልዩ የሆነው ለምንድን ነው? ልዩነቶቹን በዝርዝር እንመልከት፦"),

  b("የመልእክቱ ምንጭና ማንነት፦", "ነቢያት የእግዚአብሔርን ቃል ተቀብለው የሚያስተላልፉ የሰው ልጆችና መልእክተኞች ናቸው። ኢየሱስ ክርስቶስ ግን ራሱ ቃል ነው ፤ በመጀመሪያ የነበረው ፣ በእግዚአብሔር ዘንድ የነበረው ፣ ራሱም እግዚአብሔር የነበረው ቃል ሥጋ የሆነው ነው (ዮሐንስ 1 ÷1, 14)። እርሱ የእግዚአብሔርን መልእክት ማምጣት ብቻ ሳይሆን ፣ ራሱ የእግዚአብሔር ሕያው ቃልና መገለጥ ነው። ነቢያት ስለ እውነት ሲመሰክሩ ፣ እርሱ ግን **እኔ መንገድና እውነት ሕይወትም ነኝ** (ዮሐንስ 14 ÷6) ብሏል።"),

  b("ሥልጣንና ጌትነት፦", "ነቢያት የእግዚአብሔር ታማኝ ባሮች ነበሩ። ኢየሱስ ክርስቶስ ግን የነቢያት ጌታ ነው (ማቴዎስ 22 ÷41-45 ፤ ዮሐንስ 13 ÷13)። እርሱ **አብ በወልድ እንዲከበር ÷ በስሜ የምትለምኑትን ሁሉ አደርገዋለሁ።** (ዮሐንስ 14 ÷13) በማለት መለኮታዊ ሥልጣኑን ገልጿል። ራሱም **እኔና አብ አንድ ነን** (ዮሐንስ 10 ÷30) በማለት ከአብ ጋር ያለውን መለኮታዊ አንድነትና ሥልጣን ተናግሯል።"),

  b("ኃጢአትን ይቅር የማለት ሥልጣን፦", "ማንም ነቢይ ኃጢአትን ይቅር የማለት ሥልጣን አልነበረውም ፤ ይህ የአምላክ ብቻ ሥራና ሥልጣን ነውና። ኢየሱስ ክርስቶስ ግን ሽባውን ሰው **ልጄ ሆይ ÷ ኃጢአትህ ተሰረየችልህ** ብሎታል ፤ በዚህ ጊዜ ጻፎች **ይህ ሰው ስለ ምን እንደዚህ ያለ ስድብ ይናገራል? ከአንዱ ከእግዚአብሔር በቀር ኃጢአትን ሊያስተሰርይ ማን ይችላል?** ብለው በልባቸው ሲያስቡ ፣ ጌታችን ኃጢአትን ይቅር የማለት ሥልጣን እንዳለው በተግባር አሳይቷል (ማርቆስ 2 ÷5-12)። ይህ እርሱ ከተራ ነቢያት እጅግ የላቀ ፣ መለኮታዊ ሥልጣን ያለው መሆኑን ያረጋግጣል።"),

  b("መለኮታዊ ባሕርይና አምልኮ፦", "ነቢያት ፍጡራንና ሰዎች ሲሆኑ ፣ ኢየሱስ ክርስቶስ ግን እውነተኛ አምላክ ነው (ዮሐንስ 1 ÷1 ፤ ዮሐንስ 20 ÷28 ፤ ፊልጵስዩስ 2 ÷6 ፤ ቲቶ 2 ÷13 ፤ ዕብራውያን 1 ÷8)። ስለዚህም አምልኮን (ሰዎች ሲሰግዱለት) ተቀብሏል (ማቴዎስ 14 ÷33 ፤ ማቴዎስ 28 ÷9, 17 ፤ ዮሐንስ 9 ÷38) ፤ ይህም ለአምላክ ብቻ የሚገባ ክብር ነው። መላእክትም እንዲሰግዱለት ታዟል (ዕብራውያን 1 ÷6)። አንድም ነቢይ እንዲህ ያለ አምልኮን አልተቀበለም ፤ እንዲያውም ሐዋርያትና መላእክት እንኳ ሰዎች ሊሰግዱላቸው ሲሉ ከልክለዋል (የሐዋርያት ሥራ 10 ÷25-26 ፤ ራእይ 19 ÷10 ፤ ራእይ 22 ÷8-9)።"),

  b("ከዓለም በፊት የነበረ ህልውና፦", "ነቢያት በጊዜ ውስጥ የተወለዱና ሕይወታቸው በምድር ላይ የተወሰነ ነው። ኢየሱስ ክርስቶስ ግን **አብርሃም ሳይወለድ እኔ አለሁ** (ዮሐንስ 8 ÷58) በማለት ከዓለም በፊት የነበረ ዘላለማዊ ህልውና እንዳለውና ራሱ ያ የዘላለም አምላክ (**እኔ ነኝ** - ዘጸአት 3 ÷14) መሆኑን መስክሯል።"),

  b("ፈጣሪነት፦", "ነቢያት ፍጡራን ናቸው። ኢየሱስ ክርስቶስ ግን ፈጣሪ ነው፦"),

  q("ሁሉ በእርሱ ተፈጥሮአል ፤ በሰማይና በምድር ያሉት ÷ የሚታዩትና የማይታዩት ÷ ዙፋናት ቢሆኑ ወይም ጌትነት ወይም አለቅነት ወይም ሥልጣናት ÷ ሁሉ በእርሱና ለእርሱ ተፈጥሮአል ፤ እርሱም ከሁሉ በፊት ነው ሁሉም በእርሱ ተጋጥሞአል።", "ቆላስይስ 1 ÷16-17"),

  p("ይህ የፈጣሪነት ባሕርይ ለማንም ነቢይ ተሰጥቶ አያውቅም።"),

  p("ከቁርኣን አንጻርም በሰፊው ስንመለከት፦ ቁርኣን ዒሳን (ኢየሱስን) ነቢይ (ረሱል) እና መልከተኛ ብሎ እንደሚጠራው እሙን ነው። ነገር ግን ፣ ቁርኣን ራሱ ለዒሳ (ለኢየሱስ) ብቻ የሰጣቸው ፣ ለሌሎች ነቢያት ያልተሰጡ ፣ እጅግ ልዩና አስገራሚ የሆኑ መጠሪያዎችንና ባህርያትን ይጠቀማል። እነዚህን በጥልቀት ስንመረምር ፣ ዒሳ ከተራ ነቢያት የላቀ ደረጃ እንዳለው ፍንጭ ይሰጣሉ፦"),

  b("ከሊመቱላህ (የአላህ ቃል)፦", "ሱራ 4 ÷171 ዒሳን"),

  q("የአላህ መልከተኛ ፣ ወደ መርየም የጣላት «የኹን» ቃሉም (ከሊመቱሁ)..."),

  p("በማለት ይጠራዋል። ሌሎች ነቢያት የአላህን ቃል ተቀብለው አስተላልፈዋል ፤ ዒሳ ግን ራሱ ‘የአላህ ቃል’ ተብሏል። ይህ ምን ማለት ነው? የአላህ ‘ቃል’ መሆን ማለት ምን ዓይነት ልዩ ግንኙነትን ያሳያል? የአላህ ቃል ከራሱ ከአላህ የሚለይ ነገር ነው ወይስ የራሱ የባሕርዩ መገለጫ? ይህ መጠሪያ ዒሳ ከአላህ ጋር ያለውን ልዩና ውስጣዊ ግንኙነት አያመለክትምን?"),

  b("ሩሑን ሚንሁ (ከእርሱ የሆነ መንፈስ)፦", "ያው ሱራ 4 ÷171 ዒሳን"),

  q("...ከእርሱ የኾነ መንፈስም (ሩሑን ሚንሁ)"),

  p("በማለት ይገልጸዋል። አዳም ሲፈጠርም አላህ **መንፈሱን እፍ አለበት** (ለምሳሌ ሱራ 15 ÷29 ፣ 38 ÷72) ቢባልም ፣ ዒሳ ግን በቀጥታ ‘ከእርሱ የሆነ መንፈስ’ ተብሏል። ይህ አገላለጽ ለዒሳ ብቻ መጠቀሙ ምንን ያሳያል? ‘ከእርሱ የሆነ’ ማለት ምንጩ ከራሱ ከአላህ የሆነ ፣ ልዩ መለኮታዊ ባህርይ ያለው መሆኑን አያመለክትምን? ይህ ‘መንፈስ’ ከሌሎች ፍጡራን መንፈስ በምን ይለያል?"),

  b("ያለ አባት መወለድ፦", "ቁርኣን ዒሳ ያለ አባት በአላህ **ኹን** (ሁን) ቃል ብቻ ከድንግል መርየም መወለዱን ያረጋግጣል (ሱራ 3 ÷47 ፤ 19 ÷20-21)። ይህ ልደት በራሱ ከሌሎች ነቢያትና ሰዎች ሁሉ ፍጹም የተለየና ተአምራዊ ነው። ይህ ልዩ ልደት ልዩ ማንነትን አያመለክትምን?"),

  b("በሕፃንነቱ መናገር፦", "ቁርኣን ዒሳ ገና በሕፃንነቱ በእቅፍ እያለ መናገሩን ይገልጻል (ሱራ 19 ÷29-33)። ይህ ከሰው ልማድ የወጣ ተአምር ነው።"),

  b("ሙታንን ማስነሣትና ሌሎች ተአምራት፦", "ቁርኣን ዒሳ በአላህ ፈቃድ ሙታንን እንዳስነሣ ፣ ዓይነ ሥውራንን እንዳበራ ፣ ለምጻሞችን እንዳነጻ ፣ ከጭቃ ወፍ ሰርቶ እፍ ብሎበት ሕያው ወፍ እንዲሆን እንዳደረገ ይመሰክራል (ሱራ 3 ÷49 ፤ 5 ÷110)። እነዚህ ተአምራት በሌሎች ነቢያት ታሪክ ውስጥ ካየናቸው እጅግ የላቁና የፈጣሪነትን ኃይል የሚያንጸባርቁ ናቸው።"),

  p("እነዚህ ሁሉ በቁርኣን ውስጥ ለዒሳ የተሰጡ ልዩ መጠሪያዎችና ባህርያት ሲደመሩ ፣ እርሱ እንደሌሎቹ ነቢያት ያለ ‘ነቢይ ብቻ’ ነው ለማለት ያስቸግራል። እነዚህ ነጥቦች ራሳቸው ፣ ምንም እንኳን እስላማዊው ትርጓሜ የክርስቶስን አምላክነት ባይቀበልም ፣ ዒሳ (ኢየሱስ) በቁርኣን ውስጥም ቢሆን ከፍጡራን ሁሉ እጅግ የላቀ ፣ ልዩና ምስጢራዊ ማንነት ያለው መሆኑን የሚያመለክቱ ጠንካራ ፍንጮች ናቸው።"),

  p("**ማጠቃለያ፦** ስለዚህ ፣ ጌታችን ኢየሱስ ክርስቶስ የነቢያትን ሥራ መፈጸሙን ብንቀበልም ፣ እርሱ ነቢይ ብቻ አይደለም። ይህንን ማለት ማንነቱን እጅግ ዝቅ ማድረግ ነው። መጽሐፍ ቅዱስ በማያሻማ ሁኔታ እንደሚያስተምረው ፣ እርሱ ከነቢያት ሁሉ የሚበልጥ ፣ የነቢያት ጌታ ፣ የዓለም መድኃኒት ፣ የእግዚአብሔር አንድያ ልጅ ፣ ሥጋ የለበሰ አምላክና የዘላለም ንጉሥ ነው። የክርስትና እምነት እውነተኛ መሠረት ይህ ነው። እርሱን ነቢይ ብቻ ነው ብሎ ማመን ፣ መጽሐፍ ቅዱስ የሚሰጠውን ሙሉ ምስክርነትና እርሱ ስለራሱ ያስተማረውን እውነት መካድ ነው።"),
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

export default function IslamAnswer21Screen({ navigation }) {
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