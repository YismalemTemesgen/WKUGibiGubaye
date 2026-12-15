import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'መጽሐፍ ቅዱስ ብቻውን ለመዳንና ለእምነት በቂ ሆኖ ሳለ ፣ ከእርሱ ውጪ የሆኑ የቤተ ክርስቲያን ትውፊቶችና ወጎች ለምን ያስፈልጋሉ?';

/* p = paragraph, q = scripture / quotation. Text between ** ** is emphasised. */
const p = (text) => ({ type: 'p', text });
const q = (text, source) => ({ type: 'q', text, source });

const CONTENT = [
  p('ኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን ቅዱሳት መጻሕፍትን የእግዚአብሔር እስትንፋስ ያለባቸው ፣ የማይለወጡና የሃይማኖታችን ዋነኛ የጽሑፍ ምንጭ አድርጋ በታላቅ ክብር ትቀበላለች። ነገር ግን **መጽሐፍ ቅዱስ ብቻ** Sola Scriptura የሚለው የፕሮቴስታንት አስተምህሮ መጽሐፍ ቅዱሳዊ ድጋፍ የሌለው ፣ በታሪክም ያልነበረና የመጽሐፍ ቅዱስን ምንጭና ባለቤትነት የሚክድ መሠረተ ቢስ ፈጠራ ነው። ቅዱስ ትውፊት ማለት በቤተ ክርስቲያን ውስጥ በመንፈስ ቅዱስ መሪነት ከሐዋርያት ጀምሮ እስከ ዛሬ ድረስ ሳይበረዝ የቆየ የሕይወት ፣ የእምነትና የአምልኮ ቅብብሎሽ ነው። መጽሐፍ ቅዱስን ከትውፊት ነጥሎ ማየት አካልን ከነፍስ የመለየት ያህል የክርስትናን እውነት ያመክናል።'),
  p('ትውፊት ለምን ያስፈልጋል? መጽሐፍ ቅዱስ ራሱ የትውፊት ውጤት ስለሆነ ነው! ጌታችን ኢየሱስ ክርስቶስ አንድም መስመር አልጻፈም ፤ ሐዋርያትንም **ሂዱና ጻፉ** ሳይሆን ያላቸው **ሂዱና አስተምሩ** (ማቴዎስ 28:19) ነው። ቤተ ክርስቲያን የተመሠረተችውና አማኞች የዳኑት አዲስ ኪዳን ሳይጻፍ በፊት በቃል ትውፊት ነበር። ሐዋርያት ትምህርታቸውን ያስተላለፉት በጽሑፍ ብቻ ሳይሆን በቃልና በተግባር ጭምር መሆኑን መጽሐፍ ቅዱስ እንዲህ ሲል ያረጋግጣል፦'),
  q('እንግዲህ ወንድሞች ሆይ ፥ ጸንታችሁ ቁሙ በእኛም ቢሆን ወይም በመልእክታችን የተማራችሁትን ወግ (ትውፊት) ያዙ።', '2ኛ ተሰሎንቄ 2 ፥15'),
  p('እዚህ ጋር ቅዱስ ጳውሎስ **በመልእክታችን** (በጽሑፍ) እና **በእኛ** (በቃል/በትውፊት) የተላለፈውን ትምህርት እኩል በሆነ ሥልጣን እንድንይዝ ያዝዛል። ሐዋርያው **መጽሐፍ ቅዱስን ብቻ ያዙ** አላለም ፤ ይልቁንም **ትውፊትን ያዙ** ነው ያለው። ትውፊትን አለመቀበል **ያለ ሥርዓት መሄድ** እንደሆነና በጌታ ስም መወገዝ ያለበት ክህደት መሆኑንም አጽንቶታል (2ኛ ተሰሎንቄ 3 ፥6)።'),
  p('የቤተ ክርስቲያን ታሪክ እንደሚመሰክረው ፣ መጽሐፍ ቅዱስ የትኛው መጽሐፍ ቅዱስ እንደሆነ (ቀኖናውን) የነገረችን ራሷ ቤተ ክርስቲያን በትውፊቷ ነው። በመጽሐፍ ቅዱስ ውስጥ **እነዚህ 66 ወይም 81 መጻሕፍት ቅዱስ መጽሐፍ ናቸው** የሚል ዝርዝር የለም። ይህን ዝርዝር ለይቶ የሰጠን በታሪክ የታየውና በመንፈስ ቅዱስ የሚመራው የቤተ ክርስቲያን ትውፊት ነው። ስለዚህ ዛሬ ፕሮቴስታንቶች በእጃቸው የያዙት መጽሐፍ ቅዱስ ራሱ የትውፊት ውጤት ነው። ትውፊትን መናቅ ማለት መጽሐፍ ቅዱስን የሰጠንን እጅ መንከስና የመጽሐፉን ትክክለኛነት መጠራጠር ማለት ነው። ያለ ትውፊት መጽሐፍ ቅዱስ ሊኖርም ሆነ ሊታወቅ አይችልም ነበር።'),
  p('መጽሐፍ ቅዱስን በትክክል ለመተርጎምም የቤተ ክርስቲያን ትውፊት የግድ ያስፈልጋል። መጽሐፍ ቅዱስን ከትውፊት ውጪ በራስ አእምሮ መተርጎም ወደ ጥፋትና ወደ መከፋፈል እንደሚመራ ቅዱስ ጴጥሮስ አስጠንቅቋል፦'),
  q('...በእነዚያ መጻሕፍት ዘንድ ለመረዳት የሚያስቸግር አንዳች ነገር አለ ፤ ያልተማሩትና የማይጸኑትም ሌሎች መጻሕፍትን እንደሚያደርጉ ለእነርሱ ለጥፋታቸው ያጣምሟቸዋል።', '2ኛ ጴጥሮስ 3 ፥16'),
  p('**ያልተማሩት** የተባሉት በቤተ ክርስቲያን ትውፊትና በትክክለኛው የሐዋርያት ትርጓሜ ያልታነጹትን ነው። ለዚህም ነው ሐዋርያው ጳውሎስ ቤተ ክርስቲያንን፦'),
  q('የእውነት ዓምድና መሠረት', '1ኛ ጢሞቴዎስ 3 ፥15'),
  p('ብሎ የጠራት። እውነት የሚጠበቀውና በትክክል የሚተረጎመው በግል ጥቅስ መምዘዝ ሳይሆን **የእውነት ዓምድ** በሆነችው በቤተ ክርስቲያን ውስጥ ነው። መጽሐፍ ቅዱስን **ብቻ** የሚሉ ወገኖች ዛሬ በሺዎች ለሚቆጠሩ ቤተ እምነቶች መከፋፈላቸው ትውፊትን የመተውና የግል ትርጓሜን የመከተል መራራ ውጤት ነው።'),
  p('መጽሐፍ ቅዱስ በራሱ ብቻውን ለሁሉም ነገር ዝርዝር ማብራሪያ እንደማይሰጥና ሐዋርያት ያልጻፉት ግን ያስተማሩት ብዙ ምስጢር እንዳለ ቅዱስ ዮሐንስ እንዲህ ሲል ገልጾታል፦'),
  q('የምጽፍላችሁ ብዙ ነገር ሳለኝ በወረቀትና በቀለም ልጽፈው አልወድም ፤ ዳሩ ግን ደስታችሁ ፍጹም እንዲሆን ወደ እናንተ ልመጣ አፍ ለአፍም ልነጋገራችሁ ተስፋ አደርጋለሁ።', '2ኛ ዮሐንስ 1 ፥12'),
  p('ይህ **አፍ ለአፍ** የተነጋገሩትና ያልተጻፈው የሐዋርያት ትምህርት በቤተ ክርስቲያን ትውፊት ውስጥ የሚጠበቅ ሕያው አደራ ነው። ቅዱስ ጳውሎስም ለጢሞቴዎስ ሲመክረው **የሰማኸውን... አደራ ስጥ** (2ኛ ጢሞቴዎስ 2 ፥2) እንጂ **ያነበብከውን** አላለም። ይህ **በሰንሰለት** የሚተላለፍ የቃል አደራ ነው ቤተ ክርስቲያንን እስከ ዛሬ ድረስ በእውነት አጽንቶ ያቆያት።'),
  p('ስናጠቃልል ፣ **መጽሐፍ ቅዱስ ብቻ** የሚለው መርሕ ራሱ በመጽሐፍ ቅዱስ ውስጥ የሌለ **ሰው ሠራሽ ትውፊት** ነው። እውነተኛው የሐዋርያት ትምህርት ግን ቅዱስ ጽሑፍንና የቃል ትውፊትን አዋህዶ መያዝ ነው። ያለ ትውፊት መጽሐፍ ቅዱስን መያዝ ማለት ፣ ቁልፍ የሌለው ሳጥን እንደ መያዝ ነው። ቅዱስ ትውፊት መጽሐፍ ቅዱስን የምንከፍትበት ፣ በትክክል የምንረዳበትና የሐዋርያትን ኦሪጅናል እምነት የምንኖርበት ሕያው መንገድ ነው። ስለዚህ መጽሐፍ ቅዱስና ቅዱስ ትውፊት የማይነጣጠሉ ፣ አንዱ ለሌላው ምስክር የሆኑ የእግዚአብሔር ቃል መገለጫዎች ናቸው።'),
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

export default function ProtestantAnswer3Screen({ navigation }) {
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