import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

// {{ ... }} = highlighted words, r = scripture references
const CHAPTERS = [
  {
    n: '፵፮',
    sections: [
      {
        n: '፩',
        verses: [
          { n: '፩', t: 'ነገሩ የከበረ የሶርያ መምህር {{የእግዚአብሔር}} አገልጋይ ቅዱስ ኤፍሬም በጊዜው ሁሉ ቅድስት ድንግል የምትሆን እግዝእትን {{ማርያም}} ከተወለደች ጀምሮ ከዚህ ዓለም በሞት እስከ ተለየች ድረስ የተደረገውን ሥራ በተናገረበት ድርሳኑ እንዲህ አለ።' },
          { n: '፪', t: 'ከሕሊናት ሁሉ ለራቀ፤ ለዚህ ድንቅ ምሥጢር አንክሮ ይገባል፤ ምድራዊት ሴት ሰው የሆነ {{እግዚአብሔር}} ቃልን ወለደችው ድንግል ፈጣሪዋን ወለደችው እርሱም እናቱን ፈጠረ ከርሷም እርሱ የፈጠረውን ሥጋ ተዋሐደ።', r: 'ገላ ፬፥፬።' },
          { n: '፫', t: 'ተዋርዶ በእኛ ባሕርይ ተወለደ፤ እርሱም እኛን ስለመውደዱ ፈጠረን፤ በእኛ ባሕርይ ወለደችው፤ ፈጣሪም እንደሆነ ታወቀ።', r: 'ፊልጵ ፪፥፯ እና ፰።' },
          { n: '፬', t: 'እርሱ ሊዋሐደው ሥጋን ከድንግል ፈጠረ፤ ባሕርይዋን ባሕርይ አደረገ፤ ፍጡራንን ሁሉ የፈጠረ ሲሆን ባሕርዩ ያልነበረ ሥጋን ተዋሐደ፤ የተዋሐደውንም ባሕርይ የፈጠረ እርሱ ነው።' },
          { n: '፭', t: 'የድንግልን ሥጋ መረጠ፤ ሰው መሆኑን ሊያስረዳ ፍጹም አካሉን በማሕፀኗ ፈጠረ፤ ከእርሷ ሥጋን የተዋሐደ እጠቀምበታለሁ ብሎ አይደለም።', r: 'መዝ ፻፴፪ (፻፴፩)፥፲፫።' },
          { n: '፮', t: 'ልዩ በሚሆን ድንቅ በሚያሰኝ መለወጥ ይስማማው በነበረ ሥጋ በተወለደው ልደት ወደ አልተለመደው ነገር (ወደ ሞት) (ወደ መስቀል) ደረሰ፤ እኛን የሚመስል ሥጋን ገንዘብ አደረገ ይሸውም ከሁሉ ጋር አንድ ነው፤ ከባሕርያችን የተገኘው አንድ አካል አንድ ባሕርይ የሆነ እርሱ ሕማም ሞት የሌለበት ሲሆን በሥጋ ባሕርይ ኃጢአት ሳይኖርበት ታመመ ሞተ።', r: 'ኢሳ ፱፥፮ እና ፯። ፪ቆሮ ፭፥፳፩። ፊልጵ ፪፥፮-፱።' },
        ],
      },
      {
        n: '፪',
        verses: [
          { n: '፯', t: 'የሶርያው መምህር {{የእግዚአብሔር}} አገልጋይ ይህ ቅዱስ ኤፍሬም በዚህ ድርሳን መጨረሻ ዳግመኛ እንዲህ አለ።' },
          { n: '፰', t: '{{እግዚአብሔር}} ዐሥሩን ቃላት በእጁ የጻፈባቸውን ሁለቱን ጽላት በደብረ ሲና ሰጠ፤ ከአንቺም {{እግዚአብሔር}} ቅዱስ ጽላትን ፈጠረ፤ ይሸውም ሥጋው ነው።', r: 'ዘፀአ ፴፩፥፲፰።' },
          { n: '፱', t: 'ከደብረ ሲና እሳት ጨለማ ወጣ፤ ከአንቺ ግን ሰው የሆነ አምላክ ተገኘልን።' },
          { n: '፲', t: 'በደብረ ሲና በአይሁድ ላይ ድንጋጼ ሀውክ ተደረገ፤ በአንቺም በአይሁድ በሄሮድስ በዲያብሎስና በሠራዊቱ ላይ ጽኑ ድንጋጼ ተደረገ።', r: 'ዘፀአ ፲፱፥፲፭። ዕብ ፲፪፥፲፱።' },
        ],
      },
      {
        n: '፫',
        verses: [
          { n: '፲፩', t: 'ይህ ቅዱስ ኤፍሬም የዕንቊ ባሕርይን ምሳሌነት በተረጐመበት ድርሳኑ ዳግመኛ እንዲህ አለ።' },
          { n: '፲፪', t: 'ባልነበረበት ባሕርይ ይገኝ ዘንድ በሰው ባሕርይም የሰውነትን ሥራ ይሠራ ዘንድ ነፍስና ሥጋን ተዋሐደ።' },
          { n: '፲፫', t: 'ለወገኖቼ ክሕደትን ለአስተማሪ መርቅያን ይህንን እነግራለሁ፤ ዳግመኛ ከመርቅያን ይልቅ የሚከፉ ክሕደትን ለሚታመን ለማኒ ይህ እነግራለሁ።' },
          { n: '፲፬', t: 'እነሆ ዕንቊ በሕርይ አለልን፤ ዐላውያንንም ከወዴት እንደ ተገኘ፤ እንደምንም እንደ ሆነ መገኘቱም በምን አምሳል በምን አካል እንደሆነ ያውቁታል።' },
          { n: '፲፭', t: 'ዐላዋቆች የሚሆኑ ፍዳን የተመሉ ሰዎች አንድ ስለመሆናቸው በዕንቊ ባሕርይ ምሳሌነት ብዙ ዕውቀትን እናገኝበታለን።' },
          { n: '፲፮', t: 'ነገር ግን በዕንቊ ባሕርይ መገኘት እንደምን እንደ ሆነ ይነግሩን ዘንድ እንፍቀድላቸው፤ እነርሱ ግን ምሳሌ ብቻ እንደ ሆነ አካላዊ እንዳይደለ ይናገሩታል።' },
          { n: '፲፯', t: 'እኔ የሚናገሩትን ዐውቀዋለሁ፤ ግን ጥያቄም እጠይቃቸዋለሁ ያለ መገናኘት ያለዘር የተወለደው ሰው ሊሆን አይችልምና እንደ ሰውስ ቢሆን ኖሮ ለሰው ያለው አካል በኖረው ነበር፤ ነገር ግን ያለ ዘር ያለ ሩካቤ ከድንግል ብቻ ተወለደ፤ የነጣውም ባሕርይ አርአያ አምሳል፤ ምትሐት ነው አለ።' },
          { n: '፲፰', t: 'መናፍቃን ከእናንተ ጋር ከመነጋገር እከለከላለሁ፤ ስለ እኔ የሚመልስላችሁ አለኝና፤ እኔ ከመናገር እከለከላለሁ፤ ዕንቊ ባሕርይ ይናገር።' },
          { n: '፲፱', t: 'ዕንቊ በሕርይ ልደትህ እንደምን እንደሆነ አሁን በል ተናገር፤ ዕንቊ ባሕርይ ባሕርይህ እንደምን እንደሆነ ገልጠህ አስረዳ፤ ሐሰተኛ ምታት መሆንን ትተህ መናፍቃንን በባሕርይህ አሳፍራቸው።' },
          { n: '፳', t: 'የዕንቊ ባሕርይ መገኛ ሰደፍ የዕንቊ በሕርይን መገኘት ይናገር፤ በውኃ ውስጥ የሚዋኝ ዕንቊ ባሕርይን ሰደፍ እንደምን እንደሚፀንሰው ይናገር፤ ለሰውም መምህር ይሁን።' },
          { n: '፳፩', t: 'በሰማያውያን ነገሮች ውስጥ ገብተው የሚዋፉ ሰዎች ዕውቀት፤ መናገር ከሌላቸው ከሰደፍ፤ ከዕንቊ ባሕርይ የተነጎ ይገውሁ፤ ሕግ ካልተሠራላቸው፤ ሥርዓትንና ምክርንም ከሊቃውንት ካልተማሩ ከሰደፍ ከዕንቊ ባሕርይ ሕግን ይማሩ።' },
          { n: '፳፪', t: 'ዳግመኛ ስለ {{እግዚአብሔር}} ከሀሊነት በነገር የሚከራከሩን የማይመረመር የባሕርዩን መገኘት ከሚመረምሩ ዐላውያን ስድብ የተነሣ እኔ አልታገሥም።' },
        ],
      },
      {
        n: '፬',
        verses: [
          { n: '፳፫', t: 'ዳግመኛ እንዲህ አለ፤ እነርሱ የመገለጹን ምሥጢር የማይመረመር የማይነገር የርሱንም ነገር ያውቁ ዘንድ ፈራጁንም ይፈርዱበት ዘንድ ይከራከራሉ፤ እነርሱ ራሳቸው የተፈረደባቸው ናቸው፤ ስለራሳቸውም የሚመልሱትን አያውቁም።' },
          { n: '፳፬', t: 'የማይመረመረውን መርምረውት ቢሆን ረቂቁን {{እግዚአብሔርን}}ም ተረድተውት ቢሆንስ ኖሮ እንኪያስ ረቂቅ ባልሆነ ነበር ከእኛ እንደ አንዱ በሆነ ነበር እንጂ።', r: 'መዝ ፻፲፫ (፻፲፪)፥፫-፯። ፻፴፱ (፻፴፰)፥፮-፯።' },
          { n: '፳፭', t: '{{እግዚአብሔርን}} አይተውት ቢሆን፤ የማይመረመረውንም መርምረው ደርሰውበት ቢሆን ዕውቀታቸው ከ{{እግዚአብሔር}} ባሕርይ በላይ ይሆን ነበር ጳውሎስ እንደተናገረ።', r: 'መዝ ፵፬ (፵፫)፥፲፭። ኢዮ ፭፥፲፬። ፩ቆሮ ፩፥፲፱-፳፫። ፫፥፲፰-፳፩።' },
          { n: '፳፮', t: 'እኔስ ባሕርዩ ይገለጥ ዘንድ የሚገባ ነገርን አሁን እናገራለሁ፤ በምሳሌነቱም ምሳሌውን አስተምራለሁ፤ የዕንቊ ባሕርይን የመገኘቱን ኃይል አልለውጥም።' },
          { n: '፳፯', t: 'ያ ደንጊያ ዕንቊ በሰደፍ ወይም በማጎደሩ ውስጥ ካለ ሥጋ ይወጣል፤ እንዲህ ከሆነ {{እግዚአብሔር}} ቃል ያለ ዘር በሰው ሥጋ እንደ ተወለደ የማያምን ማነው?' },
          { n: '፳፰', t: 'ያ ዕንቊ ባሕርይ በዘር በሩካቤ የሚገኝ አይደለም፤ ከብርሃንና ውኃ መዋሐድ የተነሣ ነው እንጂ፤ እንዲሁም ጌታችን {{ኢየሱስ ክርስቶስ}} እንደ ዕንቊ ባሕርይ ያለ ዘር ተፀነሰ አንድ ሆነ፤ {{እግዚአብሔር}} ቃልም በእኛ ሥጋ መፀነሱ በግብረ መንፈስ ቅዱስ ነው።' },
          { n: '፳፱', t: 'ዕንቊ ባሕርይ ሰደፍን አያስገኝም፤ ምትሐት ሆኖም አይገኝም፤ ጌታችን {{ኢየሱስ ክርስቶስ}}ም እንዲሁ ነው፤ በባሕርዩ የጸና አንድ ነው፤ ዕሩቅ ብእሲ አይደለም።' },
        ],
      },
      {
        n: '፭',
        verses: [
          { n: '፴', t: 'ዳግመኛ በዚህ አንቀጽ እንዲህ አለ እርሱ ጌታችን {{ኢየሱስ ክርስቶስ}} ቅድመ ዓለም ከአብ ተወለደ ዳግመኛም ከቅድስት ድንግል ተወለደ።' },
          { n: '፴፩', t: 'የተናገርነው የዕንቊ ባሕርይ መገኘቱ አንድ ወገን አይደለም፤ ከብርሃንም መገኘት አለው እንጂ፤ እንዲሁም {{የእግዚአብሔር}} ልጅ ከሁለት ባሕርያት እንደተገኘ ዋጋው ብዙ እንደ ሆነ እንደ ዕንቊ ባሕርይ በአካላዊ ተወለደ፤ አካል የሌለው አይደለም፤ ጌታችን {{ኢየሱስ ክርስቶስ}} {{የእግዚአብሔር}} ቃል እንደ ሆነ ያስረዳ ዘንድ፤ ከቅድስት {{ድንግል ማርያም}}ም ሰው ሆኖ ተወለደ።' },
          { n: '፴፪', t: 'ባሕርዩን ከፍሎ አልተዋሐደም፤ ባሕርዩንም ሕፁፅ በማድረግ ሁለተኛ እንስሳ አልሆነም፤ አንድ አካል አንድ ባሕርይ በመሆን ምሉዕ ፍጹም ነው እንጂ፤ የአምላክነትን የሰውነትንም ሥራ ይሠራል፤ ይህስ ባይሆን አንዱ ተለይቶ በቀረ ነበር።', r: 'ዮሐ ፩፥፩-፲፬።' },
          { n: '፴፫', t: 'አምላክ ሲሆን በሥጋ ተገለጠ፤ አንዱም ተለይቶ እንዳይቀር ሰው ሲሆን ወደ ሰማይ ዐረገ፤ ከፍጹም አምላክ የተገኘ ፍጹም አምላክ ሰው ሆኖ ከሰው ተወለደ፤ ይሸውም ከፍጹም አምላክ የተገኘ ፍጹም አምላክ ሲሆን ከቅድስት {{ድንግል ማርያም}} የተወለደው ነው።' },
          { n: '፴፬', t: 'ሥጋም ከመለኮት አልተለየም፤ የመለኮት ባሕርይም የሥጋን ባሕርይ አልለወጠውም፤ ከእርሱ ጋር በተዋሐደ ጊዜም ባሕርዩን ይለቅ ዘንድ ባልነበረበትም ሁኔታ ይገኝ ዘንድ አልተበረታታበትም በገንዘቡ ባሕርይ ፍጹም ነው እንጂ፤ ያለ መለየት ያለመቀላቀል በተዋሐደው ባሕርይም ፍጹም ነው እንጂ።' },
          { n: '፴፭', t: 'እርሱ በሥጋ ያደረ ሥጋ አይደለም፤ ሥጋ የተዋሐደ አምላክ ነው እንጂ።' },
          { n: '፴፮', t: 'ወይንና ውኃ በተቀላቀሉ ጊዜ ባሕርያቸው ይለወጣል፤ ወይንና ወርቅ ግን በተዋሐዱ ጊዜ አንዱም አንዱ በባሕርዩ ይጸናል።' },
          { n: '፴፯', t: 'መሶበ ወርቅ መናውን ከመለወጥ እንዲጠብቀው {{እግዚአብሔርም}} የነሣውን ሥጋ በገዛ ባሕርዩ አጸናው፤ በደብተራ ኦሪት ውስጥ እንዳለ መሶበ ወርቅም {{እግዚአብሔር}} ቃል በተዋሐደው ሥጋ ባሕርዩን ሰወረ፤ ውስጣዊው አፍአዊ ይሆናል አፍአዊውም ውስጣዊ ይሆናል።' },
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

export default function EfremScreen() {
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
        <Text style={styles.bannerTitle}>ሃይማኖተ አበው ዘቅዱስ ኤፍሬም</Text>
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