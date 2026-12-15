import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'መሐመድ ከቀደምት ነብያት ጋር የሚመሳሰል ነብይ ነው?';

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
  p(`ከኦርቶዶክስ ተዋሕዶ ክርስቲያናዊ አስተምህሮ አንጻር ፣ መሐመድን ከብሉይ ኪዳን ወይም ከአዲስ ኪዳን ነቢያት ጋር የምናወዳድርበትና በዚያው መሥመር የምንቆጥረው ነቢይ አይደለም። ይህንን የምንልባቸው መሠረታዊ ምክንያቶች አሉ ፤ እነዚህም ከመጽሐፍ ቅዱሳዊ የነቢይነት መመዘኛዎችና ከመሐመድ ሕይወትና መልእክት ንጽጽር የሚመነጩ ናቸው። ከቀደምት ነቢያት ጋር መመሳሰል ሳይሆን መሠረታዊ ልዩነቶችና ቅራኔዎች እንዳሉ እናምናለን።`),

  h(`1. መለኮታዊ ጥሪ እና ማረጋገጫ፦`),

  b(`መጽሐፍ ቅዱሳዊ ነቢያት፦`, `የእግዚአብሔር ጥሪ ግልጽ ፣ ቀጥተኛና ብዙውን ጊዜም በማያጠራጥሩ ተአምራት የተደገፈ ነበር። ሙሴ ከተቃጠለ ቁጥቋጦ ውስጥ የእግዚአብሔርን ድምፅ ሰማ ፤ ፈርዖን ፊት ታላላቅ ምልክቶችን አደረገ። ኤልያስ በቀርሜሎስ ተራራ የእግዚአብሔርን እሳት ከሰማይ አወረደ። ኢሳይያስ በቤተ መቅደስ ግልጽ የሆነ የክብር ራእይ አየ። ጌታችን ኢየሱስ ክርስቶስ ስፍር ቁጥር የሌላቸውን ፣ ግልጽና ዓላማ ያላቸውን ተአምራት አድርጓል ፤ ይህም መለኮታዊ ሥልጣኑን አረጋግጧል። ሐዋርያትም በመንፈስ ቅዱስ ኃይል ድንቅ ምልክቶችን አድርገዋል።`),

  b(`መሐመድ፦`, `በእስልምና ትውፊት መሠረት ፣ የመሐመድ የመጀመሪያ የመገለጥ ተሞክሮ በፍርሃት ፣ በጭንቀትና ማንነቱን ባልለየ መንፈሳዊ አካል (በኋላ ገብርኤል እንደሆነ የተነገረለት) መታፈንን ያካተተ ነበር። ይህ ሁኔታ መጽሐፍ ቅዱስ ከሚገልጻቸው ግልጽ ፣ የተረጋገጡና ማንነታቸው ከማያጠራጥረው ከእግዚአብሔር ጋር ከነበሩ ግንኙነቶች በእጅጉ ይለያል። ለእርሱ የሚነገሩት ተአምራት (ጨረቃን መሰንጠቅ ፣ የሌሊት ጉዞ) በመጽሐፍ ቅዱሳዊ ነቢያት ከተደረጉት ይፋዊ ፣ ታሪካዊና አስተማሪ ተአምራት በባሕሪያቸው የተለዩና ታሪካዊ ማረጋገጫም ያንሳቸዋል።`),

  h(`2. ከቀደመው መለኮታዊ መገለጥ ጋር መስማማት፦`),

  b(`መጽሐፍ ቅዱሳዊ ነቢያት፦`, `እውነተኛ ነቢይ ፈጽሞ የቀደመውን የእግዚአብሔርን ቃል አይቃረንም። ይልቁንም ያብራራል ፣ ያጸናል ፣ ለትውልዱ ወቅታዊ ያደርጋል ፣ በተለይም ስለ እግዚአብሔር ማንነት ፣ ስለ ቃል ኪዳኑና ስለ መሲሑ ተስፋ የተነገረውን ያረጋግጣል።`),

  b(`መሐመድ፦`, `ይህ ዋነኛውና መሠረታዊው የልዩነት ነጥብ ነው። የመሐመድ መልእክት (እስልምና) ከመጽሐፍ ቅዱስ (ከአይሁድና ክርስትና) መሠረታዊ አስተምህሮዎች ጋር በፍጹም ይቃረናል፦`),

  b(`የእግዚአብሔር ባሕርይ፦`, `እስልምና የሥላሴን አንድነትና ሦስትነት ፣ የእግዚአብሔርን አባትነትና የክርስቶስን ልጅነት ሙሉ በሙሉ ይክዳል። መጽሐፍ ቅዱስ ግን የእግዚአብሔርን አንድነት እያጸና ፣ በብሉይ ፍንጭ የሰጠውንና በአዲስ ኪዳን የገለጠውን የሥላሴን ምሥጢርና የኢየሱስ ክርስቶስን የአብ አንድያ ልጅነት ያስተምራል።`),

  b(`የኢየሱስ ክርስቶስ ማንነትና ሥራ፦`, `እስልምና ኢየሱስን ከነቢያት አንዱ እንደሆነ እንጂ አምላክ ፣ የእግዚአብሔር ልጅ ፣ የዓለም መድኃኒት እንደሆነ አይቀበልም። በመስቀል ላይ መሞቱንና ከሙታን መነሣቱንም ይክዳል። ክርስትና ግን የክርስቶስ አምላክነት ፣ ሥጋ መልበስ ፣ መስቀሉና ትንሣኤው የእምነቱ ሁሉ ማእከልና የድኅነታችን መሠረት እንደሆነ ያስተምራል።`),

  b(`የቅዱሳት መጻሕፍት ሥልጣን፦`, `እስልምና መጽሐፍ ቅዱስ እንደተበረዘና በቁርአን እንደተተካ ያስተምራል። ክርስትና መጽሐፍ ቅዱስ የእግዚአብሔር መንፈስ ያለበት ፣ ያልተበረዘና ለድኅነት ጥበብን የሚሰጥ የእግዚአብሔር ቃል እንደሆነ ያምናል።`),

  b(`የድኅነት መንገድ፦`, `እስልምና ድኅነት በአላህ ፈቃድና በሰው መልካም ሥራና መታዘዝ እንደሚገኝ ሲያስተምር ፣ ክርስትና ግን ድኅነት በኢየሱስ ክርስቶስ ቤዛዊ ሥራ በማመን ፣ በእግዚአብሔር ጸጋ በነጻ እንደሚገኝ ያስተምራል።`),

  b(`ቅዱስ ጳውሎስ በገላትያ 1፥8-9 ላይ፦`, ``),

  q(`ነገር ግን እኛ ብንሆን ወይም ከሰማይ መልአክ ፥ ከሰበክንላችሁ ወንጌል የሚለይ ወንጌልን ቢሰብክላችሁ ፥ የተረገመ ይሁን። አስቀድመን እንዳልን እንዲሁ አሁን ሁለተኛ እላለሁ ፥ ከተቀበላችሁት የተለየውን ማንም ቢሰብክላችሁ የተረገመ ይሁን።`),

  p(`በማለት ያስጠነቀቀው ይህንን ነው። ከመጀመሪያው የሐዋርያት ወንጌል ጋር የሚቃረን ማንኛውም መልእክት ፣ የመጣው ከየትም ይሁን ከማን ፣ ተቀባይነት የለውም።`),

  h(`3. ትንቢታዊ ትክክለኛነት፦`),

  b(`መጽሐፍ ቅዱሳዊ ነቢያት፦`, `ማንነታቸውንና መልእክታቸውን የሚያረጋግጡ ግልጽ ፣ የተወሰኑና በትክክል የተፈጸሙ ትንቢቶችን ተናግረዋል (ዘዳግም 18፥21-22)። በተለይም ስለ መሲሕ መምጣት ፣ ሕይወት ፣ ሞትና ትንሣኤ የተነገሩት ትንቢቶች በኢየሱስ ክርስቶስ በዝርዝር ተፈጽመዋል።`),

  b(`መሐመድ፦`, `እስልምና በመጽሐፍ ቅዱስ ውስጥ ስለ መሐመድ የተነገሩ ትንቢቶች አሉ ቢልም (ይህም ከላይ እንደተመለከትነው መሠረተ ቢስ ነው) ፣ እርሱ ራሱ የተናገራቸው ትንቢቶች እንደ መጽሐፍ ቅዱስ ነቢያት ትንቢቶች ግልጽነት ፣ ዝርዝርነትና የማያጠራጥር ታሪካዊ ፍጻሜ የላቸውም።`),

  h(`4. ሥነ ምግባራዊ አስተምህሮ እና ሕይወት፦`),

  b(`መጽሐፍ ቅዱሳዊ ነቢያት፦`, `ምንም እንኳን ሰብዓዊ ድካም ቢኖርባቸውም ፣ የነቢያት ሕይወትና ትምህርት በአጠቃላይ የእግዚአብሔርን ቅድስና ፣ ፍትሕና ፍቅር ለማንጸባረቅ ይጥሩ ነበር። በተለይም ጌታችን ኢየሱስ ክርስቶስ ፍጹም የሆነውን የሞራል ልዕልና አሳይቷል።`),

  b(`መሐመድ፦`, `(ይህንን ነጥብ በከፍተኛ ጥንቃቄና አክብሮት መያዝ ያስፈልጋል ፤ ትኩረቱ ሥነ-መለኮታዊና አስተምህሮታዊ እንጂ ግለሰባዊ ጥቃት መሆን የለበትም።) አንዳንድ የመሐመድ ሕይወት ገጽታዎችና አስተምህሮዎች (ለምሳሌ ፦ ጦርነትንና ሃይማኖትን በሰይፍ ማስፋፋትን በተመለከተ የወጡ ትዕዛዞች ፣ የጋብቻ ሕጎች ፣ በምርኮኞችና በጠላቶች ላይ ስለተወሰዱ እርምጃዎች የሚነገሩ ትውፊቶች) ከመጽሐፍ ቅዱስ ፣ በተለይም ከክርስቶስ የፍቅርና የይቅርታ አስተምህሮ እንዲሁም ከብሉይ ኪዳን የፍትሕ መርሆዎች ጋር ሲነጻጸሩ ከፍተኛ ልዩነት ይታይባቸዋል። ዋናው ቁምነገር በመልእክቱ ውስጥ ያለው የሥነ-ምግባር ይዘትና አንድምታ ከወንጌል የጸጋና የፍቅር መልእክት ጋር ያለው መሠረታዊ ልዩነት ነው።`),

  h(`5. ወደ ክርስቶስ ማመልከት፦`),

  b(`መጽሐፍ ቅዱሳዊ ነቢያት፦`, `ሁሉም የብሉይ ኪዳን ነቢያት በቀጥታም ይሁን በተዘዋዋሪ ወደ መሲሑ ፣ ወደ ኢየሱስ ክርስቶስ ያመለክቱ ነበር። የአዲስ ኪዳን አገልግሎት ደግሞ የክርስቶስን ማንነትና ሥራ ያረጋግጣል።`),

  b(`መሐመድ፦`, `ክርስቶስን እንደ ነቢይ ብቻ በመቁጠርና መለኮታዊ ማንነቱንና ቤዛዊ ሥራውን በመካድ ፣ ከክርስቶስ ልዩና ማዕከላዊ የድኅነት ሚና ወደ ራሱ (እንደ መጨረሻ ነቢይ) ያመለክታል።`),

  p(`**ማጠቃለያ፦** በእነዚህ መጽሐፍ ቅዱሳዊ መመዘኛዎች ስንመዝነው ፣ መሐመድ የእግዚአብሔር እውነተኛ ነቢይ ነው ብለን አንቀበልም። መልእክቱ ከቀደመው መለኮታዊ መገለጥ ጋር ከመስማማት ይልቅ በመሠረታዊነት ይቃረናል። የክርስትና እምነት ማዕከል ከሆነው ከኢየሱስ ክርስቶስ ማንነትና ሥራ ጋር ይጋጫል። ስለዚህ ከቀደምት ነቢያት ጋር መሠረታዊና የማይታረቁ ልዩነቶች እንጂ ተመሳሳይነቶች የሉትም።`),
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

export default function IslamAnswer33Screen({ navigation }) {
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