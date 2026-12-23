import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

// {{ ... }} = highlighted words, r = scripture references
const CHAPTERS = [
  {
    n: '፻፲፮',
    sections: [
      {
        n: '፩',
        verses: [
          { n: '፩', t: 'የተመሰገነ ልጅ የዘካርያስ ልጅ የዐደይ ልጅ አባታችን ይህያ ዘካርያስ ስለ ንስጥሮሳውያን መልስ አድርጎ ወደ ተወደደ ልጅ ወደ ቸር አባት በላከው መልእክቱ እኛ የያዕቆብ ወገኖች {{እግዚአብሔር}} ቃል ሰው ስለ መሆኑ በምናምነው ሃይማኖታችን ቀዳማዊ የሚሆን {{የእግዚአብሔር}} ልጅ {{የእግዚአብሔር}} ቃል እሱ ከሰማይ ወርዶ በግብረ መንፈስ ቅዱስ ከቅድስት {{ድንግል ማርያም}} ሰው ሆነ ብለን ነው አለ፤ ተወልዶም ለሰው ሁሉ ቤዛ ሆኖ ተሰቀለ ታመመ ሞተ ተቀበረ ከሙታንም ተለይቶ ተነሥቶ ወደ ሰማይ ዐረገ።', r: '፩ ቆሮ ፲፭፥፫-፭።' },
          { n: '፪', t: 'ሰው ሆነ የማለትም ትርጓሜው የምታውቅ የምትናገር ነፍስ ያለችው ፍጹም ሰው ሆነ ማለት ነው፤ የባሕርይ መፋለስ መለወጥ ሳይኖር በአካላትም መደባለቅ መቀላቀል ሳይኖር ከኃጢአት ብቻ በቀር እኛን የሚመስል ሥጋን ነሣ፤ ሥጋም ከነፍስ ጋር አንድ ሆኖ እንዲኖር እሱም አንድ ባሕርይ እንደሆነ እናውቀዋለን።' },
          { n: '፫', t: 'ሁሉን የፈጠረ ከአባቱ ጋር በቅድምና የነበረ {{የእግዚአብሔር}} ልጅ ሰው ሆኖ ከእመቤታችን ከቅድስት {{ድንግል ማርያም}} ተወለደ፤ መሥዋዕት እሱ በድንግል ማሕፀን አደረ፤ በመለኮቱ አይዳሠሥ የነበረ ዛሬ ሥጋን ለብሶ ተዳሠሠ፤ በልቡና ከመመርመር የራቀ ሕሊና የማይመረምረው ድንቅ በሚሆን ተዋሕዶ ነፍስን ሥጋን ነሥቶ ሰው ሆነ፤ በሥጋ ታመመ ሞተ መለኮቱ ግን የማይታመም የማይሞት ነው፤ መለወጥ መፋለስ የለበትም፤ እሱ ፍጹም አምላክ እሱ ፍጹም ሰው ነው ስለዚህም አንድ ባሕርይ አንድ አካል አንድ ገጽ ሊባል ይገባዋል።' },
          { n: '፬', t: 'ከተዋሕዶ በኋላ ግን የተለያዩ ሁለት ባሕርያት ሁለት አካላት አይባልም፤ በፈጣሪያችን በ{{ክርስቶስ}} የምናምነው እምነት ይህ አንድ ባሕርይ ማለት ነው፤ {{ክርስቶስ}}ም ማለት በያዕቆባውያን ዘንድ አንድ ባሕርይ አንድ አካል አንድ ገጽ ማለት ነው፤ ሃይማኖታቸው የቀና የያዕቆባውያን እምነት እንዲህ ነው፤ ለዘላለሙ {{ለእግዚአብሔር}} ክብር ምስጋና ይግባው አሜን።' },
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

export default function ZekariasYihyaScreen() {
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
        <Text style={styles.bannerTitle}>ሃይማኖተ አበው ዘዘካርያስ ይህያ</Text>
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