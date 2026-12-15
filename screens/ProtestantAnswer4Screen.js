import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን በመጽሐፍ ቅዱስ ቀኖና ውስጥ የሌሉ መጻሕፍትን (እንደ ሲራክ) ለምን እንደ ቅዱስ መጽሐፍ ትጠቀማለች?';

/* p = paragraph, q = scripture / quotation. Text between ** ** is emphasised. */
const p = (text) => ({ type: 'p', text });
const q = (text, source) => ({ type: 'q', text, source });

const CONTENT = [
  p('የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የምትጠቀምበት የመጽሐፍ ቅዱስ ቀኖና ፣ በፕሮቴስታንት ወገኖች ዘንድ ከሚታወቀው ቀኖና በመጠኑ ሰፋ ያለ ነው። ይህ የሆነበት ምክንያት ቤተ ክርስቲያናችን ከሐዋርያት ዘመን ጀምሮ በቅዱስ ትውፊት ሲተላለፍ የመጣውንና ቀደምት ክርስቲያኖችም ሲጠቀሙበት የነበረውን ጥንታዊና ሰፊ ቀኖና የምትከተል በመሆኗ ነው። እነዚህ መጻሕፍት **አዋልድ** ወይም **ከቀኖና ውጪ** ሳይሆኑ የቤተ ክርስቲያን አንጋፋ የመጽሐፍ ቅዱስ ዝርዝር አካል ናቸው።'),
  p('ማብራሪያ የመጽሐፍ ቅዱስ ቀኖና አፈጣጠር ታሪክ ውስብስብና በርካታ ክፍለ ዘመናትን የወሰደ ነው። በተለይም የብሉይ ኪዳን መጻሕፍት ዝርዝር በግልጽ ተቀምጦ የነበረ አንድ ወጥ ዝርዝር አልነበረም። በክርስቶስ ዘመንና ከዚያ ቀደም ብሎ በስፋት ይሠራበት የነበረውና በግሪክኛ ተናጋሪ አይሁድም ሆነ ቀደምት ክርስቲያኖች ዘንድ ተወዳጅ የነበረው የብሉይ ኪዳን ትርጉም **የሰባ ሊቃናት ትርጉም** በመባል ይታወቃል። ይህ ትርጉም የተዘጋጀው በሦስተኛውና በሁለተኛው መቶ ዘመን ከክርስቶስ ልደት በፊት በግብፅ እስክንድርያ ሲሆን ፣ በዕብራይስጥ ከነበሩት መጻሕፍት በተጨማሪ በዚያን ጊዜ በስፋት ይነበቡ የነበሩ በግሪክኛና በአረማይስጥ የተጻፉ መጻሕፍትንም አካቷል። ጌታችን ኢየሱስ ክርስቶስና ሐዋርያት የብሉይ ኪዳንን መጻሕፍት ሲጠቅሱ ፣ አብዛኛውን ጊዜ የሚጠቀሙት የሰባ ሊቃናትን ትርጉም ነበር። በአዲስ ኪዳን ውስጥ ከብሉይ ኪዳን የተወሰዱት ጥቅሶች ከዕብራይስጡ መደበኛ ቅጂ ይልቅ ከሰባ ሊቃናት ትርጉም ጋር በቅርበት የሚገናኙ መሆናቸውን የጥናት ሊቃውንት ያረጋግጣሉ። ይህ የሚያሳየው የሰባ ሊቃናት ትርጉም በሐዋርያት ዘመን የነበረ የቤተ ክርስቲያን **መጽሐፍ ቅዱስ** እንደነበረ ነው።'),
  p('ከክርስቶስ ዕርገትና ከክርስትና መስፋፋት በኋላ ፣ አይሁድ በያቭኔ ጉባኤ (በግምት በ90-100 ዓ.ም.) ላይ የራሳቸውን የብሉይ ኪዳን ቀኖና የመወሰን ሂደት አከናወኑ። በዚህ ጊዜ የወሰኑት ቀኖና በዋናነት በዕብራይስጥ ብቻ የተገኙና ከተወሰነ ጊዜ በፊት የተጻፉ (በግምት እስከ ዕዝራ-ነህምያ ወይም መቃብያን ዘመን መጀመሪያ) መጻሕፍትን ብቻ እንዲያካትት ነበር። ይህ ውሳኔ የተደረገበት አንዱ ምክንያት ፣ ክርስቲያኖች በሰባ ሊቃናት ትርጉም ውስጥ የሚገኙ መጻሕፍትን (ለምሳሌ የመጽሐፈ ጥበብ ክፍል የሆኑትን) ለክርስቶስ መሲሕነት መረጃ አድርገው መጠቀማቸው ነበር።'),
  p('በመሆኑም ፣ የፕሮቴስታንት ወገኖች የሚከተሉት የብሉይ ኪዳን ቀኖና ፣ በክርስቶስ ዘመን ከነበረው የሰባ ሊቃናት ትርጉም ቀኖና ይልቅ ፣ ከክርስቶስ ልደት በኋላ በአይሁድ ረባናት በተወሰነው አነስተኛ ቀኖና ላይ የተመሠረተ ነው። የጥንቷ ክርስትና ግን በአይሁድ ረባናት ውሳኔ ሳይሆን ፣ በሐዋርያት በተሰጠው ትምህርትና በመንፈስ ቅዱስ ምሪት ትመራ ነበር። ቅድስት ቤተ ክርስቲያን ከሐዋርያት የተቀበለችውን የሰባ ሊቃናት ትርጉም ቀኖና ጠብቃለች።'),
  p('የመጽሐፍ ቅዱስ ቀኖናን የለዩትና ያጸኑት የቤተ ክርስቲያን አባቶችና ጉባኤያት ናቸው። ለምሳሌ ፣ እንደ እስክንድርያ ፣ አንጾኪያ ባሉ ታላላቅ መንፈሳዊ ማዕከላት ሲነበቡና ሲተላለፉ የኖሩት መጻሕፍት ቀስ በቀስ በዓለም አቀፍ ደረጃ ዕውቅና አገኙ። እንደ ቅዱስ አትናቴዎስ ዘእስክንድርያ ፣ ቅዱስ ቄርሎስ ዘእስክንድርያ ፣ ቅዱስ ባስልዮስ ዘቂሳርያ ያሉ ታላላቅ አባቶች ምንም እንኳ አንዳንዶቹ መጻሕፍት ከሌሎቹ የሚለዩበት ደረጃ እንዳለ ቢጠቁሙም ፣ እነዚህን መጻሕፍት በቤተ ክርስቲያን እንዲነበቡ ፣ ለመንፈሳዊ ትምህርት እንዲያገለግሉና መንፈሳዊ ጥቅም እንዳላቸው ተስማምተዋል። ለምሳሌ ፣ ቅዱስ አትናቴዎስ በተለየ ዝርዝሩ ውስጥ ባይካታቸውም ፣ እንደ ጥበብ ፣ ሲራክ ፣ አስቴር ያሉ መጻሕፍት **እንዲነበቡ** በማለት ከቀኖና ውጪ ከሆኑት ለይቶ አስቀምጧቸዋል።'),
  p('የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የምትከተለው ቀኖና ከእስክንድርያ ጥንታዊ ቀኖና ጋር የቀረበ ሲሆን ፣ የሐዋርያትን ትምህርትና የጥንቷ ቤተ ክርስቲያን ልምምድን የሚያንጸባርቅ ነው። እንደ መጽሐፈ ሲራክ ያሉ መጻሕፍት ፣ ለምሳሌ ፣ ከብሉይ ኪዳን የጥበብ ሥነ ጽሑፎች (ምሳሌ ፣ መክብብ) ጋር የሚመደቡ ሲሆኑ ፣ በውስጣቸው የያዙት የእግዚአብሔርን ፍራቻ ፣ የሥነ ምግባር መመሪያዎች ፣ ስለ ጥበብ ምንነትና ጥቅም ፣ ስለ ቤተሰብ ሕይወት ፣ ስለ ማኅበራዊ ፍትሕ የሚሰጡት ትምህርት ከመጽሐፍ ቅዱስ ዋና መልእክት ጋር የሚስማማ ነው። መጽሐፈ ሲራክ ራሱ ስለ ጥበብ ሲናገር፦'),
  q('የጥበብ ሁሉ መጀመሪያ እግዚአብሔርን መፍራት ነው ፤ በታመኑት ዘንድም ጥበብ ከማኅጸን የተፈጠረች ናት ፥ ከዘላለምም በታመኑት ዘንድ ትኖራለች።', 'ሲራክ 1 ፥14'),
  p('በማለት ከመጽሐፍ ቅዱስ ዋና ትምህርት ጋር የሚስማማ ትምህርት ይሰጣል። እነዚህ መጻሕፍት ለዘመናት በቤተ ክርስቲያን የአምልኮ ሥርዓት ሲነበቡ ፣ ለምእመናንም ሲተረጎሙና ሲያስተምሩ ኖረዋል። ይህ ራሱ በመንፈስ ቅዱስ መሪነት የቤተ ክርስቲያን ሕያው አካል በመሆን የጸና ምስክርነት ነው።'),
  p('ፕሮቴስታንቶች በ16ኛው መቶ ዘመን ከ1500 ዓመታት በላይ በቤተ ክርስቲያን ሲነበቡና እንደ ቅዱስ መጽሐፍ ሲቆጠሩ የነበሩ መጻሕፍትን ያነሱት ፣ በዋናነት በዚያን ጊዜ በነበረው የዕብራይስጥ ቅጂ ያልተካተቱ በመሆናቸው እና አንዳንዶቹ (ለምሳሌ መቃብያን) ለፕሮቴስታንት እምነት መሠረት ለሆነው **በእምነት ብቻ መጽደቅ** ለሚለው ትምህርት በቀጥታ የማይመቹ ሆነው በመገኘታቸው ነው። ይህ ደግሞ የመጽሐፍ ቅዱስን ሥልጣን የሚወስነው የቤተ ክርስቲያን ትውፊትና የመንፈስ ቅዱስ መሪነት ሳይሆን ፣ ዘግይቶ የመጣ የአይሁድ ቀኖና እና የፕሮቴስታንት ሥነ መለኮት አመለካከት መሆኑን ያሳያል።'),
  p('የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን እንደ ሲራክ ያሉ መጻሕፍትን የምትጠቀመው ከክርስቶስ ዘመን በፊት ጀምሮ በስፋት ይሠራበት የነበረውንና ሐዋርያትም የተጠቀሙበትን የሰባ ሊቃናት ትርጉም መሠረት ያደረገውን ጥንታዊ የቤተ ክርስቲያን ቀኖና በመጠበቋ ነው። እነዚህ መጻሕፍት በመንፈስ ቅዱስ በተመራች ቤተ ክርስቲያን የተለዩና ለሃይማኖት ሕይወት አስፈላጊ ሆነው የተገኙ ናቸው። የፕሮቴስታንት ወገኖች ቀኖና ያጠበቡት ከዘገየ የአይሁድ ውሳኔና ከራሳቸው ሥነ መለኮት ተነስተው ሲሆን ፣ ይህም ከጥንቷ ቤተ ክርስቲያን ልምምድ የወጣ ነው። **የእኛ ቀኖና የሐዋርያዊትና ጥንታዊት ቤተ ክርስቲያን ቀኖና ነው።**'),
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

export default function ProtestantAnswer4Screen({ navigation }) {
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