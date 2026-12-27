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
   Each question opens the screen named `GeneralFaithAnswer{n}`.
   Register those screens in App.js (import + Stack.Screen) as you
   create them. Until then a "coming soon" alert is shown.            */
const QUESTIONS = [
  'ሃይማኖት እና እምነት ምንድናቸው? እንዴትስ ይለያያሉ፣ ይገናኛሉ?',
  'ይሄ ሁሉ ሃይማኖት ከየት መጣ? መሠረቱ ምንድነው?',
  'ሃይማኖት ለምን ያስፈልጋል? ለሰው ልጅ ሕይወት ያለው መሠረታዊ ጠቀሜታ ምንድነው?',
  'ሃይማኖት ሳይኖር እምነት ይቻላል? በተቃራኒው እምነትስ ያለ ሃይማኖት?',
  'የሚያድነው ሃይማኖት ነው ወይንስ እምነት?',
  'እምነት በሕይወት ውስጥ ያለው ሚና ምንድነው?',
  'ትክክለኛው ሃይማኖት የቱ ነው?',
  'የተለያዩ ሃይማኖቶች በመካከላቸው ያለው ልዩነት የመጣው ከየት ነው? ሁሉም ወደ አንድ እውነት ነው የሚያመሩት ወይንስ የተለያየ እውነት አላቸው?',
  'ቅዱሳት መጻሕፍት የመለኮታዊ መገለጥ ምንጭነታቸው እንዴት ይታያል? የመለኮት ቃልስ ምን ማለት ነው?',
  'ድኅነት ወይም መዳን በሃይማኖቶች ሥነ-መለኮት እንዴት ይገለጻል? የሚገኘውስ በመለኮታዊ ጸጋ ወይስ በሰው ሥራ እና ጥረት?',
  'እምነት እንደ ሥነ-መለኮታዊ በጎነት ሲገለጽ ትርጉሙ ምንድነው? ከመደበኛ ማመን ጋር ያለው ልዩነትስ?',
  'ሃይማኖታዊ ሥርዓቶች በእምነት ሕይወት ውስጥ ያላቸው ሥነ-መለኮታዊ ፋይዳ ምንድነው?',
  'በእምነት እና በምክንያት መካከል ያለው ሥነ-መለኮታዊ ግንኙነት ምንድነው?',
  'ሳይንስ በእምነት ላይ ምን ተጽዕኖ አለው? እምነትስ በሳይንስ ላይ?',
  'ኃጢአት ምንድነው? ምንጩስ ከየት ነው? የሰውን ተፈጥሮስ እንዴት ጎዳው?',
  'በእምነት እና በሰው አእምሮ/ምክንያት መካከል ያለው ሥነ-መለኮታዊ ግንኙነት ምንድነው? እምነት ከምክንያት በላይ ነው ወይስ አብረው መሄድ ይችላሉ?',
  'ኦርቶዶክስ ተዋሕዶ ምን ማለት ነው?',
].map((title, i) => ({
  n: i + 1,
  id: String(i + 1),
  title,
  screen: `GeneralFaithAnswer${i + 1}`,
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

      <Text style={styles.heroTitle}>ሃይማኖትና እምነት ላይ የሚነሱ አጠቃላይ ጥያቄዎች</Text>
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
export default function GeneralFaithQuestionsScreen({ navigation }) {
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