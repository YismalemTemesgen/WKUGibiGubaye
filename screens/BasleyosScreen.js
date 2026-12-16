import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

// {{ ... }} = highlighted words, r = scripture references
const CHAPTERS = [
  {
    n: '፴፪',
    sections: [
      {
        n: '፩',
        verses: [
          { n: '፩', t: 'የቀጰዶቅያ ክፍል የምትሆን የቂሣርያ ኤጲስ ቆጶስ ቅዱስ ባስልዮስ ወደ አውናምዮስ ጽፎ በሰደደው ድርሳኑ እንዲህ አለ።' },
          { n: '፪', t: 'ስለ ጌታችን ስለ {{ኢየሱስ ክርስቶስ እግዚአብሔርን}} ይመስላል ተብሎ የተነገረው {{ከእግዚአብሔር}} ከባሕርየ መለኮቱ እንደተገኘ በአምላክነት ክብር በቸርነት ሥራ በፍጹም መልክ በፍጹም ገጽ አባቱን {{እግዚአብሔርን}} ይመስላል ተብሎ እንደተተረጐመ እኔ እናገራለሁ።' },
          { n: '፫', t: 'የተገዥን መልክ እንደ ለበሰ የተነገረውም ይህ {{እግዚአብሔር}} የሰውን ባሕርይ ተዋሐደ ተብሎ ይተረጐማል፤ እንዲህ ያለ እርሱ {{እግዚአብሔር}} አብን በመልክ የሚመስለው፤ በባሕርይ የሚተካከለው ነውና፤ የወልድ መለኮት ባሕርይ፤ አካል እንደ አብ እንደ መንፈስ ቅዱስ መለኮት ባሕርይ አካል እንደሆነ እነሆ አምነ።', r: 'ፊሊጵ ፪፥፭-፰። ቈላ ፪፥፱። ዕብ ፩፥፩-፫። ዮሐ ፲፬፥፰-፲።' },
        ],
      },
      {
        n: '፪',
        verses: [
          { n: '፬', t: 'ሁለተኛ ወደ አንቅሎሲስ በላከው መልእክቱ ይህ ቅዱስ እንዲህ አለ።' },
          { n: '፭', t: 'የሦስቱ አካላት መለኮት ፍጹም አንድነትን ልናውቅ ይገናል፤ የእነርሱ የሚሆን አንድ መለኮትን አንድ በማድረግ እናዋሕድ።' },
          { n: '፮', t: 'በአብ ወላዲነት፤ አሥራፂነት መለኮት አንድ እንዲሆን ሃይማኖትን እንመን፤ ወልድ ከአብ ተወልዶአልና መንፈስ ቅዱስም ከአብ ተገኝቷልና አብ ከወልድ፤ ወልድም ከመንፈስ ቅዱስ ሳይቀድም ወልድ ከአብ በመወለዱ መንፈስ ቅዱስም ከአብ በመሥረፁ የፈጣሪያችን የሦስትነቱ መለኮት አንድ ይሆናል።' },
          { n: '፯', t: 'የፈጣሪያችን {{የእግዚአብሔርን}} የባሕርዩን አንድነት በፍጹም ገጽ፤ በፍጹም መልክ የአካሉን ሦስትነት እንዲህ እንመን።' },
          { n: '፰', t: 'መዠመሪያ በ{{እግዚአብሔር}} አብ እናምናለን እንበል፤ ዳግመኛም {{የእግዚአብሔር}} የባሕርይ ልጅ በሚሆን ተቀዳሚ ተከታይ በሌለው በ{{እግዚአብሔር}} ወልድ እናምናለን እንበል፤ ከአብ መገኘቱን ዐውቀን በመንፈስ ቅዱስም እናምናለን ማለትን እንዲህ ሦስተኛ አድርገን በ{{እግዚአብሔር}} መንፈስ ቅዱስም እናምናለን እንበል ሰው ሁሉ በቀናችው ሃይማኖት ጸንቶ ይኖር ዘንድ።' },
          { n: '፱', t: 'በዚህ ሦስቱን በማመን ጸንተን አካላት በየገጻቸው በየመልካቸው ልዩ መሆናቸውን ፈጽመን ዕንወቅ።' },
          { n: '፲', t: 'በከበርንባቸው በእሊህ ስሞች በአብ በወልድ በመንፈስ ቅዱስ እንመን፤ ሰው የሆነ ቃል ጌታችን {{ኢየሱስ ክርስቶስ}} እንደ አዘዘን።', r: 'ማቴ ፳፰፥፲፱ እና ፳። ፩ ዮሐ ፭፥፩-፲፫።' },
        ],
      },
      {
        n: '፫',
        verses: [
          { n: '፲፩', t: 'ይህ ቅዱስ ባስልዮስ ከፍጥረቱ አስቀድሞ {{እግዚአብሔር}} ፈጠረኝ ያለውን የሰሎሞንን ቃል ሲተረጒም እንዲህ አለ።' },
          { n: '፲፪', t: 'የጽድቅ የሕይወት ጎዳና እኔ ነኝ በእኔ ካልሆነ በቀር ወደ አብ የሚመጣ ምንም ማን የለም አለ፤ {{የእግዚአብሔር}} አብ ቃል ይህ አንድ ገዥ ነው፤ ዳግመኛም እርሱ በነቢይ ቃል {{እግዚአብሔር}} ፈጠረኝ ለፍጥረቱም ተቀዳሚ አደረገኝ አለ።', r: 'ምሳ ፰፥፳፪።' },
          { n: '፲፫', t: 'ሰው {{ከእግዚአብሔር}} ተወለደ ተብሎ እንደተጻፈ ሰው እንደ መሆኑ በሥጋ ስለተወለደው ልደት ይሀን ተናገረ።', r: 'መዝ ፹፯ (፹፮)፥፭። (ግዕዙን ተመልከት) ሉቃስ ፫፥፴፰።' },
          { n: '፲፬', t: 'ዳግመኛም ወንዶች ልጆችንና ሴቶች ልጆችን ወለዱ አለ፤ ዳዊትም አቤቱ ንጹሕ ልብን ፍጠርልኝ አለ፤ ሌላ ፍጠርልኝ አላለም፤ የልቡና ንጽሕናን ብቻ አጽናልኝ አለ እንጂ ዳግመኛም በሰውነቴ ያለ የቀና አእምሮን አድስልኝ አለ እንጂ ሌላ ልብ ፍጠርልኝ አላለም፤ ዛሬ ሐዲስ ሆነው የተፈጠሩ እሊህ በቀና ምግበር ጸንተው ይኖራሉ።', r: 'ዘፍ ፭፥፬። መዝ ፶፩ (፶)፥፲።' },
          { n: '፲፭', t: 'ይህ ትርጓሜ መድኅን ቃል ሰው ስለመሆኑ ሊነገር ይገባል፤ ሥጋ ፍጡር ስለሆነ ስለመለኮቱ ግን ሊነገር አይገባም።' },
          { n: '፲፮', t: 'ሰሎሞንም በሥጋ ትገለጥ ዘንድ ስለ አላት ጥበብ ይህን ተናገረ፤ ያህችንም ሐዋርያው ጳውሎስ ጠቅሶ ተናግሯታል፤ ሰው በማያውቀው በ{{እግዚአብሔር}} ጥበብ ብሎ።', r: '፩ ቆሮ ፩፥፳፩።' },
          { n: '፲፯', t: 'ሰሎሞን የተናገረው ይህ ነገር በአንቀጸ ምሳሌ ያለ ነውና ምሳሌም ንግግር ነው። እንደ ትንቢት ነገርም አይደለም።' },
          { n: '፲፰', t: 'እርሱ {{የእግዚአብሔር}} ልጅ {{እግዚአብሔር}} ፈጠረኝ ካለ እንኪያስ ለምን አምላክ ይባላል? ቢሉ ወለደኝ ማለት {{የእግዚአብሔር}} ልጅ ስለመሆኑ ፈጠረኝ ማለት ሰው ስለመሆኑ ይተረጐማልና።', r: 'ዮሐ ፩፥፲፬። ፭፥፳፯። ምሳ ፰፥፳፪-፳፬።' },
          { n: '፲፱', t: 'ይህን አንድ ወልድን ሁለት አካል ሁለት ባሕርይ አንለውም፤ መለኮት በገንዘቡ አካል በገንዘቡ ባሕርይ ትስብእትም በገንዘቡ አካል በገንዘቡ ባሕርይ ልዩ እንደሆነ አንናገር፤ አንድ አካል አንድ ባሕርይ ነው እንላለን እንጂ።', r: '፩ ቆሮ ፰፥፮። ፪ ቆሮ ፭፥፲፬።' },
          { n: '፳', t: 'ጴጥሮስም ሁለት አካል ሁለት ባሕርይ ብሎ አልተናገረም፤ አንድ አካል አንድ ባሕርይ እንደሆነ አምኖ {{ክርስቶስ}} ስለእኛ በሥጋ ታመመ አለ እንጂ።', r: '፩ ጴጥ ፪፥፳፩-፳፭።' },
          { n: '፳፩', t: 'ዳግመኛም በሥጋ ስለተወለደ፤ መልአክ ከብት ለሚጠብቁ ነገራቸው፤ እነሆ መድኅን ዛሬ ተወለደላችሁ ብሎ፤ ይኸውም የባሕርይ ገዥ {{ክርስቶስ}} ነው።', r: 'ሉቃ ፪፥፲፩።' },
          { n: '፳፪', t: 'ዛሬ ተወለደ ማለቱም ለመገኘቱ ጥንቱ አይደለም፤ ዓለም ሳይፈጠር የነበረ ነውና፤ ቅድመ ዓለም የነበረ ወልድ ሰው ሆኖ ዛሬ እንደ ተወለደ በጎላ በተረዳ ይነገራል እንጂ፤ ዳግመኛም በግብረ ሐዋርያት አይሁድ የሰቀሉት ይህ ነው አለ።', r: 'ዕብ ፲፫፥፰። ግብ፡ ሐዋ ፲፥፴፮፥፴፱።' },
          { n: '፳፫', t: 'መናፍቃን ዘንድ ግን የቃል መገኘቱ ከ{{ማርያም}} በተወለደ ጊዜ እንደሆነ ይነገራል፤ ሰሎሞን ቃል {{እግዚአብሔር}} ፈጠረኝ የሚል ምክንያትን አግኝተው፤ ሰሎሞን ግን ስለተወለደው ልደት ይህንን ተናገረ።' },
          { n: '፳፬', t: 'እንደ እነርሱስ አነጋገር ከሆነ እንጀ ተወለደ፤ ዳግመኛም {{ኢየሱስ}} እንደተባለ እርሱ እንደ ተሰቀለ፤ የተነገረው ነገር ሁሉ ሐሰት መሆኑ ነው፤ ቅድመ ዓለም ስለነበረ ስለ {{እግዚአብሔር}} ቃል ባሕርይ ግን ነቢዩ ዳዊት ጌታ ጌታዬን አለው አለ።', r: 'መዝ ፻፲ (፻፱)፥፩።' },
          { n: '፳፭', t: 'ጳውሎስም {{ክርስቶስ የእግዚአብሔር}} ኀይል ነው፤ {{የእግዚአብሔር}} ቃል ነው አለ።', r: '፩ ቆሮ ፩፥፳፬።' },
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

export default function BasleyosScreen() {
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
        <Text style={styles.bannerTitle}>ሃይማኖተ አበው ዘቅዱስ ባስልዮስ</Text>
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
          <View style={styles.wrap}>{pill(`ምዕራፍ ${ch.n}።`, c.accentSoft, c.accent)}</View>
          {ch.sections.map((s) => (
            <View
              key={`${ch.n}-${s.n}`}
              style={styles.wrap}
              onLayout={(e) => { sectionY.current[`${ch.n}-${s.n}`] = e.nativeEvent.layout.y; }}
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