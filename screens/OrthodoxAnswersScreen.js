import React, { useMemo, useState } from 'react';
import { Text, View, FlatList, Pressable, Alert, TextInput, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themedCreate, tc } from '../ThemeContext';

const CATEGORIES = [
  { id: '1', title: 'ከፕሮቴስታንት ለሚነሱ ጥያቄዎች መልስ', icon: 'book-cross', screen: 'ProtestantQuestions' },
  { id: '2', title: 'ከእስልምና ለሚነሱ ጥያቄዎች መልስ', icon: 'star-crescent', screen: 'IslamQuestions' },
  { id: '3', title: 'ከOnly Jesus (Oneness) ለሚነሱ ጥያቄዎች መልስ', icon: 'numeric-1-circle-outline', screen: 'OnlyJesusQuestions' },
  { id: '4', title: 'ለኤቴኢስቶችና ለዓለማውያን ፍልስፍናዎች መልስ', icon: 'head-question-outline', screen: 'AtheistQuestions' },
  { id: '5', title: 'ሃይማኖትና እምነት ላይ የሚነሱ አጠቃላይ ጥያቄዎች', icon: 'help-circle-outline', screen: 'GeneralFaithQuestions' },
  { id: '6', title: 'በትምህርተ ሥላሴ ላይ የሚነሱ ጥያቄዎች', icon: 'triangle-outline', screen: 'TrinityQuestions' },
  { id: '7', title: 'በነገረ ክርስቶስ ላይ የሚነሱ ጥያቄዎች', icon: 'cross-outline', screen: 'ChristologyQuestions' },
  { id: '8', title: 'በነገረ ድኅነት (ስለ መዳን) የሚነሱ ጥያቄዎች', icon: 'shield-check-outline', screen: 'SalvationQuestions' },
  { id: '9', title: 'በወላዲተ አምላክ ማርያም ላይ የሚነሱ ጥያቄዎች', icon: 'flower-outline', screen: 'MaryQuestions' },
  { id: '10', title: 'በቅዱሳን፤ መላእክትና አማላጅነት ላይ የሚነሱ ጥያቄዎች', icon: 'star-four-points-outline', screen: 'SaintsQuestions' },
  { id: '11', title: 'ስለ ቤተ ክርስቲያንና ሐዋርያዊ ቅብብሎሽ የሚነሱ ጥያቄዎች', icon: 'church-outline', screen: 'ChurchQuestions' },
  { id: '12', title: 'በገድላትና ድርሳናት ላይ የሚነሱ ጥያቄዎች', icon: 'script-text-outline', screen: 'GedlatDersanatQuestions' },
  { id: '13', title: 'ስለ ጸሎትና ጸሎተ ፍትሐት የሚነሱ ጥያቄዎች', icon: 'candle', screen: 'PrayerQuestions' },
  { id: '14', title: 'በምሥጢረ ቁርባን ላይ የሚነሱ ጥያቄዎች', icon: 'bread-slice-outline', screen: 'CommunionQuestions' },
  { id: '15', title: 'በምሥጢረ ንስሐ ላይ የሚነሱ ጥያቄዎች', icon: 'hand-heart-outline', screen: 'RepentanceQuestions' },
  { id: '16', title: 'ምሥጢረ ጥምቀት ላይ የሚነሱ ጥያቄዎች', icon: 'water-outline', screen: 'BaptismQuestions' },
];

/* Green header with the back button */
function Hero({ onBack, count }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.hero, { paddingTop: insets.top + 10 }]}>
      <Pressable
        onPress={onBack}
        hitSlop={10}
        style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.6 }]}
        accessibilityRole="button"
        accessibilityLabel="ተመለስ"
      >
        <MaterialCommunityIcons name="arrow-left" size={22} color="#FFFFFF" />
      </Pressable>

      <View style={styles.heroIcon}>
        <MaterialCommunityIcons name="shield-cross-outline" size={34} color="#FFD76A" />
      </View>
      <Text style={styles.heroTitle}>ኦርቶዶክሳዊ መልሶች</Text>
      <View style={styles.heroLine} />
      <Text style={styles.heroSub}>
        ለሚነሱ ጥያቄዎች ከመጽሐፍ ቅዱስና ከቤተ ክርስቲያን ትምህርት የተሰጠ ምላሽ
      </Text>
      <Text style={styles.heroCount}>{count} ርዕሶች</Text>
    </View>
  );
}

function SearchBar({ value, onChange }) {
  return (
    <View style={styles.searchWrap}>
      <MaterialCommunityIcons name="magnify" size={22} color={tc('#004D40')} />
      <TextInput
        style={styles.searchInput}
        placeholder="ጥያቄ ፈልግ..."
        placeholderTextColor="#888"
        value={value}
        onChangeText={onChange}
        returnKeyType="search"
      />
      {value !== '' && (
        <Pressable onPress={() => onChange('')} hitSlop={10} accessibilityLabel="አጥፋ">
          <MaterialCommunityIcons name="close-circle" size={20} color="#888" />
        </Pressable>
      )}
    </View>
  );
}

function CategoryCard({ item, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      android_ripple={{ color: '#E4F2F1' }}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
      accessibilityRole="button"
      accessibilityLabel={item.title}
    >
      <View style={styles.iconBox}>
        <MaterialCommunityIcons name={item.icon} size={26} color={tc('#004D40')} />
      </View>
      <View style={styles.textCol}>
        <Text style={styles.cardText}>{item.title}</Text>
        {!item.screen && <Text style={styles.soonText}>በቅርብ ቀን</Text>}
      </View>
      <View style={styles.arrowCircle}>
        <MaterialCommunityIcons name="chevron-right" size={20} color={tc('#004D40')} />
      </View>
    </Pressable>
  );
}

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
      <StatusBar barStyle="light-content" backgroundColor="#004D40" />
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
            <MaterialCommunityIcons name="text-search" size={40} color="#D4A82C" />
            <Text style={styles.emptyText}>ምንም ውጤት አልተገኘም</Text>
          </View>
        }
        renderItem={({ item }) => <CategoryCard item={item} onPress={() => openCategory(item)} />}
      />
    </View>
  );
}

const styles = themedCreate({
  container: { flex: 1, backgroundColor: '#FAF9F6' },
  listContent: { paddingBottom: 36 },

  hero: {
    backgroundColor: '#004D40',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    borderBottomWidth: 3,
    borderBottomColor: '#D4A82C',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 44,
  },
  backBtn: {
    alignSelf: 'flex-start',
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 1.5,
    borderColor: '#FFD76A',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  heroTitle: { color: '#FFFFFF', fontSize: 24, fontWeight: 'bold', marginTop: 12, textAlign: 'center' },
  heroLine: { width: 56, height: 2, backgroundColor: '#D4A82C', marginVertical: 10 },
  heroSub: { color: '#CDE5E0', fontSize: 13, lineHeight: 21, textAlign: 'center' },
  heroCount: { color: '#FFD76A', fontSize: 13, fontWeight: 'bold', marginTop: 10 },

  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    paddingHorizontal: 18,
    marginHorizontal: 20,
    marginTop: -26,
    marginBottom: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },
  searchInput: { flex: 1, paddingVertical: 14, paddingHorizontal: 10, fontSize: 15, color: '#222' },
  resultCount: { marginHorizontal: 22, color: '#4F6661', fontSize: 12 },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderLeftWidth: 5,
    borderLeftColor: '#D4A82C',
    padding: 14,
    minHeight: 86,
    marginHorizontal: 16,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#E4F2F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  textCol: { flex: 1, marginRight: 8 },
  cardText: { fontSize: 16, fontWeight: '800', lineHeight: 25, color: '#111111' },
  soonText: { fontSize: 11, color: '#8A6D1D', marginTop: 4 },
  arrowCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#E4F2F1',
    alignItems: 'center',
    justifyContent: 'center',
  },

  empty: { alignItems: 'center', paddingVertical: 40 },
  emptyText: { marginTop: 10, color: '#4F6661', fontSize: 14 },
});