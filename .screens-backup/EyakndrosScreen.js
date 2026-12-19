import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

// {{ ... }} = highlighted words, r = scripture references
const CHAPTERS = [
  {
    n: '፵፫',
    sections: [
      {
        n: '፩',
        verses: [
          { n: '፩', t: 'ወደ ኤላ ኤጲስ ቆጶስ ወደ ቅዱስ ሳዊርያኖስ በላከው በደገኛው መልእክቱ የሮም ሊቀ ጳጳሳት አዮክንድዮስ እንዲህ አለ።' },
          { n: '፪', t: '{{እግዚአብሔር}} ከሰማይ በወረደ ጊዜ በእመቤታችን በቅድስት {{ድንግል ማርያም}} ማሕፀንም በአደረ ጊዜ፤ ከርሷም ሥጋን ነፍስን ነሥቶ ሰው በሆነ ጊዜ ከሰማይ ሥጋን ይዞ አልመጣም፤ መለኮቱም ከምድር አልተገኘም፤ ቀዳማዊ አምላክ ነው እንጂ።' },
          { n: '፫', t: 'እርሱም ሥጋውን በድንግል ማሕፀን ፈጠረ፤ ሥጋውንም በመፍጠር ማንም ማን አጋዥ አልሆነውም እርሱ ራሱ ፈጠረው እንጂ።' },
          { n: '፬', t: 'ሥጋ በሠራው ሥራ ሁሉ መለኮት አንዲት ሰዓት ስንኳን በማናቸውም ሥራ ከርሱ እንዳልተለየ እናምናለን፤ ጌታችን መድኃኒታችን ሰው በሆነ ጊዜ መለኮቱን ከሥጋ ጋር በተዋሕዶ አንድ እንደ አደረገ እናምናለን።' },
          { n: '፭', t: 'መለኮትም ከትስብእት ጋር ከተዋሐደ በኋላ ከሥራ በማናቸውም ሥራ አንድነታቸው ፈጽሞ አልተለየም፤ መለየት የለባቸውምና ለመለኮት ጥንት እንደሌለው ከትንሣኤው በኋላ ለትስብእትም እንዲሁ ፍጻሜ የለውም።', r: 'ዕብ ፲፫፥፰።' },
          { n: '፮', t: 'መለኮት በማይመረመር ተዋሕዶ ከሥጋ ጋር አንድ ሆኖ ከድንግል ወተትን ጠባ የመለኮት መገኘት {{እግዚአብሔር}} ቃል በዮሐንስ እጅ ይጠመቅ ዘንድ ወደ ዮርዳኖስ ሔዶ የአብ ቃልም ከሰማይ ከተነገረለት ዮሐንስም ከሰማ ወዲህ ነው አትበል እንዲህ አይደለም፤ ጥንት ሳይኖረው በእመቤታችን በቅድስት {{ድንግል ማርያም}} ማሕፀን በአደረ ጊዜ ሥጋ ከመለኮት ጋር በተዋሕዶ አንድ ሆነ እንጂ መለኮትም ትስብእትን መለወተ፤ መለየት በሌለበት ተዋሕዶ ተዋሐደው እንጂ።' },
          { n: '፯', t: 'በመስቀል ተሰቅሎ ሳለ ለመለኮት ከሥጋ መለየት የለበትም፤ አንዲት ሰዓት የዐይን ጥቅሻ ያህል ስንኳ ቢሆንም መለኮት ከትስብእት አልተለየም፤ በመቃብር ውስጥ ሳለም መለኮት ከትስብእት አልተለየም።' },
          { n: '፰', t: 'ከእመቤታችን ከቅድስት {{ድንግል ማርያም}} በነሣው ሥጋም ወደ ሰማይ ዐረገ በአባቱ ዕሪና ተቀመጠ፤ የቀና ሃይማኖት ይህ ነው።' },
          { n: '፱', t: 'እንዲህ ብሎ የማያምን ቢኖር ሐዋርያት የሰበሰቡዋት ቅድስት ቤተ ክርስቲያን ትለየዋለች፤ ፈጣሪዋ {{እግዚአብሔርም}} ይለየዋል።' },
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

export default function EyakndrosScreen() {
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
import React from "react";
import HaymanoteReaderTemplate from "../components/HaymanoteReaderTemplate";

// Text transcribed from the reader screenshots. [[..]] marks words shown in red in the source.
const EYAKNDROS_SECTIONS = [
  {
    id: "eyakndros_1",
    bannerTitle: "ሃይማኖተ አበው ዘቅዱስ አዮክንድዮስ።",
    chapterLabel: "ክፍል ፩።",
    paragraphs: [
      "፩ ፤ ወደ ኤላ ኤጲስ ቆጶስ ወደ ቅዱስ ሳዊርያኖስ በላከው በደገኛው መልእክቱ የሮም ሊቀ ጳጳሳት አዮክንድዮስ እንዲህ አለ።",
      "፪ ፤ [[እግዚአብሔር]] ከሰማይ በወረደ ጊዜ በእመቤታችን በቅድስት [[ድንግል ማርያም]] ማሕፀንም በአደረ ጊዜ፤ ከርሷም ሥጋን ነፍስን ነሥቶ ሰው በሆነ ጊዜ ከሰማይ ሥጋን ይዞ አልመጣም፤ መለኮቱም ከምድር አልተገኘም፤ ቀዳማዊ አምላክ ነው እንጂ።",
      "፫ ፤ እርሱም ሥጋውን በድንግል ማሕፀን ፈጠረ፤ ሥጋውንም በመፍጠር ማንም ማን አጋዥ አልሆነውም እርሱ ራሱ ፈጠረው እንጂ።",
      "፬ ፤ ሥጋ በሥራው ሥራ ሁሉ መለኮት አንዲት ሰዓት ስንኳን በማናቸውም ሥራ ከርሱ እንዳልተለየ እናምናለን፤ ጌታችን መድኃኒታችን ሰው በሆነ ጊዜ መለኮቱን ከሥጋ ጋር በተዋሕዶ አንድ እንደ አደረገ እናምናለን።",
      "፭ ፤ መለኮትም ከትስብእት ጋር ከተዋሐደ በኋላ ከሥራ በማናቸውም ሥራ አንድነታቸው ፈጽሞ አልተለየም፤ መለየት የለባቸውምና ለመለኮት ጥንት እንደሌለው ከትንግሔው በኋላ ለትስብእትም እንዲሁ ፍጻሜ የለውም። ዕብ ፲፫፥፰።",
      "፮ ፤ መለኮት በማይመረመር ተዋሕዶ ከሥጋ ጋር አንድ ሆኖ ከድንግል ወተትን ጠባ የመለኮት መገኘት [[እግዚአብሔር]] ቃል በዮሐንስ እጅ ይጠመቅ ዘንድ ወደ ዮርዳኖስ ሔዶ የአብ ቃልም ከሰማይ ከተነገረለት ዮሐንስም ከሰማ ወዲህ ነው አትበል እንዲህ አይደለም፤ ጥንት ሳይኖረው በእመቤታችን በቅድስት [[ድንግል ማርያም]] ማሕፀን በአደረ ጊዜ ሥጋ ከመለኮት ጋር በተዋሕዶ አንድ ሆነ እንጂ መለኮትም ትስብእትን መለወጥ፤ መለየት በሌለበት ተዋሕዶ ተዋሐደው እንጂ።",
      "፯ ፤ በመስቀል ተሰቅሎ ሳለ ለመለኮት ከሥጋ መለየት የለበትም፤ አንዲት ሰዓት የዐይን ጥቅሻ ያህል ስንኳ ቢሆንም መለኮት ከትስብእት አልተለየም፤ በመቃብር ውስጥ ሳለም መለኮት ከትስብእት አልተለየም።",
      "፰ ፤ ከእመቤታችን ከቅድስት [[ድንግል ማርያም]] በነሣው ሥጋም ወደ ሰማይ ዐረገ በአባቱ ዕሪና ተቀመጠ፤ የቀና ሃይማኖት ይህ ነው።",
      "፱ ፤ እንዲህ ብሎ የማያምን ቢኖር ሐዋርያት የሰበሰቡዋት ቅድስት ቤተ ክርስቲያን ትለየዋለች፤ ፈጣሪዋ [[እግዚአብሔርም]] ይለየዋል።",
    ],
  },
];

export default function EyakndrosBatch2Screen({ route, userId = "guest" }) {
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
        <Text style={styles.bannerTitle}>ሃይማኖተ አበው ዘቅዱስ አዮክንድዮስ</Text>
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
    <HaymanoteReaderTemplate
      screenKey="eyakndros"
      title="ሃይማኖተ አበው ዘቅዱስ አዮክንድዮስ።"
      sections={EYAKNDROS_SECTIONS}
      userId={route?.params?.userId || userId}
    />
  );
}
