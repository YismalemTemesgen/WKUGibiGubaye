import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

/* ------------------------------------------------------------------
   ሃይማኖተ አበው ዘቅዱስ አግናጥዮስ

   • Text is stored as data (CHAPTERS) so the layout stays clean.
   • Words wrapped in {{ ... }} are shown in highlight colour.
   • `r` = scripture references, shown under each verse in a small
     muted line.
   • Layout: ምዕራፍ → ክፍል (chips jump to each ክፍል).
     This father has two chapters, so chips read "ም.፲፩ · ክፍል ፩".
------------------------------------------------------------------- */

const CHAPTERS = [
  {
    n: '፲፩',
    sections: [
      {
        n: '፩',
        verses: [
          {
            n: '፩',
            t: 'ከሐዋርያት አለቃ ከቅዱስ ጴጥሮስ በኋላ ሦስተኛ ሆኖ የተሾመ የአንጾኪያ ሊቀ ጳጳሳት። ሰማዕት አግናጥዮስ በመልእክቱ እንዲህ አለ።',
            r: 'ማቴ ፲፮፥፲፰-፲፱።',
          },
          {
            n: '፪',
            t: 'ፍጥረታትን ሁሉ የፈጠረ {{እግዚአብሔር}} የፍጥረቱን ሁሉ ሹመትና መዓርግ መስጠት የሚቻለው በመልክ በገጽ ፍጹም በሚሆን በሦስት አካል በጌትነቱ ዙፋን ተቀምጦ ሁሉን የሚገዛ ነው።',
            r: 'መዝ ፻፫ (፻፪)፥፲፱-፳፪። ኢሳ ፮፥፩-፭።',
          },
          {
            n: '፫',
            t: 'ከሦስቱ አካላት አንዱ አካል በእመቤታችን በንጽሕት {{ድንግል ማርያም}} ማኅፀን አደረ፤ ስለ መለኮት ተዋሕዶ በዚህ የምንናገርም በወልድ ያለውን ነው። ስለ አብ ስለ መንፈስ ቅዱስ አይደለም፤ ፈጽሞ አብ መንፈስ ቅዱስ ሰው ለመሆን በድንግል ማኅፀን አደሩ አንልም፤ ከሦስቱ አካላት አንዱ አካል ወልድ ብቻ ከእርሷ ተወለደ እንላለን።',
            r: 'ኢሳ ፯፥፲፬። ሉቃ ፩፥፳፮-፴፰።',
          },
          {
            n: '፬',
            t: 'በመስቀል የተሰቀለ ኃጢአትንም ይቅር የሚል እርሱ ነው፤ በመቃብር ያደረ ሙታንንም የሚያነሣ እርሱ ነው። ከመቃብር በአፍአ ነው፤ በመቃብርም ሰበኑን (መግነዙን) ትቶ ተነሣ፤ እርሱ ሐዋርያት ወደ አሉት በዝግ ደጅ ገብቶ ሰላምን ሰጣቸው።',
            r: 'ኢሳ ፶፫፥፭-፲፪። ዮሐ ፲፱፥፲፯-፴፰። ፩ ጴጥ ፪፥፳፬ እና ፳፭።',
          },
          {
            n: '፭',
            t: 'አብ በወልድ በመንፈስ ቅዱስ ህልው እንደሆነ፤ ወልድም በአብ በመንፈስ ቅዱስ ህልው እንደሆነ፤ መንፈስ ቅዱስም በአብ በወልድ ህልው እንደሆነ እናምናለን፤ ይህች ሦስትነት ያለመለየት ያለመለወጥ በሦስት አካላት በአንድ መለኮት የተካከለች ናት።',
            r: 'ዘፍ ፲፰፥፩-፲፫። ፩ ሳሙ ፪፥፪። መዝ ፴፮ (፴፭)፥፱ እና ፲። ፹፫ (፹፪)፥፭ እና ፮። ዮሐ ፩፥፩-፲፬። ፲፬፥፰-፲፩።',
          },
          {
            n: '፮',
            t: 'አንዲት አገዛዝ አንዲት ፈቃድ አንዲት ኃይል አንዲት መንግሥት አንዲት ስግደት አንዲት ምስጋና አንዲት ክብር አንድ ጽንዕ ለሥላሴ ይገባል፤ አንዲት ምክር አንዲት ሥልጣን አንድ ክብር አንዲት ጽንፅ አንድ አኗኗር አንድ ፈቃድ ለሦስቱ ቅዱስ ነው።',
            r: 'ዘዳግ ፮፥፬። ኤፌ ፬፥፭-፮።',
          },
          {
            n: '፯',
            t: 'አብም አብ ነው እንጂ ወልድን መንፈስ ቅዱስን አይደለም፤ ወልድም ወልድ ነው እንጂ አብን መንፈስ ቅዱስን አይደለም፤ መንፈስ ቅዱስም መንፈስ ቅዱስ ነው እንጂ አብን ወልድን አይደለም።',
          },
          {
            n: '፰',
            t: 'አብ ወልድን መንፈስ ቅዱስን ወደመሆን አይለወጥም፤ ወልድም አብን መንፈስ ቅዱስን ወደመሆን አይለወጥም፤ መንፈስ ቅዱስም አብ ወልድን ወደመሆን አይለወጥም፤ እሊህ ሦስቱ አካላት በጌትነት በክብር ፍጹማን ናቸው፤ በአንድ መለኮት አንድነትም አንድ ናቸው።',
            r: 'ዘፍ ፩፥፳፮-፳፯። ዘዳግ ፮፥፬። ምሳ ፴፥፬። ዮሐ ፩፥፩-፲፬። ግብ ሐዋ ፯፥፶፭ እና ፶፮።',
          },
          {
            n: '፱',
            t: 'ይኸውም ሦስትነት ከእርሱ የሚገኝ አንድ ብርሃን ነው። በዓለሙ ሁሉ ምሉዕ ነው። ከምድር በታች ላሉትም ያበራል፤ በሰማይ በምድር ምሉዕ ነኝ እኮ፤ በሲኦልም ያሉ ጌትነቱን አዩ ተብሎ እንደተጻፈ።',
            r: 'ኢሳ ፷፮፥፩-፪። ዕንባ ፫፥፫ እና ፬። ግብ ሐዋ ፲፯፥፳፬ እና ፳፰።',
          },
          {
            n: '፲',
            t: 'መለኮት በባሕርዩ ታመመ፤ ሞተ፤ የምትል አንተ የኛን ነገር ሰምተህ እፈር፤ እኛ ግን የባሕርይ አምላክ ክርስቶስ ሰው እንደመሆኑ በሥጋ እንደታመመ፤ በመለኮት እንዳልታመመ እናምናለን፤ በሥጋ ሞተ በመለኮት አልሞተም።',
          },
          {
            n: '፲፩',
            t: '{{እግዚአብሔር}} ቃል ስለእኛ እንደታመመ፤ {{እግዚአብሔር}} ለእኛ ቤዛ ሆኖ እንደሞተ ብትሰማ እኛ መለኮትን ከትስብእት ጋራ አንድ አካል አንድ ባሕርይ አድርገን {{ለእግዚአብሔር}}ነቱ በሚገባ በዚህ በአንድ ስም ({{ክርስቶስ}}) እንደምንጠራው ዕወቅ።',
            r: 'ኢሳ ፶፫፥፬ እና ፭። ዕብ ፪፥፲፬። ፲፥፲፬። ፩ ጴጥ ፫፥፲፰። ዮሐ ፲፥፲፭-፲፰።',
          },
          {
            n: '፲፪',
            t: 'ዳግመኛ አንተም ከሁለት ባሕርያት አንድ ሆነህ ከነፍስና ከሥጋ ተገኝተህ ለሰው በሚገባ በዚህ ስም አንድ ተብለህ ትጠራለህ ያንተ ነፍስ እንኳ መለኮትን ሳትሆን በባሕርይዋ አትሞትም ለነፍሳችንም ክብርን ልንሰጥ የምንወድ የማትሞት ስለሆነ ነው።',
            r: 'ዘፍ ፪፥፯።',
          },
          {
            n: '፲፫',
            t: 'እንዲህ ከሆነ በወልድ ዋሕድ በጌታችን በ{{ኢየሱስ ክርስቶስ}} ላለ ለአንዱ ለሥላሴ ባሕርይ ክብር ልትሰጠው እንደምን አትወድ? መለኮት ሞት ካልክ ሦስቱ ሞቱ፤ እንዲያሰኝብህ የጌታችንንም ሥጋ በመቃብር ውስጥ እንደሙታን በድን እንዳደረግኸው ከመለኮቱም እንደለየኸው አታውቅምን፤ የሥላሴ ባሕርይ አንድ ነውና፤ ይኸውም አንድ መለኮት ነው።',
          },
          {
            n: '፲፬',
            t: 'እንዲህ ከሆነ ሞትን ድል የነሣው ሲኦልን የማረከው ወዴት አለ? አንተስ ኃይል እንደ ሌለው እንደ አንድ ሰው አደረግኸው ጽንፅ አጥተው ከማይንቀሳቀሱ ሙታንም ጋር ቈጠርከው።',
            r: 'ዮሐ ፲፥፲፰። ሉቃ ፳፬፥፮-፯። ግብ ሐዋ ፪፥፳፬። ራእ ዮሐ ፩፥፲፯ እና ፲፰።',
          },
          {
            n: '፲፭',
            t: 'ይልቁንም ሌሎቹን መናፍቃንን ታኦማሊሲ ሲባሉ እነሆ እናገኛቸዋለን፤ ይህም የ{{እግዚአብሔር}} ጠላቶች ማለት ነው፤ ፈጣሪ እንደ መሾኑ እርሱ እንደ አወቀ ከንጹሕት {{ድንግል ማርያም}} ከሥጋዋ ከነፍሷ {{እግዚአብሔር}} ፈጥሮ በተዋሐደው ሥጋ፤ ሥጋ ነፍስ የሌለው እንደኾነ እንዲህ ያስባሉ፤ መለኮትም ስለ ነፍስ ፈንታ ኾነው ይላሉ።',
          },
          {
            n: '፲፮',
            t: 'በውኑ መለኮት ከሥጋ ፈጽሞ ተለየን፤ ሥጋስ ለዘለዓለም ፈርሶ በስብሶ ቀረን፤ ነፍስ አልነሳም የሚል እንዲህም የሚክድ ሰው ነፍሴ እስከሞተ ድረስ አዘነች ያለውን የጌታችንን የ{{ኢየሱስ ክርስቶስን}} ቃል ሰምቶ እንዲህ ይፈር፤ አቤቱ ይህን መናገሩ በማን ላይ ነው? በሚጠፉ ወገን ላይ ነው እንጂ።',
            r: 'ዘፍ ፱፥፭። ማቴ ፲፥፳፰። ፳፮፥፴፰።',
          },
        ],
      },
    ],
  },
  {
    n: '፲፪',
    sections: [
      {
        n: '፩',
        verses: [
          {
            n: '፩',
            t: 'የአንጾኪያው ሊቀ ጳጳሳት የከበረ ሰማዕት አግናጥዮስ በዐሥራ ሦስተኛው መልእክቱ እንዲህ አለ።',
          },
          {
            n: '፪',
            t: 'ጌታችን {{ኢየሱስ ክርስቶስ}} በእውነት ተወለደ፤ በእውነት አደገ በእውነት በላ ጠጣ በእውነት ተሰቀለ፤ በእውነት ታመመ ሞተ ተቀበረ፤ ከሙታንም ተለይቶ ተነሣ።',
            r: 'ማቴ ፩፥፲፰-፳፭። ፲፩፥፲፰-፲፱። ሉቃ ፪፥፯-፲፪። ፩ ቆሮ ፲፭፥፫-፬።',
          },
          {
            n: '፫',
            t: 'ይህንን እንዲህ ያመነ ብፁዕ ነው፤ ይህንን የካደ ግን እኛ ተስፋ ከምናደርጋት ከተመሰገነች ሕይወት የተለየ ነው።',
            r: '፩ ዮሐ ፪፥፳፪-፳፫።',
          },
          {
            n: '፬',
            t: 'ወልድ ዋሕድ ጌታችን {{ኢየሱስ ክርስቶስን}} የሚከፍሉት አንድ አካል አንድ ባሕርይ ከሆን በኋላ ሁለት አካል ሁለት ባሕርይ የሚያደርጉት ሰው ስትሆን ራስህን {{እግዚአብሔርን}} ታደርጋለህና ስለመሳደብህ ነው እንጂ ስለበጎ ሥራህ ልንጣላህ የምንወድ አይደለም፤ ብለው በዐመፃቸው ከሚናገሩ አምላክን ከሰቀሉ ከአይሁድ ጋር ይቈጠራሉ።',
            r: 'ዮሐ ፲፥፴፫። ፩ ቆሮ ፩፥፲፫።',
          },
          {
            n: '፭',
            t: 'በወልደ {{እግዚአብሔር}} ድካም ሕፀፅ አለበት የሚሉ ሁለት አካል ሁለት ባሕርይ የሚያደርጉትም ዕድል ፈንታቸው ከከሐድያን አይሁድ ጋር የተካከለ ነው።',
            r: 'ዮሐ ፫፥፴፮።',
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

export default function IgnatyosScreen() {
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
        <Text style={styles.bannerTitle}>ሃይማኖተ አበው ዘቅዱስ አግናጥዮስ</Text>
        <View style={[styles.bannerLine, { backgroundColor: c.gold }]} />
        <Text style={[styles.bannerSub, { color: c.bannerSub }]}>
          ሃይማኖተ አበው · የቅዱስ አግናጥዮስ ትምህርት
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