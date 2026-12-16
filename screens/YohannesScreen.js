import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

// {{ ... }} = highlighted words, r = scripture references
const CHAPTERS = [
  {
    n: '፶፪',
    sections: [
      {
        n: '፩',
        verses: [
          { n: '፩', t: 'በኢየሩሳሌም ኤጲስ ቆጶስነት የተሾሙ ቅዱስ ዮሐንስ በሃይማኖት ትምህርት መጽሐፉ እንዲህ አለ።' },
          { n: '፪', t: 'አንድ አምላክ ብለን የምንሰግድላቸው ሥሉስ ቅዱስ በባሕርይ በመለኮት አንድ እንደሆኑ እናምናለን፤ እሊህም አብ ወልድ መንፈስ ቅዱስ ናቸው።' },
          { n: '፫', t: 'እሊህም ሦስቱ አካላት በገጽ ፍጹማን እንደ ሆኑ በሥልጣን በባሕርይ ከዘመን አስቀድሞ በመኖር በጌትነት በመፍጠር ሳይለወጡ በመኖር አንድ እንደሆኑ እናምናለን፤ ይህን እንዲህ ብሎ የማያምነውን እኛ እናወግዘዋለን።' },
          { n: '፬', t: 'ጌታችን እምላካችን መድኃኒታችን {{ኢየሱስ ክርስቶስ}} ነፍስና ሥጋ ተዋሕዶ ሰው ስለ መሆኑም በቅድምና የነበረ {{እግዚአብሔር}} ቃል ጌትነት ገንዘቡ የሆነ {{የእግዚአብሔር}} ልጅ ሰውን ለማዳን ከእመቤታችን ከቅድስት {{ድንግል ማርያም}} እንደ ተወለደ እንናገራለን፤ ጳውሎስ እንደ ተናገረ ከድንግል ተወለደ።', r: 'ገላ ፬፥፬። ዮሐ ፩፥፩-፲፭። ሮሜ ፩፥፫-፭።' },
          { n: '፭', t: 'ከእርሷም ሥጋን ነፍስን ሰተዋሐደ ጊዜ እኛን መሰለ፤ በሐሰት ያይደል በእውነት ስለእኛ መከራን ወዶ ተቀበለ፤ መንገድ በመሔድም እንደኛ ደከመ በሐሰትም አይደለም።', r: 'ዮሐ ፬፥፮።' },
          { n: '፮', t: 'በግርፋትም ጊዜ ስለእኛም ከጲላጦስ መከራ በተቀበለ ጊዜ እንደ እኛ መከራው ግርፋቱ ይሰማው ነበር፤ ፊቱን በጸፉት ጊዜ እጁን እግሩን በችንካር በቸነከሩት ጊዜ የተቀበለው መከራ ይሰማው ነበር።' },
          { n: '፯', t: 'እርሱ ደዌያችንን ወሰደ ሕማማችንንም ተሸከመ፤ እርሱ ስለ እኛ አዘነ ተከዘ ስለ እኛም በጥፊ በመመታት በዕሥራት በችንካር በጦር የእኛን ኃጢአት ለማስተሥረይ የቈሰለ ሆኖ አየነው፤ በደላችንን ለማስተሥረይ ይኽን ወዶ ተቀበለ ብሎ ኢሳይያስ እንደ ተናገረ ዳግመኛም በችንካር በጦር የቈሰለው ሰው የእኛን መከራ ተቀበለ ብሏል።', r: 'ኢሳ ፶፫፥፩-፯። ፶፥፭-፰።' },
          { n: '፰', t: 'ዳግመኛ አስታራቂያችን እንደሆነ የእኛንም መከራ መቀባል እንዲችል ከኃጢአት በቀር በሥራ ሁሉ እንደ እኛ እንደ ተፈተነ ስለ እርሱ ሲናገር ጳውሎስን እንስማው።', r: 'ዕብ ፬፥፲፬-፲፮።' },
          { n: '፱', t: 'ስለእኛ በታመመው ሕማም የእኛን ነፍስ የምትመስል ነባቢት ነፍስን እርሱ እንደ ተዋሐደ እናምናለን፤ ዳግመኛም የነፍሳችንን ሕማም በእውነት ወዶ እንደ ተቀበለ እናምናለን፤ ይኸውም ሁከት ትካዝ የልብ ኀዘን ነው፤ ወንጌላዊ ዮሐንስም የእርሱን ነገር ነገረን እርሱ ነፍሴ ከሥጋዬ እስከ መለየት ደርሳ አዘነች እንዳለም አስረዳ፤ ዳግመኛም እንደ አዘነ እንደ ተከዘ በማርቆስ ወንጌል ተጽፎአል።', r: 'ማር ፲፬፥፴፬-፴፮። ዮሐ ፲፪፥፳፯።' },
          { n: '፲', t: 'በሐሰት ያይደለ በእውነት የሥጋ ሕማምን እንደታመመ በዚህ እናምናለን፤ በገረፉት ጊዜ አልተሰማውም፣ በሰቀሉትም ጊዜ አልደከመም፤ በችንካርም በቸነከሩት ጊዜ ሕማም አላገኘውም ብለው ስለእርሱ የሚናገሩትን ግን መናፍቃን እንደ መሆናቸው እኛ እናወግዛቸዋለን።' },
          { n: '፲፩', t: 'እኛስ ኃጢአታችንን ለማስተስረይ በሥጋ እንደታመመ እንደ ሞተ ከነፍሱም በተለየ ጊዜ ሥጋውን እንደ ገነዙ ከሙታንም ተለይቶ በእውነት እንደ ተነሣ፤ ከተነሣም በኋላ በእውነት እንደ በላ ወደ ሰማይም እንደ ዐረገ እናምናለን።', r: 'ሉቃ ፳፬፥፳፰-፶፫።' },
          { n: '፲፪', t: 'ኋላም እርሱ በሚመጣው ዓለም በሕያዋን በሙታን ይፈርድ ዘንድ ይመጣል፤ የሰው ወገኖች ሁሉ በሞቱበት በተቀበሩበት ሥጋ ከሞት ያስነሣቸዋል ከትንሣኤም በኋላ ያለመለወጥ ሁልጊዜ ይኖራል፤ እርሱ በዚህ በሞተበት፤ ዘተገነዘበት ሥጋ ከሙታን አስቀድሞ እንደ ተነሣ።', r: '፩፡ተሰሎ ፬፥፲፫-፲፰። ራእ፡ዮሐ ፳፥፲፩-፲፭። ማቴ ፳፭፥፴፩-፵፮።' },
          { n: '፲፫', t: 'ዳግመኛ የሰውን ባሕርይ በፈጠረ ጊዜ ከማትታይ ነፍስና መከራን ከሚቀበል ሥጋ አዋሕዶ እንደ ፈጠራቸው እናምናለን፤ ኃጢአት የሌለባቸው መለወጥ የማያገኛቸው አድርጎ ፈጠራቸው፤ {{የእግዚአብሔርን}} ትእዛዝ ሳያፈርስ አዳም ቀድሞ በገነት እንደ ነበረ።', r: 'ዘፍ ፩፥፳፮።' },
          { n: '፲፬', t: 'የምእመን ወገን ሰሎሞን {{እግዚአብሔር}} ሰውን ዐዋቂ አድርጎ ባሕርዩንም ሁሉን የሚችል አድርጎ ፈጠረው ብሎ እንደ ተናገረ።', r: 'ጥበ፡ሰሎ ፪፥፳፫።' },
          { n: '፲፭', t: '{{ከእግዚአብሔር}} የሚገኙ ጸጋና ረድኤት መንገዱን እየመሩት በድካም ትሩፋትን ይሠራ ዘንድ እንዲቻለው በራሱ ብቻ ሥልጣን እንዳለው ተናገረ።' },
          { n: '፲፮', t: 'ኃጢአት የማይስማማው አይደለም፤ ነገር ግን በግዴታ አይደለም ትሩፋትን ቸል በምትል ሕሊና ነው እንጂ።' },
          { n: '፲፯', t: 'ማንም ማን ኃጢአት የሌለበት ባይሆን ኃጢአትን ለመሥራት ባሕርይ የሚለወጥ አይደለም፤ አስቀድመን እንደ ተናገርን ኃጢአት የሕሊና እንጂ የባሕርይ ናት ልትባል አይገባም።' },
          { n: '፲፰', t: 'ሰውም ያለ ኃጢአት ሊኖር አይችልም፤ ይልቁንም ከሐልዮ ኃጢአት የሚነጻ የለም የሰው ሕሊና ከተወለደበት ቀን ጀምሮ እስከ ሚሞትበት ቀን ድረስ ሲወጣ ሲወርድ ይኖራልና።', r: 'ሮሜ ፰፥፮-፱። ያዕ ፩፥፲፫-፲፯።' },
          { n: '፲፱', t: 'ለጌታችን {{ኢየሱስ ክርስቶስ}} ግን ለርሱ ብቻ ኃጢአት የሌለበት እንደሆነ በነገሩ ሐሰት እንዳልተገኘበት {{እግዚአብሔር}} ያጻፋቸው መጻሕፍት መሰከሩለት።', r: 'ኢሳ ፶፫፥፱። ዮሐ ፰፥፵፮። ፪፡ቆሮ ፭፥፳፩። ፩፡ጴጥ ፪፥፳፪።' },
          { n: '፳', t: 'ሰው ግን ተጠንቅቆ ተግቶ ደክሞ በ{{እግዚአብሔር}} አጋዥነት ትሩፋትን ይሠራ ዘንድ ይገባዋል፤ በዚህ እኛ በተናገርነው ሃይማኖት ከእኛ ጋር የማይተባበር ከተናገርነውም ሌላ ሃይማኖት የሚናገር ግን እኛ አንድነት የተለየ ነው።', r: 'ማር ፱፥፵። ፩፡ዮሐ ፩፥፯። ፪፡ዮሐ ፩፥፲-፲፪። ገላ ፩፥፱።' },
          { n: '፳፩', t: 'እኔ እንደማስበው አንድ አካል አንድ ባሕርይ ነው ብለው የሚያምኑ የቀደሙ ኤጲስ ቆጶሳት ተግተው ሃይማኖትን ለማቅናት እንደ ወጡ ትምህርታቸው ይናገራል።' },
          { n: '፳፪', t: 'ጽኑ ድቀትን ኀፍረትን ውርደትን አብዝቶ የሚያመጣ የመናፍቃንን ከንቱ ነገራቸውን እናውቃለን፤ ሁሉንም በወንጌል ትእዛዝ በአንድ ጊዜ አውግዘው ለዩአቸው።', r: 'ማቴ ፲፰፥፲፯-፳። ፩፡ቆሮ ፭፥፬-፮።' },
          { n: '፳፫', t: 'ሰው የሆነ {{እግዚአብሔር}} ቃል ሁለት ባሕርይ ይባል ዘንድ ክሕደት ነው፤ ደፍረው በዚህ ክሕደት ያመኑትንም አውግዘው ለዩአቸው፤ ከአባቱ ጋር አንድ የሚሆን {{እግዚአብሔር}} ቃል እኛን ለማዳን በኋላ ዘመን ያለመለወጥ በሥጋ ከሰው ጋር አንድ የሚሆን ሰው ሆኖዋልና ሰውም ቢሆን በባሕርዩ ጸንቶ ይኖራል፤ ይኽን የማያምኑ ግን የዐላውያን ልጆች እንደ መሆናቸው ከክርስቲያን ተስፋ የተለዩ ናቸው።' },
          { n: '፳፬', t: 'በቀናች ሃይማኖት መሠረት ላይ ልቦናቸውን ያጸኑ የአባቶቻችን ትምህርት የማትለወጥ ስለመሆኗ አስቀድመን የተናገርናቸው ዐላውያንም ስሰተግዳሮታቸው ስለጕስቍልናቸው የኦሪት መጽሐፍ በእውነት ትመሰክራለች ይህችውም {{እግዚአብሔር}} ተናግሮ ያጻፋት የከበረች ሕግ ናት፤ አስቀድመን የተናገርናቸው ዐላውያንም መቀጣታቸውን ያገኘንባቸው የቅዱሳን አባቶቻችን መጽሐፍም ትመሰክራለች።', r: 'ዘጸአ ፳፥፩-፮። ሮሜ ፯፥፲፪።' },
          { n: '፳፭', t: 'እኛስ የከበሩ ጌቶቻችን ሐዋርያት የተመሰገኑ አባቶቻችን መምህራን ያስተማሩን የተመሰገነች ጽነት የሌለባት የቀናች ሃይማኖትን በሚገባ አጽንተን እንያዝ።', r: '፩፡ቆሮ ፲፪፥፳፰። ፩፡ዮሐ ፭፥፩-፲። ፪፡ጴጥ ፩፥፲፮-፲፰።' },
          { n: '፳፮', t: 'ሃይማኖትን የለወጡ በክሕደት የተያዙ ጌታንም የካዱ እሊህ ሃይማናትን ቢቀበሉ ነቢይ እንደ ተናገረ ኃጢአታቸውን በማመን ዳግመኛ ወደ ጌታ ቢመለሱ፤ የንስሐ እንባንም ቢያፈሱ ፈጽሞ ይድናሉ።', r: 'ኢዩ ፪፥፲፪-፲፬። መዝ ፶፩ (፶)፥፩-፲፫።' },
          { n: '፳፯', t: 'ሰውን የሚወድ {{እግዚአብሔር}} በጊዜው ሁሉ ይታገሣልና በኃጢአት በክሕደት ከርሱ የተለዩትንም እደ ምሕረቱን ዘርግቶ ወደንስሐ ይጠራቸዋልና፤ ወደእርሱ በጠራቸው ጊዜ {{ከእግዚአብሔር}} የተለያችሁ ልጆች ተመለሱ፤ እኔም መከራችሁን አርቅላችኋለሁ ብሎ በነቢዩ ኤርምያስ ቃል እንደ ተናገረ።', r: 'ኤር ፫፥፲፬ እና ፳፪።' },
          { n: '፳፰', t: 'ዳግመኛም ሕግን የምትለውጥ የተሠወረች ምክርን የምትታመኑ ተመለሱ፤ አዲስ ተክልን ትከሉ በሾህ ላይ አትዝሩ በጣዖት አታምልኩ፤ ትሩፋት ሥሩ በቂም ሆናችሁ አትጸልዩ እንዳይፈረድባችሁ፤ ፍርዴ ይደረጋል ሳያጠፋም አይቀርም ብሎ እንደ ተናገረ በገለዐድ የምግባር ብልህ፤ በዚያም ቦታ የሃይማኖት ዓዋቂ የለምን፤ ለወገኔ ልጅስ ድኅነት ለምን አይደረግላትም? ብሎ እንደ ተናገረ፤ ዳግመኛ ነቢዩ በሆሤዕ አድሮ እሥራኤል ወደፈጣሪህ ወደ {{እግዚአብሔር}} ተመለስ እንዳለ።', r: 'ኤር ፰፥፳፪። ሆሴ ፲፬፥፪።' },
          { n: '፳፱', t: 'ጴጥሮስም ለበደሉት ጌታን ለሰቀሉት ንስሐ ያስተምራል፤ ኃጢአታችሁ ይሰረይላችሁ ዘንድ ከጌታም በጎ ክብር ትሰጣችሁ ዘንድ አላበጀንም ብላችሁ ወደ {{እግዚአብሔር}} ተመለሱ አላቸው።', r: 'ግብ፡ሐዋ ፪፥፴፰። ፫፥፲፱።' },
          { n: '፴', t: '{{ክርስቶስ}}ን መስሎ ሰውን {{ከእግዚአብሔር}} የሚያስታርቅ ሐዋርያ ጳውሎስም ተመልሳችሁ {{እግዚአብሔርን}} ደስ ታሰኙት ዘንድ በ{{ክርስቶስ}} አምኜ እኔ እማልዳችኋለሁ እያለ ይማልዳል፤ በእርሱ ኃጥእ መባል እኛ {{ለእግዚአብሔር}} ማደሪያ ለመሆን ጻድቃን እንባል ዘንድ፤ ኃጢአት የሌለበት እርሱ ራሱን ኃጥእ አሰኝቷልና፤ እርሱም በሥራ ይመስለናል።', r: '፪፡ቆሮ ፭፥፲፱-፳፩።' },
          { n: '፴፩', t: 'በከንቱ {{የእግዚአብሔርን}} ጸጋ እንዳትቀበሉ እንነግራችኋለን ንስሐን ለሚሻ፤ በማልቀስም {{እግዚአብሔርን}} አላበጀሁም ለሚለው ይህ ዘመን የተዘጋጀ ነውና።', r: 'መዝ ፶፩ (፶)፥፩-፬። ሮሜ ፫፥፪-፱። ፪፡ቆሮ ፮፥፩።' },
          { n: '፴፪', t: 'ከዐላውያን ነፍሱ በድላ ስለኖረች በመቃብር {{እግዚአብሔርን}} አላበጀሁም የሚለው ማነው? በመቃብርም አላበጀሁም ብሎ የሚያድን የለም፤ በኃጢአቱ ሳለ በሚሞት ሰው ሁሉ {{የእግዚአብሔር}} ቁርጥ ፍርድ እነሆ ተፈርዶበታል እንጂ።', r: 'መዝ ፮፥፭። ሉቃ ፲፮፥፲፱-፴፩።' },
          { n: '፴፫', t: 'ሰዎች ሁሉ በልቡናቸው ትላቸው የማያንቀላፋውን፤ እሳታቸው የማይጠፋውን እነዚያን ያስተውሉ፤ ሥጋዊ ደማዊ ሰው ሁሉ ንስሐ ይገቡ ዘንድ በደሙ ብቻ ወደ አዳናቸው ወደ {{እግዚአብሔር ኢየሱስ ክርስቶስ}} ይመለሱ ዘንድ የማይወዱ እነዚያን እንዲያይ ይሁን፤ ይኸውም ባሕርይ አምላክ፤ የዘለዓለም ሕይወት ነው፤ ዮሐንስ እንደ ተናገረው።', r: 'መዝ ፶፫ (፶፪)፥፩-፭። ማር ፱፥፵፬። ፩፡ጴጥ ፩፥፲፯-፳። ፩፡ዮሐ ፭፥፳።' },
          { n: '፴፬', t: 'እኛም አስቀድመን እንደ ተናገርን {{ኢየሱስ ክርስቶስ}} ከጥንት ጀምሮ እስከ ዘለዓለም አንድ የባሕርይ ገዥ እንደሆነ እንደ አብ እንደ መንፈስ ቅዱስ በባሕርየ መለኮቱ ሳለ በእውነት ሰው እንደሆነ {{እግዚአብሔር}} በአጻፋቸው በቅዱሳት መጻሕፍት ሁላችን ሕጋችንን አስቀድሞ ልናስረዳ ይገባናል።', r: 'ፊልጵ ፪፥፲፭።' },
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

export default function YohannesScreen() {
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
        <Text style={styles.bannerTitle}>ሃይማኖተ አበው ዘቅዱስ ዮሐንስ</Text>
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