import React, { useMemo, useState } from 'react';
import {
  Text,
  View,
  FlatList,
  Pressable,
  Alert,
  TextInput,
  StatusBar,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C, styles } from './answersTheme';
import { themedCreate } from '../ThemeContext';

/* ───────────────────────── Data ─────────────────────────
   Each question opens the screen named `TrinityAnswer{n}`.
   Register those screens in App.js (import + Stack.Screen) as you
   create them. Until then a "coming soon" alert is shown.            */
const QUESTIONS = [
  'ሥላሴ ማለት ምን ማለት ነው? አንድ አምላክ በሦስት አካላት እንዴት ሊሆን ይችላል?',
  'ሥላሴ ሶስት አምላክ ወይንስ አንድ አምላክ?',
  'በሦስት አካላት ማመን ከአንድ አምላክ መርህ ጋር እንዴት ይታረቃል?',
  'ሥላሴ Trinity የሚለው ቃል በቀጥታ በመጽሐፍ ቅዱስ ውስጥ ተጽፎ ይገኛል? ካልተጻፈ ለምን እናምናለን?',
  'ጌታችን ኢየሱስ ክርስቶስ አምላክ ከሆነ፣ ለምን ጸለየ? ለምንስ አብ ይበልጠኛል አለ?',
  'የአብ፣ የወልድና የመንፈስ ቅዱስ ልዩ ልዩ ባሕርያት ወይም ሥራዎች ምንድን ናቸው? አንድነታቸውስ እንዴት ነው የሚገለጠው?',
  'መንፈስ ቅዱስ ማነው? ግዑዝ ኃይል ወይስ ሕያው አካል ?',
  'መንፈስ ቅዱስ አምላክ ነው?',
  'መንፈስ ቅዱስ ከአብ የሚሰርጽ የሚወጣ ማለት ምን ማለት ነው? ከወልድስ አይሰርጽም?',
  'የመንፈስ ቅዱስ ዋነኛ ሥራ ወይም ሚና በቤተክርስቲያንና በምእመናን ሕይወት ውስጥ ምንድን ነው?',
  'አንድ ክርስቲያን መንፈስ ቅዱስን የሚቀበለው እንዴት ነው? የመንፈስ ቅዱስ ስጦታዎችና ፍሬዎችስ ምንድን ናቸው?',
  'መንፈስ ቅዱስን መሳደብ ይቅር የማይባል ኃጢአት ነው መባሉ ምን ማለት ነው?',
  'ምስጢረ ሥላሴ ላይ የሚነሱ የስህተት ትምህርቶች',
  'ምሥጢረ ኩነት አምላካዊ ምንድነው?',
].map((title, i) => ({
  n: i + 1,
  id: String(i + 1),
  title,
  screen: `TrinityAnswer${i + 1}`,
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

      <Text style={styles.heroTitle}>በትምህርተ ሥላሴ ላይ የሚነሱ ጥያቄዎች</Text>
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
   Diamond badge shows the question number (01, 02, ...), same as the
   other question list screens.                                        */
function QuestionCard({ item, onPress }) {
  const num = String(item.n).padStart(2, '0');
  return (
    <Pressable
      onPress={onPress}
      android_ripple={{ color: C.goldSoft }}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      accessibilityRole="button"
      accessibilityLabel={item.title}
    >
      <View style={styles.badgeSlot}>
        <View style={styles.badge}>
          <View style={styles.badgeIcon}>
            <Text style={local.badgeNum}>{num}</Text>
          </View>
        </View>
      </View>

      <View style={styles.textCol}>
        <Text style={styles.cardText}>{item.title}</Text>
      </View>

      <View style={styles.arrow}>
        <MaterialCommunityIcons name="arrow-right" size={16} color={C.burgundy} />
      </View>
    </Pressable>
  );
}

/* ───────────────────────── Screen ───────────────────────── */
export default function TrinityQuestionsScreen({ navigation }) {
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
        keyExtractor={(it) => it.id}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={{ marginBottom: 6 }}>
            <Hero onBack={() => navigation.goBack()} count={QUESTIONS.length} />
            <SearchBar value={query} onChange={setQuery} />
            {query !== '' && <Text style={styles.resultCount}>{data.length} ውጤት</Text>}
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <MaterialCommunityIcons name="text-search" size={40} color={C.gold} />
            <Text style={styles.emptyText}>ምንም ውጤት አልተገኘም</Text>
          </View>
        }
        renderItem={({ item }) => <QuestionCard item={item} onPress={() => openAnswer(item)} />}
      />
    </View>
  );
}

/* Only the number text is styled locally; everything else comes from answersTheme */
const local = themedCreate({
  badgeNum: {
    fontSize: 15,
    fontWeight: '800',
    color: C.burgundy,
  },
});