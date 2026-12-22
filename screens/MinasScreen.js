import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

// {{ ... }} = highlighted words, r = scripture references
const CHAPTERS = [
  {
    n: '፻',
    sections: [
      {
        n: '፩',
        verses: [
          { n: '፩', t: 'ከእስክንድርያ ሊቀ ጳጳሳት ከቡነ ሚናስ ወደ አንጾኪያው ሊቀ ጳጳሳት ንጹሕ አባ ዮሐንስ ከተላከ መልእክት።' },
          { n: '፪', t: 'እኛስ በቀናች ሃይማኖት ጸንተን የተመሰገነ ልዩ ሦስት፤ አንድ አምላክ በሚሆን በአብ በወልድ በመንፈስ ቅዱስ እናምናለን፤ ሦስቱ አካላት አንድ መለኮት ናቸው፤ አንድ አገዛዝ፤ አንድ ኀይል፤ አንድ ፈቃድ፤ አንድ ሥልጣን፤ አንድ ሥራ፤ አንድ ህልውና፤ አንድ አምላካዊ ባሕርይ ነው።' },
          { n: '፫', t: 'ሐዋርያው ቅዱስ ጳውሎስ ወደ ቆሮንቶስ ስዎች በጻፈው መልእክቱ በሰማይ ካለው በምድርም ካለው ፍጥረት የብዙ አማልክት ስም ስለሚጠሩ፤ ከአንድ አምላክ በቀር ሌላ አምላክ የለም ብሎ እንደ አስተማረን፤ ሁሉ ከእሱ ከተገኘ እኛም እሱን ለማገልገል ከተፈጠርን ከአንድ {{ከእግዚአብሔር}} አብ ሁሉ በእሱ ሥልጣን ከተፈጠረ፤ እኛም በእርሱ ሥልጣን ከተፈጠርን ከአንድ ከጌታችን ከ{{ኢየሱስ ክርስቶስ}} ሁሉ ከተፈጠረበት ከአንድ መንፈስ ቅዱስ በቀር ሌላ ፈጣሪ የለንም።', r: '፩፡ቆሮ ፰፥፮።' },
          { n: '፬', t: 'በአካል ሦስት፤ ንጹሐ ባሕርይ በመለኮት አንድ ነው፤ ያልተፈጠረ ነው፤ በአንዲት ክብር፤ በአንድ መለኮት በአንድ አገዛዝ ሁሉን የፈጠረ ነው፤ አብ ወልድ መንፈስ ቅዱስ ተብሎ ያጠራል።' },
          { n: '፭', t: 'ያለመቀላቀል በአካል ሦስት ሲሆኑ፤ አንድ ብለን እናምንባቸዋለን፤ የመለኮት ባሕርይ የማይከፈል አንድ ነው፤ ሥሉስ ቅዱሰ በሦስት አካላት አብ ወልድ መንፈስ ቅዱስ ተብለው ይጠራሉ፤ በመለኮት ባሕርይ ግን ከመከፈል፤ ከመቈጠር፤ ሁሉ የራቁ እንደሆኑ ይታወቃሉ፤ ባሕርያቸው አንድ ሲሆን ጌትነት ባላቸው በአካላት ልዩ ናቸው፤ ምሥጢራቸውም የማይመረመር ነው፤ ሥራቸው አንድ ነው፤ መለኮታቸው አንድ ነው፤ መንግሥታቸው አንድ ነው፤ አገዛዛቸው አንድ ነው፤ መቀላቀል መለወጥ የለባቸውም።' },
          { n: '፮', t: 'አንድ አባት ስለሆነ አብን ወላዲ ብንለው፤ ወልድም ከአብ ተወለደ፤ መንፈስ ቅዱስም ከአብ ሠረጸ ቢባል የአካላት ስም አጠራራቸው ከንቱ አይደለም፤ አካላት ሦስት ስለሆኑ ንጹሕ ባሕርይ አይከፈልም፤ አካላት ሦስት ናቸው ስላልን ባሕርያትም ሦስት ናቸው ብለን እንዳናስብ፤ ባሕርይ ሁለት፤ ሦስት አይባልምና፤ እንደ ተናገሮን ጽኑ መለኮት ሳይከፈል ያለ ሕጸጽ በአካላት ፍጹም ነውና።' },
          { n: '፯', t: 'ኮከብ ብሩህ፤ ደገኛው ሳዊሮስ ሊቀ ጳጳሳት ስመ ክፉውን የቂሣርያውን ሰው አግራማፍስን ሲከራከረው በተናገረው በሁለተኛ ድርሳኑ በዚህ ነገር ምስክር ይሆነናል፤ በአንድ ክብር አንድ የሚሆኑ የሦስቱ አካላት መለኮት አንድ ነው፤ የሥሳሴ ባሕርይ ሕጸጽ የለበትም፤ መለኮትም ሦስቱን አንድ እንደሚያደርግ ይታወቃል፤ የሚታወቀውም በአብ በወልድ በመንፈስ ቅዱሰ ነው፤ በመለኮት መብዛት፤ ማነስ፤ መለወጥ የለም።' },
          { n: '፰', t: 'አካላት ግን የአብ አካል፤ ከወልድ አካል፤ ከመንፈስ ቅዱስም አካል ልዩ ነው፤ የወልድ አካልም ከአብ አካል ከመንፈስ ቅዱስ አካል ልዩ ነው፤ የመንፈስ ቅዱስም አካል ከአብ አካል ከወልድ አካል ልዩ ነው፤ በመለኮት ግን እነሱ ያለ መለወጥ በአንዲት ክብር ከጥንት ያሉ ናቸው።' },
          { n: '፱', t: 'አብ ጥንት የሌለው ነው፤ ከማንም አልተወለደም ስለዚህም የባሕርይ አባት ይባላል፤ ወልድም ዓለም ሳይፈጠር ጥንት ሳይኖረው ከአብ ተወለደ፤ ብርሃን ከእሱ ሳይለይ ከሚያበራው ብርሃን እንዲገኝ፤ የማይመረምር ብርሃን እርሱ ከማይመረምር ብርሃን ተገኘ፤ መንፈስ ቅዱስም ጥንት ሳይኖረው፤ ዓለም ሳይፈጠር ከአብ ተገኘ፤ እንደ ወልድ የተወለደ አይደለም፤ ከአብ ሠረጸ እንጂ።' },
          { n: '፲', t: 'አሁንም ከነቢያት ከሐዋርያት በኋላ ከተነሡ ከአባቶቻችን እንደ ተማርን ስለ ምሥጢረ ሥላሴ በዐዋቂ ሰውነታችሁ ዘንድ፤ ከብዙ በጥቂቱ ይህን ተናገርን፤ እንዲሁም በአካል ሦስት በባሕርይ አንድ ብለን አምነን ከሦስቱ አካላት የአንዱን አካል {{የእግዚአብሔር}} ቃልን ሰው መሆን ወደ መናገር እንመለሳለን።' },
          { n: '፲፩', t: 'አበው አንደ አስተማሩን እኛ፤ በእኛ ዘንድ ያሉ ምእመናንም ለመፈጸም እየተጋደልን እየሠራን ለተመሰገነ አባትነትህ የሃይማኖትን ነገር እናስረዳለን፤ በማስተዋልና በንጹሕ ልብ፤ ሁሉ ጸንቶበት የሚኖር {{ከእግዚአብሔር}} አብ ባሕርይ ዘእምባሕርይ አካል ዘእምአካል የተወለደ ተቀዳሚ ተከታይ የሌለው ወልድ ዋሕድ ቀዳማዊ ቃል በይቅርታው ብዛት የሰውን ባሕርይ ይቅር ልበል ባለ ጊዜ፤ ከአብ ባሕርይ ሳይለይ፤ ሳይለወጥ ልዑል ባሕርዩን ዝቅ አድርጎ ሰው እንደሆነ እናምናለን።' },
          { n: '፲፪', t: 'ከመፀነስ አስቀድሞ ከመፀነስም በኋላ ድንግል ንጽሕት ጽሪት በምትሆን በ{{ማርያም}} ማኅፀን አደረ፤ ከአብርሃም ባሕርይ የተገኘ፤ ፍጹም ዕውቀት ያላት የምታውቅ፤ የምትናገር ነፍስ ያለችው የአዳምን ሥጋ በግብረ መንፈስ ቅዱስ ሊዋሐደው ድንግልና ካለው ባሕርይዋ ፈጠረ፤ ባሕርያችንን ባሕርይ አድርጎ በአካል ተዋሕዶ እንዲህ ቃል ሥጋ ሆነ፤ በሥጋም ተወለደ።' },
          { n: '፲፫', t: 'እናቱም በድንግልና ጸንታ ኖረች፤ እናትነቷንም እናውቃለን፤ አምላክን እንደ ወለደች እናምናለን፤ ከእሷ የተወለደው ሰው የሆውነ አምላክም ፍጹም አምላክ ፍጹም ሰው ነው፤ ከሁለቱ ባሕርያት ተገኝቶ በአካል፤ በባሕርይ አንድ እንደሆነ እሱን በባሕርዩ እናውቀዋለን፤ ሰው የሆነ {{እግዚአብሔር}} ቃል ሰው ከሆነ በኋላ አንድ ወልድ፤ አንድ ገዥ፤ አንድ {{ክርስቶስ}}፤ አንድ ባሕር፤ አንድ ገጽ፤ አንድ አካል ነው፤ ከአብ የተገኘው ከድንግል የተገኘው እርሱ አንድ እንደሆነ እንዲሁ ሥራው አንድ ነው፤ ፈቃዱም አንድ ነው።' },
          { n: '፲፬', t: 'የነሣውን ሥጋ ከመለኮት ባሕርይ አልነሣውም፤ የሥጋው ባሕርይም ወደ መለኮት ባሕርይነት አልተለወጠም፤ እንደእኛ ያለ ሰው ሆነ እንጂ፤ ፈጥሮ የተዋሐደው ሥጋውንም ከንጽሕት ድንግል ባሕርይ ነሥቶ መለየት በሌለበት በአካል፤ በባሕርይ ተዋሕዶ ከመለኮቱ ጋር አንድ አደረገው፤ ሰውም ቢሆን ከባሕርይው አልተለወጠም በተዋሕዶ አንድ በሆኑ በመለኮትና በትስብእት መቀላቀል፤ መለወጥ የለም፤ በተዋሕዶ ጸንቶ ይኖራል እንጂ።' },
          { n: '፲፭', t: 'ከኃጢአት ብቻ በቀር ሥጋ እንደሚገባው እንደ እኛ ያለ ፍጹም ሰው ሆነ፤ ወደ ሁለት ባሕርይ ወደ ሁለታ አካል፤ ወደ ሁለት አምሳል አይከፈልም፤ ከተዋሕዶ በኋላ በሁለት ባሕርያት አይታወቅም፤ በኬልቄዶን የተሰበሰበ፤ ዓለምን ያወከ ርኩስ ጉባኤ እንደ ተናገረ ተአምራትን ለአንዱ ሕማማትን ለአንዱ ሰጥተን አንናገርም፤ ተአምራትንም ሕማማትንም ለአንድ ለእሱ ሰጥተን እንናገራለን እንጂ።' },
          { n: '፲፮', t: 'ጌታችን ፈጣሪያችን {{ኢየሱስ ክርስቶስ}} መቸም መች ሰው የሆነ አንድ አካል የተዋሐደ፤ አንድ ባሕርይ ነው፤ አንድ አካል ያለው ሁለንተናው የወልድ ነው፤ ይኸውም ቃል፤ ሥጋ ነፍስ፤ ልቡና ነው፤ አንድ ግብር ነው፤ ሊቃውንት በአንቀጸ ሥጋዌ አካልን የወልድ ህላዌ ብቻ አድርገው ይናጋራሉና፤ እሱም ሦስቱን አካላት አንድ የሚያደርገውን ህላዌ አይደለም።' },
          { n: '፲፯', t: 'ስለዚህም፤ {{እግዚአብሔር}} ቃል ሰው ሆነ፤ በዚህ ዓለም ታየ፤ የሰውነትን ሥራ ሠራ፤ ሰው በሆነ ጊዜም ነቢያት ስለ እሱ የተናገሩት ሁሉ ተፈጸመ፤ ትንቢት ሳያናግር ሰው የሆነ አይደለም።' },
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

export default function MinasScreen() {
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
        <Text style={styles.bannerTitle}>ሃይማኖተ አበው ዘቅዱስ ሚናስ</Text>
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