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
   `screen` = name of the answer screen (OnlyJesusAnswer1, OnlyJesusAnswer2 ...).
   Register it in App.js and it opens automatically.
   Until then, a "coming soon" alert is shown.                           */
const QUESTIONS = [
  "ሥላሴ የሚለው ቃል መጽሐፍ ቅዱስ ውስጥ የለም፤ ታዲያ ከየት መጣ?",
  "ሐዋርያት በጥምቀት ጊዜ 'በኢየሱስ ስም' ብቻ ካጠመቁ፣ እናንተ ለምን በሦስት ስም ታጠምቃላችሁ?",
  "አብ፣ ወልድና መንፈስ ቅዱስ የአንድ አምላክ የተለያዩ የሥራ መገለጫዎች (Modes) እንጂ የተለዩ አካላት ናቸውን?",
  "ኢየሱስ ራሱ አብ ከሆነ፣ ለምን ወደ አብ ጸለየ? ራሱ ወደ ራሱ ይጸልያል?",
  "በመስቀል ላይ 'አምላኬ አምላኬ ለምን ተውኸኝ' ሲል፣ ራሱ ራሱን ተወ ማለት ነው?",
  "'ከእኔ በቀር ሌላ አምላክ የለም' የሚለው ጥቅስ የሥላሴን አካላት አይክድም?",
  "መንፈስ ቅዱስ የክርስቶስ መንፈስ ከሆነ፣ እንዴት ሌላ ሦስተኛ አካል ይሆናል?",
  "እግዚአብሔር በሥጋ ተገለጠ ማለት አብ ሥጋ ሆነና በመስቀል ላይ ሞተ ማለት አይደለም?",
  "ጴጥሮስ በሐዋርያት ሥራ 2:38 ላይ የጌታን ትእዛዝ ሽሮት ነው 'በኢየሱስ ስም' ብቻ ያጠመቀው?",
  "የሥላሴ ትምህርት በኒቂያ ጉባኤ ላይ በሰዎች የተፈጠረ የፍልስፍና ውጤት አይደለም?",
  "ኢየሱስ 'እኔና አብ አንድ ነን' ካለ፣ አብና ወልድ አንድ አካል መሆናቸውን አያረጋግጥም?",
  "መጽሐፈ ምሳሌ 8:22 ላይ ጥበብ (ወልድ) ተፈጠረ የሚለው ቃል ወልድ ፍጡር መሆኑን አያሳይም?",
  "መንፈስ ቅዱስ ኃይል እንጂ አካል ካልሆነ፣ እንዴት ይናገራል ወይም ያዝናል ትላላችሁ?",
  "ኢየሱስ 'እኔ አለሁ' (I AM) ማለቱ እርሱ ራሱ የብሉይ ኪዳኑ ይሖዋ መሆኑን አያሳይም?",
  "እስጢፋኖስ ሲሞት ወደ ኢየሱስ ብቻ መጸለዩ፣ በሰማይ ኢየሱስ ብቻ መኖሩን አያሳይም?",
].map((title, i) => ({
  n: i + 1,
  title,
  screen: `OnlyJesusAnswer${i + 1}`,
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

      <Text style={styles.heroTitle}>ከOnly Jesus (Oneness) ለሚነሱ{'\n'}ጥያቄዎች መልስ</Text>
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
export default function OnlyJesusQuestionsScreen({ navigation }) {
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