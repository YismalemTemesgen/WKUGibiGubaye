import React from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

const QUESTION = 'ኢየሱስ ክርስቶስ በእርግጥ አምላክ ነው?';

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
  p("አዎን! የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ጽኑ ፣ መሠረታዊና የማይናወጥ እምነትና ትምህርት ጌታችንና መድኃኒታችን ኢየሱስ ክርስቶስ ፍጹም አምላክ ፣ ፍጹም ሰው እንደሆነ ነው። እርሱ ሰው ብቻ ወይም አምላክ ብቻ ሳይሆን ፣ በአንድ አካል (በአማርኛ **አካል**) ሁለት ባሕርያት (መለኮትና ሥጋ/ሰብዓዊ ተፈጥሮ) ያለመለወጥ ፣ ያለመቀላቀል ፣ ያለመለያየት ፣ ያለመከፋፈል ፍጹም ተዋሕደው አንድ የሆኑበት ተዋሕዶ ነው። ይህ ማለት ኢየሱስ ክርስቶስ አንድ አካል ነው ፤ እርሱም ዘላለማዊው የእግዚአብሔር ቃል (ወልድ) ከቅድስት ድንግል ማርያም ፍጹም ሰብዓዊ ተፈጥሮን ነስቶ ሰው የሆነው ነው። ይህንን የምናምነው በቅዱሳት መጻሕፍት ግልጽና የማያሻማ ምስክርነት እንዲሁም በሐዋርያትና በቀደምት የቤተክርስቲያን አባቶች ትምህርት ላይ ተመሥርተን ነው፦"),

  b("የብሉይ ኪዳን ትንቢቶች፦", ""),

  q("○ ነቢዩ ኢሳይያስ ስለሚወለደው መሲሕ ሲናገር “ሕፃን ተወልዶልናልና ÷ ወንድ ልጅም ተሰጥቶናልና ፤ አለቅነትም በጫንቃው ላይ ይሆናል ፤ ስሙም ድንቅ መካር ÷ ኃያል አምላክ ÷ የዘላለም አባት ÷ የሰላም አለቃ ተብሎ ይጠራል።” (ኢሳይያስ 9 ÷6) ይላል። እነዚህ ስሞች (“ኃያል አምላክ” ፣ “የዘላለም አባት”) በግልጽ መለኮታዊ ማንነትን ያመለክታሉ።\n○ ነቢዩ ሚክያስ የመሲሑን የትውልድ ቦታ ሲጠቅስ ፣ ዘላለማዊ ህልውናውንም አብሮ ይመሰክራል፦ “አንቺም ቤተ ልሔም ኤፍራታ ሆይ ÷ አንቺ በይሁዳ አእላፋት መካከል ትሆኚ ዘንድ ታናሽ ነሽ ፤ ከአንቺ ግን አወጣጡ ከቀድሞ ጀምሮ ከዘላለም የሆነ ÷ በእስራኤልም ላይ ገዥ የሚሆን ይወጣልኛል።” (ሚክያስ 5 ÷2 ፤ ማቴዎስ 2 ÷6)። “አወጣጡ ከዘላለም የሆነ” የሚለው አገላለጽ ቅድመ-ዓለም ህልውናንና መለኮታዊነትን ያሳያል።"),

  b("የሐዲስ ኪዳን ግልጽ ምስክርነቶች፦", ""),

  b("የዮሐንስ ወንጌል መቅድም፦", ""),

  q("“በመጀመሪያው ቃል ነበረ ÷ ቃልም በእግዚአብሔር ዘንድ ነበረ ÷ ቃልም እግዚአብሔር ነበረ። ... ቃልም ሥጋ ሆነ ፤ ጸጋንና እውነትንም ተመልቶ በእኛ አደረ ÷ አንድ ልጅም ከአባቱ ዘንድ እንዳለው ክብር የሆነውን ክብሩን አየን።” (ዮሐንስ 1 ÷1, 14)። ይህ ክፍል ጌታችን ኢየሱስ ክርስቶስ (ቃል) ከዘላለም ጀምሮ እግዚአብሔር እንደነበረና በኋላም ሥጋ እንደለበሰ በማያሻማ ቋንቋ ያስረዳል።"),

  b("የክርስቶስ የራሱ ምስክርነት፦", ""),

  q("“እኔና አብ አንድ ነን።” (ዮሐንስ 10 ÷30)። ይህ በአካል ብዛት ሳይሆን በባሕርይ ፣ በሥልጣንና በፈቃድ አንድ መሆናቸውን ያመለክታል። አይሁድም ይህንን የተረዱት ራሱን ከአምላክ ጋር እንደሚያስተካክል ስለነበር ሊወግሩት ፈለጉ (ዮሐንስ 10 ÷31-33)።\n“አብርሃም ሳይወለድ እኔ አለሁ” (ዮሐንስ 8 ÷58)። ይህ አባባል በዘጸአት 3 ÷14 እግዚአብሔር ለሙሴ ራሱን የገለጠበትን (“ያለና የሚኖር” ወይም “እኔ ነኝ”) ስም በቀጥታ መጠቀሙ ሲሆን ፣ ዘላለማዊ ህልውናውንና መለኮታዊ ማንነቱን ያውጃል።\n“እኔን ያየ አብን አይቶአል” (ዮሐንስ 14 ÷9)።\nበዓለም ሁሉ እስከ ዓለም ፍጻሜ ድረስ እንደሚገኝ መናገሩ (“እነሆም እኔ እስከ ዓለም ፍጻሜ ድረስ ሁልጊዜ ከእናንተ ጋር ነኝ።” ማቴዎስ 28 ÷20) መለኮታዊ የሆነውን በሁሉ የመገኘት ባሕርይ ያመለክታል።\nየሰዎችን ልብና አሳብ ማወቁ (ማቴዎስ 9 ÷4 ፤ ዮሐንስ 2 ÷24-25) ፣ የወደፊቱን መተንበዩ ፣ እንዲሁም ጴጥሮስ እንደሚወደው ማወቁን መመስከሩ (ዮሐንስ 21 ÷17) ሁሉን አዋቂነትን ያሳያል።"),

  b("የሐዋርያት ምስክርነት፦", ""),

  q("ሐዋርያው ቶማስ ከትንሣኤ በኋላ አይቶት “ጌታዬና አምላኬ” ብሎ ሲመሰክር ፣ ጌታችን ይህንን ምስክርነት ተቀብሎታል እንጂ አልገሠጸውም (ዮሐንስ 20 ÷28)።\nሐዋርያው ጳውሎስ “እርሱ [ክርስቶስ] በእግዚአብሔር መልክ ሲኖር ሳለ ከእግዚአብሔር ጋር መተካከልን መቀማት እንደሚገባ ነገር አልቈጠረውም ÷” (ፊልጵስዩስ 2 ÷6) በማለት መለኮታዊ ክብሩን ይመሰክራል። እንዲሁም “በእርሱ [በክርስቶስ] የመለኮት ሙላት ሁሉ በሰውነት ተገልጦ ይኖራልና።” (ቆላስይስ 2 ÷9) በማለት ያስተምራል። በተጨማሪም “የተባረከውን ተስፋችንን እርሱም የታላቁን የአምላካችንንና የመድኃኒታችንን የኢየሱስ ክርስቶስን ክብር መገለጥ እየጠበቅን ÷” (ቲቶ 2 ÷13) በማለት ኢየሱስን በግልጽ “ታላቅ አምላክና መድኃኒት” ይለዋል።\nሐዋርያው ጴጥሮስ “ከአምላካችንና ከመድኃኒታችን ከኢየሱስ ክርስቶስ ጽድቅ የተነሣ...” (2ኛ ጴጥሮስ 1 ÷1) በማለት ይጠራዋል።\nየዕብራውያን መልእክት ጸሐፊ እግዚአብሔር አብ ራሱ ለልጁ የተናገረውን ሲጠቅስ “አምላክ ሆይ ÷ ዙፋንህ ለዘላለም ወዘላለም ነው” (ዕብራውያን 1 ÷8) ይላል።"),

  b("መለኮታዊ ሥራዎች፦", ""),

  q("ፍጥረትን መፍጠር፦ “ሁሉ በእርሱ [በቃል/በክርስቶስ] ሆነ ÷ ከሆነውም አንዳች ስንኳ ያለ እርሱ አልሆነም።” (ዮሐንስ 1 ÷3) ፤ “ሁሉ በእርሱና ለእርሱ ተፈጥሮአል” (ቆላስይስ 1 ÷16)።\nኃጢአትን ይቅር ማለት፦ ከላይ እንደተጠቀሰው (ማርቆስ 2 ÷5-12)።\nፍጥረትን መግዛት፦ ባሕርንና ነፋስን በቃሉ ጸጥ ማድረጉ (ማርቆስ 4 ÷39)።\nሕይወትን መስጠትና በሙታን ላይ መፍረድ፦ “አብ ሙታንን እንደሚያነሣ ሕይወትም እንደሚሰጣቸው ÷ እንዲሁ ወልድ ደግሞ ለሚወዳቸው ሕይወትን ይሰጣቸዋል። ሰዎች ሁሉ አብን እንደሚያከብሩት ወልድን ያከብሩት ዘንድ ÷ ፍርድን ሁሉ ለወልድ ሰጠው እንጂ አብ በአንድ ሰው ስንኳ አይፈርድም።” (ዮሐንስ 5 ÷21-23)።\nአምልኮን መቀበል፦ ከላይ በነጥብ 5 በዝርዝር እንደቀረበው።"),

  b("የቀደምት የቤተክርስቲያን አባቶች ትምህርት፦", ""),

  b("ቅዱስ አትናቴዎስ ዘእስክንድርያ፦", "በአርዮስ ክህደት (ክርስቶስ ፍጡር ነው በሚለው) ላይ የኒቂያን ጉባኤ (325 AD) እምነትን የተከላከለው ታላቅ አባት ነው። ወልድ ከአብ ጋር **በመለኮት አንድ** እንደሆነ ፣ ማለትም ፍጡር ሳይሆን እውነተኛ አምላክ እንደሆነ አጽንዖት ሰጥቶ አስተምሯል። እንዲህ ሲል ጽፏል፦ \"He [the Word] became man that we might become divine.\" (እርሱ [ቃል] ሰው የሆነው እኛ መለኮታዊ [ጸጋን የተሞላን] እንድንሆን ነው።) ይህም የተዋሕዶን ዓላማ ያሳያል።"),

  b("ቅዱስ ቄርሎስ ዘእስክንድርያ፦", "የኤፌሶንን ጉባኤ (431 AD) የመራና የንስጥሮስን ክህደት (በክርስቶስ ሁለት የተለያዩ አካላት ወይም ባሕርያት አሉ የሚለውን) የተቃወመ አባት ነው። የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የምትከተለውን የተዋሕዶ ምሥጢር በማብራራት ይታወቃል። ጌታችን ኢየሱስ ክርስቶስ አንድ አካል እንደሆነና በዚህ አንድ አካል መለኮትና ሥጋ ያለመለወጥ ፣ ያለመቀላቀል ፣ ያለመለያየት ፣ ያለመከፋፈል ፍጹም ተዋሕዶ እንደኖሩ አስተምሯል። የእርሱ ቁልፍ አገላለጽ - \"One Incarnate Nature of God the Word\" (የእግዚአብሔር ቃል አንድ የሆነ ሥጋ የለበሰ ባሕርይ) የሚለው ሲሆን ፣ ይህም የተዋሕዶን አንድነትና ፍጹምነት ያጎላል።"),

  b("ቅዱስ ጎርጎርዮስ ዘንዚናዙ፦", ""),

  q("That which He has not assumed He has not healed."),

  p("(ያልነሳውን [ያልተዋሐደውን] አላዳነውም) በማለት ፣ ቃል ፍጹም ሰብዓዊ ተፈጥሮን (ሥጋን ፣ ነፍስን ፣ አእምሮን) በመዋሐዱ የሰውን ልጅ በሙላት እንዳዳነ አስተምሯል። ይህም ክርስቶስ ፍጹም አምላክ ብቻ ሳይሆን ፍጹም ሰውም መሆኑን ያረጋግጣል።"),

  p("**የተዋሕዶ ምሥጢር፦** ይህ የክርስትና እምነት እምብርት የሆነው የተዋሕዶ ምሥጢር ማለት ፣ ዘላለማዊው የእግዚአብሔር ቃል (ወልድ) ፣ የሰው ልጅን ለማዳን ፣ የሰውን ተፈጥሮ (ፍጹም ሥጋና ፍጹም ምክንያታዊ ነፍስ) ከቅድስት ድንግል ማርያም ነስቶ ፣ ሁለቱ ባሕርያት (መለኮትና ሥጋ) በአንድ አካል (በኢየሱስ ክርስቶስ) ፍጹም ተዋሕደው ፣ ኢየሱስ ክርስቶስ የተባለ አንድ አምላክ ወልደ አምላክ ሆነ ማለት ነው። ከተዋሕዶ በኋላ ስለ ሁለት የተለያዩ አካላት ወይም ስለ ሁለት የተከፋፈሉ ባሕርያት አናወራም ፤ ነገር ግን ስለ አንድ አካል ፣ እርሱም ፍጹም አምላክ ፍጹም ሰው የሆነው ኢየሱስ ክርስቶስ እናምናለን። ይህ ምሥጢር ከሰው አእምሮ በላይ ቢሆንም ፣ በእግዚአብሔር ቃልና በቤተክርስቲያን ትውፊት ተደግፈን በእምነት እንቀበለዋለን።"),

  p("**ማጠቃለያ፦** ስለዚህ ፣ ኢየሱስ ክርስቶስ ነቢይ ብቻ ወይም መልካም ሰው ብቻ ሳይሆን ፣ በብሉይ ኪዳን ትንቢት የተነገረለት ፣ በሐዲስ ኪዳን በግልጽ የተመሰከረለት ፣ መለኮታዊ ሥራዎችን የሠራ ፣ አምልኮን የተቀበለ ፣ በሐዋርያትና በቀደምት አባቶች የታመነበት እውነተኛ አምላክ ወልደ አምላክ እንደሆነ በጽኑ እናምናለን። እርሱን አምላክ አይደለም ማለት የመጽሐፍ ቅዱስን ግልጽ ምስክርነትና የክርስትናን መሠረታዊ እምነት መካድ ነው።"),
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

export default function IslamAnswer24Screen({ navigation }) {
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