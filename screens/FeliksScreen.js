import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

// {{ ... }} = highlighted words, r = scripture references
const CHAPTERS = [
  {
    n: '፴፮',
    sections: [
      {
        n: '፩',
        verses: [
          { n: '፩', t: 'የከበረ ሰማዕት ሊቀ ጳጳሳት ፊልክስ የምሥጢረ ሥላሴን የምሥጢረ ሥጋዌን ነገር በተናገረበት ድርሳኑ እንደዚህ አለ።' },
          { n: '፪', t: 'እኛስ ሕማም ሞት ለመለኮት የባሕርዩ እንደ ሆነ የሚያስቡትን እናወግዛለን፤ የተሰቀለው {{ክርስቶስ}} መለኮት የተለየው ዕሩቅ ብእሲ ነው የሚል፤ በተዋሕዶ ሰው የሆነው {{እግዚአብሔር}} ቃል ከሦስቱ አካላት አንዱ አካል እንደሆነ እኛ እንደምናምን የማያምን ቢኖር እናወግዘዋለን፤ {{እግዚአብሔር}} ቃል በመለኮት ሕማም ሳይኖርበት በሥጋ ታሟልና ንጹሐን አባቶቻችን እንደተናገሩ የሥጋ ሕማም ሞት ለርሱ ተነግሮለታልና።' },
        ],
      },
      {
        n: '፪',
        verses: [
          { n: '፫', t: 'ዳግመኛ ቅድመ ተዋሕዶ የነበረ የሁለቱን ባሕርያት ልዩነት፤ የሁለቱም ስም በጊዜው ሁሉ በሥራ፤ በአነጋገር ልዩ እንደነበረ ዕወቅ፤ እነዚህም መለኮትና ትስብእት ናቸው።' },
          { n: '፬', t: 'እንደዚህም ባልን ጊዜ ከተዋሕዶ በኋላ የምንለየው አይምሰላችሁ፤ የመለኮትን ባሕርይ የትስብእትን ባሕርይ እናስረዳለን እንጂ፤ ዳግመኛም ቃል ባሕርያችንን በተዋሐደ ጊዜ ከመለኮቱ ባሕርይ ሥጋ ወደመሆን እንዳልተለወጠ እናውቃለን።' },
          { n: '፭', t: '{{ክርስቶስ}} በሐዲስ ግብር (በጎድረት በውላጤ) አልመሰለንም፤ በማይመረመር ተዋሕዶ ባሕርያችንን በሕርይ አድርጎ ነው እንጂ።', r: 'ዮሐ ፩፥፩-፲፬። ቆላ ፪፥፫ እና ፱።' },
        ],
      },
      {
        n: '፫',
        verses: [
          { n: '፮', t: 'ዳግመኛ መከራ የተቀበለ ይህ ቅዱስ ፊልክስ በፈጣሪያችን በ{{ኢየሱስ ክርስቶስ}} ዛሬ እናምናለን አለ።' },
          { n: '፯', t: 'ሰው የሆነ {{የእግዚአብሔር}} ቃል አንድ አካል አንድ ገጽ አንድ በሕርይ እንደሆነ እናምናለን፤ ዳግመኛም ያለዘር መፀነሱን እናምናለን።', r: 'ኢሳ ፯፥፲፬። ማቴ ፩፥፲፰-፳፫። ሉቃ ፩፥፳፮-፴፰።' },
          { n: '፰', t: 'በሥጋ መወለድ በመስቀል መከራ በመቀበል መሞት መነሣት ገንዘቡ የሆነ እርሱ {{እግዚአብሔር}} ቃል ነው።', r: 'ዮሐ ፲፰፥፴፯።' },
          { n: '፱', t: 'ስለዚህም በመስቀል ላይ ሳለ ከጥንት ጀምሮ በመቃብር ያሉ ሙታንን ሁሉ አስነሣ፤ ለአባቱ ተቀዳሚ ተከታይ የሌለው አንድ ነው፤ በሰማይ ሳለ በምድር ያለ እርሱ ነው፤ እርሱ የሚታይ ሲሆን የማይታይ ነው።', r: 'ማቴ ፳፯፥፶፩-፶፫። ቆላ ፩፥፲፮። ዮሐ ፫፥፲፫። ሮሜ ፲፥፮-፯።' },
          { n: '፲', t: 'ዓለም ሳይፈጠር ከ{{እግዚአብሔር}} አብ የተወለደው በኋላ ዘመን በእመቤታችን በቅድስት {{ድንግል ማርያም}} ማኅፀን ያደረ እርሱ ነው፤ እርሱ ሰውም ቢሆን አንድ አካል አንድ ገጽ አንድ ባሕርይ ነው፤ እንዲህ አንድ አካል አንድ በሕርይ ብሎ የማያምነውን የማይታመነውን እናወግዛለን።' },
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

export default function FeliksScreen() {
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
        <Text style={styles.bannerTitle}>ሃይማኖተ አበው ዘቅዱስ ፊልክስ</Text>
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