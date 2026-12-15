import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'ሥላሴ (1+1+1=1) የሚለው ሒሳብ ከምክንያታዊነትና ከአንድ አምላክ ጋር አይጋጭም?';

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
  p("ለሚለው ጥያቄ የማያዳግም ምላሽ አምላክ የሒሳብ በሂሳብ ስሌትና በአለማዊ የሂሳብ ቀመር ለመወሰን የሚሞክር መሆኑ የአምላክን ባህርይ ያልመረዳት ውጤት ነው። የአምላክ ባህርይ የሂሳብ ስሌት ጉዳይ ሳይሆን የመለኮታዊ ህልውና 'የባሕርይ' ምስጢር ነው።"),

  p("1+1+1=3 የሚለው ሒሳብ የሚሠራው ለተከፋፈሉ ፣ ለውሱንና በቦታ ለሚገደቡ 'ቁሶች' ብቻ ነው። እግዚአብሔር ግን ቁስ አይደለም ፤ እርሱ በራዕይ 1:8 ላይ «ያለውና የነበረው የሚመጣውም ሁሉንም የሚገዛ ጌታ አምላክ» ተብሎ እንደተገለጸው 'ወሰን የሌለው' ነው። በወሰን የሌለው መለኮታዊ ህልውና ውስጥ አንድንትና ሦስትነትን አይጋጩም።"),

  p("በኢሳይያስ 48:16 ላይ «ጌታ እግዚአብሔርና መንፈሱ ልከውኛል» ተብሎ እንደተጻፈው ፣ ገና በብሉይ ኪዳን አምላክ ራሱን በሦስት አካላት (ላኪው አብ ፣ መልእክተኛው ወልድና መንፈስ ቅዱስ) ገልጿል። ስለዚህ ሥላሴ የአምላክን አንድነት የሚንድ ሳይሆን ፣ የአምላክን ፍጹምነትና በራሱ ተሟልቶ መኖርን የሚያረጋግጥ መለኮታዊ እውነታ ነው።"),

  /* 1 */
  n("1. የተፈጥሮና የፍልስፍና ምስክሮች", "እግዚአብሔር በፈጠረው ተፈጥሮ ውስጥ የራሱን ሦስትነትና አንድነት 'አሻራ' አኑሯል፦"),
  b("የሰው ልጅ ማንነት፦", "ሰው በዘፍጥረት 1:26 ላይ «ሰውን በመልካችን እንደ ምሳሌአችን እንፍጠር» ተብሎ እንደተጻፈው በእግዚአብሔር አምሳል የተፈጠረ በመሆኑ ፣ በውስጡ ሦስት መሠረታዊ ባሕርያት አሉት፦ 'ልብ' (አሳቢነት) ፣ 'ቃል' (ተናጋሪነት) እና 'ሕይወት' (መንፈስ)። ልብ ቃልን ይወልዳል ፤ ሕይወት ደግሞ ከልብ ይሰርጻል። ሦስቱም በአንዲት ነፍስ ውስጥ ያለ መከፋፈል ይኖራሉ። ነፍስ ያለ ቃል ወይም ያለ ሕይወት 'ፍጹም ነፍስ' ልትሆን አትችልም።"),
  b("የፀሐይ ምሳሌ፦", "ፀሐይ አንድ አካል ስትሆን ፣ ነገር ግን በውስጧ ብርሃንና ሙቀት አላት። ብርሃኑ ፀሐይ ነው ፤ ሙቀቱም ፀሐይ ነው። ነገር ግን ሦስት ፀሐይ አንልም። ብርሃኑና ሙቀቱ ከፀሐይ አካል ጋር በህልውና እኩል ናቸው። ብርሃኑ ሳይኖር ፀሐይ የለችም ፤ ፀሐይ ሳትኖር ደግሞ ብርሃኑ አይኖርም። መለኮታዊው ሥላሴም እንደዚሁ በአንድ ባሕርይ ውስጥ ያለ ቀዳሚና ተከታይ የሚኖሩ አካላት ናቸው።"),

  /* 2 */
  n("2. ፍጹም ፍቅርና ሥላሴ", "ይህ ነጥብ የማንኛውንም 'ብቸኛ አምላክ' እምነት ሰባሪ ነው፦"),
  b("", "መጽሐፍ ቅዱስ «እግዚአብሔር ፍቅር ነው» (1 ዮሐ 4:8) ይላል። ፍቅር ደግሞ ባሕርዩ 'መፍሰስ' እና 'መለዋወጥ' ነው። ፍቅር ለመሆን የሚወድና የሚወደድ ያስፈልጋል ፤ እግዚአብሔርም ከዘላለም ብቻውን የሆነ ሳይሆን አብ ፣ ወልድና መንፈስ ቅዱስ በአንድ ፍቅር ፣ በአንድ ባሕርይ የሚኖሩ ሦስት አካላት ናቸው።"),
  b("", "ዓለም ከመፈጠሩ በፊት እግዚአብሔር ፍቅር ከሆነ ፣ የሚወደውና የሚወደደው አካል በገዛ መለኮታዊ ባሕርዩ ውስጥ መኖር አለበት። እግዚአብሔር ፍቅር ለመሆን የግድ ፍጡርን የሚፈልግ ከሆነ ፣ ያ አምላክ ፍጡር ላይ ጥገኛ ነው ማለት ነው። ነገር ግን በሥላሴ ውስጥ አብ ወልድን ይወዳል ፤ ወልድም አብን ይወዳል ፤ ይህ ፍቅር ደግሞ በመንፈስ ቅዱስ አማካኝነት ይገለጻል። ስለዚህ ሥላሴ እግዚአብሔር ፍጡርን ሳይፈልግ በራሱ ፍጹም ፍቅር ሆኖ እንዲኖር የሚያደርገው ምስጢር ነው።"),

  /* 3 */
  n("3. ለእስልምና ወገኖች የሚሆን ጠንካራና ሞጋች ጥያቄ", "ሙስሊሞች 'አንድነት' (ተውሒድ) ሲሉ አምላክን እንደ አንድ ቁስ 'ብቸኛ' አድርገው ይገልጹታል። ሆኖም ይህ ትርጓሜ ከራሳቸው መጻሕፍት ጋር ይጋጫል፦"),
  b("ከቁርአን አንጻር፦", "ቁርአን አላህ 'ቃሉ' (ከሊማቱሁ) እና 'መንፈሱ' (ሩሁሁ) እንዳለው ይናገራል (ሱራ 4:171)። አላህ ፣ ቃሉና መንፈሱ ሦስት የተለያዩ ነገሮች ናቸው ወይስ አንድ? 'አንድ ናቸው' ከተባለ ፣ ሥላሴንም 'አንድ አምላክ በሦስት አካል' ብሎ መቀበል እንዴት የሒሳብ ስህተት ይሆናል? 'የተለያዩ ናቸው' ከተባለ ደግሞ አላህ ቃሉና መንፈሱ ከሌሉበት 'ዲዳ' እና 'ግዑዝ' ነው ሊባል ነው?"),
  b("የቃሉ ዘላለማዊነት፦", "ቁርአን 'ያልተፈጠረ የአላህ ቃል' (ገይሩ መኽሉቅ) እንደሆነ በእስልምና ሊቃውንት ዘንድ ይታመናል። ቃሉ ያልተፈጠረና ዘላለማዊ ከሆነ ፣ አላህ ደግሞ ዘላለማዊ ከሆነ ፣ ሁለት ዘላለማዊ ነገሮች መኖራቸው አይደለምን? ቃሉ (ወልድ) ከአብ ጋር በባሕርይ አንድ ስለሆነ 'ሁለት ዘላለም' ሳይሆን 'አንድ ዘላለም' ነው።"),
  b("አላህ ለማን ተናገረ?", "ዓለም ከመፈጠሩ በፊት አላህ 'ተናጋሪ' (አል-ሙተካሊም) ከነበረ ፣ ለማን ይናገር ነበር? ቃሉስ ለማን ይፈስ ነበር? ተናጋሪ ለመሆን የግድ አድማጭ ያስፈልጋል። በሥላሴ ውስጥ ግን አብ ለወልድ ይናገራል ፤ ወልድም ከአብ ጋር ዘላለማዊ ግንኙነት አለው።"),

  /* 4 */
  n("4. መጽሐፍ ቅዱሳዊው ማስረጃዎች", ""),
  b("", "«በሰማይ የሚመሰክሩ ሦስት ናቸው ፤ እነርሱም አብ ፥ ቃሉም ፥ መንፈስ ቅዱስም ናቸው ፤ እነዚህ ሦስቱም አንድ ናቸው» (1 ዮሐ 5:7)።"),
  b("", "«እግዚአብሔርም አለ፦ ሰውን በመልካችን እንደ ምሳሌአችን እንፍጠር» (ዘፍ 1:26)። እዚህ ጋር 'በመልኬ' ሳይሆን 'በመልካችን' መባሉ የሥላሴን አንድነትና ሦስትነት ያሳያል።"),
  b("", "በዮሐንስ 1:1 ላይ «በመጀመሪያ ቃል ነበረ ፥ ቃልም በእግዚአብሔር ዘንድ ነበረ ፥ ቃልም እግዚአብሔር ነበረ» ተብሎ እንደተጻፈው ፣ ቃሉ (ወልድ) ከአብ ጋር ለዘላለም የነበረ አምላክ ነው።"),
  b("", "«በአብ በወልድና በመንፈስ ቅዱስ ስም እያጠመቃችኋቸው...» (ማቴ 28:19)። እዚህ ጋር 'በስሞች' ሳይሆን 'በስም' (በአንድ ቁጥር) መባሉ የሥላሴን የአንድነት ባሕርይ ያረጋግጣል።"),

  /* 5 */
  n("5. ማጠቃለያ", "ሥላሴ ምክንያታዊነትን አይጻረርም ፤ ይልቁንም ከአእምሮ በላይ የሆነውን የአምላክን ፍጹምነት ይገልጻል። 1x1x1=1 የሚለው ቀመር አምላክ በባሕርይ አንድ ፣ በአካል ሦስት መሆኑን በሚገባ ያስረዳል። እግዚአብሔር ፍጹም አንድ ነው ፣ ነገር ግን 'ብቸኛ' አይደለም። ሥላሴ የአምላክን ዘላለማዊ አባትነት ፣ ልጁን የመውለድ መለኮታዊ ጥበብና ሕይወት ሰጪነቱን የሚያሳይ የፍቅር ማኅበር ነው። ይህ እውነት አምላክን ከአማልክት ሁሉ በላይ ከፍ የሚያደርግና ፍጹምነቱን የሚያረጋግጥ የማያወላውል እውነት ነው።"),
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

export default function IslamAnswer3Screen({ navigation }) {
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