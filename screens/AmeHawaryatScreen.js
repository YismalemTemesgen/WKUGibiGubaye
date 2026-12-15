import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

/* ------------------------------------------------------------------
   አመ ሐዋርያት  (ሃይማኖተ አበው – ሁለተኛው ንባብ)

   • Text is stored as data (SECTIONS) so the layout stays clean.
   • Words wrapped in {{ ... }} are shown in highlight colour
     (ኢየሱስ ክርስቶስ, እግዚአብሔር, ማርያም ...).
   • `r` = scripture references, shown under each verse in a small
     muted line so the main text stays easy to read.
   • Layout: ምዕራፍ ፩ → ክፍል ፩ / ክፍል ፪ (chips jump to each ክፍል).
------------------------------------------------------------------- */

const SECTIONS = [
  {
    n: '፩',
    verses: [
      {
        n: '፩',
        t: 'ሐዋርያት በእውነት ያስተማሩ የምሥጢረ ሥጋዌን የምሥጢረ ሥላሴን ነገር በተናገሩበት በዲድስቅልያ ዐሥራ ሁለቱ ሐዋርያት ጳውሎስ የጌታችን ወንድም የተባለ ያዕቆብ ሰባቱ ዲያቆናት ሰባ ሁለቱ አርድእት እንዲህ አሉ። የ{{እግዚአብሔር}} አገልጋዮች የሰላም ልጆች እኛም በእውነት ጸንተው ለሚታዘዙ ይህን የከበረ ትምህርት እናስተምራለን።',
        r: 'መዝ ፹፪ (፹፫)፥፩። ሮሜ ፰፥፳፮።',
      },
      {
        n: '፪',
        t: 'ሁሉን በፈጠረ በአንዱ አምላክ በጌታችን በፈጣሪያችን በመድኃኒታችን በ{{ኢየሱስ ክርስቶስ}} አባት በ{{እግዚአብሔር}} አብ እናምናለን በባሕርዩ አስገኝ ለውውና።',
        r: 'ዮሐ ፭፥፲፯ እና ፲፰። ፲፥፴። ማር ፲፪፥፳፱። ፩ ቆሮ ፰፥፮። መዝ ፯ (፲፱)፥፪።',
      },
      {
        n: '፫',
        t: 'አስቀድመን እንደተናገርን በዘመኑ ሁሉ በአስገኝነት ያለ እርሱ ብቻ ነው እንጂ ጥንት ፍጻሜ የለውም።',
      },
      {
        n: '፬',
        t: 'የማይለወጥ ብርሃን ገንዘቡ ነው። ወደርሱ መቅረብ የሚቻለው የለም።',
      },
      {
        n: '፭',
        t: 'ሁለት አይደለም ሦስትም አይደለም ተጨማሪም የለበትም ለዘለዓለም ጸንቶ የሚኖር አንድ ብቻ ነው እንጂ።',
        r: 'ኤፌ ፬፥፮።',
      },
      {
        n: '፮',
        t: 'የማይታወቅ የተሠወረ አይደለምና በኦሪት በነቢያት ፈጽመን አውቀነዋል እንጂ።',
      },
      {
        n: '፯',
        t: 'ሁሉን የፈጠረ ከሁሉ በላይ ያለ በፍጥረት ሁሉ ላይ ሥልጣን ያለው እንደሆነ።',
        r: 'ዘዳግ ፬፥፴፱። መዝ ፹፪ (፹፫)፥፩ እና ፯። ዕብ ፩፥፩። ራእ ዮሐ ፲፭፥፫-፬።',
      },
      {
        n: '፰',
        t: 'ዓለም ሳይፈጠር የተወለደ የጌታችን የፈጣሪያችን የመድኃኒታችን {{ኢየሱስ ክርስቶስ}} አባቱ {{እግዚአብሔር}} አብ አንድ ነው። ወልድ ዋሕድ ከርሱ ጋር ትክክል የሚሆን የባሕርይ አምላክ ነው።',
      },
      {
        n: '፱',
        t: 'ሥራዊትን ሊመታትን ሥልጣናትን ሁሉ የፈጠረ በኋላ ዘመን ሰው ይሆን ዘንድ የወደደ።',
      },
      {
        n: '፲',
        t: 'ያለዘርአ ብእሲ ንጽሕት ድንግል ከምትሆን ከእመቤታችን {{ማርያም}} ሥጋን የነሳ።',
        r: 'ገላ ፬፥፬። ቈላ ፩፥፲፭-፲፰። ዮሐ ፩፥፩-፲፬።',
      },
      {
        n: '፲፩',
        t: 'ኃጢአት ሳይሠራ እንደ ሰው በየጥቂቱ አደገ፤ በአንደበቱ ሐሰት የለበትም።',
        r: 'ሉቃ ፪፥፶፪። ኢሳ ፶፫፥፱። ዮሐ ፰፥፵፮። ፩ ጴጥ ፪፥፳፪።',
      },
      {
        n: '፲፪',
        t: 'ከዚህ በኋላ በሥጋ ታመመ፤ ሞተ፤ በሦስተኛውም ቀን ከሙታን ተለይቶ ተነሣ።',
      },
      {
        n: '፲፫',
        t: 'ወደላከው ወደአብ ወደሰማይ ዐረገ፤ ኃይል ባለው ዕሪና ተቀመጠ።',
        r: 'መዝ ፷፯ (፷፰)፥፬ እና ፭። ማር ፲፮፥፱-፳። ግብ ሐዋ ፩፥፱-፲፩።',
      },
      {
        n: '፲፬',
        t: 'ከአብ የተገኘ መንፈሰ ጽድቅ ጰራቅሊጦስን ሳላከልኝ፤ ዓለሙን ያዳነ፤ ከአብ ከወልድ ጋራ በቅድምና የነበረ።',
        r: 'ዮሐ ፲፭፥፳፮ እና ፲፮፥፯። ፩ ዮሐ ፭፥፮።',
      },
      {
        n: '፲፭',
        t: 'እንግዲህ {{እግዚአብሔር}} የፈጠረው ሁሉ ንጹሕ እንደሆነ ርኩስ እንዳይደለ እንናገራለን።',
        r: 'ዘፍ ፩፥፴፩። ፩ ጢሞ ፬፥፬-፭።',
      },
      {
        n: '፲፮',
        t: 'የሥጋ ሕይወት የምትሆን ነፍስ በሁሉ ንጽሕት ክብርት ናት።',
        r: 'ሮሜ ፰፥፲-፲፫።',
      },
      {
        n: '፲፯',
        t: 'እኛስ ግቢ ንጹሕ እንደሆነ መውለድም ርኩሰት እንደሌለበት እንናገራለን።',
        r: 'ዕብ ፲፫፥፬።',
      },
      {
        n: '፲፰',
        t: 'ሕዝብ ይበዛ ዘንድ {{እግዚአብሔር}} አዳምና ሔዋንን ፈጥሯልና።',
        r: 'ዘፍ ፩፥፳፯-፳፰። ማቴ ፲፱፥፬-፭።',
      },
      {
        n: '፲፱',
        t: 'ከሥጋ ጋራ የማትሞት የማትለወት (የማትፈርስ የማትበሰብስ) ነፍስ በሥጋችን እንዳለች ፈጽመን እንወቅ።',
        r: 'ማቴ ፲፥፳፰።',
      },
      {
        n: '፳',
        t: 'ሃይማኖትን የካዱ የመናፍቃን ሥራቸውን ሁሉ መለየትን ሁሉ፤ ሕግ መለወጥንም እነርሱ በኛ ዘንድ የተጠሉ ናቸውና።',
        r: '፪ ዮሐ ፩፥፯ እና ፲፭። ቲቶ ፩፥፲-፲፫። ፫፥፲።',
      },
      {
        n: '፳፩',
        t: 'ዳግመኛም የሞቱ የኃጥአንን የጻድቃንን ትንሣኤ እናምናለን፤ ሁሉ እንደ ሥራው የሚቀበልበት የፍርድ ቀን እንዳለ እናምናለን።',
        r: 'መዝ ፶፩ (፶፪)፥፲፱-፳፩። ማቴ ፲፮፥፳፯። ፪ ቆሮ ፭፥፲። ራእ ዮሐ ፳፥፲፪።',
      },
      {
        n: '፳፪',
        t: 'ዳግመኛም {{ክርስቶስ}} ሰው ከመሆኑ የተነሣ ምንም ምን ሕፀፅ እንደሌለበት እናምናለን፤ በእውነት ሰው የሆነ እርሱ {{እግዚአብሔር}} ቃል ነው እንጂ።',
        r: 'ዮሐ ፩፥፩-፲፬። ፩ ዮሐ ፩፥፩-፫።',
      },
      {
        n: '፳፫',
        t: 'ሊቀ ካህናት እርሱ ሰውን ከ{{እግዚአብሔር}} ጋር አስታረቀ።',
        r: 'ዕብ ፪፥፲፯ እና ፲፰።',
      },
      {
        n: '፳፬',
        t: 'እንግዲህ እንደ አይሁድ አንገዘር ኦሪትን ነው ያችን የሚፈጽም እንደመጣ እናውቃለን።',
        r: 'ማቴ ፭፥፲፯-፳። ሮሜ ፲፥፬። ፲፭፥፰ እና ፳፮-፳፯።',
      },
      {
        n: '፳፭',
        t: 'ሰዎች ሁሉ የእርሱን መምጣት ተስፋ የሚያደርጉት ከይሁዳ ከዕሴይ ባሕርይ የተገኘ ሥልጣን የባሕርዩ የሚሆን {{ኢየሱስ}} {{ክርስቶስ}}።',
        r: 'ኢሳ ፲፩፥፩-፲። ሮሜ ፲፭፥፲፪። ዕብ ፯፥፲፬። ራእ ዮሐ ፭፥፭።',
      },
    ],
  },
  {
    n: '፪',
    verses: [
      {
        n: '፳፮',
        t: 'ዳግመኛም ትንሣኤ ሙታንን በተናገሩበት አንቀጽ ቦዲድስቅልያ የ{{ክርስቶስ}} ደቀ መዛሙርት የምንሆን እኛ ምእመናን በወንጌል እንዲህ እናምናለን አሉ፤ የታመነ ነው በተናገረውም ሐሰት የለበትም።',
        r: 'መዝ ፺፪ (፺፫)፥፩-፬። ፩ ቆሮ ፲፭፥፲፪-፳።',
      },
      {
        n: '፳፯',
        t: 'ዳዊት {{እግዚአብሔር}} በነገሩ ሁሉ የታመነ ነው፤ በሥራውም ሁሉ እውነተኛ ነው ብሏልና።',
        r: 'መዝ ፴፪ (፴፫)፥፬። ግእዙን ተመልከት።',
      },
      {
        n: '፳፰',
        t: 'ከንጹሕ ድንግል እመቤታችን {{ማርያም}} ሥጋን ፈጥሮ የተዋሐደ እርሱ ነው፤ ሰውን ሁሉ የፈጠረ እርሱ ነው፤ ከሙታን ተለይቶ የተነሣ ሙታንንም ሁሉ የሚያስነሣ እርሱ ብቻ ነው።',
        r: 'ሮሜ ፩፥፫-፬።',
      },
    ],
  },
];

/* ---------------- colours (light = warm parchment, dark = deep slate) ---------------- */
const LIGHT = {
  bg: '#FBF6EA',
  card: '#FFFDF8',
  border: '#E7DCC0',
  text: '#2B2118',
  muted: '#7A6A55',
  highlight: '#A31621',
  accent: '#1F2F5C', // midnight indigo
  accentSoft: '#E8ECF8',
  gold: '#B98A1F',
  goldSoft: '#F6EACB',
  refBg: '#F3EBD6',
  chipBg: '#FFFDF8',
  banner: '#1F2F5C',
  bannerSub: '#C9D3F0',
  bannerGold: '#FFD76A',
};
const DARK = {
  bg: '#12151B',
  card: '#1B2029',
  border: '#2B3240',
  text: '#F1E9D8',
  muted: '#A89E8B',
  highlight: '#FF8A80',
  accent: '#8FA8F0',
  accentSoft: '#232B44',
  gold: '#E6BE5A',
  goldSoft: '#2F2A1A',
  refBg: '#222835',
  chipBg: '#1B2029',
  banner: '#17203F',
  bannerSub: '#B7C3EA',
  bannerGold: '#FFD76A',
};

/* ---------------- text with highlighted words ---------------- */
function VerseText({ text, style, highlightColor }) {
  const parts = text.split(/(\{\{.*?\}\})/g).filter(Boolean);
  return (
    <Text style={style}>
      {parts.map((p, i) =>
        p.startsWith('{{') ? (
          <Text key={i} style={{ color: highlightColor, fontWeight: '800' }}>
            {p.slice(2, -2)}
          </Text>
        ) : (
          <Text key={i}>{p}</Text>
        )
      )}
    </Text>
  );
}

export default function AmeHawaryatScreen() {
  const { isDarkMode } = useTheme();
  const c = isDarkMode ? DARK : LIGHT;

  const [fontSize, setFontSize] = useState(18);
  const lineHeight = Math.round(fontSize * 1.85);

  const scrollRef = useRef(null);
  const sectionY = useRef({});

  const jumpTo = (n) => {
    const y = sectionY.current[n];
    if (y !== undefined && scrollRef.current) {
      scrollRef.current.scrollTo({ y: Math.max(y - 56, 0), animated: true });
    }
  };

  return (
    <ScrollView
      ref={scrollRef}
      style={{ flex: 1, backgroundColor: c.bg }}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      stickyHeaderIndices={[1]}
    >
      {/* 0: banner */}
      <View style={[styles.banner, { backgroundColor: c.banner, borderColor: c.gold }]}>
        <View style={[styles.bannerIcon, { borderColor: c.bannerGold }]}>
          <MaterialCommunityIcons name="book-cross" size={32} color={c.bannerGold} />
        </View>
        <Text style={styles.bannerTitle}>አመ ሐዋርያት</Text>
        <View style={[styles.bannerLine, { backgroundColor: c.gold }]} />
        <Text style={[styles.bannerSub, { color: c.bannerSub }]}>
          ሃይማኖተ አበው · የሐዋርያት ትምህርት በዲድስቅልያ
        </Text>
      </View>

      {/* 1: sticky toolbar (section chips + font size) */}
      <View style={[styles.toolbar, { backgroundColor: c.bg, borderBottomColor: c.border }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          {SECTIONS.map((s) => (
            <TouchableOpacity
              key={s.n}
              activeOpacity={0.8}
              onPress={() => jumpTo(s.n)}
              style={[styles.chip, { backgroundColor: c.chipBg, borderColor: c.gold }]}
            >
              <Text style={[styles.chipText, { color: c.accent }]}>ክፍል {s.n}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <View style={styles.sizeRow}>
          <TouchableOpacity
            onPress={() => setFontSize((s) => Math.max(14, s - 1))}
            style={[styles.sizeBtn, { borderColor: c.border, backgroundColor: c.chipBg }]}
          >
            <Text style={[styles.sizeBtnTextSmall, { color: c.accent }]}>አ</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setFontSize((s) => Math.min(26, s + 1))}
            style={[styles.sizeBtn, { borderColor: c.border, backgroundColor: c.chipBg }]}
          >
            <Text style={[styles.sizeBtnTextBig, { color: c.accent }]}>አ</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 2: chapter heading */}
      <View style={styles.chapterWrap}>
        <View style={styles.chapterHeadRow}>
          <View style={[styles.chapterRule, { backgroundColor: c.gold }]} />
          <View style={[styles.chapterPill, { backgroundColor: c.accentSoft, borderColor: c.gold }]}>
            <Text style={[styles.chapterPillText, { color: c.accent }]}>ምዕራፍ ፩።</Text>
          </View>
          <View style={[styles.chapterRule, { backgroundColor: c.gold }]} />
        </View>
      </View>

      {/* 3+: sections (direct children so onLayout y is relative to the scroll content) */}
      {SECTIONS.map((s) => (
        <View
          key={s.n}
          onLayout={(e) => {
            sectionY.current[s.n] = e.nativeEvent.layout.y;
          }}
          style={styles.sectionWrap}
        >
          {/* section heading */}
          <View style={styles.sectionHeadRow}>
            <View style={[styles.sectionRule, { backgroundColor: c.gold }]} />
            <View style={[styles.sectionPill, { backgroundColor: c.goldSoft, borderColor: c.gold }]}>
              <Text style={[styles.sectionPillText, { color: c.highlight }]}>ክፍል {s.n}።</Text>
            </View>
            <View style={[styles.sectionRule, { backgroundColor: c.gold }]} />
          </View>

          {/* verses */}
          <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
            {s.verses.map((v, idx) => (
              <View
                key={v.n}
                style={[
                  styles.verseRow,
                  idx > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: c.border },
                ]}
              >
                <View style={[styles.numBadge, { backgroundColor: c.goldSoft, borderColor: c.gold }]}>
                  <Text style={[styles.numText, { color: c.gold }]}>{v.n}</Text>
                </View>

                <View style={styles.verseBody}>
                  <VerseText
                    text={v.t}
                    highlightColor={c.highlight}
                    style={{ color: c.text, fontSize, lineHeight, letterSpacing: 0.2 }}
                  />
                  {v.r ? (
                    <View style={[styles.refBox, { backgroundColor: c.refBg }]}>
                      <MaterialCommunityIcons name="book-open-page-variant-outline" size={14} color={c.gold} />
                      <Text style={[styles.refText, { color: c.muted, fontSize: Math.max(12, fontSize - 4.5) }]}>
                        {v.r}
                      </Text>
                    </View>
                  ) : null}
                </View>
              </View>
            ))}
          </View>
        </View>
      ))}

      {/* end ornament */}
      <View style={styles.endWrap}>
        <Text style={[styles.endOrnament, { color: c.gold }]}>✥ ✥ ✥</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 40 },

  banner: {
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 12,
    paddingVertical: 22,
    paddingHorizontal: 18,
    borderRadius: 22,
    alignItems: 'center',
    borderWidth: 1.5,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  bannerIcon: {
    width: 62,
    height: 62,
    borderRadius: 31,
    borderWidth: 1.5,
    backgroundColor: 'rgba(255, 215, 106, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerTitle: { color: '#FFFFFF', fontSize: 26, fontWeight: '800', marginTop: 12, textAlign: 'center' },
  bannerLine: { width: 60, height: 2, borderRadius: 1, marginVertical: 8 },
  bannerSub: { fontSize: 12.5, textAlign: 'center', lineHeight: 19 },

  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingLeft: 12,
    paddingRight: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  chipRow: { alignItems: 'center', paddingRight: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 18,
    borderWidth: 1,
    marginRight: 8,
  },
  chipText: { fontSize: 13.5, fontWeight: '700' },
  sizeRow: { flexDirection: 'row', alignItems: 'center', marginLeft: 'auto' },
  sizeBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },
  sizeBtnTextSmall: { fontSize: 13, fontWeight: '800' },
  sizeBtnTextBig: { fontSize: 20, fontWeight: '800' },

  chapterWrap: { paddingHorizontal: 16, marginTop: 18 },
  chapterHeadRow: { flexDirection: 'row', alignItems: 'center' },
  chapterRule: { flex: 1, height: 1.5, borderRadius: 1, opacity: 0.6 },
  chapterPill: {
    paddingHorizontal: 18,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1.5,
    marginHorizontal: 10,
  },
  chapterPillText: { fontSize: 17, fontWeight: '800' },

  sectionWrap: { paddingHorizontal: 16, marginTop: 16 },
  sectionHeadRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  sectionRule: { flex: 1, height: 1, borderRadius: 1, opacity: 0.45 },
  sectionPill: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 18,
    borderWidth: 1.2,
    marginHorizontal: 10,
  },
  sectionPillText: { fontSize: 15.5, fontWeight: '800' },

  card: {
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  verseRow: { flexDirection: 'row', paddingVertical: 14 },
  numBadge: {
    minWidth: 34,
    height: 34,
    paddingHorizontal: 4,
    borderRadius: 17,
    borderWidth: 1.2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 3,
  },
  numText: { fontSize: 14, fontWeight: '800' },
  verseBody: { flex: 1 },

  refBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  refText: { flex: 1, marginLeft: 6, lineHeight: 20, fontWeight: '600' },

  endWrap: { alignItems: 'center', marginTop: 28, paddingHorizontal: 24 },
  endOrnament: { fontSize: 18, letterSpacing: 6 },
});