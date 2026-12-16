import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

// {{ ... }} = highlighted words, r = scripture references
const CHAPTERS = [
  {
    n: '፷፱',
    sections: [
      {
        n: '፩',
        verses: [
          { n: '፩', t: 'የእስክንድርያ ሊቀ ጳጳሳት ቅዱስ ቴዎፍሎስ የሃይማኖትን ነገር ተናገረ፤ ሦስት መቶ አሥራ ስምንት ሊቃውንት በኒቅያ ጉባኤ አደረጉ ሕያው በጎ ጥበብ ኀይል አርአያ የሚሆን የሕያው ቃል አባት {{እግዚአብሔር}} አብ አንድ ነው ብለው አመኑ።', r: 'ኤፌ ፬፥፭።' },
          { n: '፪', t: 'ከአንድ {{እግዚአብሔር}} የተገኘ አንድ {{እግዚአብሔር}} አብን በመልክ የሚመስለው በባሕርይ በህልውና የሚተካከለው አንድ ወልድን ከወለደ ከፍጹም አብ የተገኘ ፍጹም ገዢ ፈጣሪ የሚሆን ቃል ለሁሉ የሚሆን ጥበብ ለፍጡራን በጎ ኀይል የሚሆን የባሕርይ ልጅ እርሱ ከማይታይ አብ የተገኘ የማይታይ ከማያልፍ አብ የተገኘ የማያልፍ ከማይሞት አብ የተገኘ የማይሞት ከቀዳማዊ አብ የተገኘ ቀዳማዊ ጌታችን {{ኢየሱስ ክርስቶስ}} አንድ ነው ብለው አመኑ።', r: 'ዮሐ ፲፬፥፱። ፩፡ቆሮ ፰፥፮። ቈላ ፩፥፲፭።' },
          { n: '፫', t: '{{ከእግዚአብሔር}} አብ የተገኘ በነቢያት አድሮ ያስተማረ ወልድን በመልክ የሚመስለው በባሕርይ የሚተካከለው ከፍጹም አብ የተገኘ ፍጹም የሚሆን ሕይወት ያለውን ሁሉ የፈጠረ እንዲያመሰግኑ የሚያደርግ ከሁሉ በላይ ያለ በሁሉ ምሉእ የሚሆን በሁሉ አድሮ የሚኖር መንፈስ ቅዱስ አንድ ነው ብለው አመኑ።', r: 'ዮሐ ፲፬፥፲፭። ፲፭፥፳፮። ግብ፡ሐዋ ፬፥፳፭። ፳፰፥፳፭። ፩፡ቆሮ ፲፪፥፩-፲፪።' },
          { n: '፬', t: 'በማያልፍ ጌትነት በማይከፈል መንግሥት ሦስቱ አንድ ናቸው ከሦስቱ ልዩ የለም ከሥላሴ ፍጡር የለም፤ ከሥላሴ ኑሮ ኑሮ የተገኘ የለም፤ ገዢና ተገዢ የለም፤ ቀድሞ ያልነበረ ኋላ የተገኘ የለም።' },
          { n: '፭', t: 'ወልድ ሳይኖር አብ ከአዝማን በዘመን ፈጽሞ አልነበረም፤ ወልድም ከመንፈስ ቅዱስ ተለይቶ በዘመን አልነበረም፤ ሳይለወጡ ሳይለዋወጡ በገጽ በመልክ ፍጹማን በሚሆኑ በሦስት አካላት ጥንት ሳይኖራቸው በዘመን ሁሉ የነበሩ፤ ፍጻሜ ሳይኖራቸው የሚኖሩ ናቸው እንጂ።', r: 'መዝ ፺ (፹፱)፥፪። ፺፫ (፺፪)፥፪። ፻፲፪ (፻፲፩)፥፳፭-፳፯። ሚል ፫፥፮።' },
        ],
      },
      {
        n: '፪',
        verses: [
          { n: '፮', t: 'የጳጳሳት አለቃ ይህ ቅዱስ ቴዎፍሎስ ሃይማኖቱን ከሦስቱ መቶ አሥራ ስምንት ሊቃውንት ጋር አንድ አድርጎ በተናገረበት በሃያ አንደኛው አንቀጽ ዳግመኛ እንዲህ አለ።' },
          { n: '፯', t: 'ሰው ሆኖ ከድንግል ተወለደ ከኃጢአት በቀር የኛን ሥራ ሁሉ በምሥራት መሰለን፤ ልዩ ድንቅ በሆነ ባሕርይ ሰው በሆነ ጊዜ በመታየቱ የሰውን ባሕርይ አከበረ።' },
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

export default function TewoflosScreen() {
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
        <Text style={styles.bannerTitle}>ሃይማኖተ አበው ዘቅዱስ ቴዎፍሎስ</Text>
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