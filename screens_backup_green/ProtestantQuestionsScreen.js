import React, { useMemo, useState } from 'react';
import {
  Text,
  View,
  FlatList,
  Pressable,
  Alert,
  TextInput,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C, styles } from './answersTheme';

/* ───────────────────────── Data ───────────────────────── */
// `screen` = name of the answer screen. Register it in App.js and it opens automatically.
const QUESTIONS = [
  'መዳን በእምነት ብቻ እያለ፣ ለምን ሥራን ትቀላቅላላችሁ?',
  'መዳን በቅጽበት የሚፈጸም ውሳኔ እንጂ ለምን ሂደት ትላላችሁ?',
  'መጽሐፍ ቅዱስ ብቻውን በቂ ሆኖ ሳለ፣ ትውፊት ለምን አስፈለገ?',
  'በ66ቱ መጽሐፍ ቅዱስ ውስጥ የሌሉ መጻሕፍትን ለምን ትጠቀማላችሁ?',
  'ኢየሱስ ብቻ አስታራቂ ሆኖ ሳለ፣ ለምን ወደ ማርያምና ቅዱሳን ትጸልያላችሁ?',
  'በአሥርቱ ትእዛዝ ምስል አትሥሩ ተብሎ ሳለ፣ ስዕላትን ለምን ታከብራላችሁ?',
  "ማርያም ሌሎች ልጆች የሏትም? 'ዘላለማዊ ድንግል' የምትሉት በምን መሠረት ነው?",
  'መዳን በእምነት ከሆነ፣ ጥምቀት ለመዳን አስፈላጊ ነው የምትሉት ለምንድነው?',
  'ሕፃናት ሳያምኑ እንዴት ይጠመቃሉ? በመጽሐፍ ቅዱስ የታለ?',
  'ቁርባን ምሳሌያዊ መታሰቢያ እንጂ፣ እንዴት እውነተኛ ሥጋና ደም ይሆናል?',
  'ያለ ቁርባን መዳን አይቻልም ማለት ነው?',
  'ኃጢአትን ለእግዚአብሔር ብቻ መናዘዝ ሲቻል፣ ለምን ለካህን ትናዘዛላችሁ?',
  'ሰባቱ ምሥጢራተ ቤተ ክርስቲያን በመጽሐፍ ቅዱስ የት ተጽፈዋል?',
  'ሁሉም አማኝ ካህን ከሆነ፣ ለምን ለተወሰኑ ሰዎች ልዩ ሥልጣን ይሰጣል?',
  "ኢየሱስ 'ማንንም አባት አትበሉ' እያለ፣ ካህናትን ለምን 'አባት' ትላላችሁ?",
  "የእናንተ ቤተ ክርስቲያን ብቻ 'እውነተኛ' ናት ማለት ትዕቢት አይደለም?",
  'ሐዋርያዊ ቅብብሎሽ አስፈላጊነቱ ምንድነው? በመጽሐፍ ቅዱስ የት አለ?',
  'ለሰውና ለፍጡር (ለቅዱሳን፣ ለታቦት፣ ለመስቀል) መስገድ ጣዖት አምልኮ አይደለም?',
  'መዳን በጸጋ ከሆነ፣ ለምን በጾም ትጋደላላችሁ?',
  'ሰው ከሞተ በኋላ ዕድል ከሌለው፣ ለምን ለሙታን ትጸልያላችሁ?',
  'መስቀልን ማምለክና ማማተብ መጽሐፍ ቅዱሳዊ መሠረት አለው?',
  'ለምን የብሉይ ኪዳን ልማዶችን (ግዝረት፣ የምግብ ሕግ) ከአዲስ ኪዳን ጋር ትቀላቅላላችሁ?',
  'ሰው ለመዳን ሃይማኖት ያስፈልገዋል?',
  'ሙታን አንዳች አያውቁም ከተባለ፣ ቅዱሳን እንዴት ጸሎታችንን ይሰማሉ?',
  'ሊቀ ካህናቱ ክርስቶስ ብቻ ከሆነ፣ ፓትርያርክና ጳጳስ ለምን ያስፈልጋል?',
  'ሥጋውንና ደሙን ብሉ የሚለው ቃል መንፈሳዊ ትርጉም እንጂ ቃል በቃል ነው?',
  'ጸሎተ ፍትሐት ከሞት በኋላ ምን ጥቅም አለው?',
  'በመስቀል ማማተብ በመጽሐፍ ቅዱስ የት ተጽፏል? ለምንስ ያስፈልጋል?',
  'መንፈስ ቅዱስ ለሁሉም ከተሰጠ፣ ክህነት ለምን ለተወሰኑ ሰዎች ብቻ ሆነ?',
  'ታቦት የብሉይ ኪዳን ጥላ አይደለምን? በአዲስ ኪዳን ለምን ተፈለገ?',
  'መላእክት የሚያገለግሉ መናፍስት እንጂ አማላጅ መሆናቸው የታለ?',
  'እግዚአብሔር ቃል መደጋገም ካልወደደ፣ ለምን ጸሎት ትደጋግማላችሁ?',
  'ከመጽሐፍ ቅዱስ ውጪ ያሉ የታሪክ መጻሕፍት በእምነት ላይ ምን ሥልጣን አላቸው?',
  'ክርስቶስ ዓለምን ቀድሷል ከተባለ፣ ለምን ውሃንና ዘይትን ትቀድሳላችሁ?',
  'ተዋሕዶ የሚለው ቃል በመጽሐፍ ቅዱስ ሳይኖር፣ ለምን የቤተ ክርስቲያን ስም ሆነ?',
  'በገድላትና ድርሳናት ያሉ ከመጽሐፍ ቅዱስ ውጪ የሆኑ ታሪኮችን ለምን ታምናላችሁ?',
  'ክርስቶስ ከሕግ ነጻ ካወጣን፣ ለምን በቀኖና ትታጠራላችሁ?',
  'ለቅዱሳን አጽም መስገድና መሳለም ጣዖት አምልኮ አይደለም?',
  'የሰው እጅ ውጤት የሆኑ ስዕላት እንዴት ተአምር ያደርጋሉ?',
  "በእመቤታችን ስም መማል 'ከቶ አትማሉ' የሚለውን ቃል አይቃረንም?",
  "የክርስቶስ መሥዋዕትነት 'ተፈጸመ' ከተባለ፣ በቅዳሴ ለምን መሥዋዕት ይቀርባል?",
  'የቤተ ክርስቲያን ትውፊት ሰብአዊ ሥርዓት (ማር 7:8) አይደለምን?',
  "ቅዱሳን ራሳቸውን 'ኃጢአተኛ' ሲሉ፣ እናንተ ለምን 'ጻድቃን' ትሏቸዋላችሁ?",
].map((title, i) => ({
  n: i + 1,
  title,
  screen: `ProtestantAnswer${i + 1}`,
}));

/* ───────────────────────── Decorative motif ─────────────────────────
   Concentric rotated squares (a lattice / Lalibela-window feel) with a
   small cross in the middle. Pure Views — no images or SVG needed.      */
function LatticeMotif() {
  const sizes = [170, 128, 88, 50];
  return (
    <View pointerEvents="none" style={styles.motif}>
      {sizes.map((s, i) => (
        <View
          key={s}
          style={[
            styles.diamond,
            {
              width: s,
              height: s,
              borderColor: C.gold,
              opacity: 0.2 + i * 0.1,
              borderWidth: i === sizes.length - 1 ? 1.5 : 1,
            },
          ]}
        />
      ))}
      <Text style={styles.motifCross}>✥</Text>
    </View>
  );
}

/* ───────────────────────── Hero header ───────────────────────── */
function Hero({ onBack, count }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.hero, { paddingTop: insets.top + 10 }]}>
      <LatticeMotif />

      <Pressable
        onPress={onBack}
        hitSlop={10}
        style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.6 }]}
        accessibilityRole="button"
        accessibilityLabel="ተመለስ"
      >
        <MaterialCommunityIcons name="arrow-left" size={22} color={C.ink} />
      </Pressable>

      <View style={styles.pill}>
        <MaterialCommunityIcons name="shield-cross-outline" size={13} color={C.burgundy} />
        <Text style={styles.pillText}>ዕቅበተ እምነት</Text>
      </View>

      <Text style={styles.heroTitle}>ከፕሮቴስታንት ለሚነሱ{'\n'}ጥያቄዎች ምላሽ</Text>
      <Text style={styles.heroSub}>
        ለእያንዳንዱ ጥያቄ ከመጽሐፍ ቅዱስና ከቤተ ክርስቲያን ትምህርት የተሰጠ ምላሽ
      </Text>

      <View style={styles.statRow}>
        <View style={styles.statDot} />
        <Text style={styles.statText}>{count} ጥያቄዎች</Text>
      </View>
    </View>
  );
}

/* ───────────────────────── Search ───────────────────────── */
function SearchBar({ value, onChange }) {
  return (
    <View style={styles.searchWrap}>
      <MaterialCommunityIcons name="magnify" size={22} color={C.burgundy} />
      <TextInput
        style={styles.searchInput}
        placeholder="ጥያቄ ፈልግ..."
        placeholderTextColor={C.muted}
        value={value}
        onChangeText={onChange}
        returnKeyType="search"
      />
      {value !== '' && (
        <Pressable onPress={() => onChange('')} hitSlop={10}>
          <MaterialCommunityIcons name="close-circle" size={18} color={C.muted} />
        </Pressable>
      )}
    </View>
  );
}

/* ───────────────────────── Question card ─────────────────────────
   Diamond number badge + question + round arrow. No side bar, no
   book icon. Press = gentle scale + warm tint.                        */
function QuestionCard({ n, title, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      android_ripple={{ color: C.goldSoft }}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      accessibilityRole="button"
      accessibilityLabel={title}
    >
      <View style={styles.badgeSlot}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{String(n).padStart(2, '0')}</Text>
        </View>
      </View>

      <Text style={styles.questionText}>{title}</Text>

      <View style={styles.arrow}>
        <MaterialCommunityIcons name="arrow-right" size={16} color={C.burgundy} />
      </View>
    </Pressable>
  );
}

/* ───────────────────────── Screen ───────────────────────── */
export default function ProtestantQuestionsScreen({ navigation }) {
  const [query, setQuery] = useState('');

  const data = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? QUESTIONS.filter((it) => it.title.toLowerCase().includes(q)) : QUESTIONS;
  }, [query]);

  const openAnswer = (item) => {
    const registered = navigation.getState()?.routeNames || [];
    if (registered.includes(item.screen)) {
      navigation.navigate(item.screen);
    } else {
      Alert.alert(item.title, 'የዚህ ጥያቄ መልስ በቅርብ ቀን ይጫናል!');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={C.hero} />
      <FlatList
        data={data}
        keyExtractor={(it) => it.screen}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={{ marginBottom: 6 }}>
            <Hero onBack={() => navigation.goBack()} count={QUESTIONS.length} />
            <SearchBar value={query} onChange={setQuery} />
            {query !== '' && (
              <Text style={styles.resultCount}>{data.length} ውጤት</Text>
            )}
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <MaterialCommunityIcons name="text-search" size={40} color={C.gold} />
            <Text style={styles.emptyText}>ምንም ውጤት አልተገኘም</Text>
          </View>
        }
        renderItem={({ item }) => (
          <QuestionCard n={item.n} title={item.title} onPress={() => openAnswer(item)} />
        )}
      />
    </View>
  );
}