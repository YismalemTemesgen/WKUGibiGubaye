import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

// {{ ... }} = highlighted words, r = scripture references
const CHAPTERS = [
  {
    n: '፴፭',
    sections: [
      {
        n: '፩',
        verses: [
          { n: '፩', t: 'የደገኛው የበስልዮስ ወንድም የኑሲስ ኤጲስ ቆጶስ ቅዱስ ጎርጎርዮስ የሰሎሞንን መጽሐፍ በተረጐመበት በአሥራ አምስተኛው ድርሳኑ እንዲህ አለ፤ ይኸውም መኃልየ መኃልይ ነው።' },
          { n: '፪', t: '{{ክርስቶስ}} ማለት ፈጣሪና ፍጡር፤ አንድ አካል አንድ ባሕርይ በመሆን አንድ ሆነ ማለት ነው፤ ዓለም ሳይፈጠር የነበረ፤ ለዘላለሙ የሚኖር ያለውን ሁሉ የፈጠረ እርሱ ነውና ስለርሱ ስንናገር ያልተፈጠረ ነው እንላለን።', r: 'መዝ ፻፪ (፻፩)፥፳፭-፳፯። ዕብ ፩፥፩-፲፬።' },
          { n: '፫', t: 'ሰው ነው ያልነውም ስለ እኛ ባደረገው ተዋሕዶ ደካማ ባሕርያችንን ስለተዋሐደ ነው።' },
          { n: '፬', t: 'አሁንም፤ ስለዚህ ልዩ ሥራ ጠንቅቀን በጎውን ነገር ልንናገር ይገባናል፤ የምንናገረውንም ልብ እናድርግ።' },
          { n: '፭', t: 'ቃል ያልተፈጠረ ነውና ከሁሉ አስቅድሞ የነበረ ነው፤ በዘመኑ ሁሉም በ{{እግዚአብሔር}} አብ ህልውና ያለ ነው፤ እርሱ {{እግዚአብሔር}} ነው፤ ከተፈጠረውም ፍጥረት ሁሉ ምንም ምን እርሱ ያልፈጠረው የለም እንበል።', r: 'ዮሐ ፩፥፩-፲፬።' },
          { n: '፮', t: 'ዳግመኛም ባሕርያችንን ተዋሕዶ ሰው ስለሆነ ሰው ይባላል፤ እርሱ ሰው በሆነ ጊዜ {{እግዚአብሔር}} በሥጋ እንደ ታየ፤ በሥራው ጌትነቱን ገለጠ፤ እርሱ አምላክ ወልድ ዋሕድ በአባቱ ዕሪና ያለ ነው።' },
          { n: '፯', t: 'እንደዚህም ወንጌላዊ ዮሐንስ እኛ ለአባቱ አንድ እንደ ሆነ ልጅ ክብር ያለ ክብሩን አየነ አለ፤ በሥጋ ባሕርይ ግን ሰው ይባላል፤ መሥዋዕትነትን፤ አስታራቂነትን፤ እውነትን ገንዘብ ያደረገ እንደሆነ ስለእርሱ ዮሐንስ እንደ ተናገረ ታወቀ።', r: 'ዮሐ ፩፥፩-፲፰።' },
          { n: '፰', t: 'ዓለም ሳይፈጠር የነበረ፤ ያልተፈጠረ እንደሆነ፤ መቸም መች መለወጥ የሌለበት እንደሆነ፤ ሁልጊዜ ባለመለወጥ ጸንቶ ይኖራል፤ በሥራ ሁሉ፤ በአኗኗርም ሁሉ አይመረምርም።' },
          { n: '፱', t: 'ጥንት ፍጻሜ አለው ተብሎ ከቶ ሊነገር አይቻልም፤ እንደ አብ እንደ መንፈስ ቅዱስ ጥንት ፍጻሜ የለውምና።' },
          { n: '፲', t: 'ለእኛም በሥጋ መገለጡን እንደሚገባው መርምረን ልናውቀው አይቻለንም፤ ጸጋን ለመስጠት ያደረገውን ተዋሕዶ የሚያምኑት ሰዎች ከእነርሱ ትምህርትን ይቀበሉ ዘንድ ይገባል ብሎ ቃል ስለእነርሱ ከተናገረላቸው ከመምህራን እንማር ዘንድ ያሻናል።' },
          { n: '፲፩', t: 'ይህ {{እግዚአብሔርን}} በመልክ የሚመስለው፤ በባሕርይ የሚተካከለው ሲሆን ቃል ስለእኛ በሥጋ የታየው መታየት ነው።' },
          { n: '፲፪', t: 'በተገዥ በአዳም ባሕርይም በሥጋ የሰውነትን ሥራ ሠራ፤ ጥንት የሌለው እርሱ ያለመለወጥ ንጽሕት ከምትሆን ከቅድስት {{ድንግል ማርያም}} የነሣውን፤ ጥንት መገኛ ያለውን የሥጋን ባሕርይ በተለየ አካሉ ተዋሐደ።' },
        ],
      },
      {
        n: '፪',
        verses: [
          { n: '፲፫', t: 'ዳግመኛም የደገኛው መምህር የባስልዮስ ወንድም ይህ ቅዱስ ጎርጎርዮስ ስለጌታችን ስለ {{ኢየሱስ ክርስቶስ}} ጥምቀት አብ ልጁ መሆኑን እንደመሰከረለት በተናገረበት አንቀጽ እንዲህ አለ።' },
          { n: '፲፬', t: 'የምወደው በርሱ ህልው ሆኜ ልመለክ የወደድሁት ልጄ ይህ ነው አለ።', r: 'ማቴ ፫፥፲፯።' },
          { n: '፲፭', t: 'ይህ አንዱ ሁለት አይደለም ልጄ ያለው ሌላ ከ{{ማርያም}} የተወለደው ሌላ አይደለም፤ በበረት የተወለደው ሌላ ሰብአ ሰገል የሰገዱለት ሌላ አይደለም፤ የተጠመቀው ሌላ አይደለም ጥምቀት የማያሻውም ሌላ አይደለም፤ በርሱ ህልው ሆኜ ልመለክበት የወደድኩት ልጄ ነው እንጂ።' },
          { n: '፲፮', t: 'በዐይነ ሥጋ የምታዩት በዐይነ ልቡና የምታስተውሉት ይህ አንዱ ብቻ ነው፤ ጥንት የሌለው ቀዳማዊ ነው፤ ዛሬ ግን ዘመን ተቈጠረለት፤ ከእኔ ባሕርይ የተገኘ ሰው በመሆኑም ከእናንተ በሕርይ የተገኘ እርሱ አንድ ብቻ ነው፤ በሥራው ሁሉ ኃጢአት የለበትም።', r: 'ሉቃ ፪፥፶፪። ፫፥፳፪ እና ፳፫።' },
          { n: '፲፯', t: 'በምድራዊ ልደቱ አባት አለው አትበሉ፤ በሰማያዊ ልደቱም እናት አለችው አትበሉ፤ እርሱ በምድር አባት የሌለው ነው፤ በሰማይም እናት የሌለችው ነው።' },
          { n: '፲፰', t: 'በሰማያዊ ልደቱ ጡት አጥብታ በወተት የምታሳድገው እናት አትሹለት፤ በሰማያዊ ልደቱ እናት የለችውምና መለኮቱን ከትስብእቱ ልዩ ነው አትበሉ፤ መለየት በሌለበት በርሱ ክፉ መለየት እንዳይመጣ።' },
          { n: '፲፱', t: 'ትስብእትን ከመለኮት ልዩ ነው አትበሉ፤ ከተዋሕዶ በኋላ አይለይምና አይቀላቀልምምና መለኮቱን ከተዋሐደው ከትስብእት ልዩ ነው አትበሉ፤ በርሱ ያለ ተዋሕዶውን ዕወቁ እንጂ።' },
          { n: '፳', t: 'የ{{ክርስቶስ}}ን አካል ሁለት አካል አታድርጉ፤ ወደ ሁለት አካል ወደ ሁለት ባሕርይ ፈጽማችሁ አትለዩት፤ ወልድን አንድ ወገን፤ የተዋሐደውን ሥጋም አንድ ወገን አታድርጉ።' },
          { n: '፳፩', t: 'የማይለየውን ተዋሕዶውም ሊፈርስ የማይቻለውን አንዱን ትለዩ ዘንድ አትድፈሩ፤ ሰው በሆነ በ{{እግዚአብሔር}} ከመለኮቱ የተለየ ዕሩቅ ብእሲ እንደሆነ አታስቡ፤ እርሱ አንድ ብቻ እንደሆነ እመኑ እንጂ፤ እርሱ በተዋሕዶ ሰው የሆነ አምላክ ነው።' },
          { n: '፳፪', t: 'ከዘመን አስቀድሞ በቅድምና የነበረ፤ ዛሬ ሰው የሆነ አምላክ ይህ ነው፤ እርሱም መለኮቱ ከትስብእቱ ትስብእቱ ከመለኮቱ ሳይለይ ለዘለዓለም ይኖራል።' },
          { n: '፳፫', t: 'እርሱ አንድ ብቻ ነው፤ በዚያ ወራት ከአብርሃም ሥጋን ይዋሐድ ዘንድ ወደደ።', r: 'ሮሜ ፩፥፫። ፱፥፭-፱። ዕብ ፪፥፲፮።' },
          { n: '፳፬', t: 'ይህን ልጄን ሲራብ፤ ሲጠማ ሲተኛ፤ ሲደክም ሲወጣ ሲወርድ፤ ወይም ሲገረፍ በችንካር ሲቸነከር ወይም በፈቃዱ ሲሞት እንደ ምውታንም በመቃብር ሲጠብቁት ብታየው እነዚህን የሥጋ ብቻ አድርህ አታስብ።', r: 'ማቴ ፬፥፪ እና ፲፰። ፰፥፳፬። ዮሐ ፬፥፮። ፲፱፥፩-፵፪።' },
          { n: '፳፭', t: 'ይህን ልጄን የታመሙትን ሲያድን ለምጽ የያዛቸውን በቃሉ ሲያነጻ ጭቃ ቀብቶ ዐይን ሲሠራ ሁለተኛ መልክ በፈቃዱ ሲፈጥር ብታየው።' },
          { n: '፳፮', t: 'አምስት እንጀራ አበርክቶ ለአምስት ሺህ ሰው ሲያጠግብ ማዕበሉ ነጕዶ እስከ ሰማይ የተነሣውን ጥልቁን ባሕር በመገሠፅ ጸጥ ሲያደርገው፤ በምድር ላይ እንደሚሔድ በእግሩ ውኃውን እየረገጠ ሲሔድ፤ ተራሮች ሲሰግዱለት አጋንንትም ሲታዘዙለት እንደ ባሮችም ሲያዝዛቸው ብታየው ይህን ለመለኮት ብቻ ሰጥተህ አትናገር።', r: 'ማቴ ፬፥፳፫-፳፭። ፰፥፩-፴፬። ዮሐ ፮፥፭-፳፭። ፱፥፩-፰። መዝ ፻፵፰ (፻፵፯)፥፯-፲፫።' },
          { n: '፳፯', t: 'የተአምራትን ሥራ ለአንዱ ብቻ፤ የድካምን ሥራ ለአንዱ ብቻ ሰጥተህ አትናገር፤ ያም ይህም ሁሉ ለአንድ ለርሱ ብቻ ነው እንጂ፤ የአምላክነት ሥራ ሁሉ ገንዘቡ ነው ወዲህም የሰውነት ሥራ ሁሉ ገንዘቡ ነው።' },
          { n: '፳፰', t: 'ተአምራትን ማድረግ ገንዘቡ ነው፤ መከራን መቀበልም ገንዘቡ ነው፤ እርሱ አንዱ ብቻ አምላክ እንደ መሆኑ ተአምራት ያደርጋል፤ ሰውም እንደ መሆኑ መከራ ይቀበላል።' },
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

export default function Gergorios2Screen() {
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
        <Text style={styles.bannerTitle}>ሃይማኖተ አበው ዘቅዱስ ጎርጎርዮስ</Text>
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