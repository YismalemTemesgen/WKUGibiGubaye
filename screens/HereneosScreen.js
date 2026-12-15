import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

/* ------------------------------------------------------------------
   ሃይማኖተ አበው ዘቅዱስ ሄሬኔዎስ

   • Text is stored as data (SECTIONS) so the layout stays clean.
   • Words wrapped in {{ ... }} are shown in highlight colour
     (ኢየሱስ ክርስቶስ, እግዚአብሔር, ማርያም ...).
   • `r` = scripture references, shown under each verse in a small
     muted line so the main text stays easy to read.
   • Layout: ምዕራፍ ፩ → ክፍል ፩ / ክፍል ፪ (chips jump to each ክፍል).
------------------------------------------------------------------- */

const SECTIONS = [
  {
    n: '፩',
    verses: [
      {
        n: '፩',
        t: 'የሐዋርያት ደቀ መዝሙራቸው ተከታያቸው ኤዶም በምትባል አገር ኤጲስ ቆጶስነት የተሾመ ሄሬኔዎስ እንዲህ አለ።',
      },
      {
        n: '፪',
        t: 'ኦሪት፤ ነቢያት፤ ወንጌል {{ክርስቶስን}} አስተማሩ፥ ከድንግል እንደተወለደ።',
        r: 'ማቴ ፩፥፲፰-፳፫። ኢሳ ፯፥፲፬።',
      },
      {
        n: '፫',
        t: 'በመስቀልም መከራ እንደተቀበለ እንደሞተ እንደተቀበረ ከሙታንም ተለይቶ ተነሥቶ እንደ አዩት ወደሰማይ እንደ ዐረገ በ{{እግዚአብሔር}} አብ ምስክርነት እንደተገለጠ ለዘለዓለም እንደነገሠ።',
        r: 'ዘፀአ ፲፭፥፲፰። መዝ ፹፱ (፹፰)፥፭? ኢሳ ፶፫፥፲፪። ማቴ ፲፮፥፳፩-፳፰።',
      },
      {
        n: '፬',
        t: 'የአጥቢያ ኮከብ ሳይፈጠር ከሱ የተወለደ የአብ ሕሊናው ፍጹም ቃለ {{እግዚአብሔር}} እርሱ ነው።',
        r: 'መዝ ፻፱ (፻፲)፥፫። (ግዕዙን ተመልከት።)',
      },
      {
        n: '፭',
        t: 'ከአብ ከመንፈስ ቅዱስ ጋራ ሁሉን የፈጠረ ሰውን የፈጠረ በሥራ ሁሉ ያለ።',
      },
      {
        n: '፮',
        t: 'በአበው አለቆች ዘንድ የአበው አለቃ እርሱ ነው፤ ሕግን በመሥራት ጊዜ ሕግን (ኦሪትን) የሠራ እርሱ ነው።',
        r: 'መዝ ፸፯ (፸፮)፥፭-፯።',
      },
      {
        n: '፯',
        t: 'ካህናትን የሚሾም ሊቀ ካህናት ነው፤ ነገሥታትን የሚገዛ እርሱ ነው፤ በነቢያት አድሮ የሚናገር እርሱ ነው፤ በመላእክት ላይ ንጉሥ እርሱ ነው።',
        r: 'ራእ ዮሐ ፭፥፭ እና ፯። ፭፥፱ እና ፲።',
      },
      {
        n: '፰',
        t: 'በሰው ባሕርይ ሰው የሆነ እርሱ ነው፤ ከአብ የተወለደ ከባሕርይ አምላክ የተገኘ የባሕርይ አምላክ የዘለዓለም ንጉሥ እርሱ ነው።',
        r: 'መዝ ፪፥፯። ፻፱ (፻፲)፥፫። (ግዕዙን ተመልከት።) ዕብ ፩፥፭። ፩ ጢሞ ፩፥፲፯።',
      },
      {
        n: '፱',
        t: 'ኖኅን የጠበቀው እርሱ ነው፤ አብርሃምን የመራው ከይስሐቅ ጋራ የታሠረ ከያዕቆብ ጋራ እንግዳ የሆነ ከዮሴፍ ጋር የተሸጠ እርሱ ነው።',
        r: 'ዘፍ ፭፥፳፬። ፩ ጴጥ ፪፥፭። ዘፍ ፲፪፥፩-፫። ፳፪፥፩-፲፫። ፴፯፥፳፭-፳፰።',
      },
      {
        n: '፲',
        t: 'በሙሴ አድሮ ሕዝቡን የመራ ሕግን የሠራላቸው ለኢያሱ ርስትን የሰጠው በእርሱም አድሮ ለእሥራኤል ልጆች ያወረሳቸው እርሱ ነው።',
        r: 'ዘጸአ ፫፥፲፬። መዝ ፸፯ (፸፮)፥፳። ግብ ሐዋ ፯፥፴፰-፵፭። ኢያ ፫፥፲፬።',
      },
      {
        n: '፲፩',
        t: 'በዳዊት አድሮ ትንቢት የተናገረ በነቢያት አድሮ ሕዝቡን ያስተማረ እርሱ ብቻ ነው። ከቅድስት ድንግል ሰው የሆነው እርሱ ነው።',
        r: 'መዝ ፻፱ (፻፲)፥፩። ኢሳ ፱፥፮ እና ፯። ሉቃ ፩፥፳፮-፴፭።',
      },
      {
        n: '፲፪',
        t: 'በቤተ ልሔም ተወለደ በጨርቅ ተጠቀለለ በበረት ተጣለ ከብት ጠባቆች አዩት መላእክት አመስገኑት ሰብአ ሰገል ሰገዱለት።',
        r: 'ሉቃ ፪፥፩-፳። ማቴ ፪፥፩-፲፪።',
      },
      {
        n: '፲፫',
        t: 'ዮሐንስ ጎለጠው በዮርዳኖስ አጠመቀው በገዳም ተፈተነ እርሱም የባሕርይ አምላክ እንደሆነ ታወቀ።',
        r: 'ዮሐ ፩፥፴፱። ማቴ ፫፥፲፫-፲፯። ፬፥፩-፲፩።',
      },
      {
        n: '፲፬',
        t: 'ሐዋርያትን ወደርሱ ሰበሰበ ወንጌልን አስተማረ ድውያንን ፈወሰ ሐንካሳንን እንዲሔዱ አደረገ ለምጻሞችን አነፃ የዕውራንን ዓይን አበራ መታንን አስነሣ።',
        r: 'ማቴ ፬፥፲፰-፳፭። ዮሐ ፲፩፥፩-፵፬።',
      },
      {
        n: '፲፭',
        t: 'በምኵራብ ሲያስተምር ታየ ሕዝቡ ግን አላመኑበትም ይሁዳ አሳልፎ ሰጠው የካህናቱ አለቆችም ተቀበሉት።',
        r: 'ዮሐ ፲፪፥፴፯-፵፪። ፲፫፥፳፩-፳፮። ማር ፲፬፥፵፫-፵፱።',
      },
      {
        n: '፲፮',
        t: 'በሥጋ ተሰቀለ በመስቀል ላይም ተቸንከረ ሞተ ተገንዘ ተቀበረ ከሙታን ተለይቶ ተነሣ።',
        r: 'መዝ ፳፩ (፳፪)፥፲፯። ፷፰ (፷፱)፥፳፩። ፩ ጴጥ ፪፥፳፬። ማቴ ፳፯፥፴፫ እና ፶። ዮሐ ፲፱፥፲፰-፵፪።',
      },
      {
        n: '፲፯',
        t: 'የሙታን ትንሣኤያቸው ፈርሰው በስብሰው የነበሩትን የሚያድናቸው በጨለማ ሳሉ ብርሃናቸው የተማረኩትን የሚመልሳቸው የጠፉትን የሚመራቸው ለተጨነቁት አምባ መጠጊያቸው እርሱ ነው።',
        r: 'መዝ ፴፩ (፴፪)፥፯። ፵፮ (፵፭)፥፩። ፺፩ (፺)፥፪። ፲፮ (፲፯)፥፯-፲፰። ዮሐ ፭፥፳፭። ፲፩፥፳፭። ሉቃ ፲፭፥፬-፲፭። ፩ ቆሮ ፲፭፥፳፪-፶፬። ፩ ጴጥ ፪፥፳፭።',
      },
      {
        n: '፲፰',
        t: 'ቤተ ክርስቲያንን (ምእምንን) የሚዋሐዳት ያመኑትን የሚጠብቃቸው ኪሩቤልን የፈጠረ {{እግዚአብሔር}}ነቱን የሚያገለግሉ ሠራዊተ መላእክትን የሚመራቸው ከባሕርይ አምላክ የተገኘ የባሕርይ አምላክ ከ{{እግዚአብሔር}} አብ የተወለደ መልድ {{ኢየሱስ ክርስቶስ}} በእውነት የዘላለም ገዥ ነው።',
        r: 'መዝ ፪ (፪፥፯)። ፻፱ (፻፲)፥፫። መቃ ፩፥፩? ኤፌ ፪፥፲፱-፳፪። ፩ ጢሞ ፫፥፲፭። ራእ ዮሐ ፲፱፥፲፩-፲፮።',
      },
    ],
  },
  {
    n: '፪',
    verses: [
      {
        n: '፲፱',
        t: 'የሐዋርያት ደቀ መዝሙር ኤዶም በምትባል አገር ኤጲስ ቆጶስነት የተሾመ ይህ ቅዱስ ሄሬኔዎስ ዳግመኛ አለ የከበሩ መጻሕፍት {{ክርስቶስ}} ሰው እንደሆነ እንደሚነግሩን አምላክም እንደሆነ እነርሱ እንዲሁ ይነግሩናል። ግዙፍ እንደሆነ እንደሚነግሩን ረቂቅም እንደሆነ። የ{{እግዚአብሔር}} ቃልም እንደሆነ እርሱ ራሱም {{እግዚአብሔር}} እንደሆነ እንዳው ይነግሩናል።',
        r: 'ዮሐ ፩፥፩-፲፬። ፬፥፳፬። ፳፥፳፰። ፩ ዮሐ ፭፥፳። (ግዕዙን ተመልከት።) ሉቃ ፳፬፥፵፱።',
      },
      {
        n: '፳',
        t: 'ከንጽሕት {{ድንግል ማርያም}} በኋላ ዘመን እንደ ተወለደ እንደሚነግሩን ቀድሞም ከአብ እንደ ተወለደ እንዲሁ ከአባት ያለእናት፤ ከእናት ያለ አባት ለመወለድ መጀመሪያ እርሱ እንደሆነ ለፍጥረት ሁሉ ይነግሩናል።',
        r: 'መዝ ፻፱ (፻፲)፥፫። (ግዕዙን ተመልከት) ማቴ ፩፥፲፰-፳፭። ሉቃ ፩፥፳፮-፴፭። ገላ ፬፥፬። ቈላ ፩፥፲፭-፲፯።',
      },
      {
        n: '፳፩',
        t: 'እንደተራብ እንዲሁ ብዙ ሕዝቦችን አጠገበ፤ እንደተጠማ እንዲሁ በሠርግ ቤት ለነበሩ ሰዎች ውኃውን ወይን አድርጎ አጠጣቸው።',
        r: 'ማቴ ፬፥፪። ፲፬፥፲፫-፳፩። ማር ፮፥፴-፵፬። ሉቃ ፱፥፲፪-፲፯። ዮሐ ፪፥፩-፲፩። ፬፥፯-፲፭። ፮፥፩-፲፬።',
      },
      {
        n: '፳፪',
        t: 'ቀድሞም እሥራኤል ከግብጽ በወጡ ጊዜ ውኃ ከድንጋይ አፍልቆ አጠጣቸው፤ ይኸውም {{ክርስቶስ}} ነው። ዳግመኛም እርሱ ጌታችን {{ኢየሱስ ክርስቶስ}} ላመንበት ለዘላለም ሕይወት የሚመነጭ መንፈሳዊ ውኃን ሰጠን። (ትምህርትን ልጅነትን)።',
        r: 'ዘፀአ ፲፯፥፩-፯። መዝ ፸፰ (፸፯)፥፲፭-፲፮። ኢሳ ፵፰፥፳፩። ዮሐ ፬፥፲፬። ፯፥፴፯-፴፰። ፩ ቆሮ ፲፥፩-፬። ራእ ዮሐ ፳፪፥፩-፲፯።',
      },
      {
        n: '፳፫',
        t: 'እንደደከመ እንዲሁ የደከሙትን የኃጢአት ሸክም የከበዳቸውን እንደአሳረፈ እናውቃለን።',
        r: 'ማቴ ፲፩፥፳፰። ዮሐ ፬፥፮።',
      },
      {
        n: '፳፬',
        t: 'እርሱ የዳዊት ልጅ እንደሆነ እንዲሁ የዳዊት ፈጣሪ ነው፤ ከአብርሃም ዘር እንደተገኘ እንዲሁ ከአብርሃም በፊት ነበረ።',
        r: 'ማቴ ፳፪፥፵፩-፵፭። ዮሐ ፰፥፶፰። ገላ ፫፥፲፮። ዕብ ፪፥፲፮።',
      },
      {
        n: '፳፭',
        t: 'በፊቱ ላይ እትፍ እንዳሉበት በጥፊም እንደመቱት እንዳው እርሱም በንፍሐት (እፍ ብሎ) መንፈስ ቅዱስን በደቀ መዛሙርቱ አሳደረባቸው እንዳዘነ እንዲሁ ለሕዝቡ ፍጹም ደስታን ሰጠ።',
        r: 'ኢሳ ፶፥፮። ፶፭፥፲። መዝ ፵፩ (፵)፥፲፱። ማቴ ፳፯፥፴። ማር ፲፭፥፲፱። ዮሐ ፳፥፳፪።',
      },
      {
        n: '፳፮',
        t: 'አንደተያዘ እንደተዳሠሠ እንዲሁ ሊገድሉት በወደዱ ሰዎች መካከል አልፎ እንዳሔደ ሊይዙትም እንዳልቻሉ ይታወቃል በዝግ ደጅ ገባ ሊከለክሉትም አልቻሉም።',
        r: 'ሉቃ ፬፥፴። ዮሐ ፰፥፶፱። ፲፥፴፱። ፳፥፲፱ እና ፳፮።',
      },
      {
        n: '፳፯',
        t: 'እንደተኛ እንዲሁ ተነሥቶ ባሕርን ነፋሳትን አዝዞ ፀጥ አደረጋቸው ነፋሳትም ታዘዙለት።',
        r: 'ማር ፬፥፴፭-፵፩።',
      },
      {
        n: '፳፰',
        t: 'እንደሞተ እንዲሁ ተነሣ ሙታንን አስነሣ፤ እንደተነሣም እንዲሁ ሕያው ነው፤ አዳኛ ነው።',
        r: 'ዘፍ ፵፱፥፱ እና ፲። ማቴ ፲፪፥፵። ማር ፲፪፥፳፭። ፩ ቆሮ ፲፭፥፲፫-፳፪። ዮሐ ፭፥፳፮-፳፱። ፲፩፥፳፭። ራእ ዮሐ ፩፥፲፯ እና ፲፰።',
      },
      {
        n: '፳፱',
        t: 'በዚህ ዓለም እንደዘበቱበት እንደሰደቡት እንዲሁ በሰማይ ያሉ ሁሉ ያከብሩታል ያመሰግኑታል።',
        r: 'መዝ ፻፲፰ (፻፲፱)፥፲፯-፲፰። ማቴ ፳፯፥፳፱-፵፫። ሉቃ ፪፥፲፫ እና ፲፬።',
      },
      {
        n: '፴',
        t: 'ለሥጋ በሚስማማ ሕማም ተሰቀለ በ{{እግዚአብሔር}}ነቱ ኃይል ተነሣ ይኸውም መለኮቱ ነው፤ ወደ ሲኦል ወርዶ ነፍሳትን ማረከ።',
        r: 'ዘኍ ፳፩፥፰ እና ፱። ዮሐ ፫፥፲፬። ፩ ቆሮ ፲፭፥፩-፬። ፩ ጴጥ ፫፥፲፰-፳።',
      },
      {
        n: '፴፩',
        t: 'ዳግመኛ ሰማየ ሰማያት ዐረገ እርሱ በሁሉ ምሉዕ ሲሆን ወደመቃብር ለመውረድ ዮሴፍና ኒቆዲሞስ ተሸክመውት ታየ በሥጋ ሞተ ይኸውም ለዘላለም ሕያው ነው።',
        r: 'መዝ ፷፰ (፷፯)፥፲፰። ፻፴፱ (፻፵)፥፯-፲። ማር ፲፭፥፵፯። ዮሐ ፲፱፥፴፰-፵፪።',
      },
    ],
  },
];

/* ---------------- colours (light = warm parchment, dark = deep slate) ---------------- */
const LIGHT = {
  bg: '#FBF6EA',
  card: '#FFFDF8',
  border: '#E7DCC0',
  text: '#2B2118',
  muted: '#7A6A55',
  highlight: '#A31621',
  accent: '#1F2F5C', // midnight indigo
  accentSoft: '#E8ECF8',
  gold: '#B98A1F',
  goldSoft: '#F6EACB',
  refBg: '#F3EBD6',
  chipBg: '#FFFDF8',
  banner: '#1F2F5C',
  bannerSub: '#C9D3F0',
  bannerGold: '#FFD76A',
};
const DARK = {
  bg: '#12151B',
  card: '#1B2029',
  border: '#2B3240',
  text: '#F1E9D8',
  muted: '#A89E8B',
  highlight: '#FF8A80',
  accent: '#8FA8F0',
  accentSoft: '#232B44',
  gold: '#E6BE5A',
  goldSoft: '#2F2A1A',
  refBg: '#222835',
  chipBg: '#1B2029',
  banner: '#17203F',
  bannerSub: '#B7C3EA',
  bannerGold: '#FFD76A',
};

/* ---------------- text with highlighted words ---------------- */
function VerseText({ text, style, highlightColor }) {
  const parts = text.split(/(\{\{.*?\}\})/g).filter(Boolean);
  return (
    <Text style={style}>
      {parts.map((p, i) =>
        p.startsWith('{{') ? (
          <Text key={i} style={{ color: highlightColor, fontWeight: '800' }}>
            {p.slice(2, -2)}
          </Text>
        ) : (
          <Text key={i}>{p}</Text>
        )
      )}
    </Text>
  );
}

export default function HereneosScreen() {
  const { isDarkMode } = useTheme();
  const c = isDarkMode ? DARK : LIGHT;

  const [fontSize, setFontSize] = useState(18);
  const lineHeight = Math.round(fontSize * 1.85);

  const scrollRef = useRef(null);
  const sectionY = useRef({});

  const jumpTo = (n) => {
    const y = sectionY.current[n];
    if (y !== undefined && scrollRef.current) {
      scrollRef.current.scrollTo({ y: Math.max(y - 56, 0), animated: true });
    }
  };

  return (
    <ScrollView
      ref={scrollRef}
      style={{ flex: 1, backgroundColor: c.bg }}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      stickyHeaderIndices={[1]}
    >
      {/* 0: banner */}
      <View style={[styles.banner, { backgroundColor: c.banner, borderColor: c.gold }]}>
        <View style={[styles.bannerIcon, { borderColor: c.bannerGold }]}>
          <MaterialCommunityIcons name="book-cross" size={32} color={c.bannerGold} />
        </View>
        <Text style={styles.bannerTitle}>ሃይማኖተ አበው ዘቅዱስ ሄሬኔዎስ</Text>
        <View style={[styles.bannerLine, { backgroundColor: c.gold }]} />
        <Text style={[styles.bannerSub, { color: c.bannerSub }]}>
          ሃይማኖተ አበው · የቅዱስ ሄሬኔዎስ ትምህርት
        </Text>
      </View>

      {/* 1: sticky toolbar (section chips + font size) */}
      <View style={[styles.toolbar, { backgroundColor: c.bg, borderBottomColor: c.border }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          {SECTIONS.map((s) => (
            <TouchableOpacity
              key={s.n}
              activeOpacity={0.8}
              onPress={() => jumpTo(s.n)}
              style={[styles.chip, { backgroundColor: c.chipBg, borderColor: c.gold }]}
            >
              <Text style={[styles.chipText, { color: c.accent }]}>ክፍል {s.n}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <View style={styles.sizeRow}>
          <TouchableOpacity
            onPress={() => setFontSize((s) => Math.max(14, s - 1))}
            style={[styles.sizeBtn, { borderColor: c.border, backgroundColor: c.chipBg }]}
          >
            <Text style={[styles.sizeBtnTextSmall, { color: c.accent }]}>አ</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setFontSize((s) => Math.min(26, s + 1))}
            style={[styles.sizeBtn, { borderColor: c.border, backgroundColor: c.chipBg }]}
          >
            <Text style={[styles.sizeBtnTextBig, { color: c.accent }]}>አ</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 2: chapter heading */}
      <View style={styles.chapterWrap}>
        <View style={styles.chapterHeadRow}>
          <View style={[styles.chapterRule, { backgroundColor: c.gold }]} />
          <View style={[styles.chapterPill, { backgroundColor: c.accentSoft, borderColor: c.gold }]}>
            <Text style={[styles.chapterPillText, { color: c.accent }]}>ምዕራፍ ፩።</Text>
          </View>
          <View style={[styles.chapterRule, { backgroundColor: c.gold }]} />
        </View>
      </View>

      {/* 3+: sections (direct children so onLayout y is relative to the scroll content) */}
      {SECTIONS.map((s) => (
        <View
          key={s.n}
          onLayout={(e) => {
            sectionY.current[s.n] = e.nativeEvent.layout.y;
          }}
          style={styles.sectionWrap}
        >
          {/* section heading */}
          <View style={styles.sectionHeadRow}>
            <View style={[styles.sectionRule, { backgroundColor: c.gold }]} />
            <View style={[styles.sectionPill, { backgroundColor: c.goldSoft, borderColor: c.gold }]}>
              <Text style={[styles.sectionPillText, { color: c.highlight }]}>ክፍል {s.n}።</Text>
            </View>
            <View style={[styles.sectionRule, { backgroundColor: c.gold }]} />
          </View>

          {/* verses */}
          <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
            {s.verses.map((v, idx) => (
              <View
                key={v.n}
                style={[
                  styles.verseRow,
                  idx > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: c.border },
                ]}
              >
                <View style={[styles.numBadge, { backgroundColor: c.goldSoft, borderColor: c.gold }]}>
                  <Text style={[styles.numText, { color: c.gold }]}>{v.n}</Text>
                </View>

                <View style={styles.verseBody}>
                  <VerseText
                    text={v.t}
                    highlightColor={c.highlight}
                    style={{ color: c.text, fontSize, lineHeight, letterSpacing: 0.2 }}
                  />
                  {v.r ? (
                    <View style={[styles.refBox, { backgroundColor: c.refBg }]}>
                      <MaterialCommunityIcons name="book-open-page-variant-outline" size={14} color={c.gold} />
                      <Text style={[styles.refText, { color: c.muted, fontSize: Math.max(12, fontSize - 4.5) }]}>
                        {v.r}
                      </Text>
                    </View>
                  ) : null}
                </View>
              </View>
            ))}
          </View>
        </View>
      ))}

      {/* end ornament */}
      <View style={styles.endWrap}>
        <Text style={[styles.endOrnament, { color: c.gold }]}>✥ ✥ ✥</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 40 },

  banner: {
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 12,
    paddingVertical: 22,
    paddingHorizontal: 18,
    borderRadius: 22,
    alignItems: 'center',
    borderWidth: 1.5,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  bannerIcon: {
    width: 62,
    height: 62,
    borderRadius: 31,
    borderWidth: 1.5,
    backgroundColor: 'rgba(255, 215, 106, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    marginTop: 12,
    textAlign: 'center',
    lineHeight: 32,
  },
  bannerLine: { width: 60, height: 2, borderRadius: 1, marginVertical: 8 },
  bannerSub: { fontSize: 12.5, textAlign: 'center', lineHeight: 19 },

  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingLeft: 12,
    paddingRight: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  chipRow: { alignItems: 'center', paddingRight: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 18,
    borderWidth: 1,
    marginRight: 8,
  },
  chipText: { fontSize: 13.5, fontWeight: '700' },
  sizeRow: { flexDirection: 'row', alignItems: 'center', marginLeft: 'auto' },
  sizeBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },
  sizeBtnTextSmall: { fontSize: 13, fontWeight: '800' },
  sizeBtnTextBig: { fontSize: 20, fontWeight: '800' },

  chapterWrap: { paddingHorizontal: 16, marginTop: 18 },
  chapterHeadRow: { flexDirection: 'row', alignItems: 'center' },
  chapterRule: { flex: 1, height: 1.5, borderRadius: 1, opacity: 0.6 },
  chapterPill: {
    paddingHorizontal: 18,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1.5,
    marginHorizontal: 10,
  },
  chapterPillText: { fontSize: 17, fontWeight: '800' },

  sectionWrap: { paddingHorizontal: 16, marginTop: 16 },
  sectionHeadRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  sectionRule: { flex: 1, height: 1, borderRadius: 1, opacity: 0.45 },
  sectionPill: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 18,
    borderWidth: 1.2,
    marginHorizontal: 10,
  },
  sectionPillText: { fontSize: 15.5, fontWeight: '800' },

  card: {
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  verseRow: { flexDirection: 'row', paddingVertical: 14 },
  numBadge: {
    minWidth: 34,
    height: 34,
    paddingHorizontal: 4,
    borderRadius: 17,
    borderWidth: 1.2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 3,
  },
  numText: { fontSize: 14, fontWeight: '800' },
  verseBody: { flex: 1 },

  refBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  refText: { flex: 1, marginLeft: 6, lineHeight: 20, fontWeight: '600' },

  endWrap: { alignItems: 'center', marginTop: 28, paddingHorizontal: 24 },
  endOrnament: { fontSize: 18, letterSpacing: 6 },
});