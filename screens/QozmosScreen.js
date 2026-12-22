import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

// {{ ... }} = highlighted words, r = scripture references
const CHAPTERS = [
  {
    n: '፺፭',
    sections: [
      {
        n: '፩',
        verses: [
          { n: '፩', t: 'የእስክንድርያው ሊቀ ጳጳሳት ቅዱስ አባ ቆዝሞስ ወደ አንጾኪያው ሊቀ ጳጳሳት ወደ አባ ዮሐንስ በላከው መልእከቱ እንዲህ አለ፤ እኛስ በጌታችን በ{{ኢየሱስ ክርስቶስ}} ከሀሊነት አጋዥነት ጸንተን በማይለወጥና በማይናወጥ በአንድ ቃል እናምናለን።' },
          { n: '፪', t: 'በዕውቀት ጸንተን ከክሕደት፤ ከኑፋቄ ተለይተን ሁሉን በሚገዛ፤ የሚታየውን፤ የማይታየውን ፍጥረት ሁሉ በፈጠረ፤ አንድ አምላክ በሚሆን በአብ በቅድምና በነበረ፤ ሕይወትን በሚያድል፤ ተቀዳሚ ተከታይ በሌለው በልጁ በጌታችን በ{{ኢየሱስ ክርስቶስ}}፤ ከአብ በሠረጸ ከአብ ከወልድ ጋር በሚሰገድለት በሚመሰገን በመንፈስ ቅዱሰ እናምናለን።' },
          { n: '፫', t: 'እኛ በዓይነ ልቡናችን ብናየው፤ በረቂቅ አእምሮአችን ብናስተውለው የክርቲያን ሃይማኖት ታላቅ ነው፤ በክብር፤ በባሕርይ፤ አንድ በሚሆን በሦስቱ አካላት እኛ በእውነት እናምናለንና፤ ይኸውም መቀላቀል ሳይኖር በአካል ልዩ የሚሆን አንድ አምላክ ነው፤ ያለ መከፈል ያለ መቀላቀል አንድ ባሕርይ አንድ መለኮት።' },
          { n: '፬', t: 'በኀይል በጌትነት በፈቃድ፤ በቀዳማዊነት በመንግሥት፤ በሥልጣን አንድ እንደሆነ እናስረዳለን፤ እርሱ አንድ ገዥ ነው፤ ፈቃዱም አንዲት ናት፤ ስለዚህም መድኃኒታችን {{ክርስቶስ}} በቅዱስ ወንጌል እኔና አብ አንድ ነን፤ እኔም ያየ የላከኝን አብን አየ አለ።', r: 'ዮሐ ፲፥፴። ፲፬፥፰-፲።' },
          { n: '፭', t: 'ኀይልና እምነት አንድ ናቸው፤ እርሱ ባሕርዩን ጌትነቱንም ሲያስረዳ፤ የጌትነት አነጋገር ነውና በእውነተኛ ከሀሊነቱ አንድ ባሕርይን አስረዳ፤ {{እግዚአብሔር}} አብ ሥጋ ሊሆን አይቻልም፤ ይህም በቃል ሊናገሩት አይቻልም፤ በልቡና በመመርመር አንድ መለኮትን በዚህ እናስረዳለን እንጂ።' },
          { n: '፮', t: 'ዳግመኛም ስለዚህ ጌታችን {{ኢየሱስ ክርስቶስ}} በአካል ልዩ የሚሆን መንፈስ ቅዱስ ይሰድላችሁ ዘንድ እኔ አባቴን እለምነዋለሁ አለ፤ በአካል ልዩ ነውና፤ እንደ እኔ ያለ አለ፤ እንኪያስ የመንፈስ ቅዱስን ሀልዎቱን በሚክዱ ክብሩን በሚቀንሱ በሰባልዮስና በመቅዶንዮስ ደዌ ክሕደት የተያዙ እነዚያ ይፈሩ።', r: 'ዮሐ ፲፬፥፲፮።' },
          { n: '፯', t: 'አንድ የሚሆኑ እነዚህ መናፍቃን አእምሮ በማጣታቸው፤ በክሕደታቸው በሚናገሩት አነጋገር ላይ፤ ጌታ ይህን ከመግለጡ የተነሣ ልናደንቅ ይባናል፤ ካልአ (ሌላ) በማለቱ የአካላትን መለየት አስረድቷልና፤ ዘከማየ (እንደእኔ) ያለ ጰራቅሊጦስን በማለቱም የባሕርይ አንድነትን አስረድቷልና፤ ይህ የነበረ አነጋገር የተጠሉ የተነቀፉ የሰባልዮስን ወገኖች አፍ ይዘጋል፤ በመለኮት አንድ የሆነውን ሦስት አካላትን የሚቃወሙ የአርዮሳውያንን ትምህርት ያጠፋል።' },
          { n: '፰', t: 'ሃይማኖታችን የቀና ወገኖች እኛ አዋቂዎች ከሆነ በምስጋናቸው እናምናለን፤ ሳናበላልጥ ከክሕደት ከነቀፋ ንጹሕ በሆነ ልቡና እናመሰግነዋለን፤ ከእዚህ መጥተው ሌላ አምላክ የሚያመሰግኑ ግን፤ ከምእመናን የተለዩ ናቸው።', r: 'ኢሳ ፮፥፩-፬። ራእ፡ዮሐ ፬፥፰-፲።' },
          { n: '፱', t: 'በቅድምና የነበረ፤ ፍጡር ልዩ ያይደለ፤ ከሦስቱ አካላት አንዱ አካል {{እግዚአብሔር}} ቃል ሰው መሆኑን እንናገር ዘንድ ይገባናል፤ እኔ ምንም ኃጥእ ብሆን፤ ይህንን እኔ የማውቀውንስ አብን በቅድምና፤ በሚተካከለው ያለ ጥርጥር ማመንን አምናለሁ፤ ይኸውም በጌትነት የሚመስለው፤ የሚተካከሰው፤ የማይወሰን፤ ዓለም ሁሉ ሳይፈጠር ከአብ የተወለደ {{የእግዚአብሔር}} አብ ቃል ወልድ ነው።' },
          { n: '፲', t: 'እሱ እኛን ለማዳን በኋላ ዘመን ያለመለወጥ ያለመናወጥ ከ{{ድንግል ማርያም}} ነፍስን፤ ሥጋን ነሥቶ ሰው ሆኖ ተወለደ፤ ዘመኑም በደረሰ ጊዜ {{እግዚአብሔር}} ልጁን ላከ፤ ከድንግል ተወለደ፤ ንጹሕ ቅዱስ ጳውሎስ እንደ አስተማረን ከእኛ ጋር ታየ።', r: 'ገላ ፬፥፬።' },
          { n: '፲፩', t: 'በመለኮት የእግዚእብር የባሕርይ ልጅ በሥጋ የአብርሃም የዳዊት ልጅ የሆነ አምላክ ነው፤ ለዚህ ለአንድ ለወልድ የሚሰገድለት፤ አንዱ (ሌላው) የማይሰገድለት ሁለት ባሕርያት አሉት የምንል አይደለም፤ ሰው የሆነ {{የእግዚአብሔር}} ቃል አንድ ባሕርይ ነው እንጂ፤ ከሥጋውም ጋር አንድ ስግደት ይሰግድለታል።' },
          { n: '፲፪', t: 'ይኸንንም ነገር ሐዋርያትን የመሰለ፤ የትምህርቱ ዜና የታወቀለት አትናቴዎስ {{ከእግዚአብሔር}} የተወለደ በእውነት የሚሰገድለት፤ አንዱ ከ{{ማርያም}} የተወለደ በጸጋ {{የእግዚአብሔር}} ልጅ የሆነ፤ የማይሰገድለት ዕሩቅ ብእሲ ነው ተብሎ የሚከፈል፤ ሁለት ባሕርያት ያሉት አይደለም ብሎ ተናገረ፤ ነገር ግን እርሱ {{ከእግዚአብሔር}} የተወለደ አምላክ ነው ብለን እንደ ተናገርን {{ከእግዚአብሔር}} የተወለደ አምላክ ነው፤ በኋላ ዘመንም ከ{{ማርያም}} የተወለደው ሌላ አይደለም።' },
          { n: '፲፫', t: 'በሥራዋ ሁሉ ንጽሕት የሆነች አምላክን የወለደች {{ድንግል ማርያም}} ለሊቀ መላእክት ገብርኤል ወንድ ሳላውቅ ይህ እንደምን ይሆንልኛል? እንዳለችው መልአኩም መንፈስ ቅቶስ ያድርብሻል፤ የልዑል የአብ ኃይሉ ያጸናል፤ ከአንች የሚወለደውም የባሕርይ አምላክ ነው፤ የልዑል {{እግዚአብሔርም}} ልጅ ይባላል ብሎ እንደ መለሰላት፤ እኛም የሕያው {{የእግዚአብሔር}} ልጅ ቃል በተለየ አካሉ በግብረ መንፈስ ቅዱስ፤ ከቅድስት {{ድንግል ማርያም}} ያለ ዘርዕ ብእሲ የእኛን ባሕርይ የሚመስል፤ ምትሐት ጽላሎት ባለመሆን እንደ እኛ የሚታመም የምትናገር፤ የምታውቅ ነፍስ ያለችው፤ በአካል ከእርሱ ጋር የተዋሐደ ሥጋን ነሥቶ እንደ እኛ በእውነት ሰው እንደሆነ እናውቃለን።' },
          { n: '፲፬', t: '{{የእግዚአብሔር}} አብ ልጅ ከመነገር ከመመርመር ከራቀ፤ ከዘር ንጹሕ ከሚሆን ከ{{ድንግል ማርያም}} ከተወለደው ልደቱ በኋላም እርሱ በመለኮቱ {{እግዚአብሔር}} አብን ይተካከለዋል፤ ሰው በመሆኑም እኛን ይምስላል፤ ከመለኮቱ ባሕርይ አስገኝቶ ሥጋን ወደ እኛ አላመጣም፤ የመለኮቱ መገኘትም የሥጋው ባሕርይ በተፈጠረ ጊዜ አይደለም፤ ተአምራት ማድረግ፤ መከራ መቀበል ለማለኮቱ ለትስብእቱ የሚስማማ፤ የተናገረው ነገርም የእርሱ ገንዘብ እንደሆነ እንናገራለን፤ ከተዋሕዶ በኋላም በማይገባ ወደ ሁለት ባሕርያት ወደ ሁለት አካላት፤ ወደ ሁለት ገጻት ወደ ሁለት ግብራት አንለያየውም፤ ዛሬም ሁል ጊዜም አንድ {{ክርስቶስ}} እንደሆነ እንናገራለን እንጂ።' },
          { n: '፲፭', t: 'ሥጋን የተዋሐደ {{እግዚአብሔር}} ቃል አንድ አካል፤ አንድ ባሕርይ እንደሆነ እናምናለን፤ ሳይለያዩ አንድ አካል፤ አንድ ባሕርይ ከማለት በቀር ሁለት ባሕርያት ብለው ሊያመሰግኑ የማይሹ ንጹሐን አባቶቻችን በማስተዋል እንደ ጻፉ ሁለት አካል ሁለት ባሕርይ ብለን አናመሰግንም።' },
          { n: '፲፮', t: 'የማትለወጥ ሃይማኖትን ለማስረዳት ይሆን ዘንድ፤ በጎላ በተራዳ ነገር ስለ ፈጣሪያችን የምናስተምረው ይህ ነው፤ አባቶቻችን ከጭንጫ ላይ የመሠረቱት ጽኑ ሐዋርያዊ ተስፋ ይህ ነው፤ ይህችውም ቅድስት ቤተ ክስቲያን ናት።' },
          { n: '፲፯', t: 'ጌታችን ፈጣሪያችን {{ክርስቶስ}} ጽነት በሌለባት በቀናች አነጋገር እንደ ምእምናን ትምህርት እንደ ቤተ ክርስቲያን ሥርዓት በእውነት ቃል ቤተ ክርስቲያን ሥራ ስትሠራባት ልትኖር ይህችን የቀናች ሃይማኖት ያለመለወጥ እስከ ፍጻሜ ዘመን በቤተ ክርስቲያን ላይ ያጽናት።' },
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

export default function QozmosScreen() {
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
        <Text style={styles.bannerTitle}>ሃይማኖተ አበው ዘቅዱስ ቆዝሞስ</Text>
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