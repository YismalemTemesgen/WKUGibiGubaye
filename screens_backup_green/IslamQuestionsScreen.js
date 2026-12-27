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

/* ───────────────────────── Data ─────────────────────────
   `screen` = name of the answer screen (IslamAnswer1, IslamAnswer2 ...).
   Register it in App.js and it opens automatically.
   Until then, a "coming soon" alert is shown.                           */
const QUESTIONS = [
  'ሥላሴ የሚለው ቃል በመጽሐፍ ቅዱስ ውስጥ የሌለ የሰው ፈጠራ አይደለምን?',
  "ኢየሱስ በግልጽ 'እኔ አምላክ ነኝና አምልኩኝ' የሚል ቃል የት ተናገረ?",
  'ሥላሴ (1+1+1=1) የሚለው ሒሳብ ከምክንያታዊነትና ከአንድ አምላክ ጋር አይጋጭም?',
  "ኢየሱስ 'አምላኬ አምላኬ ለምን ተውኸኝ' ብሎ መጮኹ አምላክነቱን አይሽርም?",
  'አምላክ የማይሞት ከሆነ ኢየሱስ በመስቀል ላይ እንዴት ሊሞት ይችላል?',
  'እግዚአብሔር ልጅ አለው ማለት አጋር (ሽርክ) ማበጀትና አምላክን ማዋረድ አይደለምን?',
  'ሁሉን ቻይ የሆነ አምላክ ለምን በመስቀልና በደም ይቅርታን ማድረግ አስፈለገው?',
  'መጽሐፍ ቅዱስ በየዘመኑ የተበረዘ (ተህሪፍ) መሆኑን ልዩነቶቹ አያሳዩም?',
  "ለኢየሱስ መስገድ በኦሪት የታዘዘውን 'ለአምላክህ ብቻ ስገድ' የሚለውን አይቃረንም?",
  "ኢየሱስ 'ሕግን ልሽር አልመጣሁም' ካለ ክርስቲያኖች ለምን ሕጉን አይጠብቁም?",
  'ለቅዱሳን ስዕላትና ለመስቀል መስገድ ግልጽ የሆነ ጣዖት አምልኮ አይደለምን?',
  "ዮሐንስ 14:16 ላይ የተጠቀሰው 'ጰራቅሊጦስ' ነቢዩ መሐመድ አይደሉምን?",
  "ኢየሱስ 'ከእኔ የሚበልጥ አባት አለኝ' ካለ እንዴት ከአብ ጋር እኩል ይሆናል?",
  "አምላክ ሁሉን አዋቂ ከሆነ ኢየሱስ 'ያችን ቀንና ሰዓት አባት ብቻ እንጂ ማንም አያውቅም' ለምን አለ?",
  'እግዚአብሔር አምላክ ከሆነ እንዴት በሴት ማህፀን ውስጥ ተወሰነ? ይህ ክብር አይነካም?',
  "ክርስቶስ ለዓለም ሁሉ ከሆነ ለምን 'ወደ እስራኤል በጎች ብቻ ተልኬአለሁ' አለ?",
  "መጽሐፍ ቅዱስ 'እግዚአብሔር አንድ ነው' እያለ ለምን በሦስት አካላት ይከፈላል?",
  'በወንጌላት መካከል ያለው ልዩነት (Contradictions) መጽሐፉ የሰው ቃል መሆኑን አያሳይም?',
  "ኢየሱስ 'የሰው ልጅ' (Son of Man) ተብሎ መጠራቱ ፍጹም ፍጡር መሆኑን አያረጋግጥም?",
  'ሥላሴ ማለት ሦስት አማልክት ማምለክ አይደለም?',
  'ኢየሱስ ክርስቶስ ነብይ ብቻ አይደለም?',
  'ኢየሱስ ክርስቶስ ለእስራኤላውያን ብቻ ነው የመጣው?',
  'ኢየሱስ ክርስቶስ የእግዚአብሔር ልጅ አይደለም?',
  'ኢየሱስ ክርስቶስ በእርግጥ አምላክ ነው?',
  'ኢየሱስ ክርስቶስ ሊመለክ ይገባዋል?',
  'ኢየሱስ ክርስቶስ ተሰቅሏል ወይንስ አልተሰቀለም?',
  'ቁርአን መጽሐፍ ቅዱስን ለመተካት የመጣ ነው?',
  'መጽሐፍ ቅዱስ ተበርዟል?',
  'ቀደምት ቅጂዎች ስለጠፉ መጽሐፍ ቅዱስ ሊታመን ይችላል?',
  'ሙስሊሞች መጽሐፍ ቅዱስን ማንበብ አይጠቅባቸውም?',
  'መጽሐፍ ቅዱስ ውስጥ የሚጣረሱ የቁጥር ልዩነቶች አሉ?',
  'የመሐመድ ስም ከመጽሐፍ ቅዱስ ተሰርዟል?',
  'መሐመድ ከቀደምት ነብያት ጋር የሚመሳሰል ነብይ ነው?',
  'መሐመድ የመጣው ክርስትናን ለመታደስ ነው?',
  'አብርሃም ለመሥዋዕት ያቀረበው እስማኤልን ነው ወይስ ይስሐቅን?',
  'እግዚአብሔር ልጅ ለመውለድ ሚስት ያስፈልገዋል? (ቁርአን 6:101)',
  'ኢየሱስ አምላክ ከሆነ ለምን ጸለየ? አምላክ ወደ አምላክ ይጸልያል?',
  "መጽሐፍ ቅዱስ ውስጥ 'እኔ አምላክ ነኝ አምልኩኝ' የሚል ግልጽ ቃል ለምን የለም?",
  'ኢንጂል ከሰማይ የወረደ ነው ወይስ በሰው የተጻፈ የታሪክ መጽሐፍ?',
  'አምላክ ይራባል? ኢየሱስ ከተራበና ከተጠማ እንዴት አምላክ ይሆናል?',
  "'ከእኔ አብ ይበልጣል' ካለ፣ እንዴት ከአብ ጋር እኩል አምላክ ይሆናል?",
  'ስለ መጨረሻው ቀን የማያውቅ (ማር 13:32) እንዴት ሁሉን አዋቂ አምላክ ይሆናል?',
  "እግዚአብሔር አንድ ከሆነ በመጽሐፍ ቅዱስ ለምን 'እኛ' ይላል?",
  "እግዚአብሔር ቀኝና ግራ አለው? 'በቀኝ ተቀመጥ' ማለት ምን ማለት ነው?",
  "ክርስቶስ 'የፍጥረት ሁሉ በኩር' ከተባለ ፍጡር መሆኑን አያሳይም?",
  'ጳውሎስ ክርስትናን በጥብጦ ቀይሮታል የሚለው ክስ እውነት ነው?',
  'በመጽሐፍ ቅዱስ ያሉ የብልግና ታሪኮች መጽሐፉ ከፈጣሪ አለመሆኑን አያሳዩም?',
  'በአዲስ ኪዳን ገነት ውስጥ መብላትና መጠጣት ከሌለ ደስታው ምንድነው?',
  'ክርስቶስ ለኃጢአታችን ከሞተ፣ ሰዎች በፈለጉት ኃጢአት ቢኖሩ ይድናሉ?',
].map((title, i) => ({
  n: i + 1,
  title,
  screen: `IslamAnswer${i + 1}`,
}));

/* ───────────────────────── Decorative motif ───────────────────────── */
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

      <Text style={styles.heroTitle}>ከእስልምና ለሚነሱ{'\n'}ጥያቄዎች ምላሽ</Text>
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

/* ───────────────────────── Question card ───────────────────────── */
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
export default function IslamQuestionsScreen({ navigation }) {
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