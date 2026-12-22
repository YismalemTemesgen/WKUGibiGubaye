import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

// {{ ... }} = highlighted words, r = scripture references
const CHAPTERS = [
  {
    n: '፻፮',
    sections: [
      {
        n: '፩',
        verses: [
          { n: '፩', t: 'የአንጾኪያ ሊቀ ጳጳሳት የከበረ አባታችን አትናቴዎስ ወደ እስክንድርያ ሊቀ ጳጳሳት ወደ ፊሎንጎስ ጽፎ ከላከው መልእክት፤ በአብ በወልድ በመንፈስ ቅዱስ አምናለሁ፤ እታመናለሁ፤ ሥላሴ በአንድነት የጸኑ ናቸው፤ በመለኮት አንድ ናቸው፤ በክብር ፍጥረትን ሁሉ በመፍጠር አንድ ናቸው።' },
          { n: '፪', t: 'ያልተፈጠሩ ናችው፤ ከጥንት ሁሉ አስቀድሞ የነበሩ ናቸው፤ ፍጥረታትን ሁሉ የፈጠሩ ናቸው፤ ወስነውም የሚያኖሩዋቸው ናቸው፤ ለፍጥረቱም ሁሉ በጐ በጐ ነገርን የሚሰጡ ናቸው።' },
          { n: '፫', t: 'በአካላት ሦስት ናቸው በመለኮት አንድ ናቸው፤ ከምንታዌ ከርባኤ ልዩ ናቸው፤ አንድነት በሦስትነት ሦስትነት በአንድነት አለ፤ መለየት በአንድነት አንድነት በመለየት አለ፤ ስለዚህም አንድ {{እግዚአብሔር}} አንድ መለኮት አንድ ባሕርይ አንድ መንግሥት እንላለን፤ ቅዱሳን አካላት ሦስቱ ናቸው፤ የሦስቱ አካላት ገንዘብ የሚሆኑ ፍጹማን ገጻትም ሦስት ናቸው፤ እነዚህም አብ ወልድ መንፈስ ቅዱስ ናቸው።' },
          { n: '፬', t: 'ሦስቱን አካላት ከአካልነታቸው አውጥቶ በአንድ አካል እንደሚወስን፤ ሦስትነትን እንደ ካደ እንደ ሰባልዮስ ሦስቱን አካላት አንድ ገጽ አንልም፤ ያ ከሐዲ ሦስቱን አካላት አብ ያለበት ጊዜ ወልድም ያለበት ጊዜ መንፈስ ቅዱስም ያለበት ጊዜ አለ፤ ለአብ ለወልድ ለመንፈስ ቅዱስ የሚገባቸውን ሰጥቶ አይናገርም።' },
          { n: '፭', t: 'እኛ ግን በዘመኑ ሁሉ አብ አብ ነው እንላለን፤ እሱ አብ በእውነት በቅድምና የነበረ ነውና፤ ወልድም በዘመኑ ሁሉ ወልድ ነው እንላለን፤ እሱ ወልድ በእውነት በቅድምና የነበረ ነውና፤ እንዲሁም መንፈስ ቅዱስ በዘመኑ ሁሉ መንፈስ ቅዱስ ነው እንላለን፤ እሱ መንፈስ ቅዱስ በእውነት በቅድምና የነበረ ነውና፤ እነዚህ ሦስት አካላት አንድ መለኮት ልዩ ሦስት የሚሆኑ የአብ የወልድ የመንፈስ ቅዱስ ገንዘቦች ናቸው።' },
          { n: '፮', t: 'ደግሞ ከረከሰችው ከአርዮስ ክሕደትም እንራቅ፤ ሥሉስ ቅዱስን ወደ ሁለት ባሕርያት የከፈላቸው (ፍጡርና ፈጣሪ) ያደረጋቸው በባሕርየ መለኮቱ መከፈል በሌለበት በአንድ {{እግዚአብሔር}} መከፈልንና የተለያዩ የመለኮት መዓርጋትን ያመጣ ያ አርዮስ ነው፤ እኛ ግን {{እግዚአብሔርን}} ወደምናገለግልበት ወደ ሃይማኖታችን ተመልሰን እነዚህን የተጠሉ ነገሮችን ከእኛ እናርቃለን፤ ይኸውም የአይሁዳዊ እምነት (አንድ ገጽ ማለትን) ጣዖታውያንና መናፍቃን እየከፋፈሉ የሚያምኑት እምነት ነው፤ {{እግዚአብሔር}} አንድ ነው ባሕርይ አንድ ነው መንግሥትም አንድ ነው ሥልጣንም አንድ ነው መሻትም አንድ ነው ፈቃድም አንድ ነው እንላለን።' },
          { n: '፯', t: 'በሁሉ ዘንድ የሚመሰገኑ በቅድስት ሥላሴ የምናምነው እምነት እንዲህ ነው፤ እነዚህም አብ ወልድ መንፈስ ቅዱስ ናቸው፤ በገጽ ልዩ በባሕርየ መለኮት የማይለዩ ከሚሆኑ ከእነዚህ ከሦስቱ አካላት በቀር በሌላ አምላክ አናምንም፤ በቅድስት ሥላሴ ስለማመን በተናገረበት ድርሳኑ ደገኛው መምህር ባስልዮስ እንደ ተናገረ፤ እነዚህም ያልተፈጠረ ባሕርይ ፍጥረትንም ሁሉ ለመፍጠር ለማሳለፍ የሚቻለው ሥልጣን (አብ ወልድ መንፈስ ቅዱስ) ናቸው።' },
          { n: '፰', t: 'አንድ {{እግዚአብሔር}} አንድ መለኮት አንድ ባሕርይ ብለን ይህን በአካል ሦስት ማለትን የሚያፈርስብን አይደለም፤ በአካላት ሦስት ማለትን መለኮትን ሦስት መለኮት ወደ መባል የሚከፍለው አይደለም፤ ከሦስት አካላት አንዱም አንዱ በየአካላቸው ጸንተው ይኖራሉና፤ መለኮትም በአንድነቱ ጸንቶ ይኖራልና፤ ሦስት መለኮት ለመሆን አይከፈልምና፤ ቅድስት ሥላሴ መለየት በሌለበት አንድነት አንድ ናቸውና፤ ስለ ፈጣሪያችን አንድነት ከቅዱሳን አባቶቻችን እንደ ተማርነው በማሳጠር ይህን ተናገርን።' },
          { n: '፱', t: 'ዳግመኛም ጌታችን {{ኢየሱስ ክርስቶስ}} ሰው የመሆኑን ነገር ልንናገር ይገባናል፤ ከአብ ባሕርይ የተገኘ ከዘመን ሁሉ አስቀድሞ ያለ፤ ተድኅሮ ያለ ተፈልጦ ከእሱ ጋር ያለ ከሦስቱ አካላት አንዱ አካል {{እግዚአብሔር}} ቃል ዓለም ሳይፈጠር በቅድምና ከአብ አካል ዘእምአካል ባሕርይ ዘእምባሕርይ ተወለደ፤ በቅድምና ፍጥረትን ሁሉ በመፍጠር ከአብ ከመንፈስ ቅዱስ ጋር አንድ ነው፤ ፈጽሞ ለሞት ለጥፋት ተሰጥቶ ተስፋውንም አጥቶ የነበረ የሰውን ባሕርይ ሊያድን በወደደ ጊዜ ወደ ጥንተ ተፈጥሮው ይመልሰው ዘንድ ራሱን ዝቅ አድርጎ ከጌትነቱ ዙፋን ሳይለይ በኋላ ዘመን ከሰማየ ሰማያት ወደ እኛ ወረደ።' },
          { n: '፲', t: 'ዳግመኛ በጌትነቱ እንዲመጣ እንደ ተናገረ፤ ለመለኮቱ እንደሚገባ ያከብሩት ዘንድ ሊቃነ መላእክትን፣ ሠራዊተ መላእክትን አስከትሎ ከእርሱ ጋር አላመጣም፤ ጠል ሳይሰማ በፀምር እንደ ወረደ ሁልጊዜ ንጽሕት ድንግል በምትሆን በእውነት አምላክን በወለደች በ{{ማርያም}} ማኅፀን ማንም ሳያውቅ አደረ እንጂ፤ ያለ ዘርዐ ብእሲ በግብረ መንፈስ ቅዱስ ከእሷ ነፍስን ሥጋን ነሥቶ ሰው ሆነ፤ በባሕርይ በሕማም የሚመስለንን ነባቢት ለባዊት ነፍስ ያለችው ሥጋን ተዋሐደ።', r: 'ዘዳግ ፴፪፥፪። መሳ ፮፥፴፯። ማቴ ፳፭፥፴፩።' },
          { n: '፲፩', t: 'ጥበብ ለራሷ ቤት ሠራች ተብሎ እንደ ተጻፈ ያለ መለየት ከዚህ ሥጋ ጋር የአካል የባሕርይ ተዋሕዶን ተዋሐደ፤ ከመዋሐዱ ሰው ከመሆኑም በፊት ሥጋ አልነበረውም፤ ለማይመረመር የአምላክነት ሥራ ለሚሆን ለዚህ ረቂቅ ምሥጢር ትበቃለህ የተባለ የመላእክትና የሰማያውያን ሠራዊት አለቃ ገብርኤል በአበሠራት ጊዜ ተዋሐደው እንጂ፤ ጸጋ ክብርን የተመላሽ ደስ ያለሽ ድንግል {{እግዚአብሔር}} ከሥጋሽ ሥጋ ከነፍስሽ ነፍስ ነሥቶ ሰው ይሆናልና ደስ ይበልሽ ብሎ አበሠራትም።', r: 'ምሳ ፱፥፪፤ ሉቃ ፩፥፴፪።' },
          { n: '፲፪', t: 'ከተፀነሰም በኋላ ያንጊዜ የጽንስን ሥርዓት ፈጸመ፤ ይኸውም ዘጠኝ ወር ከአምስት ቀን በማሕፀን መኖር ነው፤ ነፍስን ሥጋን ነሥቶ ፍጹም ሰው ሆነ፤ በማይመረመር ከሰው ልቡና በራቀ በማይመረመር ድንቅ ምሥጢር ማኅተመ ድንግልናዋን ሳይለውጥ ከእሷተወለደ።' },
          { n: '፲፫', t: 'እርሱም ሰው የሆነ አምላክ ነው፤ ስለዚህም መለኮት ሥጋን ወደ መሆን ሥጋም መለኮትን ወደ መሆን አይለወጥም፤ እርሱ ከመለወጥ ከመለዋወጥ ሁሉ የራቀ ነው፤ ከተዋሕዶ በኋላ ግን ፈጽሞ መለየት የለበትም፤ ሰው የሆነ ቃል አንድ አካል አንድ ባሕርይ መሆኑ እውነተኛ ተዋሕዶው የጸና ነው፤ {{እግዚአብሔር}} ያደረባቸው አበው እንደ አስተማሩን።' },
          { n: '፲፬', t: 'ከተዋሕዶ በኋላ ለጌታችን ለ{{ኢየሱስ ክርስቶስ}} ሁለት አካል ሁለት ባሕርይ አለው ካልን አራተኛ አካልን መጨመራችን ነው፤ እንዲህ ያለውን መጥፎ ነገር እንደሚናገሩ እንደነዚያ መናፍቃንም እንሆናለን፤ እነዚያ ሰነፎች እንዲህ ብለው በመናገራቸው ራሳቸውን ዐዋቂ ያደርጋሉ፤ እነርሱስ ከእኛ ሐዋርያት ከሰበሰቡአት ከቅድስት ቤተ ክርስቲያንም ትምህርት የተለዩ ናቸው።' },
          { n: '፲፭', t: 'አንድ {{ክርስቶስ}}ን ሁለት አካል ሁለት ባሕርይ እንደምን ይሉታል? ቅድስት ሥላሴን እንዴት አራት አካላት ያደርጋሉ? እንዲህ ያለ የተነቀፈ ነገር ሊነገር አይገባም፤ ቅዱስ ቄርሎስ አካል የሌለው ምሳሌና መልክ የለም ሰው መሆኑን ያስረዳ ዘንድ በአምላካዊ ምሥጢር ከሦስቱ አካላት አንዱ አካል ተዋሕደ እንጂ አለ።' },
          { n: '፲፮', t: 'ቅዱስ ቴዎዶጦስ ከሐዲው ንስጥሮስን ሲቃወም {{ክርስቶስ}}ን ወደ ሁለት ወገን የከፈለው አንዱን ሁለት አንዱን ተገዥ አንዱን ገዥ አንዱን የሚታመም አንዱን የማይታመም ብሎ አንዱን ሁለት ያደረገው ንስጥሮስ ወዴት አለ? አንዱን ሥራ ሁለት ካደረጉት ከዚህ ምን ተዋሕዶ ይገኛል? ብሎ እንደ ተናገረ።' },
          { n: '፲፯', t: 'እንደዚሁ አትናቴዎስም ለወልድ ዋሕድ ለአንዱ የሚሰገድለት ለአንዱ የማይሰገድለት ሁለት ባሕርያት አሉት አትበሉ፤ እኛ ግን ሥጋን የተዋሐደ {{እግዚአብሔር}} ቃል አንድ አካል አንድ ባሕርይ አንድ ገጽ ነው እንላለን ሥጋውን ሳንለይ አንዲት ስግደትን እንሰግድለታለን የፈጣሪያችን እውነተኛ ተዋሕዶው እንዲህ ነው፤ ያለ መለየት ያለ መለወጥ በእውነት አንድ የሆነ ይህ በእኛ ዘንድ የተረዳ ነው።' },
          { n: '፲፰', t: 'እኛ ግን ከተዋሕዶ በኋላ ዳግመኛ የአካል የባሕርይ መከፈልን ሁሉ ከእኛ ልናርቅ ይገባናል፤ ቅዱስ ቄርሎስ ከሥራ በማናቸውም ሥራ ተቀዳሚ ተከታይ ለሌለው ለወልድ ሁለት ባሕርይ ሁለት አካል ሁለት ገጽ አለው ሊባል አይገባም እንዳለ፤ ከሁለት ባሕርያት አንድ ባሕርይ እንደሆኑ እናውቃለን እንጂ፤ እነዚህም በተዋሕዶ አንድ ባሕርይ የሆኑ ትስብእትና መለኮት ናቸው።' },
          { n: '፲፱', t: 'በኬልቄዶን የተስበሰቡ ኃጥኣን ከሐድያን ግን የቅዱስ ወንጌል ሥርዓትን አፈረሱ፤ የማይከፈለውን ጌታችንን {{ኢየሱስ ክርስቶስ}}ን እየራሳቸው ወደ ሆኑ ወደ ሁለት ባሕርያት ከፈሉት፤ ደፍረውም ይህችስ የቀናች ሃይማኖት መሠረትናት አሉ፤ ለእኛ ግን ይህንን ድንቁርና ከአይሁድ የተገኘውን ክሕደትም ከእኛ ልናርቀው ከልቡናችንም ፈጽሞ ልንደመስሰው ይገባናል።' },
          { n: '፳', t: 'መለኮት የአምላክነትን ሥራ ይሠራል፤ ሥጋም የሰውነትን ሥራ ይሠራል አንልም፤ እንደ መጥፎ አሳባቸውም ከተዋሕዶ በኋላ ይህን በመናገራቸው ሁለት አካል ሁለት ባሕርይ ማለትን ያመጣሉ፤ እነዚህ ሁሉ የተጠሉ የተነቀፉ ናቸው፤ ከእኛ ሃይማኖታቸው ከቀና በእውነት በቅንነት ቤተ ክርስቲያንን ከጠበቁ ከአባቶቻችን ትምህርትም የተለዩ ናቸው፤ ወደ እነዚያ ዐላውያን ክሕደትም አንግባ።' },
          { n: '፳፩', t: 'እኛስ ከሁለት ባሕርያት ከሁለት አካላት አንድ ሰው የሆነ ቃል አንድ ባሕርይ አንድ {{ክርስቶስ}} አንድ ጌታ አንድ ወልድ አንድ አካል አንድ ገጽ ቢሆን እርሱ {{እግዚአብሔር}} አምላካችን ዐማኑኤል እንደ ተባለ እናምናለን፤ እነዚህም መለኮትና ትስብእት ናቸው፤ ሁለቱም አንድ ባሕርይ አንድ ግብር ሆኑ፤ አሁንም ሰው የሆነ አምላክ እንደሆነ እናምናለን፤ በባሕርየ መለኮቱ አብን ይመስለዋል፤ ባባሕርየ ትስብእቱም እኛን ይመስለናል።' },
          { n: '፳፪', t: 'ለመለኮቱ እንደሚገባ የባሕርይ አምላክነት ገንዘቡ የሚሆን አካል አለው፤ እርሱ አምላክ ነውና ከሥጋው ሳይለይ በሥልጣነ መለኮቱ ተአምራትን አደረገ፤ ድንቅ ድንቅ ሥራንም ሠራ፤ የድካም ሥራዎችንም ለእሱ ገንዘብ አደረገ፤ እነዚህም ረኀብ ጽምእ ድካም እነዚህንም የመሰለ ሁሉ ነው፤ በፈቃዱም የምታድን የሥጋ ሕማምን ታመመ፤ ስለ እኛም በመስቀል ላይ ሞተ።' },
          { n: '፳፫', t: 'ዳግመኛም ለመለኮቱ የሚቻል እንደ መሆኑ ከሦስት ቀን በኋላ መነሣቱን እናምናለን፤ ሞትን በሞቱ አጠፋው ከእኛም ሕማምን አጠፋ፤ እንደ እርሱም አስነሣን፤ የማንታመም እንድንሆን ከጽድቅ እንዳንርቅ እንዳንለወጥም አደረገን፤ የማታልፍ የማትፈጸም የተመሰገነች ሕይወትንም እንዲሰጠን ነገረን።' },
          { n: '፳፬', t: 'ኃጢአት የሌለበት የጌታችን ንጹሕ ሥጋው ከሰማይ እንደ ተገኘ ወይም ከሌላ ባሕርይ እንደተገኘ ወይም ነፍስ ዕውቀት እንደሌለው ወይም የማይታመም የማይሞት እንደሆነ የሚናገሩ ግን ይህን የሚናገሩ በእኛ ዘንድ ልብና አእምሮ እንደሌላቸው ሰነፎች ይሆናሉ፤ እኛም እነሱን እናርቃለን በጊዜውም ሁሉ የጽድቅ ጠላቶች የሆኑ ሐሰት ነገርን በከንቱ የሚከተሉ መናፍቃንን ሁሉ እናወግዛቸዋለን።' },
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

export default function Atnatewos2Screen() {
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
        <Text style={styles.bannerTitle}>ሃይማኖተ አበው ዘቅዱስ አትናቴዎስ</Text>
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