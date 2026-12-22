import React, { useRef, useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

// {{ ... }} = highlighted words, r = scripture references
const CHAPTERS = [
  {
    n: '፺፰',
    sections: [
      {
        n: '፩',
        verses: [
          { n: '፩', t: 'የእስክንድርያ ሊቀ ጳጳሳት አባ መቃርስ ወደ አንጾኪያ ሊቀ ጳጳሳት ወደ ንጹሕ አባ ዮሐንስ በላከው መልእክቱ እንዲህ አለ፤ አንድ አምላክ በሚሆን፤ ሁሉን ፈጥሮ በሚገዛ በአብ እንደርሱ በቅድምና በነበረ ቃሉ በሚሆን በአንድ ልጁ በ{{ኢየሱስ}} ክርስቶሰም፤ ከአብ በሠረጸ፤ በወልድ በተገለጠ፤ በተመሰገነ፤ ከአብ ከወልድ ጋር በሚሰገድለት መንፈስ ቅዱስም እናምናለን።' },
          { n: '፪', t: 'ልዩ የሚሆን ሦስትነት ባልተፈጠረ ባሕርዩ አንድ ነው፤ በአንዲት ክብር በአንድ መለኮት፤ በአንዲት ምክር አንድ ነው፤ ሦስት አካላት ያሉት፤ ሁሉን የፈጠረ አምላክ አንድ ነው፤ በባሕርይ አንድነቱን በጎላ በተረዳ እናምናለን፤ በአካላት መቀላቀል የለበትም፤ ከባሕርየ መለኮት ያለመከፈል አንድ ነው፤ አብ ወልድ መንፈስ ቅዱስ በተባሉ ሦስት አካላት ልዩ ሦስት ነው።' },
          { n: '፫', t: 'የመለኮት ባሕርይ ከመለየት ከቊጥር ሁሉ የራቀ እንደሆነ እናውቃለን፤ በአካላት መለየት ልዩ ናቸው፤ በመለኮት ባሕርይ አንድነት የማይለያዩ አንድ ናቸው፤ ምሥጢራቸውም የሚደነቅ ነው፤ ሥራቸው አንድ፤ ጌትነታቸው አንድ፤ ሥልጣናቸው አንድ፤ መንግሥታቸውም አንድ ነውና መለወጥ መቀላቀል የለባቸውም።' },
          { n: '፬', t: 'የአካላትም ስማቸው በሐሰት የተጠሩበት አይደለም፤ አብን አብ ብንለው፤ ወልድን የወለደ መንፈስ ቅዱስን ያሠረጸ ስለሆነ ነው፤ ወልድንም ወልድ ብንለው ከአብ ሰለተወለደ ነው፤ መንፈስ ቅዱስን መንፈስ ቅዱስ ብንለው ከአብ ስለሠረፀ ነው፤ ለአብ ለወልድም እስትንፋሳቸው ስለሆነ ነው።' },
          { n: '፭', t: 'ነገር ግን አካላት ሦስት ስለሆኑ፤ ከምንታዌ የራቀች ባሕርይ፤ አትከፈልም፤ አካላትን ሦስት ከማለታችን የተነሣ ሦስት ባሕርያት አሉ እንዳንል እንደ ተናገርን፤ ባሕርይ ከምንታዌ የራቀች ናት፤ ጽኑ መለኮት ያለመለየት ያለ መለወጥ በአካላት ፍጹም ሰለሆነ (በአካላት መቀላቀል በባሕርይ መነጠል የለበትም)' },
          { n: '፮', t: 'ይህንም ነገር አንድ አካል አንድ ባሕርይ የሚል ብሩህ ኮከብ፤ {{እግዚአብሔርን}} የሚያገለግል ሊቀ ጳጳሳት ሳዊሮስ ስመ ክፉውን የቂሣርያ ሰው አግርማንጥኮስን ተቃውሞ በተናገረው ሁለተኛው ድርሳኑ ያስረዳናል።' },
          { n: '፯', t: 'እኛስ የሦስቱ አካላት ባሕርይ ክብር አንድ እንደሆነ፤ የሦስቱ አካላት መለኮት ባሕርይም መለየት እንደሌለበት እናውቃለን አለ፤ መለኮት ሦስቱን አካላት አንድ እንደሚያደርግ የታወቀ ነው፤ ይህም የሚታወቀው በአብ በወልድ በመንፈስ ቅዱስ ነው በመለኮት በመጨመር፤ በመቀነስ፤ መለወጥ የለበትም።' },
          { n: '፰', t: 'አካላት ግን፤ የአብ አካል ከወልድ አካል ልዩ ነው፤ ከመንፈስ ቅዱስ አካልም ልዩ ነው፤ መለኮትም አስገኝ ሳይኖረው ሳይለወጥ በአንዲት ክብር በቅድምና ነበረ፤ አብ አስገኝ ሳይኖረው በወላዲነት ነበረ፤ ከሌላም አልተወለደም፤ ስለዚህም የባሕርይ አባት ነው፤ ወልድም ዓለም ሳይፈጠር ከማይናወጥ ከአብ፤ ተወለደ ብርሃን ከብርሃን ሳይለይ እንዲገኝ፤ እርሱም ከማይዳሰሰ ብርሃን ተገኘ፤ መንፈስ ቅዱስም ዓለም ሁሉ ሳይፈጠር ከአብ ተገኝቶ በሠራጺነት ይኖራል፤ ከአብ ሠረጸ እንጂ እንደ ወልድ አልተወለደም።' },
          { n: '፱', t: 'ዳግመኛም የእስክንድርያ አገር የኤጲስ ቆጶሳት አለቃ፤ ታላቁ ሐዋርያው አባታችን አትናቴዎስ ለቆሮንቶስ ኤጲስ ቆጶስ ለአንኪጦስ በጻፋት መልእክቱ ሥላሴ በሦስትነቱ ጸንቶ ይኖራል፤ ቃል ከ{{ማርያም}} ሥጋን ቢነሣም፤ ሥላሴ፤ ርባኤ ምንታዌ የለበትም በሦስትነቱ በአንድ መለኮት ጸንቶ ለዘለዓለሙ ይኖራል እንጂ ሲል እንዲህ እናገኛለን።' },
          { n: '፲', t: 'ይህን እናውቃለን ይህን ለቤተ ክርስቲያን እናስተምራለን፤ ሥላሴ ሦስት አካል ሦስት ገጽ አንድ መለኮት ነው፤ ሰባልዮስ እንደ ተናገረ መለኮት በአንድ ገጽ ብቻ የሚገኝ አይደለም፤ አርዮስም እንደካደ በባሕርዩ የተከፈላ አይደለም፤ ለዘላለም ጸንተው የሚኖሩትን ሦስቱን አካላት አብ ወልድ መንፈስ ቅዱስን በአንድ መለኮት በአንድ ግብር አንድነት እናውቃቸዋለን እንጂ፤ ለእነሱ እንሰግዳለን፤ ሦስቱን አካላት በአንድ መላኮት እናመሰግናለን።' },
          { n: '፲፩', t: 'ዳግመኛም፤ ከሦስቱ አካላት አንዱ አካል ዓለም ሳይፈጠር ከእርሱ የተወለደ {{የእግዚአብሔር}} አብ ቃል ከእውነተኛ ብርሃን የተገኘ እውነተኛ ብርሃን ሁሉ የተፈጠረበት ወልድ ዋሕድ በኋላ ዘመን የሰውን ባሕርይ ከፍዳ ይለይ ዘንድ በአዳም ትእዛዝ ማፍረስ ምክንያት በኃጢአት ተይዘን የነበርን እኛን ወደምትመሰገን ሕይወት ዳግመኛ ይመልሰን ዘንድ በወደደ ጊዜ፤ በአባቱ ፈቃድ፤ በግብረ መንፈስ ቅዱስ ራሱን ዝቅ አድርጎ ባሕርያችንን ባሕርይ እንደ አደረገ፤ ይቅር ልበላቸው ባለ ጊዜም በግብረ መንፈስ ቅዱስ ከንጽሕት {{ማርያም}} ነፍስን ሥጋን ነሥቶ ሰው እንደሆነ እናምናለን።' },
          { n: '፲፪', t: 'የመላእክት አለቃ ቅዱስ ገብርኤል በቃሉ በነገራት ጊዜ በተለየ አካሉ ከእሷ ሰው ሆነ፤ ያን ጊዜም ዘጠኝ ወር ከአምስት ቀን ፀነሰችው፤ ድንቅ በሚሆን ሥራ ወለደችው፤ የቀጠሮ ዘመን ፍጻሜ በደረሰ ጊዜ {{እግዚአብሔር}} አንድ ልጁን ላከ ከድንግልም ተወለደ ብሎ ሐዋርያው ጳውሎስ እንደ ተናገረ እንዲህ ከድንግል ተወለደ።', r: 'ሉቃ ፩፥፳፮-፴፰። ገላ ፬፥፬።' },
          { n: '፲፫', t: 'ከማይመረመር ልደቱም በኋላ ማኅተመ ድንግልናዋ አልተለወጠም፤ ስለዚህም ወላዲተ አምላክ እንደሆነች አመንን፤ ሕፃን ሆኖ ተወለደ በጨርቅም ተጠቀለለ፤ በጎል ተጣለ፤ ይህን ጊዜ ተገኘ የማይባል፤ ከአብ ከመንፈስ ቅዱስ ጋር የነበረ፤ ያለ ለዘላለም የሚኖር እርሱ ዘመን ተቆጠረለት፤ ጊዜ ተነገረለት እርሱ አንድ ወልድ ሲሆን በየጥቂቱ አደገ።', r: 'ኢሳ ፱፥፮ እና ፯። ዕብ ፲፫፥፰።' },
          { n: '፲፬', t: 'ሰው የሆነ {{እግዚአብሔር}} ቃል አንድ {{ክርስቶስ}}፤ አንድ ገዥ አንድ ገጽ፤ አንድ አካል እንደሆነ እናምንበታለን፤ ሰማያዊ ነው፤ ምድራዊ ነው፤ በተዋሕዶ ሰው የሆነ አምላክ ነው፤ በመለኮቱ አብን መንፈስ ቅዱስን ይተካከላቸዋል፤ ሰው በመሆኑም እኛን ይመስለናል፤ ሥጋን ከባሕርየ መለኮቱ አልነሣም፤ የሥጋን ባሕርይም የመለኮቱ ባሕርይ ወደ መሆን አልለወጠውም፤ እንደ እኛ ሰው ሆነ እንጂ፤ ሊዋሐደው የፈጠረውን ሥጋችንን ከንጽሕት ድንግል ነሥቶ መለየት በሌለበት በአንድ ተዋሕዶ ከመለኮቱ አንድ አደረገው።' },
          { n: '፲፭', t: 'ሰውም ቢሆን አምላክነቱን አልለቀቀም አምላክነቱን ለቀቀ ማለት አይገባም፤ በተዋሕዶ አንድ የሆኑት (በመለኮትና በትስብእት) መለወጥ ባሕርይን መልቀቅ የለም፤ በአለበት በተዋሕዶ ጸንቶ ይኖራል እንጂ፤ ከኃጢአት ብቻ በቀር በሚገባው ሁሉ ፈጽሞ እንደ እኛ ሆነ፤ ወደ ሁለት ባሕርያት አይከፈልም፤ ወደ ሁለት ገጽ ወደ ሁለት ግብር አይለይም፤ በኬልቄዶን ተሰብስቦ ዓለሙን ያወከው ርኩስ ጉባኤ እንደ ተናገረ፤ ከተዋሕዶ በኋላ ሁለት ባሕርይ አይባልም።' },
          { n: '፲፮', t: 'ተአምራትን ማድረግ ለአንዱ፤ መከራ መቀበልን ለአንዱ ሰጥተን አንናገርም፤ ጌታችን ፈጣሪያችን {{ኢየሱስ ክርስቶስ}} ሰው የሆነ አንድ አካል አንድ ባሕርይ እንደ መሆኑ ተአምራትም ሕማማትም የዚሁ የአንዱ ገንዘብ ናቸው እንጂ፤ የወልድ ሁለንተናው በተዋሕዶ አንድ ነው፤ ይኸውም ነፍስ፤ ዕውቀት ያሉት ሥጋና ቃል ነው፤ አንድ ግብር ነው።' },
          { n: '፲፯', t: 'በዚህ አንቀጽ አካል የወልድ አካል ህላዌ ይባላል፤ አካል ሦስቱን አንድ የሚያደርጋቸው አይደለም፤ ስለዚህም {{እግዚአብሔር}} ቃል ሰው ሆነ፤ {{የእግዚአብሔር}} ልጅ ሰው ሆኖ በዚህ ዓለም ተገለጠ፤ ከሰውም ጋር ኖረ፤ ሰው በመሆኑም ነቢያት ስለ እርሱ የተናገሩት ተፈጸመ፤ ሰው መሆኑ ትንቢት ሳይነገር አይደለምና።', r: 'አሞ ፫፥፯።' },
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

export default function MaqaresScreen() {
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
        <Text style={styles.bannerTitle}>ሃይማኖተ አበው ዘቅዱስ መቃርስ</Text>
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