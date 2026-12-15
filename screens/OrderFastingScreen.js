import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Modal,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { themedCreate } from '../ThemeContext';

const COLORS = {
  bg: '#FFFFFF',
  teal: '#0F9488',
  tealDark: '#0B6E80',
  text: '#1B2430',
  line: '#E3E7EA',
};

/* ---------------------------------------------------------------
   Term definitions (shown when a highlighted word is tapped).
   Add or edit entries freely: the key must match the text inside
   [[ ]] in the content below.
---------------------------------------------------------------- */
const TERMS = {
  'ጾመ ገሃድ': 'የጥምቀት ዋዜማ የሚጾም ጾም ነው።',
  'ጾመ ነቢያት': 'የገና ጾም በመባልም ይታወቃል።',
  'ጾመ ፍልሰታ': 'ጾመ ማርያም በመባልም ይታወቃል።',
  'ዐቢይ ጾም': 'ጾመ ሁዳዴ በመባልም ይታወቃል።',
  'ጾመ ድኅነት': 'የረቡዕና የዓርብ ጾም ነው።',
  'ዐቂበ ሕዋሳት': 'የሕዋሳት መጠበቅ ማለት ነው።',
  'ፍትሐ ነገሥት': 'የቤተ ክርስቲያን የሥርዓትና የሕግ መጽሐፍ ነው።',
};

/* ---------------------------------------------------------------
   Content. Block types: title | h (section heading) | p (paragraph)
   Use [[term]] to make a word/phrase tappable.
---------------------------------------------------------------- */
const CONTENT = [
  { type: 'title', text: 'የጾም ትርጉም እና መንፈሳዊ ምሥጢር በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን' },

  { type: 'h', text: 'የቃሉ ትርጉም እና መንፈሳዊ መሠረት' },
  {
    type: 'p',
    text:
      '[[ጾም]] የሚለው ቃል ከጥንታዊው የግእዝ ግሥ [[ጾመ]] የመነጨ ሲሆን ፣ በወውደ ትርጉሞ [[ተወ]] ፣ [[ታቀበ]] ፣ [[ታረመ]] የሚሉትን ጥልቅ መንፈሳዊ ምሥጢራት ያካትታል። ጾም ማለት አካል ከምግብ መከልከል ብቻ ሳይሆን ፣ ነፍስ ከሥጋዊ ምኞትና ከተድላ እንድትገታ የሚያደርግ የሕገ እግዚአብሔር ማዕቀፍ ነው። በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ትምህርት ፣ ጾም ሰውነትን ለጊዜው ከጥሎላት መባልዕት (እንደ ሥጋ ፣ ወተት ፣ ቅቤ እና እንቁላል ካሉ የእንሳሳት ተዋጽኦዎች) በመወሰን ፣ ነፍስን ግን ከከፉ ሐሳብና ተግባር ሁሉ መጠበቅን የሚያመለክት ነው። ይህ የውስጥና የውጭ ገደብ የሰው ልጅ ወደ ፈጣሪው እንዲቀርብ የሚያስችል ቀዳሚ መንገድ ነው።',
  },
  {
    type: 'p',
    text:
      'የሥርዓትና የሕግ መጽሐፋችን [[ፍትሐ ነገሥት]] በግልጽ እንደሚያስረዳው ፣ ጾም [[በታወቀው ዕለት በታወቀው ሰዓት ሰው ከምግብ የሚከለከለው መከልከል]] ነው። ይህም መከልከል ድንገተኛ ወይም ከፈቃድ ውጭ የሆነ ሳይሆን ፣ [[ወደ እግዚአብሔር ለመቅረብ]] ፣ [[ፈቃደ ሥጋን]] ለማድከም እና [[ነባቢት ነፍስ]] ለሆነችው የሰው መንፈስ ሥጋ እንዲታዘዝለት በፈቃድ የሚወሰን ቅዱስ ልጓም ነው። ሰውነት የፈጠራትን ነፍስ ትታዘዝ ዘንድ ፣ ምኞቱና ፍትወቱ ደግሞ ይዳከም ዘንድ በሕግ የተሰጠ ዋጋውን የሚያበዛ ተጋድሎ ነው።',
  },
  {
    type: 'p',
    text:
      'ታላቁ የቤተ ክርስቲያን ሊቅ ማር ይስሐቅ እንዳስተማረው ፣ ጾም [[ቁስለ ነፍስን]] የምትፈውስ እና [[ኃይለ ፍትወትን]] የምታደክም ነፍስን የማዳኛ ታላቅ መድኃኒት ናት። እርሷ የበጎ ምግባራት ሁሉ መጀመሪያ ፣ የጸሎት እናት ፣ የሰንባ መፍለቂያ እና ትሕትናን ገንዘብ ለማድረግ የምትረዳ ደግ መሣሪያ ናት። ጾም የሥጋን ጦርነት የምታጠፋና ሰው ከመላእክት ጋራ የሚመሳሰልበት ፣ መንፈሳዊ ኃይልን የሚጎናጸፍበት ሰማያዊ መንገድ ነው።',
  },

  { type: 'h', text: 'የጾም ዓላማና መንፈሳዊ ፍሬ' },
  {
    type: 'p',
    text:
      'የጾም ዋነኛው ዓላማ ፈቃደ ሥጋን ለፈቃደ ነፍስ ማስገዛት ነው። ሰው በአዳም ውድቀት ምክንያት ሥጋው በኃጢአት ምክንያት በነፍሱ ላይ ነግሦና ተቆጣጥሮ ይገኛል። ጾም ደግሞ ይህን የሥጋን አምባገነንነት አድክሞ ፣ የነፍስን የበላይነት ወደነበረበት ለመመለስ የሚያስችል የጦርነት ስልት ነው። የነፍስን ቁስል እንድትፈውስ ፣ ምኞተ ሥጋን እንድታጠፋና ልብን ለንስሐ ለእውነተኛ የጸጸት መንገድ እንድታዘጋጅ ታደርጋለች።',
  },
  {
    type: 'p',
    text:
      'ከታላላቆቹ የጾም ፍሬዎች አንዱ [[ኃይለ አጋንንትን]] ድል መንሳት ነው። ጌታችንና መድኃኒታችን ኢየሱስ ክርስቶስ ራሱ አርባ መዓልትና አርባ ሌሊት ጾሞ ፣ [[አርእስተ ኃጣውእ]] የተባሉትን ሦስቱን የኃጢአት አለቆች —ስስትን ፣ ትዕቢትን እና ፍቅረ ንዋይን— በተግባር ድል ነስቶ የጾምን ታላቅ ኃይል ለተከታዮቹ አሳይቷል። ይህ ዓይነቱ የጠንከረ ጋኔን በሌላ በማንም ሊወጣ እንደማይችል ራሱ ጌታ በመግለጥ ፣ ጾምና ጸሎት ለአጋንንት ውጊያ የማያወላውል መሣሪያ መሆናቸውን አረጋግጦልናል።',
  },
  {
    type: 'p',
    text:
      'ጾም ሰውን ከእግዚአብሔር ጋር የሚያስታርቅና [[ርስተ መንግሥተ ሰማያት]] የሚያስገባ [[ሞጎተ ጽድቅ]] ወይም [[የጽድቅ በር]] ተብላ ተሰጥታለች። የነነዌ ሰዎች ንጉሡን ጨምሮ በልባቸው ንስሐ ፣ በአካላቸው ጾም አውጀው ከእግዚአብሔር ዘንድ ምሕረትን እንዳገኙ ሁሉ ፣ ጾም ለንስሐ በር ከመክፈቷ ባሻገር ፣ በመከራ ፣ በሰደት ፣ በጦርነትና በጭንቀት ላሉ ወገኖች በማዘን የእግዚአብሔርን እገዛነትና ምሕረት ለመለመን የሚያስችል የሐዘን መግለጫና የመማጸኛ መንገድ ነች።',
  },

  { type: 'h', text: 'በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የጾም ዓይነቶች' },
  {
    type: 'p',
    text:
      'በቅድስት ቤተ ክርስቲያናችን አስተምህሮ መሠረት ጾም በሁለት ዋና ዋና ክፍሎች ይከፈላል ፤ እነርሱም [[የዐዋጅ ጾም]] እና [[የግል ጾም]] ናቸው። [[የዐዋጅ ጾም]] ማለት በሐዋርያትና በሊቃውንት ተወስኖ በቤተ ክርስቲያን ሕግና ሥርዓት ተደንግጎ በሕዝበ ክርስቲያኑ ሁሉ በአንድነት የሚጾም ጾም ነው። ይህ ጾም የኃጢአትን ዋጋ የሚያጠፋና [[ከንቱ ውዳሴን]] የማያመጣ የሕግ ጾም ነው። ሰባቱ የዐዋጅ አጽዋማት የቤተ ክርስቲያን ዓምዶች ተደርገው የሚቆጠሩ ሲሆን ፣ [[ዐቢይ ጾም]] (ጾመ ሁዳዴ) ፣ [[ጾመ ሐዋርያት]] ፣ [[ጾመ ፍልሰታ]] (ጾመ ማርያም) ፣ [[ጾመ ነቢያት]] (የገና ጾም) ፣ [[ጾመ ገሃድ]] (የጥምቀት ዋዜማ) ፣ [[ጾመ ነነዌ]] እና [[ጾመ ድኅነት]] (የረቡዕና ዓርብ ጾም) ይባላሉ።',
  },
  {
    type: 'p',
    text:
      'ከዐዋጅ አጽዋማት በተጨማሪ [[የግል ጾም]] አለ። ይህ ደግሞ በምዕመናን በፈቃደኝነት ወይም [[በመምህረ ንስሐ]] ቀኖና ተሰጥቶ የሚጾም ነው። የግል ጾም በሁለት ይከፈላል ፤ እነርሱም [[የንስሐ ጾም]] እና [[የፈቃድ ጾም]] ናቸው። የንስሐ ጾም በፈጸሙት ኃጢአት ምክንያት ከንስሐ አባታቸው ጋር ተመካክረው ድኅነተ ነፍሳቸውን ለማግኘት የሚወስዱት ቀኖና ሲሆን ፣ የፈቃድ ጾም ደግሞ ምእመናን ወይም ገዳማውያን በበለጠ ተጋድሎ ጸጋንና በረከትን ለማግኘት በራሳቸው ፍላጎትና ውሳኔ ወስነው የሚጾሙት ነው።',
  },
  {
    type: 'p',
    text:
      'የጾም ዘመንና ሰዓት አቆጣጠር እንደየሰው ዕድሜ ፣ ጤንነት ፣ መንፈሳዊ ብስለትና የሥራ መስክ ሊለያይ ይችላል። ነገር ግን ፣ ከጊዜ ገደብ ተለይቶ ዕለት ዕለት የማይቋረጥ ታላቅ ጾም አለ ፤ እርሱም [[ዐቂበ ሕዋሳት]] (የሕዋሳት መጠበቅ) ይባላል። ይህ ጾም ዐይን ክፉ ነገር ከማየት ፣ ጆሮ ክፉ ነገር ከመስማት ፣ አንደበት ክፉ ነገር ከመናገር ፣ እጅና እግር ክፉ ነገር ከመሥራት ተክልክለው ሁልጊዜ ለበጎ ነገር ብቻ እንዲሰማሩ መወሰን ነው። ይህም የክርስቲያናዊ ሕይወት መገለጫና ዘላቂው የጽድቅ ሥራ ነው።',
  },
];

/* ---------------------------------------------------------------
   Renders a paragraph, turning [[term]] into tappable highlights
---------------------------------------------------------------- */
function RichParagraph({ text, onTermPress }) {
  const parts = text.split(/(\[\[.*?\]\])/g).filter(Boolean);
  return (
    <Text style={styles.paragraph}>
      {parts.map((part, i) => {
        if (part.startsWith('[[') && part.endsWith(']]')) {
          const term = part.slice(2, -2);
          return (
            <Text key={i} style={styles.term} onPress={() => onTermPress(term)}>
              {term}
            </Text>
          );
        }
        return <Text key={i}>{part}</Text>;
      })}
    </Text>
  );
}

export default function OrderFastingScreen() {
  const [selectedTerm, setSelectedTerm] = useState(null);

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {CONTENT.map((block, index) => {
          if (block.type === 'title') {
            return (
              <View key={index}>
                <Text style={styles.title}>{block.text}</Text>
                <View style={styles.divider} />
              </View>
            );
          }
          if (block.type === 'h') {
            return (
              <View key={index} style={styles.headingWrap}>
                <Text style={styles.heading}>{block.text}</Text>
              </View>
            );
          }
          return (
            <RichParagraph
              key={index}
              text={block.text}
              onTermPress={setSelectedTerm}
            />
          );
        })}
      </ScrollView>

      {/* Term popup */}
      <Modal
        visible={!!selectedTerm}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedTerm(null)}
      >
        <Pressable style={styles.backdrop} onPress={() => setSelectedTerm(null)}>
          <Pressable style={styles.popup} onPress={() => {}}>
            <Text style={styles.popupTitle}>{selectedTerm}</Text>
            <Text style={styles.popupText}>
              {(selectedTerm && TERMS[selectedTerm]) || 'ማብራሪያ በቅርብ ቀን ይጨመራል።'}
            </Text>
            <TouchableOpacity
              style={styles.popupButton}
              onPress={() => setSelectedTerm(null)}
              activeOpacity={0.8}
            >
              <Text style={styles.popupButtonText}>ዝጋ</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = themedCreate({
  container: { flex: 1, backgroundColor: COLORS.bg },
  content: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 50 },

  title: {
    fontSize: 24,
    fontWeight: '600',
    color: COLORS.teal,
    textAlign: 'center',
    lineHeight: 50,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.line,
    marginTop: 18,
    marginBottom: 34,
  },

  headingWrap: {
    borderLeftWidth: 5,
    borderLeftColor: COLORS.teal,
    paddingLeft: 14,
    paddingVertical: 6,
    marginTop: 18,
    marginBottom: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
    lineHeight: 46,
  },

  paragraph: {
    fontSize: 17,
    color: COLORS.text,
    lineHeight: 42,
    textAlign: 'justify',
    marginBottom: 26,
  },
  term: {
    color: COLORS.tealDark,
    fontWeight: '800',
    textDecorationLine: 'underline',
    textDecorationStyle: 'dotted',
    textDecorationColor: COLORS.teal,
  },

  // popup
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  popup: {
    width: '100%',
    backgroundColor: '#FFF',
    borderRadius: 18,
    padding: 22,
    elevation: 8,
  },
  popupTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.tealDark,
    marginBottom: 10,
    lineHeight: 30,
  },
  popupText: {
    fontSize: 16,
    color: COLORS.text,
    lineHeight: 28,
    marginBottom: 18,
  },
  popupButton: {
    alignSelf: 'flex-end',
    backgroundColor: COLORS.teal,
    paddingVertical: 8,
    paddingHorizontal: 22,
    borderRadius: 10,
  },
  popupButtonText: { color: '#FFF', fontWeight: '700', fontSize: 15 },
});