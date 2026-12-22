import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

// {{ ... }} = highlighted words, r = scripture references
const CHAPTERS = [
  {
    n: '፺፪',
    sections: [
      {
        n: '፩',
        verses: [
          { n: '፩', t: 'የአንጾኪያ ሊቀ ጳጳሳት ቅዱስ ቴዎዶስዮስ ወደ እስክንድርያው ሊቀ ጳጳሳት ወደ ቅዱስ አባ ሚካኤል ብላ በላከው መልእክቱ በእውነት አንድ አምላክ በሚሆን፤ በምናውቀው በአብ በወልድ በመንፈስ ቅዱስ በቃል በልቡና እናምናለን አለ፤ አንድ ባሕርይ አንድ ጌትነት አንድ ኀይል አንድ አገዛዝ አንድ ሥራ ናቸው።' },
          { n: '፪', t: 'የሚሰገድላቸው ሦስቱ ስሞች የማይቀላቀሉ ሦስቱ አካላት በአንድ ፈቃድ በአንድ ጌትነት በአንድ ሥልጣን በአንድ ሥራ ጸንተው የሚኖሩ እንደሆኑ እንታመናለን፤ ከእርሱ አንዱንም አንዱን በተለየ አካሉ ብናውቀው፤ እርሱስ አስገኝ ገዢ የነበረ ያለ የሚኖር ነው፤ እናውቀዋለን፤ አንድ አምላክ ነው።' },
          { n: '፫', t: 'ሰዎች ሌላ ህላዌን እንደ አስተማሩ፤ ነገር በማብዛት አእምሮ በማጣት የምናስተምር አይደለም፤ በሥራ፤ በመለኮት በባሕርይ አንድ እንላለን እንጂ፤ አይሁድና ሰባልዮስ እንደ ሚያምኑት እምነት አንድ አካል አንልም፤ እውነተኛውን በመረዳትም ከአይሁድ ክሕደት፤ ሰባልዮስ ከሚያምነው እምነትም (አንድ ገጽ ከማለት) እንራቅ፤ እርሱ ሦስቱም አንድ አካል እንደሆኑ ከእነርሱ አንዱም አንዱ በአካል ልዩ እንዳይደለ በአፉም በልቡም ያምናልና።' },
          { n: '፬', t: 'እኛስ ሦስቱ በሦስትነት እንዳምናለን የሦስትነታቸውም በባሕርይ፤ በመለኮት አይደለም፤ በተለዩ እካላት ነው እንጂ፤ ክሕደቱ የጸና፤ ስሙ የከፋ አርዮስ እንደሚታመናቸው አረማውያንም እንደሚያመልኳቸው ብዙ አማልክት አሉ ከማለት ፈጽመን እንራቅ፤ ዳግመኛም ጽኑዓን አካላት በየራሳቸው እንዳሉ እናምናለን፤ የአብ አካል ወላዲ፤ የወልድ አካል ተወላዲ፤ ያመንፈስ ቅዱስ አካል ሠራጺ ነውና።' },
          { n: '፭', t: 'የአካላትም ልዩነት ባሕርይን አይከፍልም፤ ሦስቱ በአካል ይለያሉ እንጂ በእርሱም ይታወቃሉ፤ ለአብ ልጅ አለውና፤ እርሱ ግን አልተዋሐደም፤ አልሠረጸም፤ ወልድ ተወለደ፤ መንፈስ ቅዱስም ሠረጸ፤ ዳግመኛም በአውናምዮስ ትምህርት አንድ እንዳንሆን፤ የሚታመም ሥጋ ለመለኮት አካል ሁለተኛ እንደ ሆነ ማመንን ከሃይማኖታችን ፈጽመን እናርቅ፤ እርሱ መለኮትን ትስብእት፤ ትስብእትን መለኮት ይላልና።' },
          { n: '፮', t: 'የባሕርይ አምላክነትን ከሌላ ላልተሾመ ለአብ ሰጥተን እንናገራለን፤ አስገኝ ይባላል፤ አስስገኝም እንደ ሆነ ይታወቃል፤ ጥንቱም ብርሃን ነቅዕ እንደ መሆኑ አስገኝ ነው፤ የተወለደ አይደለም፤ ለተወለደ ለወልድም የባሕርይ አምላክነትን ሰጥተን እንናገራለን፤ እንዲሁ ከሌላም አልተሾመም፤ ሁሉን ፈጥሮ የሚገዛ ነው እንጂ፤ ከአብ ለተገኘ ከሌላ ላልተሾመ ለመንፈስ ቅዱስ የባሕርይ አምላክነትን እንናገርለታለን፤ ፍጹማን የሚሆኑ ሦስቱ በአካል ፍጹም ሦስት እንደሆኑ እናምናለን።' },
          { n: '፯', t: 'በመንፈስ ቅዱስ ተቃኝተው የሚኖሩ በኒቅያ አገር የተሰበሰቡ እነዚያ ሦስት መቶ አሥራ ስምንት ንጹሐን አባቶች አቅንተው እንደ ወሰኑ በዚህ ሃይማኖት ወሰን ብቻ አምላክ በአናገረው ቃልና ሥርዓትም ጸንተን እንኑር፤ ከዚህ ዘመን አኗኗር በሞት አስክለይ ድረስ በዚህ እውነት በቀናችውም የሃይማኖት ትምህርት በእርሱ ጸንቼ እንድኖር፤ ለእሱም ጠባቂ እንድሆን እጸልያለሁ።' },
          { n: '፰', t: 'ይህንንም ሃይማኖት መንፈስ ቅዱስን የካዱትን፤ እውነትን ሕግን የለወጡትን ሊከራከሩ በንጉሡ መዲና በቍስጥንጥንያ የተሰበሰቡ መቶ ሃምሳ ሊቃውንት አስረድተዋል፤ ሃይማኖትን ያስረዱ እሊህ መቶ አምሳው ብቻ አይደሉም፤ የሰው ግዙ የሆነ የንስጥሮስን ሃይማኖት ያርቁ ዘንድ በኤፌሶን የተሰበሰቡ ሁለት መቶ ቅዱሳን ሊቃውንትም አስረዱ እንጂ።' },
          { n: '፱', t: 'ከእነዚህም ጋር ዐላዋቂ፤ ከሐዲ ልዮን የጻፈውን፤ የኬልቄዶን ጉባኤ የወሰነውን ሃይማኖት ሊያጠፋ የወደደ፤ {{እግዚአብሔርን}} በማምለክ ጸንቶ የሚኖር ዘይኑን ንጉሥ የሰበሰባት የቤተ ክርስቲያን ጉባኤ የጻፈችውንም እቀበላለሁ፤ ከአብ የተወለደ ዓለም ሳይፈጠር የነበረ፤ አባት ከሌለው አባት የተገኘ ተቀዳሚ ተከታይ የሌለው ልጅ ከአብ ጋርመረ በቅድምና የነበረ፤ ከእርሱም ጋር አንድ ባሕርይ የሚሆን፤ ከብርሃን የተገኘ ብርሃን፤ የማይለወጥ ሕያው አምላክ፤ የማይታይ ሁሉ በሥልጣኑ የተፈጠረ፤ ሁሉ በእርሱ ጸንቶ የሚኖር የአብ ቃል በኋላ ዘመን በኋላ ቀን በጊዜው ሁሉ ድንግል ከምትሆን ከቅድስት {{ማርያም}} በግብረ መንፈስ ቅዱስ ፍጹም ሰው እንደሆነ የምትናገር፤ የምታውቅ ነፍሰ ያለችው፤ የእኛ ባሕርይ ያለ መለወጥ፤ ያለ መቀላቀል ነሥቶ ሕፃናት በሚገኙበት አካል እንደ ተፀነሰ እምናለሁ።' },
          { n: '፲', t: 'የእኛን ባሕርይ ገንዘብ አደረገ፤ ተዋሕዶ የሚገባ እንደ መሆኑ ሳይለወጥ በተዋሕዶ ጸንቶ አለ፤ የእኛን ባሕርይ ነሥቶ ስለ እኛ ሰው በሆነ ጊዜም ከባሕርዩ አልተለወጠም፤ በተዋሕዶ ምሥጢር ከእኛ የነሣውንም ባሕርይ፤ በአካል በባሕርይ ተዋሕዶ ገንዘብ አደረገው።' },
          { n: '፲፩', t: 'ዘመን ሳይቀድመው፤ ሳይወሰን {{ከእግዚአብሔር}} አብ የተወለደ እርሱ ነው፤ በማይመረመር ምሥጢር ከድንግል ሁለተኛ ልደትን በሥጋ የተወለደ እርሱ ብቻ ነው፤ ስለዚህም የወለደች ንጽሕት ድንግል በእውነት በድንግልና ጸንታ ኖረች፤ እርስዋም {{እግዚአብሔር}} ቃልን የወለደች እንደሆነች እናምናለን፤ ወላዲተ አምላከ እንደሆነች እንዲህ በጎላ በተረዳ ነገር እናውቃታለን።' },
          { n: '፲፪', t: 'በሥጋ ከእርስዋ የተወለደው እርሱ ፍጹም አምላክ ነው፤ ፍጹም ሰው ነው፤ ከሁለት አካላት አንድ አካል እንደሆነ ከሁለት ባሕርያትም አንድ ባሕርይ እንደሆነ እናውቀዋለን፤ ከተዋሕዶ በኋላም እርሱ አንድ ወልድ፤ አንድ ገዥ አንድ {{ክርስቶስ}} ነው።' },
          { n: '፲፫', t: 'ሰው ከመሆኑ አስቀድሞ፤ ሰው ከሆነ በኋላም ከአብ ጋር በባሕርይ አንድ የሚሆን የተመሰገነ እርሱ በእውነት ከሦስት አካላት አንዱ አካል ነው፤ እርሱ ለሥላሴ በቍጥር አራተኛ አልሆነምና ከአብ ባሕርይ የተገኘ ስለሆነ የማይታምም ነው፤ ዳግመኛም ባሕርያችንን ነሥቶ ሰው ሆነ፤ በሥጋ የሚታመም እንደሆነ እናውቃለን፤ {{የእግዚአብሔር}} ቃልስ በባሕርየ መለኮቱ አይታመምም፤ ከእኛ ባሕርይ በነሣው ሥጋ እንደ እኛ ታመመ እንጂ።' },
          { n: '፲፬', t: 'ስለዚህም አንድነትን ሦስትነትን የተናረ ጎርጎርዮስ አስረድቶ መሰከረ፤ እርሱስ ከእኛ በነሣው ሥጋ ታመም እንጂ በመለኮቱ የማይታመም ነው፤ አንዱ እርሱ ብቻ ተአምራትን ያደርጋል እርሱ ብቻ መከራን ይቀበላል አለ፤ ኃጢአት የሌለበት እርሱ የእኛን ሕማም በተዋሕዶ ገንዘብ አደረገ፤ በሚታመም በሚሞት ሥጋ በፈቃዱ ተቀበለው፤ ይኸውም በምትናገር በምታውቅ ነፍስ ሕያው የሚሆን ከእኛ በሕርይ የተገኘ ሥጋ ነው።' },
          { n: '፲፭', t: 'ይታመም ዘንድ በተጋባው በሥጋው ነውና የሌለበትን ሕማም በፈቃዱ በእውነት ተቀበለ እንጂ፤ በምትሐት እንዳልታመመ እናገራለሁ፤ እንደ ሕማሙ ሞትንም በመስቀል ላይ ተቀበለ፤ ለአምላክነቱ በሚገባ ድንቅ በሚያሰኝ ትንሣኤውም የጌትነቱን ሥልጣን ገለጠ ሥጋውንም የማይሞት አደረገ፤ ከኃጢአት በራቀ በንጹሕ ማሕፀን በተዋሐደው ጊዜ ለመለኮት ገንዘብ ስለሆነ በሥራው ሁሉ አይለወጥም።' },
          { n: '፲፮', t: 'የታዋሐዱ የእነዚህን የመለኮትንና የትስብእትን ባሕርይ ካወቅን አንድ ባሕርይ የሆኑትን ሁለት ባሕርይ በማለት አንለያያቸውም፤ የመለኮትና የትስብእት ተዋሕዶ እንዳይፈርስ የማይለይ የማይከፈል፤ የዚህ የአንዱ ሥራ ሁለት ባሕርይ አይሆንም።' },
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

export default function Tewodosyos3Screen() {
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
        <Text style={styles.bannerTitle}>ሃይማኖተ አበው ዘቅዱስ ቴዎዶስዮስ</Text>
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