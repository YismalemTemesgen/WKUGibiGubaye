import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = "አሥርቱ ትእዛዛት 'ምስል አትሥሩ ፣ አትስገዱላቸውም ፣ አታምልኳቸውም' እያለ ፣ እናንተ ግን ምስሎችን የምትጠቀሙትና የምታከብሩት ለምንድነው?";

/* p = paragraph, q = scripture / quotation, b = bullet with a bold lead-in title.
   Text between ** ** is emphasised. */
const p = (text) => ({ type: 'p', text });
const q = (text, source) => ({ type: 'q', text, source });
const b = (title, text) => ({ type: 'b', title, text });

const CONTENT = [
  p('ይህ የጣዖት አምልኮ አይደለምን? ቅድስት ኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን አሥርቱን ትእዛዛት ፣ በተለይም ጣዖትን የማምለክ ክልከላን በፍጹም ልቧ ትጠብቃለች። በጣዖትና በቅዱስ ምስል (ቅዱሳት ስዕላት) መካከል ትልቅ ልዩነት አለ። እኛ የምንጠቀማቸውና የምናከብራቸው ምስሎች ጣዖታት አይደሉም ፣ የምናመልካቸውም አይደሉም። ምስሎችን የምንጠቀመው ለመንፈሳዊ ትምህርት ፣ ለጸሎት ማነቃቂያና ምስሉ ለሚያመለክተው ቅዱስ አካል አክብሮት ለመስጠት እንጂ ፣ ምስሉን በራሱ ለማምለክ አይደለም።'),
  p('ማብራሪያ አሥርቱ ትእዛዛት በዘጸአት 20 ፥4-5 እና በዘዳግም 5 ፥8-9 ላይ የተጻፉት ፣ ለእግዚአብሔር ብቻ የሚገባውን አምልኮ ከማንም ሌላ ፍጡር ወይም ከተሠራ ምስል ጋር ላለመቀላቀል ለመከላከል ነው። ትእዛዙ የሚያወግዘው አምልኮ የሚገባውን እውነተኛ አምላክ ትቶ ፣ የሐሰት አማልክትን ወይም የእውነተኛውን አምላክ ክብር በማይመጥን መንገድ የሚሠራን ምስል አምላክ አድርጎ ማምለክን ወይም ለእውነተኛው አምላክ የሚገባውን አምልኮ ለተፈጠረ ነገር መስጠትን ነው። ትእዛዙ የሚያወግዘው **ጣዖትን** ነው። ነገር ግን መጽሐፍ ቅዱስ የጣዖት ምስል መሥራትና ማምለክን ሲከለክል ፣ ማናቸውንም ዓይነት ምስል መሥራት ከልክሏል ማለት አይደለም። መጽሐፍ ቅዱስ ራሱ እግዚአብሔር ለመንፈሳዊ ዓላማ ምስሎችን እንዲሠሩ ያዘዘባቸው ቦታዎች አሉ። ለምሳሌ፦'),

  b('ኪሩቤል በቃል ኪዳኑ ታቦት ላይ፦', 'እግዚአብሔር ሙሴን የመገናኛውን ድንኳን በሚሠራበት ጊዜ በቃል ኪዳኑ ታቦት ላይ ከወርቅ የተሠሩ ሁለት የኪሩቤል ምስሎችን እንዲሠራ አዘዘው። እነዚህም በምሥጢረ ቅዱሳን ውስጥ ፣ እግዚአብሔር ራሱ በሚገለጥበት ቦታ ነበሩ።'),
  q('ሁለትም ኪሩቤል ከወርቅ ሥራ አድርግ ፤ በሥራ የሠሩት በታቦቱ መክደኛ በሁለቱም ጫፍ ይሁን።', 'ዘጸአት 25 ፥18'),
  p('እነዚህ ምስሎች የጣዖት አምልኮ ምልክት ሳይሆኑ ፣ የሰማያዊውን እውነትና የእግዚአብሔርን የዙፋን አገልጋዮች የሚያመለክቱ ነበሩ።'),

  b('የናሱ እባብ፦', 'እግዚአብሔር ሕዝቡ በእባብ ተነድፎ መሞት ሲጀምር ፣ ሙሴን የናስ እባብ ምስል ሠርቶ በዓርማ ላይ እንዲሰቅለው አዘዘው። የሚነደፈውም ሁሉ ወደ እባቡ ምስል ሲመለከት ይድን ነበር።'),
  q('እግዚአብሔርም ሙሴን፦ የእባብ ምስል ሥራልህ በዓርማም ላይ ስቀለው ፤ የተነደፈውም ሁሉ ሲመለከተው በሕይወት ይኖራል አለው። ሙሴም የናስ እባብ ሠርቶ በዓርማ ላይ ሰቀለው ፤ እባብም የነደፈችው ሰው ሁሉ የናሱን እባብ በተመለከተ ጊዜ በሕይወት ይኖር ነበር።', 'ዘኍልቍ 21 ፥8-9'),
  p('ይህ ምስል ለሰዎች የመዳን ምክንያት ሆኗል ፤ ጌታችንም ራሱ ከፍ ከፍ እንደሚል ምሳሌ አድርጎ ጠቅሶታል (ዮሐንስ 3 ፥14-15)። ይህ የሚያሳየው እግዚአብሔር ምስልን ለበጎ ዓላማ መጠቀምን እንደማይከለክል ነው።'),

  b('በቤተ መቅደስ ውስጥ የነበሩ ምስሎች፦', 'በሰሎሞን በተሰራው ቤተ መቅደስ ውስጥ ከኪሩቤል ምስሎች በተጨማሪ የዘንባባ ዛፎችና አበባዎች ምስሎች ነበሩ (1ኛ ነገሥት 6 ፥23-35)። በሕዝቅኤል መጽሐፍ ላይ በተገለጸው የቤተ መቅደስ ራእይ ውስጥም የኪሩቤል ምስሎች በግድግዳው ላይ ተሥለው ነበር (ሕዝቅኤል 41 ፥17-20)። እነዚህ ሁሉ የመጽሐፍ ቅዱስ ክፍሎች የሚያሳዩት እግዚአብሔር የሚከለክለው ጣዖትን ማምለክንና የሐሰት አምልኮት ምስል መሥራትን እንጂ ፣ ለመንፈሳዊ ዓላማ የሚረዱ ምስሎችን መሥራትና በአክብሮት መያዝን እንዳልሆነ ነው።'),

  p('በአዲስ ኪዳን ደግሞ የጌታችን ኢየሱስ ክርስቶስ ሥጋ መልበስ የቅዱሳት ምስሎች (አይኮኖች) መሠረት ነው። ቀድሞ በብሉይ ኪዳን የእግዚአብሔር ባሕርይ የማይታይ ስለነበር (ዘጸአት 33 ፥20) ቀጥታ ምስሉን መሥራት አይቻልም ነበር። አሁን ግን የእግዚአብሔር ልጅ የባሕርይ ገጽታ የሆነው ክርስቶስ ሰው ሆኖ ታይቷል ፣ ተዳስሷል ፣ ከሰዎች ጋር ኖሯል (1ኛ ዮሐንስ 1 ፥1-2)። እርሱ የማይታየው አምላክ የተገለጠበት ግልጽ ምስል ነውና፦'),
  q('እርሱም የማይታየው አምላክ ምሳሌ ፥ ከፍጥረት ሁሉ በፊት በኵር ነው።', 'ቆላስይስ 1 ፥15'),
  q('እርሱም የክብሩ መንጸባረቅና የባሕርዩ ምሳሌ ሆኖ ፥ ሁሉን በችሎታው ቃል ሲሸከም ፥ በራሱ ኃጢአታችንን ካነጻ በኋላ በሰማያት በግርማው ቀኝ ተቀመጠ።', 'ዕብራውያን 1 ፥3'),
  p('እንግዲህ የማይታየው አምላክ በክርስቶስ ሥጋ ለብሶ ስለታየ ፣ እርሱን መሳልና ምስሉን ማክበር የእግዚአብሔርን በሰው የመገለጥ እውነት ማረጋገጥ ነው። የቅዱሳን ምስልም እነርሱ በጸጋ የክርስቶስ ምሳሌዎች ስለሆኑ ፣ በእነርሱ ውስጥ የሚታየውን የእግዚአብሔር ክብር ለማስታወስና ለማክበር እንጂ ፣ እነርሱን በባሕርይ አምላክ ለማለት አይደለም። የቅዱሳት ምስሎች (አይኮኖች) በቤተ ክርስቲያን ውስጥ አምልኮ የሚፈጸምባቸው ሳይሆኑ ፣ አምልኮን የሚያግዙና የሚያስተምሩ ናቸው፦'),

  b('ለጸሎት መርጃነት፦', 'አይኮኖች ስንጸልይ አዕምሯችንን ምስሉ ወደሚያመለክተው አካል (ክርስቶስ ፣ እመቤታችን ፣ ቅዱሳን) እንድንሰበስብ ይረዳሉ። በጸሎት የምንነጋገረው ከምስሉ ጋር ሳይሆን ፣ ምስሉ ከሚያመለክተው ቅዱስ አካል ጋር ነው።'),
  b('ለመማርያነት፦', 'አይኮኖች **በሥዕል የተጻፈ ወንጌል** ይባላሉ። ማንበብ ለማይችሉ ብቻ ሳይሆን ፣ ማንበብ ለሚችሉም የመጽሐፍ ቅዱስ ታሪኮችን ፣ የቅዱሳንን ገድላትና መንፈሳዊ እውነቶችን ያስተምራሉ።'),
  b('የቅዱሳን ህብረት መገለጫነት፦', 'አይኮኖች በሰማይ ያሉትን ቅዱሳን ያስታውሱናል ፤ እኛም የዚህ ታላቅ የክርስቶስ አካል አካል እንደሆንን እንድንገነዘብ ያደርጉናል።'),
  b('የሥጋዌ እውነት ማረጋገጫነት፦', 'አይኮኖች እግዚአብሔር ሥጋ የለበሰበትን እውነት ያሳያሉ። ከዚህም ባሻገር ፣ ቁሳዊው ዓለም (ከእንጨት ፣ ከቀለም ወዘተ የተሠራው ቅዱሳት ስዕላት) ቅዱስ እውነትን ለማስተላለፍና የእግዚአብሔር ጸጋ ማደሪያ ለመሆን እንደሚችል ያሳያሉ።'),

  p('አይኮኖችን ማክበር ማለትም በፊታቸው መስገድ ፣ መሳለም ወይም ማጠን ፣ ከእግዚአብሔር አምልኮ ፈጽሞ የተለየ ነው። አምልኮ የሚገባው ለአንድ አምላክ ለእግዚአብሔር ብቻ ነው። ለቅዱሳን ምስሎች የምንሰጠው አክብሮት የሚሰጠው ለምስል በራሱ ሳይሆን ፣ ምስሉ ለሚያመለክተው አካል ነው። ይህ ልክ አንድ ሰው የሚወደውን ሰው ፎቶግራፍ በመሳለም ለዚያ ሰው ያለውን ፍቅር ወይም አክብሮት እንደመግለጥ ነው። ወይም ለንጉሥ ወይም ለሀገር መሪ አክብሮት በመስጠት መስገድ ማለት ያንን ሰው ማምለክ እንዳልሆነ ሁሉ ፣ ለቅዱሳን ምስሎች የምንሰጠው አክብሮትም ያን አካል ማምለክ አይደለም። አባቶች ሲያስተምሩ፦'),
  q('ክብር ለምስሉ የሚሰጠው ወደ ቀዳሚው አካል ያልፋል'),
  p('ይላሉ። ይህም ማለት ቅዱሳት ስዕላትን ስናከብር የምናከብረው አይኮኑን ሳይሆን አይኮኑ የሚያመለክተውን ክርስቶስን ፣ እመቤታችንን ወይም ቅዱሳንን ነው። የቤተ ክርስቲያን ቅዱሳን አባቶች የቅዱሳት ምስሎችን መጠቀምና ማክበር ከመጽሐፍ ቅዱስና ከሐዋርያት ትውፊት የመጣ መሆኑን አጥብቀው ተከራክረዋል። በ8ኛውና በ9ኛው ክፍለ ዘመን በቢዛንታይን ቤተ ክርስቲያን ውስጥ የአይኮኖችን መጠቀም መከልከል በሚል ተነስቶ የነበረው ክርክር በነገሠበት ጊዜ ፣ እንደ ዮሐንስ ዘደማስቆ ያሉ አባቶች አይኮኖችን መከላከል የክርስቶስን ሥጋ መልበስ መካድ እንደሆነና በቅዱሳት ስዕላትና በጣዖት መካከል ያለውን ልዩነት በማስረዳት ተከራክረዋል። የኦርቶዶክስ ተዋሕዶ አብያተ ክርስቲያናት ይህንን እምነት ይጋራሉ።'),
  p('ኦርቶዶክሳዊት ተዋሕዶ ቤተ ክርስቲያን የምትጠቀማቸው ቅዱሳት ምስሎች (አይኮኖች) በብሉይ ኪዳን እግዚአብሔር ራሱ ለመንፈሳዊ ዓላማ ምስሎችን እንዲሠሩ ካዘዘበት ፣ በአዲስ ኪዳንም ክርስቶስ ሥጋን በመልበስ የማይታየው አምላክ የተገለጠበት ምሳሌ በመሆኑ ፣ እንዲሁም በቤተ ክርስቲያን ውስጥ ካላቸው መንፈሳዊ ጥቅምና ከጣዖት አምልኮ ካላቸው ነገረ መለኮታዊ ልዩነት አንፃር ፣ የጣዖት አምልኮ ፈጽሞ አይደሉም። እነርሱን ማክበር መጽሐፍ ቅዱሳዊም ነው ፤ የሐዋርያዊ ትውፊትም አካል ነው።'),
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

export default function ProtestantAnswer6Screen({ navigation }) {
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

        {CONTENT.map((block, i) => {
          if (block.type === 'p') {
            return <Rich key={i} text={block.text} style={s.body} />;
          }
          if (block.type === 'b') {
            return (
              <View key={i} style={s.bulletRow}>
                <MaterialCommunityIcons
                  name="rhombus-outline"
                  size={16}
                  color={C.gold}
                  style={s.bulletIcon}
                />
                <Text style={s.bulletBody}>
                  <Text style={s.bulletTitle}>{block.title} </Text>
                  <Rich text={block.text} style={s.bulletBody} />
                </Text>
              </View>
            );
          }
          return (
            <View key={i} style={s.quote}>
              <Rich text={block.text} style={s.quoteText} />
              {block.source && <Text style={s.source}>({block.source})</Text>}
            </View>
          );
        })}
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
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 18 },
  bulletIcon: { marginTop: 7, marginRight: 8 },
  bulletBody: { flex: 1, fontSize: 16.5, lineHeight: 31, color: C.ink },
  bulletTitle: { fontWeight: '700', color: C.burgundy },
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