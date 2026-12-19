import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

/* ------------------------------------------------------------------
   ሃይማኖተ አበው ዘቅዱስ ዲዮናስዮስ

   • Text is stored as data (CHAPTERS) so the layout stays clean.
   • Words wrapped in {{ ... }} are shown in highlight colour.
   • `r` = scripture references, shown under each verse in a small
     muted line.
   • Layout: ምዕራፍ → ክፍል (chips jump to each ክፍል).
------------------------------------------------------------------- */

const CHAPTERS = [
  {
    n: '፲',
    sections: [
      {
        n: '፩',
        verses: [
          {
            n: '፩',
            t: 'የሐዋርያት ተከታያቸው አቴና በምትባል አገር ኤጲስ ቆጶስነት የተሾመ በአርዮስፋጎስ (መካነ ጥበብ) የሚያስተምር ዲዮናስዮስ ለጳውሎስ ደቀ መዝሙር ለጢሞቴዎስ በላከው መልእክቱ የማይመረምር ክብርንና ምስጋናን በፀጥታ እናቅርብ ብሎ ተናገረ።',
          },
          {
            n: '፪',
            t: 'ወዳላይ አቅንተን እንለምን፤ ያን ጊዜ የመለኮትን ነገር ከሚናገሩ መጻሕፍት ዕውቀት ይገለጽልናል፤ ከእነርሱም የሦስቱን ስም በመጥራት ዐዋቆች እንሆናለን፤ ይኸውም ማመናችን ነው።',
            r: 'ማቴ ፯፥፯ እና ፲። ፳፰፥፲፱። ዮሐ ፲፮፥፲፫። ኤፌ ፫፥፭-፲፬። ፩ ጢሞ ፫፥፲፮።',
          },
          {
            n: '፫',
            t: 'ለመላእክት ሁሉ ዕውቀት ከእነርሱ የሚገኝባቸው ሥላሴን እናመሰግናቸው ከመጻሕፍትም እንደ መላእክት እውቀትን በእኛ ላይ እንደማሳደራቸው መጠን አካል ከሌለው ካለመኖር ወደመኖር በሰማይ በምድር ያለውን ፍጥረት ሁሉ ያመጡ ናቸውና።',
            r: 'ዘፍ ፩፥፩። መዝ ፴፫ (፴፪)፥፮ እና ፱። ዕብ ፲፩፥፩-፫።',
          },
          {
            n: '፬',
            t: 'ገዥዎቻቸው በሕይወትም የሚያኖሯቸው ናቸውና ይመርጣሉ፤ ወደእነርሱ የሚቀርቡትን ይቀበላሉ፤ ለሁሉ ይቅር ባዮች ናቸውና።',
            r: 'መዝ ፻፫ (፻፪)፥፰-፲፪። ሮሜ ፪፥፬-፮።',
          },
          {
            n: '፭',
            t: 'ከመልካም ንጹሕ በተለየ ጊዜ ብልየተ ኃጢአት ያገኘውን ያድሳሉ፤ ለድኩማን ጽንእ ለጽኑዓን ኃይል ናቸው፤ ወደነርሱ የሚቀርቡትን የሚመሩ ናቸው።',
            r: 'መዝ ፳፭ (፳፬)፥፱ እና ፰-፲፪።',
          },
          {
            n: '፮',
            t: 'ዕውቀትን የሚገልጹ ብርሃናት ናቸው፤ የምእመን {{ከእግዚአብሔር}} መሐዱ ፍጹም በሚሆን ገንዘብ ፍጹም የሚያደርጉት እነርሱ ናቸው። ጎራን መላእክትን ሁሉ የሚሾሙ ናቸው፤ ለሚገባቸው ረቂቅ ጸጋን የሚሰጡ ናቸው።',
            r: 'መዝ ፳፯ (፳፮)፥፩። ዮሐ ፩፥፱። ፩ ዮሐ ፩፥፭።',
          },
          {
            n: '፯',
            t: 'የሕያዋን ሕይወት ናቸው ከማለት ቃላችንን አንወስንም። ሁሉን የፈጠሩ ቅድም ዓለም የነበሩ ፍጥረቱን ሁሉ ፈጥረው የሚገዙ ናቸው።',
          },
          {
            n: '፰',
            t: 'ሕይወታቸው አስገኝአቸው ካለመኖር ወደመኖር ያመጧቸው በየወገናቸው ወስነው የሚያኖሯቸው ፍጥረትንሁሉ የፈጠሩ ናቸው።',
            r: 'ዘፍ ፩፥፩-፴፩። ዮሐ ፩፥፫። ቈላ ፩፥፲፭-፲፯።',
          },
          {
            n: '፱',
            t: 'የመለኮትን ነገር ከሚናገሩ መጻሕፍት ይህንን ተምረናል፤ ዳግመኛ የሚያመሰግኑ ምእመናንን በመለኮት አነጋገር እርሱ አምላክ እንዲባል አምላክት ሲባሉ አገኘናቸው እናንተ ሁላችሁም የልዑል ልጆች ናችሁ ተብሎ እንደተጻፈ አምላክ መባል ለሥላሴ ባሕርይ የሚገባው እንደመሆኑ።',
            r: 'መዝ ፹፪ (፹፩)፥፮ እና ፯። ዮሐ ፲፥፴፬ እና ፴፭።',
          },
          {
            n: '፲',
            t: 'ስለዚህ በመለኮት የሚናገሩ እሊህን ሦስቱን አካላት ያመሰግናሉ፤ የማይመረመር የማይለይ አንድነታቸውን እየተናገሩ እነርሱን ብቻ ያገለግላሉ፤ ከፍጡራን ሁሉ በላይ ልዑል ነው፤ አንድ ኃይል ናቸውና።',
          },
          {
            n: '፲፩',
            t: 'ባሕርያቸው አንድ ስለሆነ አንድ ይባላሉ የሥላሴ ገጻት በየአካላቸው ልዩ ሲሆኑ በመለኮት አንድነት ጸንተው ይኖራሉ፤ አንድ ሲሆኑ ሦስቱ አካላት አብ ወልድ መንፈስ ቅዱስ ስለመገለጣቸው ሦስት ናቸውና አመስግኑዋቸው።',
            r: 'ዘፍ ፲፰፥፩-፲፬። ማቴ ፳፰፥፲፱። ዮሐ ፲፭፥፳፮። ፩ ቆሮ ፲፪፥፬-፮።',
          },
          {
            n: '፲፪',
            t: 'አብ ብርሃን ነው፤ ከአብ የተወለደ ቃሉ ወልድም ከብርሃን የተገኘ ብርሃን ነው፤ እንዲሁም ከአብ የሠረፀ መንፈስ ቅዱስም ከብርሃን የተገኘ ብርሃን ነው፤ ከአብ የወልድ መወለድ የመንፈስ ቅዱስ መሥረፅ በዕፁብ ይወሰናል እንጂ እንዲህ ነው ተብሎ አይነገርም ከሕሊናት ሁሉ በላይ ነው አይመረመርም።',
            r: 'መዝ ፴፮ (፴፭)፥፱። ማቴ ፲፩፥፳፯። ፩ ቆሮ ፪፥፲-፲፩። ፩ ዮሐ ፩፥፭።',
          },
          {
            n: '፲፫',
            t: 'በዚህ ዓለም ገዥ አለቃ የሚባል ሁሉ ከርሱ ተሹሞ ነው፤ ሁሉን የፈጠሩ የሁሉ መገኛ ናቸውና ሁሉም በቸርነታቸው ለመፈጠር በቅቷልና።',
          },
          {
            n: '፲፬',
            t: 'አመስግኑዋቸው የባሕርይ ዐዋቆች የባሕርይ ደጎች ናቸውና፤ ሰዎች ሁሉ አምነው ኃጢአት የሌለባቸው ፍጹማን በሆኑ ጊዜ ደጋጉ ካህናት እንደ አዩ ሰውን እንደ መውደዳቸው መጠን በባሕርያቸው ያዩዋቸዋል።',
            r: 'ኢሳ ፮፥፩-፭። ሕዝ ፩፥፳፮ እና ፳፰። ፲፥፩-፭። ራእ ዮሐ ፬፥፪-፲፩።',
          },
          {
            n: '፲፭',
            t: 'ከአካሎቻቸው በአንዱ አካል በእውነት ተዘምደውናልና፤ በሰው ማደርን መረጡ በአብ በመንፈስ ቅዱስ ፈቃድ ወልድ ዋሕድ ኢየሱስ {{ክርስቶስ}} ሰው ለመሆን በቃ። በንጽሕት {{ድንግል ማርያም}} ማኅፀን አደረ፤ ድንቅ በሆነ ምሥጢር ከእርሷ ተወለደ።',
            r: 'መዝ ፵፮ (፵፭)፥፭። ኢሳ ፯፥፲፬። ማቴ ፩፥፲፰-፳፭።',
          },
          {
            n: '፲፮',
            t: 'ጥንት የሌለው ዘለዓለም የሚኖር እርሱ ከመዓርጋት ሁሉ በላይ ከፍጡራንም ሁሉ በላይ በሚሆን ተዋሕዶ የኛን ባሕርይ ነሥቶ ዘመን ተቈጠረለት ያለመለወጥ ያለመቀላቀል በእውነት ሰው ሆነ በባሕርየ መለኮቱም ሕፀፅ የለበትም፤ በሦስትነቱ ያመንበትን እኛን በአምላክነቱ በሥራው ሥራ እንድናውቀው አደረገን።',
            r: 'ሉቃ ፪፥፯። ዮሐ ፩፥፲፬። ፲፬፥፰-፲፩።',
          },
          {
            n: '፲፯',
            t: 'አምላክ ከሾማቸው ከመምህራን ይህን ረቂቅ ትምህርት ተምረናል እርሱን አስተማሩን፤ ይህም ትምህርታችን ለማያምኑ የተሠወረ ነው፤ ለምእመናን ግን የተገለጸ ነው፤ ጻድቃን ያውቁታል፤ ኃጥአን ግን አያውቁትም።',
            r: 'ዮሐ ፲፭፥፲፭። ፲፯፥፮-፱። ፪ ቆሮ ፬፥፫-፬። ሆሴ ፲፬፥፱።',
          },
          {
            n: '፲፰',
            t: 'እኛስ ይህን ትምህርት ተምረናል ካህናት ተብለን እንደ መጠራታችን በመዓርገ ክህነት እንደ አእምሮአችን መጠን ተገለጠልን።',
            r: '፩ ቆሮ ፲፪፥፳፰-፴፩። ሮሜ ፲፪፥፮ እና ፰። ዕብ ፲፥፳-፳፫።',
          },
        ],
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
  accent: '#1F2F5C',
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

export default function DiyonasayosScreen() {
  const { isDarkMode } = useTheme();
  const c = isDarkMode ? DARK : LIGHT;

  const [fontSize, setFontSize] = useState(18);
  const lineHeight = Math.round(fontSize * 1.85);

  const scrollRef = useRef(null);
  const sectionY = useRef({});

  const jumpTo = (key) => {
    const y = sectionY.current[key];
    if (y !== undefined && scrollRef.current) {
      scrollRef.current.scrollTo({ y: Math.max(y - 56, 0), animated: true });
  const handleNext = () => {
    if (currentSectionIndex < diyonasayosData.sections.length - 1) {
      setCurrentSectionIndex(currentSectionIndex + 1);
    } else {
      // ለቀጣዩ አባት (እግናጥዮስ) ገጽ ሲዘጋጅ ወደ እሱ ይወስዳል
      navigation.navigate('IgnatyosScreen');
    }
  };

  const multi = CHAPTERS.length > 1;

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
        <Text style={styles.bannerTitle}>ሃይማኖተ አበው ዘቅዱስ ዲዮናስዮስ</Text>
        <View style={[styles.bannerLine, { backgroundColor: c.gold }]} />
        <Text style={[styles.bannerSub, { color: c.bannerSub }]}>
          ሃይማኖተ አበው · የቅዱስ ዲዮናስዮስ ትምህርት
        </Text>
      </View>

      {/* 1: sticky toolbar (section chips + font size) */}
      <View style={[styles.toolbar, { backgroundColor: c.bg, borderBottomColor: c.border }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          {CHAPTERS.map((ch) =>
            ch.sections.map((s) => (
              <TouchableOpacity
                key={`${ch.n}-${s.n}`}
                activeOpacity={0.8}
                onPress={() => jumpTo(`${ch.n}-${s.n}`)}
                style={[styles.chip, { backgroundColor: c.chipBg, borderColor: c.gold }]}
              >
                <Text style={[styles.chipText, { color: c.accent }]}>
                  {multi ? `ም.${ch.n} · ክፍል ${s.n}` : `ክፍል ${s.n}`}
                </Text>
              </TouchableOpacity>
            ))
          )}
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

      {/* 2+: chapters → sections (direct children so onLayout y is relative to the scroll content) */}
      {CHAPTERS.map((ch) => (
        <React.Fragment key={ch.n}>
          <View style={styles.chapterWrap}>
            <View style={styles.chapterHeadRow}>
              <View style={[styles.chapterRule, { backgroundColor: c.gold }]} />
              <View style={[styles.chapterPill, { backgroundColor: c.accentSoft, borderColor: c.gold }]}>
                <Text style={[styles.chapterPillText, { color: c.accent }]}>ምዕራፍ {ch.n}።</Text>
              </View>
              <View style={[styles.chapterRule, { backgroundColor: c.gold }]} />
            </View>
          </View>

          {ch.sections.map((s) => (
            <View
              key={`${ch.n}-${s.n}`}
              onLayout={(e) => {
                sectionY.current[`${ch.n}-${s.n}`] = e.nativeEvent.layout.y;
              }}
              style={styles.sectionWrap}
            >
              <View style={styles.sectionHeadRow}>
                <View style={[styles.sectionRule, { backgroundColor: c.gold }]} />
                <View style={[styles.sectionPill, { backgroundColor: c.goldSoft, borderColor: c.gold }]}>
                  <Text style={[styles.sectionPillText, { color: c.highlight }]}>ክፍል {s.n}።</Text>
                </View>
                <View style={[styles.sectionRule, { backgroundColor: c.gold }]} />
              </View>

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
        </React.Fragment>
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
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    marginTop: 12,
    textAlign: 'center',
    lineHeight: 32,
  },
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