import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

// {{ ... }} = highlighted words, r = scripture references
const CHAPTERS = [
  {
    n: '፻፲፩',
    sections: [
      {
        n: '፩',
        verses: [
          { n: '፩', t: 'የአንጾኪያ ሊቀ ጳጳሳት አባታችን አባ ዲዮናስዮስ ወደ እስክንድርያው ሊቀ ጳጳሳት ወደ አባ ሱኑትዩ ከላከው መልእክት፤ ልዩ ሦስት አንድ አምላክ እንደሆኑ በምስጋና በቅድምና በአገዛዝ ፍጥረትን ሁሉ በመፍጠር አንድ አንደሆኑ አንድ አምላክ አንድ ባሕርይ አንድ መለኮት እንደሆኑ እናምናለን፤ እነዚህም አብ ወልድ መንፈስ ቅዱስ ናቸው።' },
          { n: '፪', t: 'በስማቸው ያመንባቸው የተጠመቅንባቸው እሊህ ናቸው፤ አንድ ናቸው ያለ እነሱ ሌላ አምላክ የለም፤ በዚህ ባሕርይ እናምናለን ስለዚህ አንድ ባሕርይ አንዲት ስግደትን እንሰግዳለን፤ የሦስቱ መለኮት አንድ ነው፤ ሦስቱም በመለኮት አንድ ናቸው፤ ልብ ዕውቀት ላለው ይህ ይበቃል።' },
          { n: '፫', t: 'በመለኮት ናቸው፤ በአካል ሦስት ናቸው፤ አንድነትን ሦስትነትን ያስተማረ ጎርጎርዮስ እንደ ተናገረ፤ መለኮት ከእሊህ ከሦስቱ አካላት ልዩ አይደለም፤ ብዙ አማልክትን ማምለክ እንዳይመጣ ከዚህ ሌላ ሃይማኖትን አናምንም፤ ሦስት አማልክት አንልም፤ ልዩ ነው ብንል ግን መናፍቃን እንሆናለን ብሎ እንደ ተናገረ፤ መለኮት የተከፋፈለ ነው አንልም፤ በመለኮትም ሕጸጽ አለበት አንልም፤ ቅድስት ሥላሴን ልዩ እንደሆኑ በመለኮት ልዩ ናቸው ብለን የምናምን ከሆነ አምላክ እንደ ተለያቸው እንደ አይሁድ ከሰይጣን የተገኘ ሃይማኖትን ማመናችን ነው፤ እኛ ግን እንዲህ በአካል ሦስት በባሕርይ አንድ ብለን እናስተምራለን፤ ለአንዱ አምላክ ብቻ እንሰግዳለን ሦስቱ አካላት አንድ በሚሆንበት በአንድ አምላክ እናምናለን።' },
          { n: '፬', t: 'እኛ መለኮትን መንግሥትን ወደ መክፈል አንገባም፤ አንድ መለኮት አንድ ባሕርይ አንድ ፈቃድ አንዲት ውድ ሦስት አካላት ሦስት ገጻት ብለን በጎላ በተረዳ እናስተምራለን እንጂ፤ ያለ መለየት በየአካላቸው ጸንተው ይኖራሉ ፍጹምነት ገንዘባቸው ነው፤ በእነሱ አምኖ መጠመቅ ይገባል።', r: 'ማር ፲፮፥፲፮።' },
          { n: '፭', t: 'ዳግመኛ ከቀን ከዘመን አስቀድሞ {{ከእግዚአብሔር}} አብ የተወለደ ያልተፈጠረ ያልተሠራ ከሦስቱ አካላት አንዱ አካል እሱ {{እግዚአብሔር}} ቃል ከአብ አንድነት ሳይለይ ከሰማይ እንደ ወረደ ድንግል ንጽሕት በምትሆን አምላክን በወለደች በእመቤታችን {{ማርያም}} ማሕጸን ያለ ዘርዐ ብእሲ ልዩ ኅድረትን እንደ አደረ በግብረ መንፈስ ቅዱስ ከእሷ ነፍስን ሥጋን ነሥቶ ሰው እንደሆነ እናምናለን፤ ነባቢት ለባዊት ነፍስ ያለችው ሥጋን እነሆ ከእሷ ነሣ፤ ሰው በሆነበት ባሕርይ በሥራው ሁሉ ከእኛ ጋር አንድ ነው፤ ከኃጢአት ብቻ በቀር የእኛን ሥራ ሁሉ ፈጸመ፤ ስለዚህም መከፈል መለየት ሳይኖር ባሕርዩን ሳይለቅ ሳይለወጥ አንድ አካል አንድ ባሕርይ በመሆን እሱን ተዋሐደ።' },
          { n: '፮', t: 'ከተዋሕዶ በኋላ ግን አንዲት ሰዓት እንደ ዓይን ጥቅሻ ያህል ቢሆንም እንኳ መለየት ሳይኖር ከሥጋ ጋር አንድ ሆነ፤ የሥጋ ባሕርይ መለኮትን ወይ መሆን የቃል ባሕርይም ሥጋን ወደ መሆን አልተለወጠም፤ ነገር ግን ሰው የሆነው አምላክ ለፈጸመው ለዚህ ደገኛ ምሥጢር የታመነ ክቡር የመላእክት አለቃ ገብርኤል ንጽሕት ድንግልን ደስ ያለሽ ጸጋን የተመላሽ እመቤቴ ሆይ {{እግዚአብሔር}} ከአንቺ ጋር ነውና ደስ ይበልሽ ብሎ በአበሠራት ጊዜ ያንጊዜ {{እግዚአብሔር}} ቃል የምታውቅ የምትናገር ነፍስ ያለችው ሥጋን ነሥቶ ፈጥኖ ሰው ሆነ ብለው መምህራን እንደ አስተማሩ መከፈል ሳይኖር አምስት ሺህ ከአምስት መቶ ዘመን ሲፈጸም ፈጥኖ እውነተኛ ተዋሕዶን ተዋሐደ።', r: 'ሉቃ ፩፥፳፮-፴፰።' },
          { n: '፯', t: 'የዓለም ብርሃን የሃይማኖት መምህር የእስክንድርያ ኤጲስ ቆጶሳት አለቃ አትናቴዎስ በእውነት ንጽሕት በጊዜው ሁሉ ድንግል በምትሆን በእመቤታችን ማሕፀን ለሰብኣዊ ፅንስ የተወሰነውን ዘጠኝ ወር ከአምስት ቀን ከፈጸመ በኋላ {{እግዚአብሔር}} ቃል እንዲህ ፍጹም ሰው ሆኖ ማኅተመ ድንግልናዋን ሳይለወጥ ከእሷ ተወለደ፤ ስለዚህም በእውነት አምላክን የወለደች እንደሆነች የተረዱ ሃይማኖትን እናምንባታለን ብሎ እንደ ተናገረ በእውነት በድንግልና ፀንሳ ፍጹም ሰው የሆነ አምላክን ወለደች፤ ከኃጢአት ብቻ በቀር በሰብኣዊ ሥራ ሁሉ ወንድሞቹን መሰላቸው ብሎ አምላክ ያደረበት ሐዋርያ እንደ ተናገረ በሥጋ በደም የተዛመደን እሱ ነው፤ አማኑኤል ተባለ ሰውም እንደ መሆኑ ከእኛ ጋር ኖረ፤ ከእኛ ጋር አንድ ነው በአምላክነት ዕውቀት ግን ከእኛ በላይ ነው፤ ከፍጥረትም ሁሉ ይበልጣል፤ አምላክም ሰውም ነውና።', r: 'ዕብ ፪፥፲፯።' },
          { n: '፰', t: 'ያን ጊዜ ወተትን ጠባ በዘመኑም ሁሉ በየጥቂቱ ማደግን ገንዘብ አደረገ የሥርዓታችንንም መለወጥ ሁሉ እውነት አደረገ፤ በዚህም እውነተኛ ሰው መሆኑን ያለክርክር ሊያሳይ ወደደ፤ በጎላ በተረዳ እውነተኛ ሰው ሆነ፤ ይኸውም ፍጹም ልክ መጠን ፍጹም ሥርዓት ካላቸው ከሁለቱ ባሕርያት ከሁለቱ አካላት አንድ የሆነ ነው፤ እነዚህም መለኮትና ትስብእት ናቸው፤ ስለዚህም ሰው የሆነ {{እግዚአብሔር}} አንድ ባሕርይ አንድ አካል አንድ ገጽ አንድ {{ክርስቶስ}} አንድ ገዢ እንደሆነ እንናገራለን፤ በዚህም በማይመረመር ተዋሕዶ አንድ አድራጊነት {{ክርስቶስ}} ከእነሱ አንድ ባሕርይ የሆነላቸውን የባሕርያትን አለመቀላቀል ያስረዳ ዘንድ ተዋሕዶው በማይመረመር የመለኮትና የትስብእት ገንዘብ በሚሆን በአንድ ራ ፍጹም ነው።' },
          { n: '፱', t: 'አሁንም ከማይመረመር ተዋሕዶ በኋላ ባሕርያት የራሳቸው ናቸው ማለትን ከእኛ ከጉባኤያችንም እናርቅ፤ ቅዱስ ቄርሎስ እንደ ተናገረ ተለወጠ ሁለት ባሕርይ ሆነ ለማለት የሚተጉ የሚቀዳደሙ ሃይማኖትን የለወጡ አእምሮ የሌላቸው መናፍቃን ተለወጠ ሁለት ባሕርይ ሆነ ብለው ለተናገሩት ክሕደት የምንገዛ አይደለም፤ ተዋሕዶ በሥራው ሁሉ እውነት ነውና፤ ከሁለት አንድ እንደሆነ የምናውቀው {{ክርስቶስ}} አንድ እንጂ ሁለት አይደለም፤ ከማይመረመር ተዋሕዶ በኋላ ወደ ሁለት ባሕርይ ወደ ሁለት አካል የማይከፈለውን አምላካችን {{ክርስቶስ}}ን ሁለት ባሕርይ የሚሉትን ወደ ሁለት ወገን ወይም ወደ ሁለት ገጽ ወደ ሁለት አካል ወደ ሁለት ባሕርይ ሁለት {{ክርስቶስ}} ወደ መባል ወደ ሁለት ሥራ የሚከፍሉትን እኛ አውግዘን እንለያቸዋለን።' },
          { n: '፲', t: 'መናፍቃን እንደ ተናገሩ ከተዋሕዶ በኋላ አንዱ {{ክርስቶስ}} በሁለት ባሕርይ የሚታወቅ ከሆነ በሥራው ሁሉ ተዋሕዶ ይጠፋል፤ እንኪያስ እንዲህ ከሆነ በሥራው ሁሉ ሁለት አካል ሊሆን ይገባዋል በሰማይ በምድር ከምድር በታችም ቢሆን ባሕርይ ያለ አካል አይገኝምና፤ እነዚህ መናፍቃን ግን እንዲህ በረከሰች አነጋገራቸው ጌታችን {{ክርስቶስ}}ን ሁለት አካል ሁለት ገጽ ሁለት {{ክርስቶስ}} ሁለት ገዥ ያደርጉታል፤ እንዲህስ ከሆነ ሦስትነት፤ ዐራትነት ይባላል እንጂ ሦስትነት አይባልም፤ ይህስ የተበላሸና የረከሰ ነገር ጽኑ ፍጹም ክሕደት ነው፤ ልዑል {{እግዚአብሔርን}}ም የሚቃወም ነው።' },
          { n: '፲፩', t: 'እኛ ኦርቶዶክሳውያን ግን አስቀድመን እንደተናገርን ሰው የሆነ {{እግዚአብሔር}} ቃልን እናውቀዋለን፤ ያለ መለዋወጥ አንድ ነው፤ ሦስትነትም ደግሞ በሦስትነቱ ጸንቶ ይኖራል በባሕርየ መለኮቱ ከአባቱ ጋር አንድ የሚሆን እሱ አራተኛ አይሆንም፤ ሰው በመሆኑም እኛን ይመስለናል እሱ በእውነት ፍጹም ሰው ሆነ ለአምላክነት የሚገባውንም ይናገራል፤ አምላክም እንደ መሆኑ ለእኛ የሚቸግር የአምላክነትን ሥራ ሠራ።' },
          { n: '፲፪', t: 'እሱ መቸም መች ከመለኮቱ ሳይለይ የሰውነትን ሥራ ሠራ፤ ከኃጢአትም በቀር የሰውነትን ሥራ ሁሉ ገንዘብ አደረገ፤ ይኸውም መራብ መጠማት መንገድ በመሔድ መድከም በመስቀል ላይ መሰቀል በብረት ችንካር መቸንክር ነው፤ በሰውነቱ መቸም ሰው ነው፤ በአምላክነቱም ሰውን የፈጠረ ነው፤ ግን ከማይከፈል ተዋሕዶ በኋላ መከፈል የለበትም፤ ሰው እንደ መሆኑ ስለ እኛ የታመመው የሞተው እሱ ነው፤ በመለኮቱ ግን መቸም መች አይታመምም አይሞትም፤ ሕማምና ሞትም የለበትም።' },
          { n: '፲፫', t: 'በሞቱ ሞትን ያጠፋው እሱ ነው፤ በሦስተኛው ቀን በመነሣቱም ሲዖልን በዘበዘ ለሁሉም ትንሣኤን ገለጠ፤ ፈጽሞ አልተለወጠም ለሁሉ አምላክነቱን አስረዳ፤ ሙስና መቃብርን ከእኛ አጠፋ፤ በቀደመ ሰው በአባታችን በአዳም ትእዛዝ ማፍረስ ምክንያት ሠልጥኖብን ለነበረ ኃጢአት ከመገዛት አዳነን፤ አሁንም አምላክ ያደረበት ሐዋርያ ጳውሎስ ለአስተማረው ትምህርት በእሱ አድሮ እኛ ከአስተማርናችሁ ሌላ ያስተማራችሁ ቢኖር ውጉዝ ይሁን፤ ከሰማይ የመጣ መልአክም ቢሆን እንኳ ውጉዝ ይሁን ብሎ ለተናገረ መንፈስ ቅዱስ እንታዘዝ።' },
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

export default function DionasyosScreen() {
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