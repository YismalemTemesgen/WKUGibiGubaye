import React, { useMemo, useState } from 'react';
import { Text, View, FlatList, Pressable, Alert, TextInput, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themedCreate, tc } from '../ThemeContext';

const CATEGORIES = [
  { id: '1', title: "ሃይማኖት እና እምነት ምንድናቸው? እንዴትስ ይለያያሉ፣ ይገናኛሉ?", screen: "GeneralFaithAnswer1" },
  { id: '2', title: "ይሄ ሁሉ ሃይማኖት ከየት መጣ? መሠረቱ ምንድነው?", screen: "GeneralFaithAnswer2" },
  { id: '3', title: "ሃይማኖት ለምን ያስፈልጋል? ለሰው ልጅ ሕይወት ያለው መሠረታዊ ጠቀሜታ ምንድነው?", screen: "GeneralFaithAnswer3" },
  { id: '4', title: "ሃይማኖት ሳይኖር እምነት ይቻላል? በተቃራኒው እምነትስ ያለ ሃይማኖት?", screen: "GeneralFaithAnswer4" },
  { id: '5', title: "የሚያድነው ሃይማኖት ነው ወይንስ እምነት?", screen: "GeneralFaithAnswer5" },
  { id: '6', title: "እምነት በሕይወት ውስጥ ያለው ሚና ምንድነው?", screen: "GeneralFaithAnswer6" },
  { id: '7', title: "ትክክለኛው ሃይማኖት የቱ ነው?", screen: "GeneralFaithAnswer7" },
  { id: '8', title: "የተለያዩ ሃይማኖቶች በመካከላቸው ያለው ልዩነት የመጣው ከየት ነው? ሁሉም ወደ አንድ እውነት ነው የሚያመሩት ወይንስ የተለያየ እውነት አላቸው?", screen: "GeneralFaithAnswer8" },
  { id: '9', title: "ቅዱሳት መጻሕፍት የመለኮታዊ መገለጥ ምንጭነታቸው እንዴት ይታያል? የመለኮት ቃልስ ምን ማለት ነው?", screen: "GeneralFaithAnswer9" },
  { id: '10', title: "ድኅነት ወይም መዳን በሃይማኖቶች ሥነ-መለኮት እንዴት ይገለጻል? የሚገኘውስ በመለኮታዊ ጸጋ ወይስ በሰው ሥራ እና ጥረት?", screen: "GeneralFaithAnswer10" },
  { id: '11', title: "እምነት እንደ ሥነ-መለኮታዊ በጎነት ሲገለጽ ትርጉሙ ምንድነው? ከመደበኛ ማመን ጋር ያለው ልዩነትስ?", screen: "GeneralFaithAnswer11" },
  { id: '12', title: "ሃይማኖታዊ ሥርዓቶች በእምነት ሕይወት ውስጥ ያላቸው ሥነ-መለኮታዊ ፋይዳ ምንድነው?", screen: "GeneralFaithAnswer12" },
  { id: '13', title: "በእምነት እና በምክንያት መካከል ያለው ሥነ-መለኮታዊ ግንኙነት ምንድነው?", screen: "GeneralFaithAnswer13" },
  { id: '14', title: "ሳይንስ በእምነት ላይ ምን ተጽዕኖ አለው? እምነትስ በሳይንስ ላይ?", screen: "GeneralFaithAnswer14" },
  { id: '15', title: "ኃጢአት ምንድነው? ምንጩስ ከየት ነው? የሰውን ተፈጥሮስ እንዴት ጎዳው?", screen: "GeneralFaithAnswer15" },
  { id: '16', title: "በእምነት እና በሰው አእምሮ/ምክንያት መካከል ያለው ሥነ-መለኮታዊ ግንኙነት ምንድነው? እምነት ከምክንያት በላይ ነው ወይስ አብረው መሄድ ይችላሉ?", screen: "GeneralFaithAnswer16" },
  { id: '17', title: "ኦርቶዶክስ ተዋሕዶ ምን ማለት ነው?", screen: "GeneralFaithAnswer17" },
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
      <Text style={styles.heroTitle}>ሃይማኖትና እምነት ላይ የሚነሱ አጠቃላይ ጥያቄዎች</Text>
      <View style={styles.heroLine} />
      <Text style={styles.heroSub}>
        ለሚነሱ ጥያቄዎች ከመጽሐፍ ቅዱስና ከቤተ ክርስቲያን ትምህርት የተሰጠ ምላሽ
      </Text>
      <Text style={styles.heroCount}>{count} ጥያቄዎች</Text>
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
        <Text style={styles.number}>{item.id}</Text>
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

export default function GeneralFaithQuestionsScreen({ navigation }) {
  const [query, setQuery] = useState('');

  const data = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? CATEGORIES.filter((it) => it.title.toLowerCase().includes(q)) : CATEGORIES;
  }, [query]);

  const openCategory = (item) => {
    if ((navigation.getState()?.routeNames || []).includes(item.screen)) {
      navigation.navigate(item.screen);
    } else {
      Alert.alert(item.title, 'የዚህ ጥያቄ መልስ በቅርብ ቀን ይጫናል!');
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
  number: { fontSize: 17, fontWeight: 'bold', color: '#004D40' },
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