import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

// {{ ... }} = highlighted words, r = scripture references
const CHAPTERS = [
  {
    n: '፶፫',
    sections: [
      {
        n: '፩',
        verses: [
          { n: '፩', t: 'ጌታችን {{ኢየሱስ ክርስቶስ}} በታኅሣሥ ፳፱ ቀን ስለመወለዱ በተናገረበት አንቀጽ የዕንቈራ ኤጲስ ቆጶስ ቴዎዶጦስ እንዲህ አለ።' },
          { n: '፪', t: '{{እግዚአብሔር}} በሰው ሕሊና እንደማይመር ስለ መለኮት ባሕርይ እንናገራለን፤ የሰው ሕሊና መለኮትን መርምሮ አያውቀውምና፤ የመለኮት ባሕርይም በሰው ሕሊና ከመመርመር የራቀ ነውና፤ ከሕሊናትም ሁሉ ፈጽሞ የራቀ ነውና።', r: 'ኢሳ ፶፭፥፱።' },
          { n: '፫', t: 'ዳግመኛም ዛሬ {{እግዚአብሔር}} ከቅድስት ድንግል ተወልዶ ታየ፤ ድንግልም እንደ ቀድሞዋ በድንግልናዋ ጸንታ ኖረች፤ እናትም ተባለች፤ ሕይወትን የሚለውጥ በድንግል ተፈትሖ ማሕፀንን አላመጣም፤ ሕይወትንም የሚሰጥ እርሱ በድንግልና መወለድን ምን ምን አላስቀረም አለ።', r: 'ዘፍ ፫፥፲፭ እና ፲፮። ዘዳግ ፴፪፥፴፱።' },
          { n: '፬', t: 'በውኑ ቃል ሰው ይሆን ዘንድ ይቻላልን? ብለህ ለምን ትጠይቀኛለህ? {{የእግዚአብሔርን}} የተአምራቱን ነገር መርምር እንጂ አለ።' },
          { n: '፭', t: 'ተመርምሮ የማይታወቅ ከሆነስ አለመመርመሩን ማወቅ ይገባናል፣ ድንቅ ምንድነው? የባሕርዩ ሥራ ነው እንጂ፤ ድንቅ እርሱ ከሆነ ድንቅ የሆነ እርሱም ሁል ጊዜ ድንቅ በመባል የሚኖር ከሆነ ዕውቀትን ድንቅ ድንቅ ሥራ ለሚሠራ ለፍጥረቱ ሁሉ ገዥ ለእርሱ ተው።', r: 'መዝ ፯፫ (፯፪)፥፩-፭።' },
          { n: '፮', t: 'ዳግመኛም እንዲህ አለ ምን እናገራለሁ? {{የእግዚአብሔር}} ልጅ አንድ ይባላልና እነዚያ ግን ከአብ ጋር አንድ ባሕርይ ያለውን እርሱን ሊለዩ ያወዳሉ።', r: 'ዮሐ ፩፥፩-፲፰። ፫፥፲፮-፲፱።' },
          { n: '፯', t: 'ለአንተም ልጅህ ከአንድ ካንተ ባሕርይ ተገኝቶ ልጅህ ይባላል፤ ይህም ነገር ይኸንን የአብን የወልድን አንድ ባሕርይ ይገልጥልሃል፤ እርሱም ከአብ የተወለደ አንድ ልጅ እንደሆነ እንናገራለን።', r: 'ዮሐ ፲፥፴።' },
          { n: '፰', t: 'ዳግመኛ እንዲህ አለ፤ ሰው አባት ከሆነ አባት ከልጁ እንዲቀድም ነገሩ የታወቀ ነው፤ አባት መባልም ከልጁ አስቀድሞ የነበረ መሆኑን ያስረዳል።' },
          { n: '፱', t: 'እኛ ግን በመለኮት ባሕርይ መቀዳደም አለ ብለን ይህን ልንናገር አይገባም፤ ከአብ ጋር በዘመኑ ሁሉ በቅድምና የነበረ እንደ ሆነ በወልድ ዋሕድ እናምናለን እንጂ።', r: 'ዮሐ ፩፥፩-፬።' },
          { n: '፲', t: 'የአብ አንድ ልጅ ብርሃን ይባላል፤ ከብርሃን የተገኘ ብርሃን፤ ከብርሃን በኋላ የተገኘ ነው አይባልምና፤ ያ ብርሃን በተገኘ ጊዜ ከርሱ የተወለደው ብርሃን ተገኝቶ ከርሱ ጋር ህልው ሆኖ ዘወትር ይኖራል እንጂ፤ ብርሃንም ዓለም ሁሉ ሳይፈጠር በጊዜው ሁሉ ከአብ ጋር ህልው የሚሆን የወልድን ነገር ያስረዳሃል።', r: 'መዝ ፬፥፮። ዮሐ ፩፥፬-፱። ፰፥፲፪። ፲፬፥፱።' },
          { n: '፲፩', t: 'ይህንንም ስም ከአብ ጋር አንድ ባሕርይ እንደሆነ እንነግርሃለን እናስረዳሃለን፤ ይኸውም ወልድ መባል ነው።' },
          { n: '፲፪', t: 'ነገር ግን አስቀድመን የጀመርነውን የሥጋዌውን ነገር ወደመናገር እንመለስ፤ ዛሬ የተወለደልን {{እግዚአብሔር}} ቃል በሥጋ የመገለጡንም ነገር እንናገር፤ በባሕርይ አይታይ የነበረውም እንደምን ዛሬ እንደታየ፤ የሥጋ ባሕርይ ስለሌለው የማይዳሰስ የነበረውም እንደምን ዛሬ በሥጋ እንደ ተዳሠሠ በምሳሌ እናስረዳሃለን።', r: '፩፡ዮሐ ፩፥፩። ሉቃ ፳፯፥፴፱። ፩፡ጢሞ ፫፥፲፮።' },
          { n: '፲፫', t: 'ከአንደበታችን የሚወጣ እርስ በርሳችን የምንናገርበት የእኛ ቃል አለ፤ ማንም ማን ሊያየው አይችልም፤ ለቃል፤ ግዘፍ የለውምና፤ ለማንም ለማን አይታይምና በእጅም አይዳሠሥምና ቃል በብራና በተጻፈ ጊዜ ቅርጽም በሆነለት ጊዜ ያን ጊዜ የተገለጠ ይሆናል፤ ይታያል፤ ይዳሰሳል እንጂ።' },
          { n: '፲፬', t: 'ለወዳጁ መጽሐፍ ሊጽፍ የሚወድ ሰው ቢኖር ቃል የማይታይ፤ የማይዳሠሥ ነውና ያ ሰው በብራና በጻፈው ጊዜ ቀድሞ ልታየው የማትችለውን ያንጊዜ ታየዋለህ፤ ቀድሞ ልትዳሥሠው አይቻልህ የነበረውን የቃልን አካል ዛሬ በብራና በጽሕፈት ትዳሥሠዋለህ፤ ለቃል ግዘፍ የለውምና፤ ጽሕፈት በሚያስገኘው መልክ በተጻፈ ጊዜ ግን ያንጊዜ ልታየው ልትዳሥሠው ተገባህ፤ እነሆ አሁን ምሳሌው የተለየ የተረዳ ሆነ።' },
          { n: '፲፭', t: 'በተለመደ፤ በሚደረግ፤ ሲደረግ በሚኖር ምሳሌ ሰው የሆነ የቃልን ነገር አስረዳንህ፤ ዘመን ሁሉ አስቀድሞ የነበረ ቀዳማዊ ባሕርዩ እንደ አብ ሥጋ ያልነበረው፤ አንድ {{የእግዚአብሔር}} ልጅ {{እግዚአብሔር}} ቃል በኋላ ዘመን የሰውን ባሕርይ እንደ ተዋሐደ፤ ቅድስት ድንግልም እንደ ተወለደ፤ ለባሕርየ መለኮቱም ጥንት እንደሌለው እኛ እናስረዳሃለን።' },
          { n: '፲፮', t: 'ወልድ ዋሕድ ከአብ መወለዱ እንዴት እንደሆነ፤ ከቅድስት ድንግልም መወለዱ እንዴት እንደሆነ አትጠይቀኝ፤ እርሱ በባሕርዩ ከአብ ተወልዶዋልና ለራሱ በአደረገው ተዋሕዶም ከድንግል ተወልዶዋልና አምላክ ነው፤ ሰውም ነው።' },
          { n: '፲፯', t: 'አንተም ከልብህ የተገኘ ቃልህን ልትጽፈው ብትወድ፤ በጽሕፈት መልክ ብትጽፈው በሠሌዳ ብትቀርፀው ራስህ በእጅህ መጽሐፍን ስትጽፍ ቃል አካላዊ በመሆን ይገኛል፤ ግን በእጅህ የጻፍከው ቃል የመገኘቱ ጥንት ያን ጊዜ አይደለም፤ ከልብህ ተገኝቶ፤ በልብህ ህልው ሁኖ ይኖራል እንጂ፤ በጸፍከውም ጊዜ ያን ጊዜ ይታያል እንጂ እነሆ ዛሬ ምሳሴው የጎላ የተረዳ ሆነ።' },
          { n: '፲፰', t: 'ይህም ምሳሌ ዕውቀትን ያስተምረናል፤ አሁንም የተናገርነውን ነገር በምሳሌ ቀዋሚ አድርግ።' },
          { n: '፲፱', t: 'በዚህ ስላለው ልብ ፈንታ በወዲያው አብን በተለየ አካሉ እናውቀዋለን፤ በዚህም ስላለው ቃል ፈንታ በፍጹም ገጽ፤ በፍጹም መልክ አብን፤ መንፈስ ቅዱስን የሚመስል የሚተካከል አካል፤ ባሕርይ እንዳለው {{የእግዚአብሔርን}} ቃል እናውቀዋለን፤ የአብ የባሕርይ ልጁ ነውና፤ ነገር ግን የእግዚእብሔርን ቃል በእኛ ቃል ብንመስለው አካል፤ ባሕርይ የሌለው አይምሰልህ።' },
          { n: '፳', t: 'በጽሕፈት ጊዜ ቃልን ስስሚጽፈው እዚህ ስላለ እጅ ፈንታ በወዲህ ቃልን በሥጋ የወለደችው እመቤታችን ቅድስት {{ድንግል ማርያም}} እንደሆነች ዕወቅ።', r: 'መዝ ፵፭ (፵፬)፥፩።' },
          { n: '፳፩', t: 'የመለኮቱ መገኘት ከእርስዋ በተወለደ ጊዜ አይደለም፤ ይህ አልሆነም፤ ነፍስን፤ ሥጋን በተዋሐደ ጊዜ {{እግዚአብሔር}} በሰው ባሕርይ ለመታየቱ ጥንት ነው እንጂ፤ እንዲህ ባለ ተዋሕዶ እንደ እኔ ያለ ሰው ሆነ።' },
          { n: '፳፪', t: 'በሚያስደንቅ ግብርም ከባሕርዩ ተወለደ፤ እርሱ {{እግዚአብሔር}} ቃል ሲሆን በሚያስደንቅ ምሥጢር ከሰው መወለድን እንደ እኔ ገንዘብ አደረገ፤ በድንግልና ሳለች ከእርስዋ ተወልዶ {{ድንግል ማርያም}}ን እናቴ አላት፤ ከፈጠራት ጀምሮ በምንም በምን ከድንግልናዋ አልተለወጠችምና።', r: 'ሕዝ ፵፬፥፩-፫።' },
        ],
      },
      {
        n: '፪',
        verses: [
          { n: '፳፫', t: 'ዳግመኛ የዕንቈራ ኤጲስ ቆጶስ ይህ ቅዱስ ቴዎዶጦስ በዚህ አንቀጽ እንዲህ አለ።' },
          { n: '፳፬', t: 'እንደሚገባ አድርጎ የሰውን ሕማም ስለምን ገንዘብ አደረገ? በሕማሙ ሕማምን ሊያጠፋ፤ በሞቱም ሞትን ሊያጠፋ ነው እንጂ።', r: 'ዕብ ፪፥፲፬-፲፰። ግብ፡ሐዋ ፲፥፴፰።' },
          { n: '፳፭', t: 'በዚህ በሥጋ ባሕርይ ያለ ሥራን በእርሱ ባሕርይ ባለ ሥራ ለወጠ፤ በዚህም ባሕርይ እርሱ፤ ብቻ ፈጽሞ ድል ነሣ።', r: 'ሮሜ ፩፥፬። ፰፥፫።' },
          { n: '፳፮', t: 'ስቅለትን ታገሠ፤ በጥፊ መመታትንም ለራሱ ገንዘብ አደረገ፤ ሕማምንም ለራሱ ብቻ አደረገ፤ ሕማም {{ለእግዚአብሔር}} ገንዘብ ሊሆን በተገባው ጊዜ ይህ ሕማም በምድር ላይ ሕማማትን ያጠፋ ዘንድ ሥልጣንን አገኘ።', r: 'ኢሳ ፶፥፮። ፶፫፥፬። ማቴ ፳፮፥፰፰። ዮሐ ፲፥፲፯። ፲፱፥፲፰-፴፯።' },
          { n: '፳፯', t: 'የሥጋን ሕማም ለመለኮት ገንዘብ በአደረገ ጊዜ {{የእግዚአብሔር}} አካል በባሕርዩ በግድ ሕማምን አልተቀበለም፤ ሕማም በሚስማማው ባሕርዩ ኀይልን እንጂ፤ ሞትም በሥጋ {{ለእግዚአብሔር}} ቃል ገንዘብ በሆነ ጊዜ ሞትን አጠፋ፤ ከሞትም በኋላ ፈርሶ በስብሶ መቅረትን አጠፋ።', r: 'ፊልጵ ፪፥፮-፱። ፩፡ቆሮ ፲፭፥፶፭።' },
        ],
      },
      {
        n: '፫',
        verses: [
          { n: '፳፰', t: 'የዕንቈራ ኤጲስ ቆጶስ ይህ ቅዱስ ቴዎዶጦስ ዳግመኛ እንዲህ አለ።' },
          { n: '፳፱', t: '{{እግዚአብሔር}} አንድ ብቻ ነው፤ በሁሉ ዘንድ በጌትነቱ ይመሰገናል፤ ሰው በመሆኑም እንደ ሰው መከራ ይቀበላል፤ መለኮት ከትስብእት ተዋሐደ የሚሉ እንደ እኛ እንዲህ ይመኑ።', r: 'መዝ ፵፰ (፵፯)፥፲። ፩፡ጢሞ ፩፥፲፯። ፮፥፲፭-፲፯።' },
          { n: '፴', t: 'አንድ የሚሆን ቃል ሁለት ነው ተብሎ አይነገርም፤ አንድ ነው እንጂ፤ ከነዚያ ከመለኮትና ከትስብእት አንዱንም አንዱን ለብቻው ወደ አንድ ወገን የተለየ እንደሆነ ብታስብ እንኪያስ አንተ ተዋሕዶን የምታፈርስ ሆንክ፤ አንዱ ከአንዱ ተለይቶ ወደ አንድ ወገን ብቻውን እንደሆነም ተናገርክ።' },
          { n: '፴፩', t: 'እኛ ግን መለየት፤ ሕጸጽ፤ መቀላቀል ሳይኖርበት አንድ ሆነ እንላለን፤ ከተዋሕዶ በኋላም ወደ ሁለትነት አይከፈልም እንላለን።', r: 'ዮሐ ፫፥፲፰። ፩፡ቆሮ ፰፥፯።' },
        ],
      },
      {
        n: '፬',
        verses: [
          { n: '፴፪', t: 'የዕንቈራ ኤጲስ ቆጶስ ዶህ ቅዱስ ቴዎዶጦስ ዳግመኛ በዚህ ድርሳን እንዲህ አለ።' },
          { n: '፴፫', t: '{{ክርስቶስ}}ን የሚለየው ማነው? የአንዱን ስም ምሥጢርስ የሚከፍል ማነው? እርሱ {{ክርስቶስ}} አንድ እንደሆነ የሚናገር፤ ከዚህም በኋላ ሁለት የሚል፤ አንዱ ገዥ፤ አንዱ ተገዥ አንዱ የሚታመም፤ አንዱ የማይታመም ነው የሚል ማነው?' },
          { n: '፴፬', t: 'አንዱን ስም ሁለት ሲሉት ቢገኙ ጥቅሙ ምንድር ነው? አምላክ ሰው ካልሆነ ተራበ ተጠማ እንደምን ተባለ? ትስብእትን {{ከእግዚአብሔር}} ቃል የሚለዩ፤ በባሕርይ ስም አንድ የሆነውንም የሚከፍሉ አንዱ {{ክርስቶስ}} ሁለት እንደሆነ የሚናገሩ፤ በነገርም ብቻ አንድ ነው የሚሉ እነዚያ እስኪ ይንገሩን።', r: '፩፡ቆሮ ፲፪፥፫።' },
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

export default function TewodosyosScreen() {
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
import React from "react";
import HaymanoteReaderTemplate from "../components/HaymanoteReaderTemplate";

// Text transcribed from the reader screenshots. [[..]] marks words shown in red in the source.
const TEWODOSIOS_SECTIONS = [
  {
    id: "tewodosios_1",
    bannerTitle: "ሃይማኖተ አበው ዘቅዱስ ቴዎዶስዮስ።",
    chapterLabel: "ምዕራፍ ፵፯። - ክፍል ፩።",
    paragraphs: [
      "፩ ፤ የአንጾኪያ ሊቀ ጳጳሳት ቅዱስ ቴዎዶስዮስ ወደ እስክንድርያው ሊቀ ጳጳሳት ወደ ቅዱስ አባ ሚካኤል ብላ በላከው መልእክቱ በእውነት አንድ አምላክ በሚሆን፤ በምናውቀው በአብ በወልድ በመንፈስ ቅዱስ በቃል በልቡና እናምናለን አለ፤ አንድ ባሕርይ አንድ ጌትነት አንድ ኀይል አንድ አገዛዝ አንድ ሥራ ናቸው።",
      "፪ ፤ የሚሰገድላቸው ሦስቱ ስሞች የማይቀላቀሉ ሦስቱ አካላት በአንድ ፈቃድ በአንድ ጌትነት በአንድ ሥልጣን በአንድ ሥራ ጸንተው የሚኖሩ እንደሆኑ እንታመናለን፤ ከእርሱ አንዱንም አንዱን በተለየ አካሉ ብናውቀው፤ እርሱስ አስገኝ ገዢ የነበረ ያለ የሚኖር ነው፣ እናውቀዋለን፣ አንድ አምላክ ነው።",
      "፫ ፤ ሰዎች ሌላ ህላዌን እንደ አስተማሩ፤ ነገር በማብዛት አእምሮ በማጣት የምናስተምር አይደለም፤ በሥራ፤ በመለኮት በባሕርይ አንድ እንላለን እንጂ፤ አይሁድና ሰባልዮስ እንደ ሚያምኑት እምነት አንድ አካል አንልም፤ እውነተኛውን በመረዳትም ከአይሁድ ክሕደት፤ ሰባልዮስ ከሚያምነው እምነትም (አንድ ገጽ ከማለት) እንራቅ፤ እርሱ ሦስቱም አንድ አካል እንደሆኑ ከእነርሱ አንዱም አንዱ በአካል ልዩ እንዳይደለ በአፉም በልቡም ያምናልና።",
      "፬ ፤ እኛስ ሦስቱ በሦስትነት እንዳምናለን የሦስትነታቸውም በባሕርይ፤ በመለኮት አይደለም፤ በተለዩ እካላት ነው እንጂ፤ ክሕደቱ የጸና፤ ስሙ የከፋ አርዮስ እንደሚታመናቸው አረማውያንም እንደሚያመልኳቸው ብዙ አማልክት አሉ ከማለት ፈጽመን እንራቅ፤ ዳግመኛም ጽኑዓን አካላት በየራሳቸው እንዳሉ እናምናለን፤ የአብ አካል ወላዲ፤ የወልድ አካል ተወላዲ፤ ያመንፈስ ቅዱስ አካል ሠራጺ ነውና።",
      "፭ ፤ የአካላትም ልዩነት ባሕርይን አይከፍልም፤ ሦስቱ በአካል ይለያሉ እንጂ በእርሱም ይታወቃሉ፤ ለአብ ልጅ አለውና፤ እርሱ ግን አልተዋሐደም፤ አልሠረጸም፤ ወልድ ተወለደ፤ መንፈስ ቅዱስም ሠረጸ፤ ዳግመኛም በአውናምዮስ ትምህርት አንድ እንዳንሆን፤ የሚታመም ሥጋ ለመለኮት አካል ሁለተኛ እንደ ሆነ ማመንን ከሃይማኖታችን ፈጽመን እናርቅ፤ እርሱ መለኮትን ትስብእት፤ ትስብእትን መለኮት ይላልና።",
      "፮ ፤ የባሕርይ አምላክነትን ከሌላ ላልተሾመ ለአብ ሰጥተን እንናገራለን፤ አስገኝ ይባላል፤ አስስገኝም እንደ ሆነ ይታወቃል፤ ጥንቱም ብርሃን ነቅዕ እንደ መሆኑ አስገኝ ነው፤ የተወለደ አይደለም፤ ለተወለደ ለወልድም የባሕርይ አምላክነትን ሰጥተን እንናገራለን፤ እንዲሁ ከሌላም አልተሾመም፤ ሁሉን ፈጥሮ የሚገዛ ነው እንጂ፤ ከአብ ለተገኘ ከሌላ ላልተሾመ ለመንፈስ ቅዱስ የባሕርይ አምላክነትን እንናገርለታለን፤ ፍጹማን የሚሆኑ ሦስቱ በአካል ፍጹም ሦስት እንደሆኑ እናምናለን።",
      "፯ ፤ በመንፈስ ቅዱስ ተቃኝተው የሚኖሩ በኒቅያ አገር የተሰበሰቡ እነዚያ ሦስት መቶ አሥራ ስምንት ንጹሐን አባቶች አቅንተው እንደ ወሰኑ በዚህ ሃይማኖት ወሰን ብቻ አምላክ በአናገረው ቃልና ሥርዓትም ጸንተን እንኑር፤ ከዚህ ዘመን አኗኗር በሞት አስክለይ ድረስ በዚህ እውነት በቀናችውም የሃይማኖት ትምህርት በእርሱ ጸንቼ እንድኖር፣ ለእሱም ጠባቂ እንድሆን እጸልያለሁ።",
      "፰ ፤ ይህንንም ሃይማኖት መንፈስ ቅዱስን የካዱትን፤ እውነትን ሕግን የለወጡትን ሊከራከሩ በንጉሥ መዲና በቀ፥ስጥንጥንያ የተሰበሰቡ መቶ ሃምሳ ሊቃውንት አስረድተዋል፤ ሃይማኖትን ያስረዱ እሊህ መቶ አምሳው ብቻ አይደሉም፤ የሰው ግዙ የሆነ የንስጥሮስን ሃይማኖት ያርቁ ዘንድ በኤፌሶን የተሰበሰቡ ሁለት መቶ ቅዱሳን ሊቃውንትም አስረዱ እንጂ።",
      "፱ ፤ ከእነዚህም ጋር ዐላዋቂ፤ ከሐዲ ልዮን የጻፈውን፤ የኬልቄዶን ጉባኤ የወሰነውን ሃይማኖት ሊያጠፋ የወደደ፤ [[እግዚአብሔርን]] በማምለክ ጸንቶ የሚኖር ዘይኑን ንጉሥ የሰበሰባት የቤተ ክርስቲያን ጉባኤ የጻፈችውንም እቀበላለሁ፤ ከአብ የተወለደ ዓለም ሳይፈጠር የነበረ፣ አባት ከሌለው አባት የተገኘ ተቀዳሚ ተከታይ የሌለው ልጅ ከአብ ጋርመረ በቅድምና የነበረ፤ ከእርሱም ጋር አንድ ባሕርይ የሚሆን፤ ከብርሃን የተገኘ ብርሃን፤ የማይለወጥ ሕያው አምላክ፤ የማይታይ ሁሉ በሥልጣኑ የተፈጠረ፤ ሁሉ በእርሱ ጸንቶ የሚኖር የአብ ቃል በኋላ ዘመን በኋላ ቀን በጊዜው ሁሉ ድንግል ከምትሆን ከቅድስት [[ማርያም]] በግብረ መንፈስ ቅዱስ ፍጹም ሰው እንደሆነ የምትናገር፤ የምታውቅ ነፍሰ ያለችው፤ የእኛ ባሕርይ ያለ መለወጥ፤ ያለ መቀላቀል ነሥቶ ሕፃናት በሚገኙበት አካል እንደ ተፀነሰ እምናለሁ።",
      "፲ ፤ የእኛን ባሕርይ ገንዘብ አደረገ፤ ተዋሕዶ የሚገባ እንደ መሆኑ ሳይለወጥ በተዋሕዶ ጸንቶ አለ፤ የእኛን ባሕርይ ነሥቶ ስለ እኛ ሰው በሆነ ጊዜም ከባሕርዩ አልተለወጠም፤ በተዋሕዶ ምሥጢር ከእኛ የነሣውንም ባሕርይ፤ በአካል በባሕርይ ተዋሕዶ ገንዘብ አደረገው።",
      "፲፩ ፤ ዘመን ሳይቀድመው፤ ሳይወሰን [[ከእግዚአብሔር]] አብ የተወለደ እርሱ ነው፤ በማይመረመር ምሥጢር ከድንግል ሁለተኛ ልደትን በሥጋ የተወለደ እርሱ ብቻ ነው፣ ስለዚህም የወለደች ንጽሕት ድንግል በእውነት በድንግልና ጸንታ ኖረች፤ እርስዋም [[እግዚአብሔር]] ቃልን የወለደች እንደሆነች እናምናለን፤ ወላዲተ አምላከ እንደሆነች እንዲህ በጎላ በተረዳ ነገር እናውቃታለን።",
      "፲፪ ፤ በሥጋ ከእርስዋ የተወለደው እርሱ ፍጹም አምላክ ነው፤ ፍጹም ሰው ነው፤ ከሁለት አካላት አንድ አካል እንደሆነ ከሁለት ባሕርያትም አንድ ባሕርይ እንደሆነ እናውቀዋለን፤ ከተዋሕዶ በኋላም እርሱ አንድ ወልድ፤ አንድ ገዥ አንድ [[ክርስቶስ]] ነው።",
      "፲፫ ፤ ሰው ከመሆኑ አስቀድሞ፤ ሰው ከሆነ በኋላም ከአብ ጋር በባሕርይ አንድ የሚሆን የተመሰገነ እርሱ በእውነት ከሦስት አካላት አንዱ አካል ነው፤ እርሱ ለሥላሴ በቀሩጥር አራተኛ አልሆነምና ከአብ ባሕርይ የተገኘ ስለሆነ የማይታምም ነው፤ ዳግመኛም ባሕርያችንን ነሥቶ ሰው ሆነ፤ በሥጋ የሚታመም እንደሆነ እናውቃለን፤ [[የእግዚአብሔር]] ቃልስ በባሕርየ መለኮቱ አይታመምም፤ ከእኛ ባሕርይ በነሣው ሥጋ እንደ እኛ ታመመ እንጂ።",
      "፲፬ ፤ ስለዚህም አንድነትን ሦስትነትን የተናረ ጎርጎርዮስ አስረድቶ መሰከረ፤ እርሱስ ከእኛ በነሣው ሥጋ ታመም እንጂ በመለኮቱ የማይታመም ነው፤ አንዱ እርሱ ብቻ ተአምራትን ያደርጋል እርሱ ብቻ መከራን ይቀበላል አለ፤ ኃጢአት የሌለበት እርሱ የእኛን ሕማም በተዋሕዶ ገንዘብ አደረገ፤ በሚታመም በሚሞት ሥጋ በፈቃዱ ተቀበለው፤ ይኸውም በምትናገር በምታውቅ ነፍስ ሕያው የሚሆን ከእኛ በሕርይ የተገኘ ሥጋ ነው።",
      "፲፭ ፤ ይታመም ዘንድ በተጋባው በሥጋው ነውና የሌለበትን ሕማም በፈቃዱ በእውነት ተቀበለ እንጂ፤ በምትሐት እንዳልታመመ እናገራለሁ፤ እንደ ሕማሙ ሞትንም በመስቀል ላይ ተቀበለ፣ ለአምላክነቱ በሚገባ ድንቅ በሚያሰኝ ትንሣኤውም የጌትነቱን ሥልጣን ገለጠ ሥጋውንም የማይሞት አደረገ፤ ከኃጢአት በራቀ በንጹሕ ማሕፀን በተዋሐደው ጊዜ ለመለኮት ገንዘብ ስለሆነ በሥራው ሁሉ አይለወጥም።",
      "፲፮ ፤ የታዋሐዱ የእነዚህን የመለኮትንና የትስብእትን ባሕርይ ካወቅን አንድ ባሕርይ የሆኑትን ሁለት ባሕርይ በማለት አንለያያቸውም፤ የመለኮትና የትስብእት ተዋሕዶ እንዳይፈርስ የማይለይ የማይከፈል፤ የዚህ የአንዱ ሥራ ሁለት ባሕርይ አይሆንም።",
    ],
  },
];

export default function TewodosiosScreen({ route, userId = "guest" }) {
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
        <Text style={styles.bannerTitle}>ሃይማኖተ አበው ዘቅዱስ ቴዎዶጦስ</Text>
      </View>

      <View style={[styles.toolbar, { backgroundColor: c.bg, borderBottomColor: c.border }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {CHAPTERS.map((ch) => ch.sections.map((s) => (
            <TouchableOpacity
              key={`${ch.n}-${s.n}`}
              onPress={() => jumpTo(`${ch.n}-${s.n}`)}
              style={[styles.chip, { backgroundColor: c.card, borderColor: c.gold }]}
            >
              <Text style={{ fontWeight: '700', color: c.accent }}>ም.{ch.n} · ክፍል {s.n}</Text>
            </TouchableOpacity>
          )))}
        </ScrollView>
        {sizeButton(-1, 13)}
        {sizeButton(1, 20)}
      </View>

      {CHAPTERS.map((ch) => (
        <React.Fragment key={ch.n}>
          <View
            style={styles.wrap}
            onLayout={(e) => {
              // chapter heading also jumps to the first section of the chapter
              sectionY.current[`${ch.n}-${ch.sections[0].n}`] = e.nativeEvent.layout.y;
            }}
          >
            {pill(`ምዕራፍ ${ch.n}።`, c.accentSoft, c.accent)}
          </View>
          {ch.sections.map((s, idx) => (
            <View
              key={`${ch.n}-${s.n}`}
              style={styles.wrap}
              onLayout={(e) => {
                if (idx > 0) sectionY.current[`${ch.n}-${s.n}`] = e.nativeEvent.layout.y;
              }}
            >
              {pill(`ክፍል ${s.n}።`, c.goldSoft, c.highlight)}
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
    <HaymanoteReaderTemplate
      screenKey="tewodosios"
      title="ሃይማኖተ አበው ዘቅዱስ ቴዎዶስዮስ።"
      sections={TEWODOSIOS_SECTIONS}
      userId={route?.params?.userId || userId}
    />
  );
}
