import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = "ካህናትን 'አባት' ብሎ መጥራት በመጽሐፍ ቅዱስ የተከለከለ አይደለምን? ኢየሱስ 'በምድር ላይ ማንንም አባት ብላችሁ አትጥሩ' አላለምን?";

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
  p('ቅድስት ኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን ካህናትን **አባቴ** ወይም **አባ** ብላ የምትጠራው ፣ ይህ አጠራር በመጽሐፍ ቅዱስ መሠረት ስላለው መንፈሳዊ ትርጉም እና በቤተ ክርስቲያን ውስጥ ካህናት በመንፈስ ቅዱስ ኃይል ስላላቸው መንፈሳዊ የአባትነት ሚና ነው። ጌታችን ኢየሱስ ክርስቶስ በማቴዎስ 23 ፥9 ላይ የተናገረው ቃል ፣ ለእግዚአብሔር ብቻ የሚገባውን የላቀ አባትነት ከሰው ጋር ማጋራት እንደሌለብን የሚያስተምር እንጂ ፣ በቤተ ክርስቲያን ሥርዓት ለተሰጡ መንፈሳዊ አባቶች ክብር መስጠትን የሚከለክል አይደለም።'),
  p('ማብራሪያ አንዳንድ ወገኖች ጌታችን ኢየሱስ ክርስቶስ በማቴዎስ ወንጌል ምዕራፍ 23 ላይ ለደቀ መዛሙርቱ ሲናገር፦'),
  q('አንድ አባታችሁ አለና በምድር ላይ ማንንም አባት ብላችሁ አትጥሩ እርሱም በሰማያት ያለው ነው።', 'ማቴዎስ 23 ፥9'),
  p('የሚለውን ቃል በመጥቀስ ፣ ካህናትን አባት ብሎ መጥራት ስህተትና መጽሐፍ ቅዱሳዊ አይደለም የሚል ተቃውሞ ያነሳሉ። ይህንን የመጽሐፍ ቅዱስ ክፍል በትክክል ለመረዳት ፣ ጌታችን የተናገረበትን አውድ እና መጽሐፍ ቅዱስ በአጠቃላይ **አባት** የሚለውን ቃል የተጠቀመበትን ሰፊ ትርጉም በጥልቀት መመልከት ያስፈልጋል።'),

  h('የማቴዎስ 23 ፥9 አውድና ትርጉም፦'),
  p('ጌታችን ኢየሱስ ክርስቶስ በዚህ ክፍል (ማቴዎስ 23 ፥1-12) ሲናገር የነበረው በዋናነት ፈሪሳውያንንና የሕግ አስተማሪዎችን ለመንቀፍ ነበር። የነቀፋቸውም ለሥልጣንና ለክብር ያላቸውን ፍቅር ፣ የሰዎችን አድናቆት ለመፈለግ ማዕረጎችን መያዛቸውን እና ከእግዚአብሔር ይልቅ በሰዎች ዘንድ ከፍ ከፍ ለማለት መጣራቸውን ነው።'),
  q('የሚወዱትም በምሳ ጊዜ የከበረውን ስፍራ ፣ በምኵራብም የከበረውን ወንበር ፣ በገበያም ሰላምታን መምህርም ተብለው መጠራትን ነው።', 'ማቴዎስ 23 ፥6-7'),
  p('ጌታችን እነዚህ ሰዎች በሰዎች ዘንድ ያላቸውን ከፍ ከፍ የማለት ምኞት ሲንቅፍ ነው ፣ **መምህር አትባሉ ፣ አባት አትባሉ ፣ መሪ አትባሉ** ያለው። ይህ ማለት ፍጹም የሆነው የመምህርነት ምንጭ ክርስቶስ እንደሆነ ፣ ፍጹም የሆነው አባትነትና ምንጭነትም የእግዚአብሔር እንደሆነ ለማሳየት እንጂ ፣ እነዚህን ስያሜዎች በማንኛውም አውድ መጠቀምን መከልከል አልነበረም። ንግግሩ አጽንዖት ለመስጠት የተነገረ የተጋነነ አነጋገር ሲሆን ፣ ዓላማውም ለእግዚአብሔር ብቻ የሚገባውን የላቀ ክብርና ሥልጣን ለሰው መስጠት እንደሌለብን ለማስጠንቀቅ ነው። ይህን ቃል በጥሬውና ከአውዱ ውጪ የምንወስደው ከሆነ ፣ ከሌሎች የመጽሐፍ ቅዱስ ክፍሎች ጋር ይጋጫል። ለምሳሌ፦'),

  b('የሥጋ ወላጅ አባት፦', 'ጌታችን ራሱ አሥርቱን ትእዛዛት ሲያስተምር'),
  q('አባትህንና እናትህን አክብር', 'ዘጸአት 20 ፥12 ፤ ማቴዎስ 19 ፥19'),
  p('የሚለውን አካቷል። ይህ ትእዛዝ ለሥጋ ወላጅ **አባት** የሚለውን ስም መጠቀምና ማክበር እንደሚገባ ያስረዳል። ጌታ ይህንን ትእዛዝ አክብሮታል። ስለዚህ ጌታ **ማንንም አባት አትበሉ** ሲል የሥጋ ወላጅ አባትን ማለቱ እንዳልሆነ ግልጽ ነው።'),

  b('አብርሃም የእኛ አባት፦', 'ጌታችን ኢየሱስ ክርስቶስ ራሱ ስለ አብርሃም ሲናገር'),
  q('አባታችሁ አብርሃም...', 'ዮሐንስ 8 ፥56'),
  p('ብሎታል። ቅዱስ እስጢፋኖስም'),
  q('አባታችን አብርሃም...', 'የሐዋርያት ሥራ 7 ፥2'),
  p('ሲል ጠርቶታል። ሐዋርያው ቅዱስ ጳውሎስ ደግሞ አብርሃምን'),
  q('የሚያምኑት ሁሉ አባት', 'ሮሜ 4 ፥11-12'),
  p('እና'),
  q('ሁላችን የሆንንበት አባት', 'ሮሜ 4 ፥16'),
  p('በማለት ይጠራዋል። ያዕቆብም አብርሃምን'),
  q('አባታችን', 'ያዕቆብ 2 ፥21'),
  p('ብሎታል። ይህ የአባትነት ስም ለብሔር መስራች ወይም ለእምነት ማኅበረሰብ መስራች ለሆነ ሰው መሰጠቱን ያሳያል።'),

  b('መንፈሳዊ አባትነት፦', 'ሐዋርያው ቅዱስ ጳውሎስ ራሱን ለመንፈሳዊ ልጆቹ አባት ብሎ በግልጽ ጠርቷል። ለቆሮንቶስ ሰዎች ሲጽፍ፦'),
  q('በክርስቶስ ኢየሱስ በወንጌል እኔ ወለድኋችሁና እመክራችኋለሁ እንድትመስሉኝ። ምንም እንኳ በአሥር ሺሕ የሚያስተምሩ ቢኖሯችሁም ፣ ብዙ አባቶች ግን የሏችሁም ፤', '1ኛ ቆሮንቶስ 4 ፥15'),
  p('ብሏል። እዚህ ላይ ጳውሎስ ወንጌልን በመስበክ ምእመናንን እንደ ወለደ (መንፈሳዊ ልደት እንደሰጠ) ይናገራል ፤ ይህም የመንፈሳዊ አባትነት መግለጫ ነው። ጢሞቴዎስንም'),
  q('...በወንጌል ልጄ የሆነውን...', '1ኛ ጢሞቴዎስ 1 ፥1'),
  p('እና'),
  q('የምወደውን ልጄን ጢሞቴዎስን...', '2ኛ ጢሞቴዎስ 1 ፥2'),
  p('ብሎ ጠርቶታል። ለተሰሎንቄ ሰዎችም አገልግሎቱን ሲገልጽ፦'),
  q('አንድ አባትም ልጆቹን እንደሚያስብ...', '1ኛ ተሰሎንቄ 2 ፥11'),
  p('ብሏል። ቲቶንም'),
  q('የእውነተኛ ልጄ ወደ ቲቶስ...', 'ቲቶ 1 ፥4'),
  p('ብሎ ጽፏል። እነዚህ ሁሉ የሚያሳዩት **አባት** እና **ልጅ** የሚለው ቃል ለመንፈሳዊ ግንኙነትም እንደዋለ ነው።'),

  b('የአክብሮት አጠራርና መንፈሳዊ ሥልጣን፦', 'በብሉይ ኪዳን ታላላቅ ነቢያትና መንፈሳዊ መሪዎች በአክብሮት **አባቴ** ተብለው ተጠርተዋል (ምሳሌ ኤልሳዕ ለኤልያስ - 2ኛ ነገሥት 2 ፥12)። በሐዋርያት ሥራ 7 ፥2 ላይ ቅዱስ እስጢፋኖስም ለሸንጎው አባላት ሲናገር'),
  q('ወንድሞችና አባቶች ሆይ ስሙ...', ''),
  p('በማለት ጠርቷቸዋል። ዮሴፍም በግብፅ ለፈርዖንና ለቤተሰቡ አባት እንደሆነ ተገልጿል (ዘፍጥረት 45 ፥8)። እነዚህ የሚያሳዩት ቃሉ ለሥልጣን ላለው ፣ ለመሪ ፣ ለአክብሮት ወይም ለተንከባካቢ ሰው እንደሚሰጥ ነው።'),

  b('በዮሐንስ መልእክት አባቶች የሚለው አጠራር፦', 'ሐዋርያው ቅዱስ ዮሐንስ በመጀመሪያ መልእክቱ በቤተ ክርስቲያን ውስጥ ያሉ የተለያዩ የዕድሜና የመንፈሳዊ ብስለት ደረጃ ያላቸውን ሰዎች ሲጠራ ፣ በዕድሜ ለገፉ ወይም በመንፈሳዊ ሕይወት ለበሰሉ መሪዎች **አባቶች** የሚለውን አጠራር ተጠቅሟል፦'),
  q('እጽፍላችኋለሁ ፥ ልጆች ሆይ ፥ ኃጢአታችሁ ስለ ስሙ ተሰርዮላችኋልና። እጽፍላችኋለሁ ፥ አባቶች ሆይ ፥ ከመጀመሪያ የነበረውን አውቃችኋልና። እጽፍላችኋለሁ ፥ ጎበዞች ሆይ ፥ ክፉውን አሸንፋችኋልና።', '1ኛ ዮሐንስ 2 ፥12-13'),
  p('ደግሞም ደገመው፦'),
  q('ጻፍሁላችሁ ፥ አባቶች ሆይ ፥ ከመጀመሪያ የነበረውን አውቃችኋልና። ጻፍሁላችሁ ፥ ጎበዞች ሆይ ፥ ብርቱዎች ስለሆናችሁ የእግዚአብሔር ቃልም በእናንተ ስለሚኖር ክፉውንም ስላሸነፋችሁ።', '1ኛ ዮሐንስ 2 ፥14'),
  p('እዚህ ላይ ሐዋርያው ዮሐንስ ራሱ በቤተ ክርስቲያን ውስጥ ያሉ አንዳንድ አባላትን **አባቶች** ብሎ ጠርቷል። ይህ የሚያሳየው **አባት** የሚለው ቃል ባዮሎጂያዊ አባትነትን ብቻ ሳይሆን ፣ በመንፈሳዊ ማኅበረሰብ ውስጥ ያለውን የብስለት ፣ የመሪነት ወይም የአክብሮት ደረጃም እንደሚያሳይ ነው። እንግዲህ **አባት** የሚለው ቃል በመጽሐፍ ቅዱስ ውስጥ ለሥጋ ወላጅ ፣ ለብሔር አባት ፣ ለመንፈሳዊ አባት ፣ ለአክብሮት ፣ ለመሪነት እና ለመንፈሳዊ ብስለት እንደሚውል በበርካታ ቦታዎች ተመልክተናል። የጌታችን በማቴዎስ 23 ፥9 ያለው ንግግር እነዚህን ሁሉ አጠቃቀሞች የሚሽር ሳይሆን ፣ በፈሪሳውያን ዘንድ የነበረውን ትዕቢትና ለእግዚአብሔር የሚገባውን ክብር ለራሳቸው የማድረግ ዝንባሌ የነቀፈበት ነው።'),

  h('የካህናት መንፈሳዊ አባትነት በቤተ ክርስቲያን፦'),
  p('በኦርቶዶክስ ቤተ ክርስቲያን ካህናት በምሥጢረ ክህነት አማካይነት ከእግዚአብሔር ልዩ ጸጋና ሥልጣን ይቀበላሉ። በዚህም ጸጋ ፣ የጌታችንን ወንጌልን በመስበክ ፣ በቅዱስ ጥምቀት አማኞችን ዳግም በመውለድ (መንፈሳዊ ልደት በመስጠት - 1ኛ ቆሮንቶስ 4 ፥15) ፣ በቅዱስ ቁርባን ሕይወት ሰጪውን ሥጋና ደም በመመገብ ፣ በንስሐ ኃጢአትን በመፍታት ፣ በመንፈሳዊ ሕይወት በመምከርና በመምራት ፣ በመጸለይና በመባረክ ለመንጋቸው መንፈሳዊ አባት ይሆናሉ። ይህ የአባትነት ሚና በክርስቶስ ሥልጣን የተሰጣቸው ሲሆን ፣ የእግዚአብሔርን አባትነት በምድር ላይ በተጨባጭ በሚታይ መልኩ ያንጸባርቃሉ። ልክ እግዚአብሔር የሁሉ ምንጭ እንደሆነ ሁሉ ፣ ካህናትም በጸጋ የመንፈሳዊ ሕይወት ምንጭና ጠባቂዎች ናቸው። **አባቴ** ብሎ መጥራት ይህንን መንፈሳዊ ልደት ፣ እንክብካቤና አባትነት ማክበር ነው። ይህ ለእግዚአብሔር የሚገባውን አምልኮ ወይም የብቸኛ ምንጭነት ቦታ ለካህኑ መስጠት ሳይሆን ፣ እግዚአብሔር ራሱ በቤተ ክርስቲያኑ ሥርዓት ላስቀመጣቸው መንፈሳዊ መሪዎችና አባቶች የሚገባውን ክብር መስጠት ነው።'),

  h('የቅዱሳን አባቶች ትምህርትና ቅዱስ ትውፊት፦'),
  p('የቤተ ክርስቲያን አባቶች ከሐዋርያት ዘመን ጀምሮ ካህናትንና ኤጲስ ቆጶሳትን **አባት** በማለት ይጠሩ ነበር። ይህ የቤተ ክርስቲያን የማያቋርጥ ትውፊት ነው።'),
  b('', 'የጥንት የገዳማውያን አባቶች መንፈሳዊ መሪዎቻቸውን በታላቅ አክብሮት **አባ** ብለው ይጠሩ ነበር። ይህ **አባ** የሚለው ቃል (በአረማይስጥና በግሪክኛ) **አባት** ማለት ሲሆን ፣ ለመንፈሳዊ አባትና መካሪ ይሰጥ የነበረ የአክብሮትና የቅርበት መግለጫ ነው።'),
  b('ቅዱስ ዮሐንስ አፈወርቅ (4ኛው ክፍለ ዘመን)፦', 'በማቴዎስ 23 ፥9 ላይ ያለውን የጌታ ቃል ሲተረጉም ፣ ጌታ የከለከለው ሰዎች በራሳቸው ፈቃድና ትዕቢት **አባት** የሚለውን ስም መፈለጋቸውን እንጂ ፣ በቤተ ክርስቲያን ሥርዓት ለአገልግሎት ለተሾሙ ሰዎች አክብሮት በመስጠት **አባት** የሚለውን ስም መጠቀም እንዳልሆነ በግልጽ አስረድቷል። እርሱ ራሱም ካህናትንና ኤጲስ ቆጶሳትን በተደጋጋሚ **አባቶች** ብሎ ጠርቷል ፤ ምእመናንም እንዲሁ እንዲጠሩ አበረታቷል።'),
  b('ቅዱስ ቆጵርያኖስ ዘቀርጣግና (3ኛው ክፍለ ዘመን)፦', 'በብዙ ጽሑፎቹ ኤጲስ ቆጶሳትንና ቀሳውስትን **አባቶች** በማለት ጠርቷል።'),
  p('ስለዚህ ካህናትን **አባት** ብሎ መጥራት ጌታ በማቴዎስ 23 ፥9 የተናገረውን የሚቃረን አይደለም። ጌታ የነቀፈው ትዕቢትንና ለእግዚአብሔር የሚገባውን ክብር ለራስ መውሰድን ነው። መጽሐፍ ቅዱስ ራሱ **አባት** የሚለውን ቃል ለሥጋ ወላጅ ፣ ለእምነት አባት ፣ ለመንፈሳዊ አባትና ለመሪ ተጠቅሞበታል። ካህናትም በምሥጢረ ክህነት ጸጋ ለመንጋቸው መንፈሳዊ አባቶች እንደሆኑ ቤተ ክርስቲያን ታስተምራለች።'),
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

export default function ProtestantAnswer15Screen({ navigation }) {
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