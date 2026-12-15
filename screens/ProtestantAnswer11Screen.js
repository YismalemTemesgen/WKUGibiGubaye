import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'ቅዱስ ቁርባን ለመዳን አስፈላጊ ነውን? ያለ ቁርባን መዳን አይቻልም ማለት ነው?';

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
  p('ቤተ ክርስቲያን ፣ ጌታችንና መድኃኒታችን ኢየሱስ ክርስቶስ ራሱ ባስቀመጠው የማያሻማ ትምህርት መሠረት ፣ ቅዱስ ቁርባን ለመዳን ፣ በክርስቶስ ሕይወት ለመኖር ፣ የዘላለም ሕይወትን ለመቀበልና ለሥጋችን ትንሣኤ ጭምር ፈጽሞ አስፈላጊ የሆነ የጸጋ ምሥጢር መሆኑን ታምናለች። ያለ ቅዱስ ቁርባን በክርስቶስ ጸጋ የዳነ ሕይወትን ማስቀጠልና ለዘላለም ሕይወት መብቃት በመደበኛው የጸጋ መንገድ የማይቻል ነው።'),
  p('ማብራሪያ የጌታችንን የኢየሱስ ክርስቶስን ቃል በትክክል መሠረት ያላደረጉ አንዳንድ ትምህርቶች ፣ ቅዱስ ቁርባንን እንደ ቀላል መታሰቢያ ሥርዓት ወይም ምልክት ብቻ በመቁጠር ለመዳን አስፈላጊ አይደለም ብለው ያስተምራሉ። ይህ አመለካከት ግን መጽሐፍ ቅዱስ ፣ የሐዋርያት ትምህርትና የቤተ ክርስቲያን የሁለት ሺሕ ዘመን የማይቋረጥ እምነት የሚጻረር ነው። ቅዱስ ቁርባን የመዳን ሂደት ወሳኝና ማዕከላዊ ምሥጢር ነው።'),

  h('ቅዱሳት መጻሕፍት ስለ ቅዱስ ቁርባን ለመዳን ያለውን ወሳኝ አስፈላጊነት በሰፊው ያስተምራሉ፦'),

  n('1. በዮሐንስ ወንጌል ምዕራፍ 6 የጌታችን ሕይወት ሰጪ ትምህርት፦', 'ይህ ምዕራፍ የቅዱስ ቁርባን ነፍስና ሥጋን የማዳን ኃይል የገለጸበት ቁልፍ ክፍል ነው። ጌታችን ስለ ራሱ **የሕይወት እንጀራ** እንደሆነ በተናገረበት አውድ ውስጥ ፣ የእርሱን ሥጋ መብላትና ደሙን መጠጣት ያለውን አስፈላጊነት ደጋግሞና የማያሻማ በሚመስል መንገድ አስቀምጧል፦'),
  q('እውነት እውነት እላችኋለሁ ፥ የሰውን ልጅ ሥጋ ካልበላችሁ ደሙንም ካልጠጣችሁ በእናንተ ሕይወት የላችሁም።', 'ዮሐንስ 6 ፥53'),
  p('**ሕይወት የላችሁም** ማለት የመዳን ሕይወት የላችሁም ፣ ከእግዚአብሔር ጋር ህብረት የላችሁም ማለት ነው። ይህ ያለ ሥጋውና ደሙ መዳን እንደማይቻል የሚያሳይ ቀጥተኛ ቃል ነው።'),
  q('ሥጋዬን የሚበላ ደሜንም የሚጠጣ የዘላለም ሕይወት አለው ፥ እኔም በመጨረሻው ቀን አስነሣዋለሁ።', 'ዮሐንስ 6 ፥54'),
  p('ቁርባንን ከዘላለም ሕይወት ጋር በቀጥታ አያይዞታል። የዘላለም ሕይወት የሚገኘው ሥጋውን በመብላትና ደሙን በመጠጣት ነው። ከዚህም አልፎ ፣ ለመጨረሻው የሥጋ ትንሣኤ ጭምር ምክንያት መሆኑን ተናግሯል።'),
  q('ሥጋዬ እውነተኛ መብል ደሜም እውነተኛ መጠጥ ነውና።', 'ዮሐንስ 6 ፥55'),
  p('**እውነተኛ** ብሎታል። ምሳሌ ወይም ምልክት አላለም።'),
  q('ሥጋዬን የሚበላ ደሜንም የሚጠጣ በእኔ ይኖራል እኔም በእርሱ እኖራለሁ።', 'ዮሐንስ 6 ፥56'),
  p('ቁርባን ከክርስቶስ ጋር የምንዋሐድበት ፣ በእርሱም የምንኖርበት መንገድ ነው። በክርስቶስ መኖር ደግሞ ለመዳን ወሳኝ ነው (ዮሐንስ 15 ፥4-6)። አንዳንድ ደቀ መዛሙርት ይህንን ቃል ከባድ ሆኖባቸው ትተውት በሄዱ ጊዜ ፣ ጌታችን **ምሳሌ ነበር ማለቴ** በማለት ትምህርቱን አላለዘበም። ይልቁንም ለአሥራ ሁለቱ **እናንተስ መሄድ ትወዳላችሁን?** በማለት የቃሉን ክብደትና የእምነትን አስፈላጊነት አሳይቷል። **መንፈስ ሕይወትን ይሰጣል ሥጋ ምንም አይጠቅምም** (ዮሐንስ 6 ፥63) ሲልም ፣ ሕይወት የሚሰጠው መንፈስ ቅዱስ መሆኑን ሲያብራራ እንጂ ፣ እርሱ የሚሰጠው ሥጋና ደም ሕይወት ሰጪ እንዳልሆነ ለማለት አይደለም።'),

  n('2. በመጨረሻው እራት የተቋቋመው የአዲስ ኪዳን ምሥጢር፦', 'ጌታችን ቅዱስ ቁርባንን ሲመሠርት፦'),
  q('...ይህ ስለ ብዙዎች ለኃጢአት ይቅርታ የሚፈስ የቃል ኪዳን ደሜ ይህ ነውና።', 'ማቴዎስ 26 ፥28'),
  p('ብሏል። በብሉይ ኪዳን ሕዝቡ ከእግዚአብሔር ጋር ቃል ኪዳን ሲገቡ በደም አማካይነት ነበር (ዘጸአት 24 ፥8)። በአዲስ ኪዳንም በክርስቶስ ደም በተመሠረተው ቃል ኪዳን ተካፋይ የምንሆነው የርሱን ደም በመጠጣት በቁርባን አማካይነት ነው። ይህ የቃል ኪዳን ምሥጢር ለመዳን ወሳኝ ነው።'),

  n('3. ኅብረትና መካፈል፦', 'ቅዱስ ጳውሎስ በ1ኛ ቆሮንቶስ 10 ፥16 ላይ ቁርባንን **የክርስቶስ ሥጋና ደም ኅብረት** በማለት ጠርቶታል። **ኅብረት** ማለት ከላይ እንደተመለከትነው መካፈልና የአንድ ነገር ተካፋይ መሆን ነው። ቁርባን የምንካፈለው እውነተኛ የክርስቶስን ሥጋና ደም ነው። በ1ኛ ቆሮንቶስ 12 ፥13 ላይ ደግሞ በጥምቀት ወደ አንድ አካል እንደገባን ይናገራል ፤ ይህ አካል ደግሞ በ1ኛ ቆሮንቶስ 10 ፥17 ላይ፦'),
  q('አንድ እንጀራ ስለሆነ ፥ እኛ ብዙዎች ስንሆን አንድ ሥጋ ነን ፤ ሁላችን ከአንድ እንጀራ እንካፈላለንና።', '1ኛ ቆሮንቶስ 10 ፥17'),
  p('በማለት እንደገና ከቁርባን ጋር ያያይዋል። ቁርባን ወደ ክርስቶስ አካል የሚያስገባንና በዚህ አካል ውስጥ በሕይወት እንድንኖር የሚያደርገን ነው።'),

  n('4. የማይገባ ሆኖ መቀበል የሚያመጣው ፍርድ፦', '**በ1ኛ ቆሮንቶስ 11 ፥27-29** ላይ ያለው ማስጠንቀቂያ የቁርባንን አስፈላጊነት ያሳያል። ብቁ ያልሆነ ሰው የሚቀበለው የጌታን ሥጋና ደም እንጂ ምሳሌን አይደለም። ይህንን ሳይለይ መቀበል በራሱ ላይ ፍርድ ያመጣል። ይህ የሚያስከትለው ከባድ ውጤት ፣ የምሥጢሩን እውነተኛነትና ለመዳን ያለውን ወሳኝነት ያስረዳል።'),

  h('የቅዱሳን አባቶች ትምህርትና ቅዱስ ትውፊት፦'),
  p('የቤተ ክርስቲያን አባቶች ሁሉ የቅዱስ ቁርባንን ለመዳን ያለውን አስፈላጊነትና ሕይወት ሰጪነት በአንድ ድምፅ አስተምረዋል።'),
  b('ቅዱስ ኢግናጥዮስ ዘአንጾኪያ፦', 'ቁርባንን **የማትሞት መድኃኒት** በማለት ጠርቶታል ፣ ይህም ከሞት ወደ ሕይወት የሚያሸጋግር ፣ የዘላለም ሕይወት የሚያስገኝ መሆኑን ያመለክታል።'),
  b('ቅዱስ ኢሬኔዎስ ዘልዮን፦', 'ቁርባንን የክርስቶስ እውነተኛ ሥጋና ደም እንደሆነ አስተምሮ ፣ ይህንን የተቀበለ ሥጋችን የማይሞትና ለትንሣኤ የሚበቃ እንደሆነ አብራርቷል። ቁርባን ከትንሣኤና ከዘላለም ሕይወት ጋር ቀጥታ የተያያዘ ነው።'),
  b('ቅዱስ ቄርሎስ ዘኢየሩሳሌም፦', 'በጥምቀት ትምህርቱ ቁርባንን በመቀበል ከክርስቶስ ጋር አንድ እንደምንሆንና የዘላለም ሕይወት ተካፋይ እንደምንሆን አስተምሯል። ያለ ቁርባን በክርስቶስ ሕይወት መኖር እንደማይቻል ከጌታ ቃል ተነስቶ አስምሮበታል።'),
  b('ቅዱስ ዮሐንስ አፈወርቅ፦', 'ቁርባንን **ታላቅና አስፈሪ ምሥጢር** ብሎ በመጥራት ፣ በየጊዜው በመቀበል ከክርስቶስ ጋር ያለንን ህብረት ማደስና ለሕይወት መቀደስ እንዳለብን አስተምሯል።'),
  b('ቅዱስ ቄርሎስ ዘእስከንድርያ፦', 'ዮሐንስ 6ን ሲተረጉም ፣ የክርስቶስ ሥጋና ደም ሕይወት ሰጪ እንደሆነና እርሱን በቁርባን የመቀበል ወሳኝነት ለዘላለም ሕይወት አስፈላጊ መሆኑን በሰፊው አስረድቷል። የቤተ ክርስቲያን የማያቋርጥ ትውፊትና የዘመናት የአምልኮ ሥርዓት ቁርባንን የሕይወት ምንጭ አድርጎ ይቆጥራል። በየጊዜው ቁርባን መቀበል የክርስትና ሕይወት ዋና አካል ነው።'),

  h('ያለ ቁርባን መዳን ፈጽሞ አይቻልም ማለት ነው?'),
  p('በመደበኛውና ጌታ ባስቀመጠው የጸጋ መንገድ ፣ ቅዱስ ቁርባን ለመዳን የግድ አስፈላጊ ነው። የጌታ ቃል፦'),
  q('ሥጋዬን ካልበላችሁ... ሕይወት የላችሁም', 'ዮሐንስ 6 ፥53'),
  p('ይላልና። ሆኖም እግዚአብሔር ሉዓላዊና መሐሪ ነው። አንድ ሰው ምሥጢራቱን ለመቀበል ዕድል ሳያገኝ ፣ በሃይማኖቱ ጸንቶ በሞት ቢለይ (ለምሳሌ ካቴኩመን) ወይም ምሥጢራቱን ከመቀበል የሚያግደው አቅም የነሳው ምክንያት ኖሮት ቢሆን ፣ እግዚአብሔር በልዩ ምሕረቱ ሊያድነው ይችላል። የሰማዕትነት ደም የጥምቀትን ሥርዓት እንደሚተካው ሁሉ ፣ እግዚአብሔር ያለ ቁርባንም ሊያድን ይችላል። ነገር ግን እነዚህ ልዩ ሁኔታዎች ናቸው ፤ መደበኛውና ጌታ የመሠረተው የድኅነት መንገድ ግን ቁርባን ለመዳን አስፈላጊ መሆኑን ያሳያል። ጌታ ያዘዘውንና የዘላለም ሕይወት መገኛ ነው ያለውን ምሥጢር ችላ ማለት ፣ ራስን ከሕይወት ምንጭ ማግለል ነው። ዕድል እያለ ቁርባን አለመቀበል የመዳን ጉዞን አደጋ ላይ ይጥላል።'),
  p('የመጽሐፍ ቅዱስ የማያሻማ ትምህርት ፣ የቅዱሳን አባቶች የማያቋርጥ ምስክርነትና የቤተ ክርስቲያን የማይናወጥ ትውፊት እንደሚያረጋግጠው ፣ ቅዱስ ቁርባን ለመዳን ፣ በክርስቶስ ሕይወት ለመኖርና የዘላለም ሕይወትን ለመቀበል ወሳኝና አስፈላጊ የጸጋ ምሥጢር ነው። እርሱ የመዳን መብልና መጠጥ ፣ የሕይወት ምንጭ ነው። ጌታ ራሱ የመሠረተውና የሕይወት መገኛ ብሎ የገለጸው ነው። ስለዚህ ለመዳን ፈጽሞ አስፈላጊ ነው።'),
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

export default function ProtestantAnswer11Screen({ navigation }) {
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