import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = `አብርሃም ለመሥዋዕት ያቀረበው እስማኤልን ነው ወይስ ይስሐቅን?`;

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
  p(`ቤተ ክርስቲያን የምታምነውና መጽሐፍ ቅዱስም በማያሻማ ቋንቋ የሚናገረው ፣ አብርሃም በእግዚአብሔር ትእዛዝ ለመሥዋዕት እንዲያቀርብ የታዘዘው የተስፋ ልጁን **ይስሐቅን** መሆኑን ነው።`),

  h(`1. ግልጽ የመጽሐፍ ቅዱስ ቃል፦`),

  p(`በኦሪት ዘፍጥረት 22፥2 ላይ እግዚአብሔር አብርሃምን እንዲህ ሲል ያዘዋል፦`),

  q(`አለውም፦ የምትወደውን አንድ ልጅህን ይስሐቅን ይዘህ ወደ ሞሪያም ምድር ሂድ ፤ እኔም በምጠቁምህ በአንድ ተራራ ላይ በዚያ መሥዋዕት አድርገህ ሠዋው።`, `ዘፍ. 22፥2`),

  p(`ጥቅሱ ልጁ ማን እንደሆነ በስም ይጠራዋል፦ **ይስሐቅ**።`),

  h(`2. «አንድ ልጅህን» የሚለው አገላለጽ፦`),

  p(`አብርሃም ከይስሐቅ በፊት እስማኤልን ወልዶ ነበር። ነገር ግን ይስሐቅ እግዚአብሔር ከሣራ በተአምር እንዲወለድ የገባው የቃል ኪዳን ተስፋ ልጅ ነበር (ዘፍ. 17፥19, 21 ፤ 18፥10-14 ፤ 21፥1-3)። በተጨማሪም መሥዋዕቱ በታዘዘበት ጊዜ እስማኤልና እናቱ አጋር ከአብርሃም ቤት ተለይተው ሄደው ነበር (ዘፍ. 21፥9-21)። ስለዚህ ከተስፋው ቃል ኪዳን አንጻር (መሲሑ የሚወለድበት የትውልድ መስመር) ይስሐቅ ለአብርሃም እንደ አንድያ ልጅ ነበር።`),

  p(`የዕብራውያን መልእክት 11፥17 ይህንኑ ያረጋግጣል፤ አብርሃም **አንድ ልጁን** (በግሪኩ μονογενῆ - ሞኖጌኔ) አቀረበ ይላል። ይህም የተሠዋውን ልጅ ይስሐቅን ያመለክታል።`),

  h(`3. የትረካው ፍሰት፦`),

  p(`የዘፍጥረት መጽሐፍ ትረካ የሚያተኩረው በእግዚአብሔር የድኅነት እቅድ ውስጥ ወሳኝ በሆነው በይስሐቅ መወለድ ላይ ነው። በዘፍጥረት 22 የቀረበው ፈተና የአብርሃም እምነት በዚያ የተስፋ ልጅ ላይ ምን ያህል እንደሆነ የሚለካ የመጨረሻ ፈተና ነበር። እስማኤልን መሠዋት ከቃል ኪዳኑ ተስፋ አንጻር ያን ያህል መለኮታዊ ክብደት አይኖረውም ነበር።`),

  h(`4. የአይሁድና የክርስትና ትውፊት፦`),

  p(`የአይሁድ ትውፊት በሙሉ የሠዋው ይስሐቅን እንደሆነ ይናገራል። ቤተ ክርስቲያንም ከመጀመሪያው ዘመን ጀምራ የይስሐቅን መሠዋት እግዚአብሔር አብ አንድያ ልጁን ኢየሱስ ክርስቶስን ለዓለም ቤዛ አድርጎ የሰጠበት ምሳሌ እንደሆነ ታስተምራለች። ይህ ምሳሌያዊ ትርጉም የተመሠረተው መሥዋዕት የቀረበው ይስሐቅ ነው በሚለው እውነት ላይ ነው።`),

  h(`5. የቁርአን አሻሚነትና የእስልምና ትርጓሜ፦`),

  p(`ቁርአን (ለምሳሌ ሱራ 37፥99-113) አብርሃም ልጁን ለመሠዋት መስማማቱን ቢገልጽም ፣ በመሠዊያው ታሪክ ክፍል ውስጥ የልጁን ስም በግልጽ አይጠቅስም። ስለ ይስሐቅ የምሥራች የተነገረው የመሠዋቱ ክስተት ከተገለጸ በኋላ ነው (ሱራ 37፥112)።`),

  p(`አብዛኛው የእስልምና ትውፊት የተሠዋው እስማኤል ነው ብሎ ቢተረጉምም ፣ ይህ በቁርአን ጽሑፍ ውስጥ በግልጽ ያልተጠቀሰውን ለመሙላት የተሰጠ የኋላ ዘመን ትርጓሜ ነው። አንዳንድ ቀደምት ሙስሊም ሊቃውንት እንኳ ከመጽሐፍ ቅዱስ ጋር በሚስማማ መልኩ የተሠዋው ይስሐቅ እንደሆነ ያምኑ ነበር።`),

  p(`**ማጠቃለያ፦** የመጽሐፍ ቅዱስ ዘገባ በዘፍጥረት 22 ላይ ግልጽና በማያሻማ ቋንቋ አብርሃም ለመሥዋዕት የታዘዘው ይስሐቅን መሆኑን ይናገራል። ይህ እውነት ለአይሁድም ሆነ ለክርስቲያኖች የእግዚአብሔርን ቃል ኪዳንና የክርስቶስን ቤዛዊ መሥዋዕት ምሳሌነት ለመረዳት መሠረታዊ ነው። «የተሠዋው እስማኤል ነው» የሚለው አባባል ግልጹን የመጽሐፍ ቅዱስ ቃል የሚቃረንና አሻሚ በሆነ የቁርአን ክፍል ላይ በተሰጠ የኋለኛ ዘመን ትርጓሜ ላይ የተመሠረተ ነው።`),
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

export default function IslamAnswer35Screen({ navigation }) {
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