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
   Each question opens `ChristologyAnswer{n}`, unless a second value
   names a screen that already exists in App.js.
   Until a screen is registered, a "coming soon" alert is shown.      */
const QUESTIONS = [
  ['አምላክ ለምን ሰው ሆነ? (የሥጋዌ ዓላማ)'],
  ['አምላክ እንዴት ሰው ሆነ?'],
  ['ኢየሱስ ክርስቶስ ሁለት ልደታት ምን ማለት ነው?'],
  ['ኢየሱስ ፍጹም ሰው ፍጹም አምላክ ምን ማለት ነው?'],
  ['የኦርቶዶክስ ተዋሕዶ የክርስቶስ ባሕሪይ አስተምህሮ ምንድን ነው? (ተዋሕዶ)'],
  ['በምስጢረ ሥጋዌ ላይ የተነሱ የኑፋቄ ትምህርቶች'],
  ["ኢየሱስ በወንጌል ላይ 'አምላኬ አምላኬ ለምን ተውከኝ' (ማቴ 27፡46) ሲል ምን ማለቱ ነው?"],
  ["ኢየሱስ ከትንሣኤ በኋላ 'ወደ አባቴ፣ ወደ አባታችሁ ወደ አምላኬ ወደ አምላካችሁም አርጋለሁ' (ዮሐ 20፡17) ምን እያለን ነው?"],
  // Question 9 now opens ChristologyAnswer9 (no 'Heb724' override)
  ['“ስለ እነርሱም ሊያማልድ ዘወትር በሕይወት ይኖራልና” (ዕብ.7፡25) ማለት ምን ማለት ነው?'],
  ['“ስለእኛ የሚማልደው ክርስቶስ ኢየሱስ ነው” (ሮሜ 8፡34) ኢየሱስ አሁንም ይማልዳል እያለን ነው?', 'Rom834'],
  ['“ከአብ ዘንድ ጠበቃ አለን” (1ኛ ዮሐ 2፡1)። ጠበቃ ምን ማለት ነው?', 'John121Screen'],
  ["ኢየሱስ 'ከእኔ አብ ይበልጣል' (ዮሐ 14፡28) ሲል ምን ማለቱ ነው? ይህ ጥቅስ የወልድን ከአብ ጋር ያለውን እኩልነት ይቃረናል?", 'John1427'],
  ["'የክርስቶስ ራስ እግዚአብሔር ነው' (1ኛ ቆሮ 11፡3) የሚለውን ሐረግ እንዴት እንረዳዋለን? ከአምላክነቱ ጋር እንዴት ይስማማል?"],
  ["ክርስቶስ 'በእግዚአብሔርና በሰው መካከል ያለው' (1ኛ ጢሞ 2፡5) መካከለኛ ማለት ምንድነው?", 'Tim25'],
  ["'እርሱን ኢየሱስን እግዚአብሔር አስነሳው' (ሐዋ 2፡32) የሚለው ጥቅስ ኢየሱስ በራሱ ሥልጣን እንዳልተነሳ ያሳያል?"],
  ["በራዕይ 3፡14 ላይ 'በእግዚአብሔር ፍጥረት መጀመሪያ የነበረው' የሚለው አገላለጽ ስለ ክርስቶስ መለኮትነት ምን ይነግረናል?"],
  ['“እንደ እግዚአብሔር ምሳሌ የተፈጠረውን አዲሱን ሰው ልበሱ” (ኤፌ 4፡24) የሚለው ጥቅስ ከክርስቶስ ማንነት ጋር እንዴት ይያያዛል?'],
  ["ኢየሱስ 'ያቺን ሰዓት [የፍርድን ቀን] ልጅም ቢሆን አያውቃትም' (ማቴ 24፡36) ሲል ምን ማለቱ ነው? ይህ የአምላክን ሁሉን አዋቂነት ይቃረናል?"],
  ["'ወልድም ሁሉን ላስገዛለት [ለአብ] ይገዛል' (1ኛ ቆሮ 15፡24-28) የሚለው ጥቅስ ስለ ክርስቶስ እና ስለ አብ ግንኙነት ምን ያስተምረናል? የወልድን እኩልነት ይቃረናል?"],
  ["ኢየሱስ 'ስለምን ቸር ትለኛለህ? ከአንዱ ከእግዚአብሔር በቀር ቸር ማንም የለም' (ማር 10፡18) ያለው ለምንድን ነው? ይህ የአምላክነቱን ይክዳል?"],
].map(([title, screen], i) => ({
  n: i + 1,
  id: String(i + 1),
  title,
  screen: screen || `ChristologyAnswer${i + 1}`,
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

      <Text style={styles.heroTitle}>በነገረ ክርስቶስ ላይ የሚነሱ ጥያቄዎች</Text>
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
export default function ChristologyQuestionsScreen({ navigation }) {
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