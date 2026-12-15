import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'መዳን በቅጽበት የሚሆን እንጂ ሂደት ለምን ድኅነት በሂደት ትላላችሁ?';

/* p = paragraph, q = scripture / quotation. Text between ** ** is emphasised. */
const p = (text) => ({ type: 'p', text });
const q = (text, source) => ({ type: 'q', text, source });

const CONTENT = [
  p('መጽሐፍ ቅዱስ የሚያስተምረው መዳን በክርስቶስ ለምናምን በጸጋ የተሰጠ ፣ ነገር ግን በሕይወት ዘመን ሁሉ በቅድስና እያደግን የምናስፈጽመው መንፈሳዊ ጉዞና ሂደት መሆኑን ነው። ድኅነት የአንድ ጊዜ ውሳኔ ወይም የሕግ አወሳሰን ብቻ አይደለም። ኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን መዳንን የምትመለከተው እንደ ድንገተኛ ኩነት ሳይሆን እንደ ረጅም የሕይወት ሩጫና ቅድስና ነው ፤ መዳን በቅጽበት ተከስቶ ያበቃል የሚለው የፕሮቴስታንት ትምህርት መጽሐፍ ቅዱሳዊ ድጋፍ የሌለውና አማኙን ለግዴለሽነት የሚዳርግ አደገኛ ስሕተት ነው። መጽሐፍ ቅዱስ ድኅነትን እንደ ቀጣይ ሂደትና ገና እንደሚፈጸም ተስፋ እንዲህ ሲል በማያሻማ ቋንቋ ይገልጸዋል፦'),
  q('ወዳጆቼ ሆይ ፣ ሁልጊዜ እንደ ታዘዛችሁ ፣ በአሁኑ ጊዜ ከፊት ይልቅ ፣ በፍርሃትና በመንቀጥቀጥ የራሳችሁን መዳን ፈጽሙ።', 'ፊልጵስዩስ 2 ፥12'),
  p('እንዲሁም፦'),
  q('የመስቀሉ ቃል ለሚጠፉት ሞኝነት ፥ ለእኛ **ለምንድን (እየዳንን ላለን)** ግን የእግዚአብሔር ኃይል ነውና።', '1ኛ ቆሮንቶስ 1 ፥18'),
  p('መዳን የአንድ ጊዜ ውሳኔ ወይም የሕግ አወሳሰን ብቻ ቢሆን ኖሮ **ፈጽሙ** ወይም **እየዳንን ያለን** የሚሉ ቃላት በመጽሐፍ ቅዱስ ውስጥ አይገኙም ነበር። ስለዚህ ድኅነት አማኙ ከጸጋው ጋር እየተባበረ እስከ ፍጻሜው የሚሮጥበት የቅድስና ጉዞ ነው።'),
  p('**መዳን ያለፈ ድርጊት ነው (ድነናል)፦** ይህ በክርስቶስ ቤዛነት ከኃጢአትና ከሞት ፍርድ ነጻ መውጣታችንን የሚያመለክት የመዳን መነሻ ነው። ሐዋርያው ቅዱስ ጳውሎስ፦'),
  q('ጸጋው በእምነት አድኖአችኋልና ፤ ይህንም ከአምላክ እንጂ ከእናንተ አይደለም ፤ ማንም እንዳይመካ ከሥራም አይደለም።', 'ኤፌሶን 2 ፥8-9'),
  p('በማለት እንደገለጸው ፣ ይህ መሠረት በሰው ጥረት ሳይሆን በጸጋ የተሰጠ ስጦታ ነው። በጥምቀት ከክርስቶስ ጋር አንድ በመሆን (ሮሜ 6 ፥3-5) ይህን የመዳን ጸጋ ገንዘብ እናደርጋለን። ነገር ግን ይህ ጅማሬ እንጂ ፍጻሜ አይደለም።'),
  p('**መዳን የአሁኑ ሂደት ነው (እየዳንን ነው)፦** ድኅነት በዚህ ምድር በምንኖርበት ዘመን ሁሉ የምንሠራበትና የምናስፈጽመው ተግባር ነው። ከላይ እንደጠቀስነው ቅዱስ ጳውሎስ **መዳናችሁን ፈጽሙ** ሲል ፣ መዳን የተጠናቀቀ **ፓኬጅ** ቢሆን ኖሮ **ፈጽሙ** ባላለን ነበር። **መፈጸም** ማለት ቀድሞ የተጀመረውን ወደ ፍጻሜ ማድረስ ማለት ነው። ይህ ሂደት ቅድስና ይባላል። ሐዋርያው ጴጥሮስም አማኞች በጸጋ እንዲያድጉ ሲያዝ፦'),
  q('ነገር ግን በጌታችንና በመድኃኒታችን በኢየሱስ ክርስቶስ ጸጋና እውቀት እደጉ።', '2ኛ ጴጥሮስ 3 ፥18'),
  p('ይላል። ማደግ ደግሞ ሂደት እንጂ ቅጽበት አይደለም። በየቀኑ ከአሮጌው ሰውነታችን እየተራቆትን አዲሱን የክርስቶስን ምሳሌነት የምንለብስበት ጉዞ ነው (ኤፌሶን 4 ፥22-24)።'),
  p('**መዳን የወደፊት ተስፋ ነው (ንድናለን)፦** የመዳን ሂደት ሙሉ በሙሉ ፍጻሜውን የሚያገኘው ጌታ በክብር ሲመጣ ነው። አማኝ እስከ መጨረሻው መጽናት እንዳለበት ጌታችን በግልጽ አስጠንቅቋል፦'),
  q('እስከ መጨረሻ የሚጸና እርሱ ይድናል።', 'ማቴዎስ 24 ፥13'),
  p('መዳን በቅጽበት ተከስቶ የሚያልቅ ቢሆን ኖሮ **መጽናት** የሚለው ቃል ትርጉም አይኖረውም ነበር። ሐዋርያው ጳውሎስም የድኅነትን ፍጻሜ ገና እንደሚጠበቅ ተስፋ ሲገልጽ፦'),
  q('ካመንንበት ጊዜ ይልቅ አሁን መዳናችን ወደ እኛ ቀርቧልና።', 'ሮሜ 13 ፥11'),
  p('ብሏል። እንዲሁም፦'),
  q('እኛ ግን በመንፈስ ከእምነት የጽድቅን ተስፋ እንጠባበቃለንና።', 'ገላቲያ 5 ፥5'),
  p('በማለት ድኅነት ገና የሚጠበቅ የጽድቅ ተስፋ መሆኑን ያረጋግጣል።'),
  p('የክርስትና ሕይወት ሩጫና ገድል እንደሆነ ቅዱስ መጽሐፍ በብዙ ቦታዎች ይመሰክራል። ሐዋርያው ጳውሎስ በሕይወቱ መጨረሻ ላይ፦'),
  q('መልካሙን ገድል ተጋድዬአለሁ ፣ ሩጫዬንም ጨርሼአለሁ ፣ እምነትንም ጠብቄአለሁ ፤', '2ኛ ጢሞቴዎስ 4 ፥7'),
  p('ሲል ሩጫው ገና በሂደት ላይ መሆኑን ያስረዳል። ሩጫው ገና ካልተጠናቀቀ **ድኛለሁ** ብሎ መቀመጥ ቃሉን መቃወም ነው። ሐዋርያው ቅዱስ ጴጥሮስም፦'),
  q('የእምነታችሁን ፍጻሜ እርሱም የነፍሳችሁን መዳን ስለምትቀበሉ...', '1ኛ ጴጥሮስ 1 ፥9'),
  p('በማለት መዳንን እንደ እምነት **ፍጻሜ** እንጂ እንደ መጀመሪያ ቅጽበት ብቻ አይመለከተውም። በተጨማሪም፦'),
  q('...መለኮታዊ ባሕርይ ተካፋዮች እንድትሆኑ...', '2ኛ ጴጥሮስ 1 ፥4'),
  p('ይላል። ይህ መለኮታዊ ባሕርይን መካፈል (ቴዎሲስ) በጸሎት ፣ በጾም ፣ በቅዱስ ቁርባንና በትእዛዛት መጠበቅ ውስጥ በሂደት የሚገኝ የቅድስና ከፍታ ነው።'),
  p('ኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን ድኅነትን **የሕይወት መንገድ** ትለዋለች። ድኅነት በመስቀል ላይ ተጀምሯል ፤ በጥምቀት ወደ እኛ መጥቷል ፤ በንስሐና በቅዱስ ቁርባን ይታደሳል ፤ በትእዛዛት አጠባበቅ ይጸናል ፤ በዳግም ምጽዓትም ፍጹም ይሆናል። መዳን በቅጽበት የሚሆን የሕግ አወሳሰን ብቻ ሳይሆን ፣ በእግዚአብሔር ጸጋና በሰው ትጋት የሚፈጸም የሕይወት ለውጥ ነው። ቅዱስ ጳውሎስ፦'),
  q('እንግዲህ የቆመ የሚመስለው እንዳይወድቅ ይጠንቀቅ።', '1ኛ ቆሮንቶስ 10 ፥12'),
  p('እንዳለ ፣ መዳን በጥንቃቄና በቅድስና ጉዞ የሚጠበቅ እንጂ በአንድ ቅጽበት ተቀብሎ በግዴለሽነት የሚጣል **ደህንነት** አይደለም።'),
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

export default function ProtestantAnswer2Screen({ navigation }) {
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

        {CONTENT.map((block, i) =>
          block.type === 'p' ? (
            <Rich key={i} text={block.text} style={s.body} />
          ) : (
            <View key={i} style={s.quote}>
              <Rich text={block.text} style={s.quoteText} />
              {block.source && <Text style={s.source}>({block.source})</Text>}
            </View>
          )
        )}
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