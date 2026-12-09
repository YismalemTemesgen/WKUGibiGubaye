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
   `screen` present  → opens that screen
   `screen` missing  → shows the "coming soon" alert and a small tag     */
const CATEGORIES = [
  { id: '1', title: 'ከፕሮቴስታንት ለሚነሱ ጥያቄዎች መልስ', icon: 'book-cross', screen: 'ProtestantQuestions' },
  { id: '2', title: 'ከእስልምና ለሚነሱ ጥያቄዎች መልስ', icon: 'star-crescent', screen: 'IslamQuestions' },
  { id: '3', title: 'ከOnly Jesus (Oneness) ለሚነሱ ጥያቄዎች መልስ', icon: 'numeric-1-circle-outline', screen: 'OnlyJesusQuestions' },
  { id: '4', title: 'ለኤቴኢስቶችና ለዓለማውያን ፍልስፍናዎች መልስ', icon: 'head-question-outline', screen: 'AtheistQuestions' },
  { id: '5', title: 'ሃይማኖትና እምነት ላይ የሚነሱ አጠቃላይ ጥያቄዎች', icon: 'help-circle-outline', screen: 'GeneralFaithQuestions' },
  { id: '6', title: 'በትምህርተ ሥላሴ ላይ የሚነሱ ጥያቄዎች', icon: 'triangle-outline', screen: 'TrinityQuestions' },
  { id: '7', title: 'በነገረ ክርስቶስ ላይ የሚነሱ ጥያቄዎች', icon: 'cross-outline' },
  { id: '8', title: 'በነገረ ድኅነት (ስለ መዳን) የሚነሱ ጥያቄዎች', icon: 'shield-check-outline' },
  { id: '9', title: 'በወላዲተ አምላክ ማርያም ላይ የሚነሱ ጥያቄዎች', icon: 'flower-outline' },
  { id: '10', title: 'በቅዱሳን፤ መላእክትና አማላጅነት ላይ የሚነሱ ጥያቄዎች', icon: 'star-four-points-outline' },
  { id: '11', title: 'ስለ ቤተ ክርስቲያንና ሐዋርያዊ ቅብብሎሽ የሚነሱ ጥያቄዎች', icon: 'church-outline' },
  { id: '12', title: 'በገድላትና ድርሳናት ላይ የሚነሱ ጥያቄዎች', icon: 'script-text-outline' },
  { id: '13', title: 'ስለ ጸሎትና ጸሎተ ፍትሐት የሚነሱ ጥያቄዎች', icon: 'candle' },
  { id: '14', title: 'በምሥጢረ ቁርባን ላይ የሚነሱ ጥያቄዎች', icon: 'bread-slice-outline' },
  { id: '15', title: 'በምሥጢረ ንስሐ ላይ የሚነሱ ጥያቄዎች', icon: 'hand-heart-outline' },
  { id: '16', title: 'ምሥጢረ ጥምቀት ላይ የሚነሱ ጥያቄዎች', icon: 'water-outline' },
];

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

      <Text style={styles.heroTitle}>ኦርቶዶክሳዊ መልሶች</Text>
      <Text style={styles.heroSub}>
        ለሚነሱ ጥያቄዎች ከመጽሐፍ ቅዱስና ከቤተ ክርስቲያን ትምህርት የተሰጠ ምላሽ
      </Text>

      <View style={styles.statRow}>
        <View style={styles.statDot} />
        <Text style={styles.statText}>{count} ርዕሶች</Text>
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

/* ───────────────────────── Category card ─────────────────────────
   Diamond badge holds a topic-specific icon, so each category is
   recognisable at a glance. Not-yet-published topics get a soft tag.  */
function CategoryCard({ item, onPress }) {
  const soon = !item.screen;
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
            <MaterialCommunityIcons name={item.icon} size={19} color={C.burgundy} />
          </View>
        </View>
      </View>

      <View style={styles.textCol}>
        <Text style={styles.cardText}>{item.title}</Text>
        {soon && (
          <View style={styles.soonTag}>
            <Text style={styles.soonText}>በቅርብ ቀን</Text>
          </View>
        )}
      </View>

      <View style={styles.arrow}>
        <MaterialCommunityIcons name="arrow-right" size={16} color={C.burgundy} />
      </View>
    </Pressable>
  );
}

/* ───────────────────────── Screen ───────────────────────── */
export default function OrthodoxAnswersScreen({ navigation }) {
  const [query, setQuery] = useState('');

  const data = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? CATEGORIES.filter((it) => it.title.toLowerCase().includes(q)) : CATEGORIES;
  }, [query]);

  const openCategory = (item) => {
    if (item.screen) {
      navigation.navigate(item.screen);
    } else {
      Alert.alert(item.title, 'በዚህ ርዕስ ስር ያሉ ጥያቄዎችና መልሶች በቅርብ ቀን ይጫናሉ!');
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
            <Hero onBack={() => navigation.goBack()} count={CATEGORIES.length} />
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
        renderItem={({ item }) => <CategoryCard item={item} onPress={() => openCategory(item)} />}
      />
    </View>
  );
}