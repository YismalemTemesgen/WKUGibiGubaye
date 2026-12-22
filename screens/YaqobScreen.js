import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

// {{ ... }} = highlighted words, r = scripture references
const CHAPTERS = [
  {
    n: '፹፰',
    sections: [
      {
        n: '፩',
        verses: [
          { n: '፩', t: 'ሥሩግ በተባለች ሀገር ኤጲስ ቆጶስነት የተሾመ ቅዱስ ያዕቆብ የልደቱን የፅንሰቱን ነገር በተናገረበት ድርሰት እንዲህ አለ፤ {{የእግዚአብሔር}} ልጅ ሆይ መወለድህ አንዲህ ድንቅ ነው።' },
          { n: '፪', t: 'በሴቶች ማኅፀን ሳሉ ሕዋሳትን ፈጥሮ ንኡሳን ሕፃናትን በማኅፀን በየጥቂቱ የሚያሳድግ የሕፃናት ፈጣሪ የራስ ቅልን ፈጥሮ በፈጸመ ጊዜ ጌትነቱ የሚገለጥበት የራስ ጠጉርም ተፈጥሮ በተፈጸመ ጊዜ እርሱ ባወቀ ሕዋሳትን በየመልካቸው አንድ አድርጎ ከራስ ጠጉር እስከ እግር ጥፍር ያለውን ፍጹም አካል ፈጥሮ በጨረሰ ጊዜ ፍጹም አካሉን በማኅፀን ቀረጸ፤ መልክአ ሰብእን ፍጹም አደረገ፤ ነፍስ ያለው ሥጋውን ፈጥሮ ፈጸመ በአምላክነት ክብርም አጸናው።', r: 'ዮሐ ፩፥፲፬። ሮሜ ፩፥፫-፭።' },
          { n: '፫', t: 'መንፈስ ቅዱስ በሥጋ በነፍስ አንጽቶ ያድርብሻል፤ ኀይለ ልዑል ወልድም ከሦስቱ ግብራት ይከለክልሻል ብሎ መልአክ ለቅድት ድንግል የነገራትን ነገር በተረጐመበት በዚህ ድርሳን ይህ የሥሩግ ኤጲስ ቆጶስ ያዕቆብ ዳግመኛ እንዲህ አለ፤ ትንንሽ ሕፃናትን የሚፈጥር እርሱ ይዋሐደው ዘንድ ሥጋን ካንቺ ፈጠረ፤ ልጆችን የፈጠረ እርሱ በማኅፀንሽ አደረ፤ ፀነስሺው በንጽሕት ማኅፀንሽ ሥጋን ተዋሐደ፤ የሥጋ ሕይወት የምትሆን ነፍስንም በማኅፀንሽ ፈጥሮ ተዋሐደ።', r: 'ሉቃ ፩፥፳፮-፴፱።' },
        ],
      },
      {
        n: '፫',
        verses: [
          { n: '፬', t: 'የሚያድን የሕማሙን ሰው የመሆኑን ነገር በተናገረበት ድርሳኑ ዳግመኛ እንዲህ አለ፤ ኃጢአታችንን ለማስተስረይ መሥዋዕት የሆነ {{የእግዚአብሔር}} ልጅ ሕያው ቃል ወዮ ምን ይደንቅ።' },
          { n: '፭', t: 'ድንግል ታዝለው ታቅፈው ዘንድ በድንግል ማኅፀን ለርሱ ደረትን ፈጠረ፤ በፍዳ ተይዞ ተጎድቶ የነበረ የአዳምን ባሕርይ ገንዘብ አደረገ፤ የሚወደውን ደቀ መዝሙርንም በደረቱ አስጠጋው።', r: 'ሉቃ ፪፥፯ እና ፳፪-፳፭። ፲፭፥፭። ዮሐ ፲፫፥፳፭።' },
          { n: '፮', t: 'ሥጋ የሌለው እርሱ ሰው ልሁን ባለ ጊዜ ሥጋን ነሣ ፈቃዳቸውን ይፈጽሙ ዘንድ በሥጋ ያዙት፤ የዕውሮችን ዓይን ያበራ ዘንድ አፍን ምራቅን ፈጠረ፤ አጋንንትን አስወጥቶ ይሰድ ዘንድ አንደትን ፈጠረ፤ በፍርድ ዓደባባይ ዐምደ ቄሣርን (መስቀል) ይታቀፍባቸው ዘንድ ሁለት ክንዶችን ፈጠረ።', r: 'ዮሐ ፱፥፮። ማር ፩፥፳፯።' },
          { n: '፯', t: 'ዳግመኛ ከጲላጦስ ግርፋትን ይቀበልበት ዘንድ ዥርባን ፈጠረ፤ ድንግል ዮሐንስን ወደ እርሱ ያስጠጋው ዘንድ ደረትን ፈጠረ፤ ያድነን ዘንድ የሰውነትን ሥራ ሁሉ ሠራ።', r: 'ኢሳ ፶፥፮። ዮሐ ፲፱፥፩።' },
        ],
      },
      {
        n: '፬',
        verses: [
          { n: '፰', t: 'በተናገርነው በዚህ ድርሳኑ የሥሩግ ኤጲስ ቆጶስ ያዕቆብ ዳግመኛ እንዲህ አለ፤ {{እግዚአብሔር}} ቃል በሚያስደንቅ ትሕትና ሰው ሆነ፤ የማይታዩ ረቂቃን መላእክት አደነቁ፤ በልዑል ዙፋኑ ለደቀ መዛሙርቱ ሲያገለግል ባዩት ጊዜ አገልጋዮች መላእክት ደነገጡ፤ ትሕትና ወደ አለበት ፍቅር የአሕዛብን እግረ ልቡና ያቀና ዘንድ ግሩም እሳት በትሕትና መገለጡን ባዩ ጊዜ ብርሃናት ደነገጡ።' },
          { n: '፱', t: 'አገልጋይ ይሆን ዘንድ ወዶ እዚህ ዓለም ከመጣ ከወልድ የተነሣ የአባቱ አገልጋዮች መላእክት እጅግ አደነቁ፤ በመለኮቱ ግን ማገልገል የለበትም በወገቡ የታጠቀውን ማድረቂያ አይተው መላእክት አደነቁ፤ ስሙ ከፀሐይና ከጨረቃ በፊት የነበረ እርሱ አገልጋይ ሆነ።', r: 'መዝ ፸፪ (፸፩)፥፭ እና ፲፯።' },
          { n: '፲', t: 'ሕያው ጌታን ሱራፌል ያመሰግኑታል፤ ቦታውን ግን አያውቁም፤ ሱራፌልን የፈጠረ እርሱ በራት ጊዜ ወገቡን ዘርፍ ባለው ዝናር ታጠቀ፤ እንዳያቃጥል በመፍራት የማይታይ እሳት ለሐዋርያት አገልጋይ ሆኖ አብነት ይሆናቸው ዘንድ የትሕትና ሥራን የሚሠራበትን ውኃ በኩስኩስት ቀዳ፤ የደቀ መዛሙርቱን አለቃ ጴጥሮስንም እግሩን ሊያጥበው ጠራው።', r: 'ኢሳ ፮፥፩-፬። ዮሐ ፲፫፥፬-፲፩።' },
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

export default function YaqobScreen() {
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
        <Text style={styles.bannerTitle}>ሃይማኖተ አበው ዘቅዱስ ያዕቆብ</Text>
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