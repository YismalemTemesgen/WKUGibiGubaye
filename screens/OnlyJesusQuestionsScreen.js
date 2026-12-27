import React, { useMemo, useState } from 'react';
import { Text, View, FlatList, Pressable, Alert, TextInput, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themedCreate, tc } from '../ThemeContext';

const CATEGORIES = [
  { id: '1', title: "ሥላሴ የሚለው ቃል መጽሐፍ ቅዱስ ውስጥ የለም፤ ታዲያ ከየት መጣ?", screen: "OnlyJesusAnswer1" },
  { id: '2', title: "ሐዋርያት በጥምቀት ጊዜ 'በኢየሱስ ስም' ብቻ ካጠመቁ፣ እናንተ ለምን በሦስት ስም ታጠምቃላችሁ?", screen: "OnlyJesusAnswer2" },
  { id: '3', title: "አብ፣ ወልድና መንፈስ ቅዱስ የአንድ አምላክ የተለያዩ የሥራ መገለጫዎች (Modes) እንጂ የተለዩ አካላት ናቸውን?", screen: "OnlyJesusAnswer3" },
  { id: '4', title: "ኢየሱስ ራሱ አብ ከሆነ፣ ለምን ወደ አብ ጸለየ? ራሱ ወደ ራሱ ይጸልያል?", screen: "OnlyJesusAnswer4" },
  { id: '5', title: "በመስቀል ላይ 'አምላኬ አምላኬ ለምን ተውኸኝ' ሲል፣ ራሱ ራሱን ተወ ማለት ነው?", screen: "OnlyJesusAnswer5" },
  { id: '6', title: "'ከእኔ በቀር ሌላ አምላክ የለም' የሚለው ጥቅስ የሥላሴን አካላት አይክድም?", screen: "OnlyJesusAnswer6" },
  { id: '7', title: "መንፈስ ቅዱስ የክርስቶስ መንፈስ ከሆነ፣ እንዴት ሌላ ሦስተኛ አካል ይሆናል?", screen: "OnlyJesusAnswer7" },
  { id: '8', title: "እግዚአብሔር በሥጋ ተገለጠ ማለት አብ ሥጋ ሆነና በመስቀል ላይ ሞተ ማለት አይደለም?", screen: "OnlyJesusAnswer8" },
  { id: '9', title: "ጴጥሮስ በሐዋርያት ሥራ 2:38 ላይ የጌታን ትእዛዝ ሽሮት ነው 'በኢየሱስ ስም' ብቻ ያጠመቀው?", screen: "OnlyJesusAnswer9" },
  { id: '10', title: "የሥላሴ ትምህርት በኒቂያ ጉባኤ ላይ በሰዎች የተፈጠረ የፍልስፍና ውጤት አይደለም?", screen: "OnlyJesusAnswer10" },
  { id: '11', title: "ኢየሱስ 'እኔና አብ አንድ ነን' ካለ፣ አብና ወልድ አንድ አካል መሆናቸውን አያረጋግጥም?", screen: "OnlyJesusAnswer11" },
  { id: '12', title: "መጽሐፈ ምሳሌ 8:22 ላይ ጥበብ (ወልድ) ተፈጠረ የሚለው ቃል ወልድ ፍጡር መሆኑን አያሳይም?", screen: "OnlyJesusAnswer12" },
  { id: '13', title: "መንፈስ ቅዱስ ኃይል እንጂ አካል ካልሆነ፣ እንዴት ይናገራል ወይም ያዝናል ትላላችሁ?", screen: "OnlyJesusAnswer13" },
  { id: '14', title: "ኢየሱስ 'እኔ አለሁ' (I AM) ማለቱ እርሱ ራሱ የብሉይ ኪዳኑ ይሖዋ መሆኑን አያሳይም?", screen: "OnlyJesusAnswer14" },
  { id: '15', title: "እስጢፋኖስ ሲሞት ወደ ኢየሱስ ብቻ መጸለዩ፣ በሰማይ ኢየሱስ ብቻ መኖሩን አያሳይም?", screen: "OnlyJesusAnswer15" },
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
      <Text style={styles.heroTitle}>ከOnly Jesus (Oneness) ለሚነሱ ጥያቄዎች መልስ</Text>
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

export default function OnlyJesusQuestionsScreen({ navigation }) {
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