import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

// {{ ... }} = highlighted words, r = scripture references
const CHAPTERS = [
  {
    n: '፻፩',
    sections: [
      {
        n: '፩',
        verses: [
          { n: '፩', t: 'የአንጾኪያ ሊቀ ጳጳሳት ንጹሕ አባት ዲዮናስዮስ ወደ እስክንድርያው ሊቀ ጳጳሳት ወደ አባ ሚናስ ከላከው መልእክት፤ እርሱ አንዱ አምላክ ያልተፈጠረ ረቂቅ ባሕርይ እንደሆነ በአንዱ አምላክ እናምናለን፤ እንታመናለን፤ ለዚህ ባሕርይ እንሰግዳለን፤ በልዩ ልዩ ትምህርትም እርሱን ለማወቅ እንሞክራለን።' },
          { n: '፪', t: '{{እግዚአብሔር}} አንድ ሲሆን ሦስት፤ ሦስት ሲሆን አንድ እንደሆነ እንናገራለን፤ አብ ወልድ መንፈስ ቅዱስ አንድ ባሕርይ፤ አንድ መለኮት አንድ መንግሥት አንድ ኀይል፤ አንድ አገዛዝ ናቸው፤ ከእነሱም አንዱም አንዱ ፈጣሪ ገዥ እንደሆነ ይታወቃል።' },
          { n: '፫', t: '{{እግዚአብሔር}} በባሕርይ አንድ ሲሆን ለመለኮት ባሕርይ ሦስት አካላት አሉት፤ አብ የወለደ፤ ያልተወለደም እንደሆነ ቃልን የወለደ፤ ቅድምና ያለው ጥንት እንደሆነ እናምናለን፤ ወልድም ብርሃን ከብርሃን እንዲገኝ ከአብ እንደ ተወለደ እናምናለን፤ መንፈስ ቅዱስም በብሉየ መዋዕልነት ከአብ እንደ ሠረጸ እናምናለን።' },
          { n: '፬', t: 'ድርሳን ከመድረስ መጽሐፍ ከመጻፍ ጋር አርዮስ በባሕርይ፤ ሰባልዮስ በሥራ ልዩ ናቸው ብለው እንደ ካዱ፤ እንደ አስተማሩ ነገር በማብዛት፤ አእምሮ በማጣት የምናምን አይደለም፤ እንደ አይሁድ፤ እንደ ሰባልዮስ ወገኖች ሦስቱን አካላት አንድ አካል ናቸው አንበል፤ የአይሁድና የሰባልዮስ ወገኖች ከሚያምኑት፤ ከሚያስቡት ክሕደት እንርቃለን እንጂ፤ በሐሳብም ቢሆን፤ በአነጋገር የሦስቱ አካል አንድ ነው አንልም፤ ሦስቱን አካላት አምነን ለሦስቱ አካላት እንሰግድላቸዋለን እንጂ፤ ለሦስት ባሕርያት ለሦስት አማልክት የምንሰግድ አይደለም፤ ብዙ አማልክትን ወደ ሚያመልኩ ወደ ጣኦታውያን ቍጥር እንዳንገባ የአርዮስም ክሕደት ይህ ነው።' },
          { n: '፭', t: 'አካላት እየገንዘባቸው ዐውቀን አብ እንዳልተወለደ ወልድ እንደ ተወለደ፤ መንፈስ ቅዱስ ከአብ እንደ ሠረጸ እናምናለን እንጂ ለአብ ልጅ የለውም አንበል፤ የወልድን መወለድ፤ የመንፈስ ቅዱስን መሥረጽ በካደ በአውናምዮስ ክሕደት ውስጥ እንዳንወድቅ ከእዚህ ክሕደት፤ ወራዶች ከሆኑ ሰዎችም አሳብ ፈጽመን እንራቅ እንጂ።' },
          { n: '፮', t: 'የተረዳ፤ እውነተኛ ሃይማኖታችንስ እንዲህ ነው፤ አብ ወልድ መንፈስ ቅዱስ፤ ፍጹማን ሦስት አካላት ያሉት ፍጹም ሦስት ነው፤ የሃይማኖታችን ልክ፤ ያለመጠራጠር ጸንተን የምንኖርበት በ{{እግዚአብሔር}} የምናምነው የእምነታችን ሥርዓት ይህ ነው፤ ከተመሰገኑ አባቶቻችን ተምረን እንደ ዐወቅነው መጠን ልቡናችን ይህን ይረዳል።' },
          { n: '፯', t: 'ከእነሱም አንድነትን፤ ሦስትነትን የተናገረ ጎርጎርዮስ የልደቱን ነገር በተናገረበት ድርሳኑ እኔ {{እግዚአብሔር}} ባልኩ ጊዜ ስለ አብ ስለ ወልድ ስለ መንፈስ ቅዱስ መናገሬ ነው አለ፤ ብዙ አማልክት ማለት እንዳይመጣ፤ ከዚህ ሌላ (አንድ ከማለት) በመለኮት ሳይጨመር፤ በመለኮት ሕጸጽ እንዳይመጣ ከሦስትነት ሳይጎድል የተዋሕዶን ምሥጢር በተናገረበት ድርሳኑ {{እግዚአብሔር}} ባልኩ ጊዜ ስለ ሦስቱ መናገሬ ነው፤ ሦስቱም አካላት ናቸው አለ።' },
          { n: '፰', t: '{{እግዚአብሔርን}} የምትወድ ሀገር የሆነች የእስክንድርያን መንበር ያከበረ አንድ አካል፤ አንድ ባሕርይ በምትል ትምህርቱ ከሰማይ በታች ያሉትን ሁሉ ደስ ያሰኘ፤ ደገኛ አትናቴዎስም {{ክርስቶስ}} ሰው የመሆኑን ነገር በተናገረበት ድርሳኑ በእውነት የአብ የወልድ የመንፈስ ቅዱስ ክብር አንድ ነው፤ እርሱ ክብሬን ለሌላ አልሰጥም እንዳለ፤ ወልድ አንድ {{የእግዚአብሔር}} አካላዊ ቃሉ ነው እንጂ ሌላ አምላክ አይደለም አለ።', r: 'ኢሳ ፵፪፥፰።' },
          { n: '፱', t: 'አብ ከአለበት፤ ወልድ መንፈስ ቅዱስ ከእርሱ ጋር አሉ፤ በአንድነትም ይሰገድላቸዋል፤ ይመለካሉ፤ እሥራኤልን የሚጠብቅ {{እግዚአብሔር}} እነርሱ ናቸውና እንኪያስ ወልድ፤ መንፈስ ቅዱስ ከእርሱ በቀር ሌላ አምላክ ከሌለ ከአብ ባሕርይ እንዳልተገኙ የሚያምኑና የሚከራከሩ ይፈሩ፤ ይጎስቁሉ።', r: 'መዝ ፻፳፩ (፻፳)፥፬። ኢሳ ፵፫፥፲፩።' },
          { n: '፲', t: 'የልቡና ዕውቀት ያለው ኤጲፋንዮስም አንክሮጦስ በሚባል ድርሳኑ ሥሉስ ቅዱስ በስም፤ በቍጥር ሦስት ይባላሉ አለ፤ የአካልን አንድነት የባሕርይን ሁለትነት አልተናገረም፤ አንድነትን ብቻም አልተናገረም፤ ሦስትነት በአንድነት፤ አንድነት በሦስትነት እንዳለ ተናገረ እንጂ፤ አብ ወልድ በመንፈስ ቅዱስ ህልው ነውና፤ ወልድም በአብ በመንፈስ ቅዱስ ህልው ነውና፤ መንፈስ ቅዱስም በአብ በወልድ ህልው ነውና።', r: 'ዮሐ ፲፬፥፰-፲። ፲፯፥፳፩።' },
          { n: '፲፩', t: 'ክቡር ሊቀ ጳጳሳት ከቅዱሳን አባቶቻችን ትምህርት እነሆ ከብዙ በጥቂቱ ተናገርን፤ በደካማነቴ ከትንሹ አእምሮዬ ስለማይመረመረው፤ ስለ ሚሰገድለት ስለ ቅድሰት ሥላሴ በተናገርነው በዚህ ነገር ፈጽሜ አምናለሁ፤ እታመናለሁ፤ {{እግዚአብሔርን}} የምናገለግልበት ሃይማኖትን በአገኘንባቸው በታወቁ መምህራን ምስክርነት ይህን ጻፍን።' },
          { n: '፲፪', t: 'ዳግመኛም በአምልኮት ሥርዓት የሚገባንን ዐውቀን ቅድስት ቤተ ክርስቲያን የምታምንበትን ሃይማኖት ከአስተማሩ ከቅዱሳን አባቶቻችን እንደ ተማርን በምሥጢረ ሥላሴ ላይ {{እግዚአብሔር}} ቃል ሰለ እኛ ሰው የመሆኑን ነገር እንናገራለን፤ ዳግመኛም የምታስደነግጥ የምታብረቀርቅ ብርህት ጦር እስከ ዓለም ዳርቻ ወጣች፤ በሰውም ላይ አበራች ብሎ ዕንባቆም እንደ ተናገረ፤ {{እግዚአብሔር}} ያደረበት ቅዱስ ቄርሎስ የከሐዲውን የንስጥሮስን ሥራ (ክህደት) ነቃቅሎ ያጠፋበትን ዐሥራ ሁለቱን የትምህርት ክፍል በፍጹም ፍቅር እንቀበላለን።', r: 'እን ፫፥፱-፲፪።' },
          { n: '፲፫', t: 'ከእውነተኛው ነገር፤ መጻሕፍት ሁሉ ከተናገሩት፤ የሚገባ ጥበብን ሁሉ ከመመርመርና አንድነቱን ሦስትነቱን ከምናምንበት ትምህርት አንለይ፤ {{እግዚአብሔር}} ኢዮብን ጠላት በሠለጠነበት ወራት፤ ጠብ በተነሣበት ዕለት ተጠበቅ እንዳለው፤ ይኸውም ለኦርቶዶክሳዊ እምነት መጋደል ነው።', r: 'ኢዮ ፭፥፲፱።' },
          { n: '፲፬', t: 'በባሕርየ መለኮት ከአብ ጋር አንድ የሚሆን ከብርሃን የተገኘ ብርሃን የማይለወጥ አካል፤ የማይመረመር የአብ ሕይወት ሁሉ የተፈጠረበት፤ የሁሉ መጽናት ከእርሱ የተገኘ {{እግዚአብሔር}} ቃል በኋላ ዘመን ልዑል ባሕርዩን ዝቅ አድርጎ ከአባቱ አንድነት ሳይለይ በፍቅር ወደ እኛ እንደመጣ፤ አምላክን በወለደች፤ መለወጥ በሌለባት በንጽሕት {{ድንግል ማርያም}} ማሕፀንም እንደ አደረ ፈጽመን እናምናለን።', r: 'ዮሐ ፩፥፩-፯። ቈላ ፩፥፲፪-፲፯።' },
          { n: '፲፭', t: 'ድንግልና ካለው ባሕርይዋ በግብረ መንፈስ ቅዱስ በባሕርይ ከእኛ ጋር አንድ የሚሆን እንደ እኛ የሚታመም የምትናገር የምታውቅ ነፍስ ያለቸው ሥጋን ፈጥሮ ተዋሐደ፤ መድኅን በመወለዱ ማኅተመ ድንግልናዋን አልለወጠም፤ ከአብርሃምና ከዳዊት ዘር በተገኘ ባሕርይ፤ በእውነት ሰው ሆነ፤ ወንጌላዊ ዮሐንስ እንደ ጻፈ ቃል ሥጋ ሆነ፤ ባሕርያችንንም ባሕርይ አደረገ፤ ማኅተመ ድንግልናዋ ሳይለወጥ ከቅድስት {{ድንግል ማርያም}} ነፍስን ሥጋን ነሥቶ በተፀነሰ፤ በተወለደ በቃሉ {{እግዚአብሔር}} አዳነን።', r: 'ዮሐ ፩፥፲፬። ገላ ፬፥፬። ዕብ ፪፥፲፯።' },
          { n: '፲፮', t: 'እሱ ከሁለቱ ባሕርያት አንድ የሆነ ነው፤ ቀዳማዊ ቃል ከሁለቱ፤ ከመለኮትና ከትስብእት አንድ የሆነ ነው፤ መለኮቱ ከአብ የሚተካካል ነው፤ ስው በመሆኑም እኛን የሚመስል ነው፤ እሱ አንድ አምላክ አንድ {{ክርስቶስ}}፤ አንድ ገጽ፤ አንድ አካል ነው፤ ሰው የሆነ የአምላክ ቃል ባሕርዩ አንድ ነው።' },
          { n: '፲፯', t: 'በእውነት አንድ አካል አንድ ባሕርዩ እንደሆነ እንዲሁ አንድ ፈቃድ አንድ ኀይል ነው፤ የማይለወጥ አምላክ ነው፤ በመለኮቱም ሕጸጽ የለበትም፤ በሕገ ተሰብኦ ከእኛ የነሣውንም ሥጋ ለራሱ ገንዘብ አደረገው፤ ይኸውም በአካል በባሕርይ አንድ መሆን ነው።' },
          { n: '፲፰', t: 'እርሱ ዛሬም፤ ከሦስቱ አካላት አንዱ ነው፤ ሰው ከመሆኑ አስቀድም ሰው ከመሆኑም በኋላ በሦስት አካላት አራተኛ አካል ሳይጨመር አብን መንፈስ ቅዱስን በአንድ ባሕርይ ይመስላቸዋል፤ በባሕርይ አብን የሚመስል የሚተካከል በመሆኑ የማይታመም ነው፤ እኛንም በባሕርይ የሚመስለን በመሆኑ የሚታመም ነው፤ ከእኛ ባሕርይ በተገኘ ሥጋ እንደ እኛ ታመመ እንጂ አምላክ ቃል በባሕርየ መለኮቱ አልታመመምና።' },
          { n: '፲፱', t: 'አንድነትን ሦስትነትን የተናገረ ጎርጎርዮስም እንዲህ አለ፤ በመለኮቱ ሕማም የሌለበት ነው፤ ሰው በመሆኑ ግን የሚታመም ነው፤ ተአምራት ያደረገው፤ መከራ የተቀበለው አንድ ብቻ ነው፤ ወዶ በሥጋ የተቀበለውን የእኛን መከራ በሚገባ ገንዘብ አደረገ ነባቢት ነፍስ ባለችው ባሕርይ እኛን የሚመስለን እርሱ ሞትን የሚያስከትል ሕማምን ገንዘብ አደረገ።' },
          { n: '፳', t: 'ዳግመኛም፤ በእውነት እንጂ እርሱ በሐሰት አልታመመም አለ፤ ለባሕርያችን፤ የሚስማማ ሕማምንም በፈቃዱ ተቀበለ፤ ሞቱም በመስቀል ላይ የተፈጸመው ነው፤ ደንቅ የሚሆን ትንሣኤውንም ገለጠ፤ የማይታመም የማይሞት አምላክ ነውና ይህን አደረገ በማሕፀን የተዋሐደውን፤ ኃጢአት የሌለበትን፤ አምላክ የሆነ ሥጋውን ያለ መለወጥ ገለጠው።', r: 'ፊልጵ ፪፥፯-፱።' },
          { n: '፳፩', t: 'አሁንም የመለኮትና የትስብእት ባሕርይ ከመለወጥ የራቀ እንደሆነ ገልጠን እንናገራለን በየራሳቸውም አንከፍላቸውም፤ ባሕርያት ሁለት ናቸው አንልም ወደ ሁለት አካላትም አንከፍልም፤ የማይከፈል አንድ ነው እንጂ፤ የምንድንባት፤ የተወሰነች ሃይማኖት ይህቺ ናት፤ መንግሥተ ሰማያትም የምታገባ የቀናች ጎዳና ይህች ናት።', r: 'ማቴ ፯፥፲፬።' },
          { n: '፳፪', t: 'ከሐዋርያት ስትያያዝ የመጣች፤ ክርስቲያን ተብለን የምንጠራባት፤ ጌታችን ፈጣሪያችን {{ኢየሱስ ክርስቶስ}} ቤተ ክርስቲያንን ያስመሠረተባት ሃይማኖት ይህቺ ናት፤ አለኝታችን የነፍሳችንም ድኅነት ምክንያት እርሷ ናት፤ በእርሷ ጸንተን እንኑር፤ በእርሷ እንንበር ያለ ጥርጥር እርሷን አጽንተን እንያዝ።', r: 'ማቴ ፬፥፲፱። ፳፰፥፳። ማር ፲፮፥፲፭-፲፯። ዮሐ ፲፬፥፭።' },
          { n: '፳፫', t: 'መንፈስ ቅዱስ ያናገረውን ትቶ የተከራከረውን ሁሉ፤ በያለበት ቦታ ሁሉ ከእውነት የተለየውን፤ ሃይማኖት የሌላቸውን፤ ከዕውቀት የተለዩትን ከሐድያን መናፍቃን ሰዎችን ሃይማኖታችንን የለወጡትን ሁሉ መናፍቃን መምህራንን፤ በላያቸው የሾሙትንም በዘመን ሁሉ አውግዘን እንለያቸዋለን።' },
        ],
      },
    ],
  },
];

const LIGHT = { bg: '#FBF6EA', card: '#FFFDF8', border: '#E7DCC0', text: '#2B2118', muted: '#7A6A55', highlight: '#A31621', accent: '#1F2F5C', accentSoft: '#E8ECF8', gold: '#B98A1F', goldSoft: '#F6EACB', refBg: '#F3EBD6', banner: '#1F2F5C' };
const DARK = { bg: '#12151B', card: '#1B2029', border: '#2B3240', text: '#F1E9D8', muted: '#A89E8B', highlight: '#FF8A80', accent: '#8FA8F0', accentSoft: '#232B44', gold: '#E6BE5A', goldSoft: '#2F2A1A', refBg: '#222835', banner: '#17203F' };

function VerseText({ text, style, color }) {
  return (
    <Text style={style}>
      {text.split(/(\{\{.*?\}\})/g).filter(Boolean).map((p, i) =>
        p.startsWith('{{')
          ? <Text key={i} style={{ color, fontWeight: '800' }}>{p.slice(2, -2)}</Text>
          : p
      )}
    </Text>
  );
}

export default function Diosqoros3Screen() {
  const { isDarkMode } = useTheme();
  const c = isDarkMode ? DARK : LIGHT;
  const [fontSize, setFontSize] = useState(18);
  const scrollRef = useRef(null);
  const sectionY = useRef({});

  const jumpTo = (key) => {
    const y = sectionY.current[key];
    if (y !== undefined) scrollRef.current?.scrollTo({ y: Math.max(y - 56, 0), animated: true });
  };

  const sizeButton = (step, textSize) => (
    <TouchableOpacity
      onPress={() => setFontSize((s) => Math.min(26, Math.max(14, s + step)))}
      style={[styles.sizeBtn, { borderColor: c.border, backgroundColor: c.card }]}
    >
      <Text style={{ fontSize: textSize, fontWeight: '800', color: c.accent }}>አ</Text>
    </TouchableOpacity>
  );

  const pill = (label, bg, color) => (
    <View style={styles.headRow}>
      <View style={[styles.rule, { backgroundColor: c.gold }]} />
      <View style={[styles.pill, { backgroundColor: bg, borderColor: c.gold }]}>
        <Text style={[styles.pillText, { color }]}>{label}</Text>
      </View>
      <View style={[styles.rule, { backgroundColor: c.gold }]} />
    </View>
  );

  return (
    <ScrollView
      ref={scrollRef}
      style={{ flex: 1, backgroundColor: c.bg }}
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
      stickyHeaderIndices={[1]}
    >
      <View style={[styles.banner, { backgroundColor: c.banner, borderColor: c.gold }]}>
        <MaterialCommunityIcons name="book-cross" size={40} color="#FFD76A" />
        <Text style={styles.bannerTitle}>ሃይማኖተ አበው ዘቅዱስ ዲዮናስዮስ</Text>
      </View>

      <View style={[styles.toolbar, { backgroundColor: c.bg, borderBottomColor: c.border }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {CHAPTERS.map((ch) => ch.sections.map((s) => (
            <TouchableOpacity
              key={`${ch.n}-${s.n}`}
              onPress={() => jumpTo(`${ch.n}-${s.n}`)}
              style={[styles.chip, { backgroundColor: c.card, borderColor: c.gold }]}
            >
              <Text style={{ fontWeight: '700', color: c.accent }}>
                {s.n ? `ም.${ch.n} · ክፍል ${s.n}` : `ም.${ch.n}`}
              </Text>
            </TouchableOpacity>
          )))}
        </ScrollView>
        {sizeButton(-1, 13)}
        {sizeButton(1, 20)}
      </View>

      {CHAPTERS.map((ch) => (
        <React.Fragment key={ch.n}>
          <View style={styles.wrap}>
            {pill(`ምዕራፍ ${ch.n}።`, c.accentSoft, c.accent)}
          </View>
          {ch.sections.map((s) => (
            <View
              key={`${ch.n}-${s.n}`}
              style={styles.wrap}
              onLayout={(e) => {
                sectionY.current[`${ch.n}-${s.n}`] = e.nativeEvent.layout.y;
              }}
            >
              {s.n ? pill(`ክፍል ${s.n}።`, c.goldSoft, c.highlight) : null}
              <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
                {s.verses.map((v) => (
                  <View key={v.n} style={styles.verseRow}>
                    <View style={[styles.badge, { backgroundColor: c.goldSoft, borderColor: c.gold }]}>
                      <Text style={{ fontWeight: '800', color: c.gold }}>{v.n}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <VerseText
                        text={v.t}
                        color={c.highlight}
                        style={{ color: c.text, fontSize, lineHeight: Math.round(fontSize * 1.85) }}
                      />
                      {v.r ? (
                        <Text style={[styles.ref, { color: c.muted, backgroundColor: c.refBg, fontSize: Math.max(12, fontSize - 4.5) }]}>
                          {v.r}
                        </Text>
                      ) : null}
                    </View>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </React.Fragment>
      ))}

      <Text style={[styles.end, { color: c.gold }]}>✥ ✥ ✥</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  banner: { marginHorizontal: 16, marginTop: 14, marginBottom: 12, padding: 22, borderRadius: 22, borderWidth: 1.5, alignItems: 'center' },
  bannerTitle: { color: '#FFF', fontSize: 21, fontWeight: '800', marginTop: 10, textAlign: 'center', lineHeight: 32 },
  toolbar: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, paddingLeft: 12, paddingRight: 8, borderBottomWidth: StyleSheet.hairlineWidth },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 18, borderWidth: 1, marginRight: 8 },
  sizeBtn: { width: 36, height: 36, borderRadius: 10, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginLeft: 6 },
  wrap: { paddingHorizontal: 16, marginTop: 16 },
  headRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  rule: { flex: 1, height: 1, opacity: 0.5 },
  pill: { paddingHorizontal: 16, paddingVertical: 6, borderRadius: 18, borderWidth: 1.2, marginHorizontal: 10 },
  pillText: { fontSize: 16, fontWeight: '800' },
  card: { borderRadius: 20, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 4, marginTop: 6 },
  verseRow: { flexDirection: 'row', paddingVertical: 14 },
  badge: { minWidth: 34, height: 34, paddingHorizontal: 4, borderRadius: 17, borderWidth: 1.2, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  ref: { marginTop: 8, padding: 8, borderRadius: 10, lineHeight: 20, fontWeight: '600' },
  end: { textAlign: 'center', marginTop: 28, fontSize: 18, letterSpacing: 6 },
});