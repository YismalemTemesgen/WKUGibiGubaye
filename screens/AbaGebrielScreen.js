import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

// {{ ... }} = highlighted words, r = scripture references
const CHAPTERS = [
  {
    n: '፺፬',
    sections: [
      {
        n: '፩',
        verses: [
          { n: '፩', t: 'የእስክንድርያ ሊቀ ጳጳሳት ቅዱስ አባ ገብርኤል ወደ አንጾኪያው ሊቀ ጳጳሳት ወደ ቅዱስ አባ ዮሐንስ በላከው መልእክቱ እንዲህ አለ አንድ አምምላክ በሚሆን በአብ በወልድ በመንፈስ ቅዱስ በልብ በቃል በሕሊና የተረዳ እምነትን ፈጽመን እናምናለን።' },
          { n: '፪', t: 'ሥላሴ ክቡር ምስጉን ነው፤ በአካላት ሦስት ናቸው፤ መለኮት አንድ ነው፤ ሥልጣን አንድ ነው፤ ሥራ አንድ ነው፤ ፈቃድ አንድ ነው፤ የመለኮት ገንዘብ የሚሆን ባሕርይ አንድ ነው።' },
          { n: '፫', t: 'ሐዋርያው ቅዱስ ጳውሎስ ለቆሮንቶስ ሰዎች ጽፎ በላከው መልእክቱ ከአንድ አምላክ በቀር ሌላ አምላክ የለም ብሎ፤ እንዳስተማረ በሰማይ በምድርም ብዙ አማልክት እንዳሉ ይናገራሉ፤ ለእኛ ግን ሁሉ ከእርሱ ከተገኘ እኛም እርሱን ለማገልግል ከተፈጠርንለት ከአንዱ አምላክ {{ከእግዚአብሔር}} አብ ሁሉ በእርሱ ቃልነት ከተፈጠረ እኛም በእርሱ አምላክነት ከተፈጠርን ከእንድ ጌታ ከ{{ኢየሱስ ክርስቶስ}} ሁሉ ከተፈጠረበት ከአንድ ከመንፈስ ቅዱስ በቀር ሌላ አምላክ የለንም ብሎ እንደ እስተማረን።', r: '፩፡ቆሮ ፰፥፯። ፲፪፥፲፭።' },
          { n: '፬', t: 'በተወደደ ትምህርቱ ምሥጢር ከሰማይ በታች ላለው የአበራ፤ የእስክንድርያን መንበር ያከበረ፤ ሐዋርያትን የመሰለ አትናቴዎስ የከበረ የሥጋዌን ነገር በተናገረበት ድርሳኑ እርሱ ጌትነቴን፤ ክብሬን ለሌላ አልሰጥም እንዳለ የአብ የወልድ የመንፈስ ቅዱስ ክብር ጌትነት አንድ ነው አለ።', r: 'ኢሳ ፵፪፥፰።' },
          { n: '፭', t: 'የሦስቱ ክብር ምስጋና አንድ እንደሆነ በዚህ ዐወቅን፤ ወልድ ሌላ አምላክ አይደለም፤ ሁለተኛ የሌለው አንድ {{የእግዚአብሔር}} ቃል ነው እንጂ፤ አብ በወልድ እንዲታወቅ፤ እርሱም በአብ ይታወቃል፤ ኢሳይያስ፤ አብ በወልድ ህልው እንደሆነ አውቆ የምታድን የእስራኤል ፈጣሪ ሆይ {{እግዚአብሔር}} በህልውናህ ነውና ለአንተ ይሰግዳሉ አንተን ይጠራሉ፤ ወደ አንተ ይጸልያሉ፤ የሚቃወሙህም ይፈሩ ይጎስቁሉ ብሎ እንደ ተናገረ።', r: 'ኢሳ ፵፭፥፲፬-፲፯።' },
          { n: '፮', t: 'በእርሱ በመንፈሰ ቅዱስም ከማያምኑ፤ በመለኮት ከአብ ባሕርይ ዘእምባሕርይ አካል ዘእምአካል እንዳልተወለደ አድርገው ከሚናገሩ ከእነዚያ በቀር የሚቃወሙት እነማኝ ናቸው?' },
          { n: '፯', t: 'ዳግመኛ ቅዱስ ኤጲፋንዮስ ትርጓሜው መልሕቅ በሚሆን አንከሮጦስ በሚባል መጽሐፉ ቅዱስ ቅዱስ ቅዱስ ስለሚሉ ስለ ሱራፌል ቃል ቅዱሳን ቅዱሳን ቅዱሳን አላሉም፤ ሦስት ጊዜ ቅዱስ ቅዱስ ቅዱስ በማለታቸው በአንድ መለኮት አንድ ሆነው የሚኖሩትን ሦስቱን አካላት ገለጡልን እንጂ፤ ቅዱሳን አላሉም፤ ስለ መለኮት አንድነትም አሸናፊ {{እግዚአብሔር}} የጌትነትህ ምስጋና በሰማይ፤ በምድር መላ አሉ እንጂ ብሏል።', r: 'ኢሳ ፮፥፩-፬። ራእ፡ዮሐ ፬፥፰-፲።' },
          { n: '፰', t: 'ዳግመኛም በአካላት የተለየህ ሦስት በመለኮት አንድ የምትሆን አቤቱ ለአንተ አንክሮ ይገባል፤ አብ በወልድ በመንፈስ ቅዱስ ህልው ነውና፤ ወልድ አብ በመንፈስ ቅዱስ ህልው ነውና። መንፈስ ቅዱስም በአብ በወልድ ህልው ነውና አለ።', r: 'ዮሐ ፲፬፥፲።' },
          { n: '፱', t: 'አባት ሆይ ከአባቶቻችን ምስጋናን እንደ ተማርን ስለ ምሥጢረ ሥላሴ ከብዙ በጥቂቱ እነሆ ተናገርን፤ እንዲህም እናምናለን፤ ጌታችን {{ኢየሱስ ክርስቶስ}} ለደቀ መዛሙርቱ ሒዱ አሕዛብን ሁሉ አስተምሩ፤ በአብ በወልድ፤ በመንፈስ ቅዱስ ስም አጥምቋቸው እንዳለ የምናምንባት ሃይማኖት ይህች ናት ከእርስዋ በቅር ለዘላለሙ ሌላ አንሻም።', r: 'ማቴ ፳፰፥፲፱ እና ፳።' },
          { n: '፲', t: 'ዳግመኛ በቅድምና የነበረ ቃል ጥንት ሳይኖረው ዘመን ሳይቀድመው ከአብ አካል ዘእምአካል ባሕርይ ዘእምባሕርይ የተወለደ ወልድ ዋሕድ፤ ዓለምን የፈጠረ የሁሉ መኖር በእርሱ የሆነ፤ በይቅርታው ብዛት የአዳምን ልጆች ይቅር ባለ ጊዜ ከምላቱ ሳይወሰን ከአብ ባሕርይ ሳይለይ ልዑል ባሕርዩን ዝቅ አድርጎ ባሕርያችንን እንደ ተዋሐደ አለምናለሁ።' },
          { n: '፲፩', t: 'ሁል ጊዜ ንጽሕት ድንግል በምትሆን በድንግል ማሕፀን እንደ አደረ ከአብርሃም ከተገኘ በድንግልና ከጸና ባሕርይዋ የምታውቅ የምትናገር ነፍስ ያለችው፤ የእኛን የሚመስል የአዳምን ሥጋ በግብረ መንፈስ ቅዱስ ሊዋሐደው እንደ ፈጠረ አምናለሁ፤ እንዲህ ቃል ሥጋ ሆነ፤ በባሕርይ በአካል ተዋሕዶ ከሥጋችን ሥጋን ከነፍሳችን ነፍስን ነሥቶ ስለ እኛ ሰው ሆነ ያለመለወጥ ያለመጣፋትም እኛን መምሰልን ገንዘብ አድርጎ ያለመለወጥ ያለመቀላቀል በባሕርዩ ጸንቶ ኖረ።' },
          { n: '፲፪', t: 'የእኛን ባሕርይ ነሥቶ ስለ እኛ ሰው በሆነ ጊዜም ባሕርየ መለኮቱ አልተለወጠም፤ ከእኛ ባሕርይ የነሣውን ሥጋም በተዋሕዶ ምሥጢር በባሕርይ በአካል ተዋሕዶ ገንዘብ አደረገው፤ ጥንት የሌለው፤ ዘመን ያልቀደመው ሥጋም ያልነበረው {{ከእግዚአብሔር}} አብ የተወለደ እርሱ በተለየ አካሉ ሰው ሆኖ ልቡና በማይመረምረው ምሥጢር ዳግመኛ ልደትን ከድንግል ተወለደ።' },
          { n: '፲፫', t: 'ስለዚህም፤ እናቱ በድንግልና ጸንታ ኖረች እኛም አምላክን የወለደች እንደሆነች ዐውቀን እናምናለን፤ ሰው ሆኖ ከእርስዋ የተወለደውም በባሕርይ ፍጹም አምላክ፤ ፍጹም ሰው ነው፤ ከሁለት ባሕርይ፣ አንድ ባሕርይ፤ ከሁለት አካል አንድ አካል እንደሆነ እርሱን እናውቃለን፤ ሰውም ከሆነ በኋላ አንድ ወልድ፤ አንድ ገዥ ነው፤ በሦስትነት አራተኛ ቍጥር ሳይጨመር።' },
          { n: '፲፬', t: 'እሱ የማይታመም ነው፤ በመለኮት ከአብ ጋር አንድ ነውና፤ ባሕርያችንንም በተዋሐደ ጊዜ በሥጋ እንደ ታመመ እናውቀዋለን፤ {{የእግዚአብሔር}} ቃል ባሕርየ መለኮቱ አልታመመምና፤ እኛን በሚመስል፤ ከባሕርያችን ጋር አንድ በሚሆን በሥጋ እንደ እኛ ታመመ እንጂ።' },
          { n: '፲፭', t: 'አንድነትን ሦስትነትን የተናገረ ጎርጎርዮስ ሰው በመሆኑ ይታመማል፤ በባሕርዩ ተአምራትን ያደርጋል፤ በባሕርዩ መከራን ይቀበላል፤ በፈቃዱም ሕይወት፤ ዕውቀት ቃል ባለው ሕማም፤ ሞት በሚስማማው ሥጋ የተሠራ ሥርዓት እንደ መሆኑ ሕማማችንን ነውር የሌለበት የእርሱ ሕማም አደረገው ብሎ እነሆ ይህን አስረዳ።' },
          { n: '፲፮', t: 'ይታመምበት ዘንድ በተገባ በሥጋ፤ በሐሰት ያይደለ በእውነት እንደ ታመመ እናገራለሁ፤ ነውር ነቀፋ የሌለበት ሕማማትንም በፈቃዱ ተቀበለ፤ በመስቀል ላይም ሞተ አምላክነቱን በገለጠበት፤ ድንቅ በማያሰኝ ትንሣኤውም ሥጋውን አስነሣ፤ እንግዲህም ወዲህ የማይታምም የማይሞት አደረገው፤ ከመነሣቱም ጋር የማይለወጥ አደረገው፤ በማሕፀን መለኮትን ለመዋሐድ በበቃ ጊዜም ይህ ሥጋ ከኃጢአት ልዩ ንጹሕ ነው።' },
          { n: '፲፯', t: 'ሁለት ለማድረግ መለኮትን ከትስብእት ሳንለይ፤ ሁለት ለማለትም የማይከፈለውን የማይቀላቀለውን አንዱን ሳንከፍል፤ ባሕርየ መለኮትን፤ ባሕርየ ትስብእትን አንድ በማድረግ ሰው ለመሆን የመጣ የእርሱን አለመቀላቀሉን እናውቃለን፤ መለኮት ከትስብእት የተለየ ነው ማለትንም ከእርሱ እናርቃለን በዚች ሃይማኖት ጸንቼ መከራ የምቀበልበት ይህ ነው፤ ይህን ሃይማኖት የካደ ሁሉ ከእኛ፤ እውነተኛ ሃይማኖትን ከአስተማሩ አባቶቻችኝም ፈጽሞ የተለየ ነው።' },
          { n: '፲፰', t: 'ነገር ግን እውነተኛውን ሃይማኖት የሚክዱ እነዚህ የቅዱሳን አባቶቻችን አነጋገር እንዴት ያለች ጦር እንድትወጋቸው ይወቁ፤ ሃይማኖቱ የቀና መምህር ባስልዮስ ጌታችን ክርስቶሰ አንድ አካል፤ አንድ ግብር፤ አንድ ፈቃድ እንደሆነ እንዲሁ አንድ ባሕርይ ብቻ ነው አለ።' },
          { n: '፲፱', t: 'እንዲሁ አትናትዮስም (አትናቴዎስም) ተቀዳሚ ተከታይ የሌለው ወልድን አንዱ የሚሰገድለት አንዱ የማይሰገድለት ሆኖ በሁለት ባሕርይ የምናውቀው አይደለም፤ ሰው ሳይሆን፤ ሰውም ከሆነ በኋላ {{የእግዚአብሔር}} ቃል ባሕርይ አንድ ነው እንጂ።', r: 'ዕብ ፲፫፥፰።' },
          { n: '፳', t: 'እንዲሁ የዕንቆራ ኤጲስ ቆጶስ ቴዎዶጦስም አንዱ ጌታ {{ኢየሱስ ክርስቶስ}} ሰው የሆነ አምላክ እንደሆነ አምናለሁ አለ እርሱ ምትሐት በማለት በቃል በሕሊና የምንከፍለው አይደለም፤ አንዱን እንዳንከፍለው፤ የመድኃትነቱንም ሥርዓት እንዳንክድ {{እግዚአብሔር}} ከሥጋ ጋር በመዋሐዱ ሰው መሆኑን አውቀናልና፤ ተዋሕዶንም የለየ ቢኖር እነሆ ስው መሆኑን ካደ ብሏል።' },
          { n: '፳፩', t: 'ዳግመኛ ቄርሎስም በወንጌል የተነገረውን ቃል ሁሉ አንድ ወገን አድርገህ፤ አንድ አካል በመሆን ሰው ለሆነ ቃል ሰጥተህ ተናገር ብሎ ወደ ንስጥሮስ ጻፈ።' },
          { n: '፳፪', t: 'ሥጋን በተዋሕደ ባሕርይ እናምን ዘንድ ብንታዘዝም፤ እንዲሁ ሥጋን የተዋሐደ አንድ አካል መሆኑን አስረድተውናል እኛ የምናስተምረው ይህ ነው፤ የነዚህን የአባቶችን ትምህርትም እናስተምራለን፤ ተስፋቸውንም ተስፋ እናደርጋለን፤ የምናምንባት የተማርናት ተስፋ የምናደርጋት ሃይማኖት ይህች ናት እንኖርባታለን፤ እንሞትባታለን፤ በ{{እግዚአብሔር}} ፈቃድ እንነሣባታለን።' },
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

export default function AbaGebrielScreen() {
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
        <Text style={styles.bannerTitle}>ሃይማኖተ አበው ዘአባ ገብርኤል</Text>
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