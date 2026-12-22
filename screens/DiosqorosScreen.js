import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

// {{ ... }} = highlighted words, r = scripture references
const CHAPTERS = [
  {
    n: '፺፫',
    sections: [
      {
        n: '፩',
        verses: [
          { n: '፩', t: 'የአንጾኪያው ሊቀ ጳጳሳት ቅዱስ አባ ዲዮናስዮስ ወደ እስክንድርያው ሊቀ ጳጳሳት ወደ ቅዱሰ አባ ሚካኤል በላከው መልእክቱ ሁሉን በፈጠረ በአንድ አብ እናምናለን፤ ዓለም ሳይፈጠር ከአብ አካል ዘእምአካል ባሕርይ ዘእምባሕርይ በተወለደ፤ በኋላ ዘመንም በግብረ መንፈስ ቅዱስ ከ{{ድንግል ማርያም}} ነፍስን ሥጋን ነሥቶ ሰው በሆነ በአንድ በጌታችን {{ኢየሱስ ክርስቶስ}} እናምናለን፤ ከአብ ከወልድ ጋር ቀዳማዊ፤ ማሕየዊ በሚሆን በመንፈስ ቅዱስም እናምናለን።' },
          { n: '፪', t: 'ሰው ከመሆኑ በፊት ሰው ከሆነም በኋላ ከአንድ ወልድ በቀር የምናውቀው አይደለም፤ የጳጳሳት አለቃ {{እግዚአብሔርን}} የሚያገለግል ሳዊሮስ በድርሳኑ ሥጋን ከሰማይ ይዞ አልመጣም፤ ከሌላም ባሕርይ አላስገኘውም እንዳለ፤ ምትሐት አይደለም፤ ግዙፍ ሥጋን አልለወጠውም፤ ሥጋንም ምትሐት አላደረገውም፤ ሰው የሆነ አምላክ ሳይለወጥ በእውነት ሰው ሆነ እንጂ።' },
          { n: '፫', t: 'ሥጋ የሌለው የማይታይ ቃል ነፍስ የምትናገር፤ የምታውቅ የነፍስ ዕውቀት ያለውን ሰው በመሆን ከእኛ ባሕርይ አንድ የሚሆን ሥጋን ከንጽሕት {{ድንግል ማርያም}} ነሣ፤ ጸጋን የተመላሽ ድንግል ሆይ {{እግዚአብሔር}} ካንቺ ጋር ነው፤ ደስ ይበልሽ ብሎ በነገራት ጊዜ {{እግዚአብሔር}} ትበቃለህ ያለው ደግ መልአክ ገብርኤል ያበሠራት ሰው ያውቀው ዘንድ የማይቻለው በመለኮትና በትስብእቱ የተፈጸመ የተዋሕዶ ሥርዓት እንደ መሆኑ መመርመር ከመነገር ከራቀ ንጹሕ ባሕርይዋ ነሥቶ አንድ አካል በመሆን ከእርሱ ጋር አንድ አደረገው፤ ስለዚህም ከኃጢአት ብቻ በቀር በሥራው ሁሉ እኛን መሰለን፤ ሥራውን ሁሉ አውቆ ሠራ።' },
          { n: '፬', t: 'ከእኛ ጋር አንድ ሆነ፤ ከቀደመ ፍዳ መርገም የሰውን ባሕርይ ነፃ እስኪያወጣ ድረስ በተዋሕዶ አንድ አካል አንድ ባሕርይ ሆኖ ተገለጠ፤ ስለዚህም {{ድንግል ማርያም}} ወላዲተ አምላክ ናት እንላለን፤ ከመለኮትና ከትስብእት ከሁለቱ አንድ እንደሆነ ያወቅነው ሰው የሆነ አምላክን እርሷ ፀንሳ ወልዳለችና፤ እርሱ አማኑኤል አንድ ብቻ ነው፤ አንድ ወልድ አንድ ገዥ፤ አንድ {{ክርስቶስ}} አንድ መልክ አንድ አካል ሰው የሆነ {{የእግዚአብሔር}} ቃል አንድ ባሕርይ ነው፤ እንዲህ እንላለን፤ ከተዋሕዶ በኋላ ከሥራ በማናቸውም ሥራ በመለወጥ፤ በመቀላቀል በመለያየት አለ አንልም።' },
          { n: '፭', t: 'ዳግመኛም የተዋሕዶ ምሥጢር በዘርዕ በሩካቤ እንደ ተደረገ የሚናገሩት አንቀበልም ይህን ትምህርት የሚያስተምረውን አውግዘን እንለየዋለን እንጂ፤ የእኛን ቀዋሚ አካላችንን ልምላሜ ርጥበት ከአለው ባሕርይ አግኝተናል፤ ሥጋ የሌለው {{የእግዚአብሔርን}} አንድ ልጁን ግን ከሥራው የተነሣ (በዘር ባለመወለዱ) እናውቀዋለንና ሥጋ ለሌለው ለእርሱ ተዋሕዶ ከመቀላቀል፤ ከመደባለቅ ይሆን ዘንድ እንዲገባ እንደምን ይናገራሉ?' },
          { n: '፮', t: 'እኛስ ከመነገር በላይ ከሆነው ተዋሕዶ በኋላ፤ ሁለት ባሕርያት ከሚሉት ጋር ይህን ክሕደት የሚናገረውን ሁሉ እናወግዛለን፤ ወልድ ዋሕድ {{ኢየሱስ ክርስቶስ}} ሁለት እንደሆነ፤ በግብርም ሁለት በፈቃድም ሁለት እንደሆነ የሚናገሩትንም እናወግዛለን፤ እኛ ግን እርሱ በመለኮት፤ አብን እንዲመስል፤ ሰው በመሆንም እኛን እንዲመስል እናምንበታለን፤ አንድ የሆነበት ተዋሕዶንም መቀላቀል፤ ወይም መደባለቅ አንለውም።' },
          { n: '፯', t: 'ከተዋሕዶ በኋላ መለየት እንዳለበት ከሚናገር፤ በመናፍቃን የተንኮል አነጋገርም ይህን ነገር ማለት ምትሐት መስሎ መታየት እንደ ሆነ ከሚናገርም እንርቃለን፤ {{ክርስቶስ}} የነሣው ሥጋ ነፍስ፤ ልቡና የሌለው ነው ከሚሉም እንለያለን፤ {{እግዚአብሔር}} ቃል ሰው መሆኑ ምትሐት ከሆነ፤ እውነት ካልሆን እንኪያስ መዳናችንም ምትሐት ነው እንጂ እውነት አይደለም፤ እኛን ሊመስል ወዶ ባሕርያችንን ካልተዋሐደ ሰው መሆኑ ወሬ ይሆናል፤ ሰው ሆኖ መገለጡም ሐሰት ይሆናል።' },
          { n: '፰', t: 'ንጽሕት {{ድንግል ማርያም}} ከእነሱ ከተወለደ ችላቸው ከዳዊት አብራክ፤ ከዕሤይ ሥር ከአብርሃም ባሕርይ ከተዋሐደ ግን፤ ከእኛ ባሕርይ ሰው ሆኖ ሕማምን፤ ሞትን እስከ መቀበል ደርሶ ስለ እርሱ በተቀበለው በመስቀል የአዳምን የኃጢአቱን ፍዳ ያጠፋ ዘንድ ተዋሕዶን እንደ አደረገ እንደምን አይታወቅም? አንድ አካል በመሆን ከሥጋ ጋር አንድ ስለሆነ የማይታመመው ታመመ በመለኮቱ ግን አልታመመም።' },
          { n: '፱', t: 'ከሦስት አካላት አንዱ {{የእግዚአብሔር}} ቃል ነፍስን ሥጋን ነሥቶ ስለ እኛ ሰው የሆነ አንድ ወልድ አንድ ገዥ አንድ {{ክርስቶስ}} ከሆነ፤ ከተሰቀለ ከሞተ ከተቀበረ ከሙታን ተለይቶ ከተነሣ ወደ ሰማይ ከዐረገ፤ አበው ስለ እሱ እንደ ተናገሩ ለጻድቃን በኃጥአን ይፈርድ ዘንድ ዳግምኛ በክበበ ትስብእት ይመጣል።', r: 'ግብ፡ሐዋ ፳፥፱-፲፪።' },
          { n: '፲', t: 'አምላክ እንደ መሆኑ ተአምራትን የሚያደርግ፤ ሰው እንደ መሆኑ መከራን የሚቀበል፤ ይህ አንዱ ነው፤ አምላክ እንደ መሆኑ የአምላክነቱን ነገር ይናገር የነበረ፤ ሰውም እንደ መሆኑ ሰው የመሆኑን ነገር ይናገር የነበረ እርሱ ነው፤ አምላክ፤ ሰው የመሆኑን ነገር ስለ ተናገረም አንድ {{ክርስቶስ}}ን ወደ ሁለትነት እንደ ከፈሉት እንደ እነዚያ ሁለት ባሕርይ ሁለት አነጋገር፤ ሁለት ሥራ ነህ ብለን አንከፍለውም፤ ሰው ባይሆንስ እንደ እኛ እንደ ሰዎች አነጋገር ያለ ነገር ባልተናገረም ነበር፤ ስለ እኛም ባልታመመ ነበር።', r: 'ዮሐ ፬፥፯-፳፭። ፱፥፩-፵፩። ፲፥፴።' },
          { n: '፲፩', t: 'ተዋርዶ የተገዥ ባሕርይን ቢዋሐድ፤ የትሕትና ነገርንም ሲናገር ብንሰማው እኛን ለማዳን ስለ እኛ፤ ክብር ያልነበረውን ሥጋ ስለ ተዋሐደ የሰውነትን ሥራ ሲሠራ ብናየውም፤ እኛስ ጌትነቱን እናውቃለን፤ እንዲህም እንታመናለን፤ ቅዱሳን አበው በወሰኑልን ሥርዓት እንጸናለን፤ በዚችም ሃይማኖት ጸንተን እንኖራለን፤ ምትሐት ነው እንደ ሚል እንደ አውጣኪ ወገኖች ባሕርዩን ለቀቀ ተለወጠ አንልም።', r: 'መዝ ፻፴፪ (፻፴፩)፥፯። ቈላ ፪፥፯-፱።' },
          { n: '፲፪', t: '{{ለእግዚአብሔር}} ስለ መገዛት ፈንታ ለሰው የሚገዛ የንስጥሮስን ትምህርትም አናስተምርም፤ እንደ አይሁድ ያለ ትምርትን የሚያስተምሩ፤ በአካል በባሕርይ የማይከፈለውንም የሚከፍሉ፤ ከማይመረመር፤ በልብ ከመመርመር በላይም ከሆነ ተዋሕዶ በኋላ፤ ሁለት ባሕርያት እንዳሉት የሚናገሩትን የእነዚያን ትምህርት አናስተምርም።' },
          { n: '፲፫', t: 'እነሱ ያለ መለየት እንድ የሆነውን ሊለዩት ይወዳሉ፤ ወደ ሁለትነት የሚከፈልስ አንድ አካል ሊባል አይቻልም፤ እንደ ሰባልዮስም ሦስቱ አካላት በመቀላቀል አንድ አካል ሆኑ አንልም፤ እንደ አርዮስም ሦስት አማልክት እንደሆነ አድርን መስኮትን አንለይም፤ ሃይማኖትን እንደ ዘነጋ እንደ ዋሊጦስ ክሕደት የተጣላ እንደሆነ እንደ ጳውሎስ ሳምሳጢ ትምህርትም በመለኮት ድካም አለበት አንልም።' },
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

export default function DiosqorosScreen() {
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