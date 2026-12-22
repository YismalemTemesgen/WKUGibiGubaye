import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

// {{ ... }} = highlighted words, r = scripture references
const CHAPTERS = [
  {
    n: '፺፯',
    sections: [
      {
        n: '፩',
        verses: [
          { n: '፩', t: 'የእስክንድርያው ሊቀ ጳጳሳት አባታችን አባ ቆዝሞስ ወደርሱ ልኮለት ለነበረው መልስ ወደ አንጾኪያው ሊቀ ጳጳሳት ወደ አቡነ ባስልዮስ ከላከው መልእክት፤ ሁሉን በፈጠረ በአንድ አምላክ እናምናለን በቀዳማዊነት በደኃራዊነት በሚተካከለው፤ አካላዊ ቃሉ ከ{{ማርያም}} በተወለደው በአንድ ልጁ በጌታችን በ{{ኢየሱስ ክርስቶስ}} እናምናለን፤ ከአብ በሠረጸ ከአብ ከወልድ ጋር በሚመሰገን በሚሰገድለት በመንፈስ ቅዱስም እናምናለን።' },
          { n: '፪', t: 'በአካል ልዩ ሦስት ነው፤ በመለኮት አንድ ነው፤ ያልተፈጠረ ነው፤ በአንድ ክብር በአንድ ምክር ሁሉን የፈጠረ አንድ አምላክ ነው፤ በመለኮት የማይለያዩ አንድ ባሕርይ የሚሆኑ የማይቀላቀሉ ሦሰት አካላት ያሉት በዕውቀት በኀይል በክብር በምክር በፈቃድና በአገዛዝ በመንግሥት አንድ እንደሆነ እናውቀዋለን።' },
          { n: '፫', t: 'የቀና ትምህርት መገኛ {{እግዚአብሔር}} ያደረበት የጳጳሳት አለቃ ሳዊሮስ እንደ ተናገረ ሥልጣናቸው ፈቀዳቸው አንድ ነው፤ ሦስቱ አካላት በአንድ መለኮት ይሰገድላቸዋል ግን ከቊጥር ሕግና ከመለያየት የራቁ በመለኮት ባሕርይ አንድ ሲሆኑ በአካል ሦስት ናቸው፤ መለየት የሌለባቸው ናቸው፤ አንድ ናቸው፤ መቀላቀል የሌለባቸው ልዩ ናቸው፤ በመለኮት አንድ ይሆናሉ በአካላት ይለያያሉ አለ።' },
          { n: '፬', t: 'በመምህራን ዘንድ የከበረ የኑሲስ ኤጲስ ቆጶስ ጎርጎርዮስ ኤጲስ ቆጶስነትን በተሾመ ጊዜ በደረሰው መጽሐፉ እነሆ እንዲህ አለ፤ የፍጥረትን ሁሉ አንድነት በምስጋና ጊዜ በእምነት ያስተባበረ፤ {{እግዚአብሔር}} ገናና ነው፤ ኀይሉም ገናና ነው፤ ለጥበቡም መጠን የለውም ያለ፤ አመስጋኝ ዳዊትን እኔ እሰማዋለሁ፤ ይህ ምሥጢር ረቂቅ ነውና፤ በልቡናችን፤ በሕሊናችን ከመመርመር የራቀ ነውና፤ የርሱንም ነገር መናገር አይቻለንም።', r: 'መዝ ፻፵፯ (፻፵፮)፥፭።' },
          { n: '፭', t: 'እሱስ አካል ለይቶ፤ ምሥጢርን ዐውቆ ተናገረ፤ {{እግዚአብሔር}} ገናና ነው አለ፤ የክብሩን ብዛት ይህን ያህል ነው ብሎ አልተናገረም፤ ዳግምኛም የኀይሉ ብዛት ይህን ያህል ነው አላለም፤ እርሱ የማይወሰን እንደሆነ በማይመረመር ምሥጢር አሰረዳን እንጂ።' },
          { n: '፮', t: 'ዳግመኛም ዐቢይ ኀይሉ በማለቱ ኃይሉ ያለውን ሰምተህ ኀይሉ ያለው {{ክርስቶስ}} እንደሆነ እወቅ፤ {{የእግዚአብሔር}} ኀይሉ ጥበቡ ነውና፤ መጠን የሌለው ጥበብ ያለውም መንፈስ ቅዱስ እንደሆነ ኢሰይያስ ጥበብ በማለት ገልጦ ጥበብ፤ ዕውቀት የሚሆን መንፈስ ቅዱስ ነው ብሎ ተርጒሞታል፤ ሦስቱን አካላት በመዋሐድ ያለ የአንድ ባሕርየ መለኮትን ሥራ በዚህ አንቀጽ አስረዳ።', r: 'ኢሳ ፲፩፥፪። ፩፡ቆሮ ፩፥፳፬።' },
          { n: '፯', t: 'ዳግመኛም አፍአዊ ፈላስፋ አፍላጦን ስለ መለኮት የመለኮትን ምሥጢር ወደ ጢሞቴዎስ ጻፈ፤ {{እግዚአብሔር}} በሦስት ስም በሦስት አካላት እንዳለ ይታወቃል፤ የጌትነት ሥልጣንም በሦስቱ ያለ ነው፤ መጀመሪያ ጥንት ለሁሉ የሚራራ አብ ነው፤ ሁለተኛ ጥንት ሁሉን የፈጠረ ዕውቀት ወልድ ነው፤ ሦስተኛ ጥንት ለሁሉ ሕይወትን የሚያድል ነፍሳትን የሚያድን መንፈስ ቅዱሰ ነው፤ ለእነዚህ ለሦስቱ የሚታወቁበት የአምላክነት ኀይል አላቸው።' },
          { n: '፰', t: 'ይህንንም የተረገመ ዮልኒስን በተከራከረባቸው መጻሕፍቶቹ ቄርሎስ ተናግሮታል፤ ሥሉስ ቅዱስ እውነተኛ ሃይማኖትን የምናምንባቸው መለኮት ናቸው በእውነት አንድ አምላክ አንድ መለኮት አንድ ባሕርይ ነው።' },
          { n: '፱', t: 'ዳግመኛም፤ በእውነት በመለኮት አንድ የሚሆኑ ሦስቱ አካላት አብ ወልድ መንፈስ ቅዱስ ናቸው፤ በቃል በሥራ እናመሰግናቸዋለን፤ እንሰግድላቸዋለን፤ ከዚህ እምነት የተለየ፤ ሌላ ያሰበ ከእሊህ ከሦስቱ አካላት በቀር ሌላ ያመሰገነ የተወገዘ ይሁን።' },
          { n: '፲', t: 'በአምላክ ሰው መሆን የተፈጸመውን ተዋሕዶ ልናምን ይገባል ይኸውም ከሦስቱ አካላት አንዱ አካል ሕይወትን የሚያድል {{እግዚአብሔር}} ቃል መድኃኒታችን {{ኢየሱስ ክርስቶስ}} ሰው መሆኑ ነው።' },
          { n: '፲፩', t: 'ይህ ከሦስቱ አካላት አንዱ አካል ንጹሕ ወልድ፤ የሕያው አብ ቃል፤ የአብን አካል የመሰለ አካል እንዳለው እናምናለን፤ የሰውን ባሕርይ ይቅር አለው፤ ወደ ቀደመ ክብሩም ሊመልሰው በወደደ ጊዜ በአብ ፈቃድ፤ በመንፈስ ቅዱስ ፈቃድ ሁልጊዜ ድንግል ከምትሆን አምላክን ከወለደች ከቅድስት {{ማርያም}} ነፍስን፤ ሥጋን ነሥቶ ሰው ሆነ።' },
          { n: '፲፪', t: 'በሐሰት መስሎ በመታየት አይደለም፤ በአካል፤ በባሕርይ እኛን በሚመስል እንደኛ በሚታመም የምትናገር የምታውቅ ነፍስ ያለችው ሥጋን ተዋሕዶ አካላዊ ሰው ሆነ እንጂ፤ እርሱ {{እግዚአብሔር}} ቃል ሲሆን መለየት ሳይኖርበት፤ ባሕርዩን ሳይለቅ፤ መለወጥ ሕልፈት ሳይኖርበት ስለ እኛ እንደኛ ሆነ።' },
          { n: '፲፫', t: 'ፍጠር በማይመረምረው ምሥጢር ሰው ሆኖ ተወለደ፤ ጡት ጠባ፤ በጨርቅ ተጠቀለለ፤ በበረት ተጣለ፤ ዘመን የማይቈጠርለት እርሱ ተቀዳሚ ተከታይ የሌላው {{የእግዚአብሔር}} ልጅ ሲሆን ሰው የሚያድግበትን ዘመን ገንዘብ አደረገ።' },
          { n: '፲፬', t: 'በማይመረመር ክብር በአምላካዊ ምሥጢር ከድንግል ከተወለደ በኋላም በሥጋ እኛን ይመስላል፤ በመለኮታዊ ባሕርይ አብን ይመስላል፤ ሥጋን ከባሕርየ መለኮት አልነሣም፤ ከመለኮትም የሥጋን ባሕርይ አልፈጠረም ከእኛ ባሕርይ ነው እንጂ።' },
          { n: '፲፭', t: 'ስለዚህ፤ ተአምራት ማድረግ መከራ መቀበል ገንዘቡ ነው፤ የአምላክነት የሰውነት አነጋገር (ወልደ {{እግዚአብሔር}} ወልይ ዕጓለ እመሕያው መባል) ለእሱ ብቻ ነው እንላለን፤ መድኃኒታችን {{ክርስቶስ}}ን ከሁለት አንከፍለውም፤ ሰው የሆነ {{እግዚአብሔር}} ቃልስ በተዋሕዶ ከሁለት አንድ የሆነ ነው፤ ለአምላክነት የሚገባውን ይሠራል፤ ስለእኛም ሰው የሚድንበት ሞቱን ይናገራል፤ ሰው ስለ መሆኑም የሰውነትን ሥራ ሁሉ ይሠራል፤ የተናገረውንም ይፈጽማል፤ ከኃጢአት በተለየች በሥጋ ባሕርይም የሚያድን መከራን ይቀበላል።', r: 'ዮሐ ፲፥፲፬-፴።' },
          { n: '፲፮', t: 'እንኪያስ ከተዋሕዶ በኋላ ወደ ሁለት ፈቃድ ወደ ሁለት ባሕርያት ወደ ሁለት አካላት ወደ ሁለት መልክ ወደ ሁለት ገጽ፤ ወዴ ሁለት ፈቃድ ወደ ሁለት ሥልጣን፤ ወደ ሁለት ሥራ አንለየውም ንስጥሮስን በክሕደት በሚመስለው፤ በሚተካከለው ክሕደትን በተመላ በከሐዲው ልዮን ደብዳቤ እንደ ተገለጠው።' },
          { n: '፲፯', t: 'አምላክ ስለ አደረገው ተዋሕዶም፤ በነገራቸው ሁለት አካል፤ ሁለት ባሕርይ የሚሉ ሰዎችም ሁሉ ሁለት እንዲሆኑ፤ ከባሕርያትም እያንዳንዱ አብሮት ባለ እየተረዳ የየገንዘቡን ሥራ እንዲሠራ ያስተምራሉ፤ ይናገራሉ፤ ቃል ለቃል የሚገባውን ሥራ ይሠራል፤ ሥጋም ለሥጋ የሚገባውን ሥራ ይሠራል፤ ከእርሱ አንዱ በተአምራት ይበልጣል፤ ሁለተኛውም በመከራ ያንሣል ይላሉና እነሱስ በክሕደታቸው ሕጹጽ፤ ዕሩቅ ብእሲ፤ ኅሡር ብለው ይህንም የመሰለውን ሁሉ በመናገራቸው ስሙን ገልጠን የምናስተምርለት {{ክርስቶስ}}ን ይከፍሉታል።' },
          { n: '፲፰', t: 'እኛ ግን፤ በእርሱና ትምህርታቸውን ወደው በሚቀበሉ ግሩም ፍዳ የሚያመጣ ፍርድን እንፈርድባቸዋለን (አውግዘን እንለያቸዋለን) እንዲሁም ክፉ ትምህርት ምትሐት አምሳል ብለው የሚናገሩትን፤ ተቀላቀለ የሚሉትን {{እግዚአብሔርን}} የሚቃወሙትን፤ ወራዶችን አላዋቆችን ሁሉ አውግዘን እንለያቸዋለን፤ ተቀላቀለ ከሚሉ የማይከፈለውን {{ክርስቶስ}}ንም ከሚከፍሉት ሰዎች ክሕደት እኛ እንርቃለን።' },
          { n: '፲፱', t: 'ንጹሐን አባቶቻችን ወደ እርስዋ በመሩን በቀናችው ጐዳና (ሃይማኖት) እንሂድ፤ እሷም ወደ ማያልፍ ሕይወት ታደርሰናለች፤ ዕውቀት የሌላቸው ጌታ የሾማቸው ሐዋርያትን የነቀፉ እነዚህ ግን አልተማሩም፤ እኛ የተናገርነውን ምስጢረ ሃይማኖትንም አላወቁም።' },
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

export default function Qozmos2Screen() {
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
        <Text style={styles.bannerTitle}>ሃይማኖተ አበው ዘቅዱስ ቆዝሞስ</Text>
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