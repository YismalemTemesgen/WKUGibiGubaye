import React, { useMemo, useState } from 'react';
import { Text, View, FlatList, Pressable, Alert, TextInput, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themedCreate, tc } from '../ThemeContext';

const CATEGORIES = [
  { id: '1', title: "መዳን በእምነት ብቻ እያለ፣ ለምን ሥራን ትቀላቅላላችሁ?", screen: "ProtestantAnswer1" },
  { id: '2', title: "መዳን በቅጽበት የሚፈጸም ውሳኔ እንጂ ለምን ሂደት ትላላችሁ?", screen: "ProtestantAnswer2" },
  { id: '3', title: "መጽሐፍ ቅዱስ ብቻውን በቂ ሆኖ ሳለ፣ ትውፊት ለምን አስፈለገ?", screen: "ProtestantAnswer3" },
  { id: '4', title: "በ66ቱ መጽሐፍ ቅዱስ ውስጥ የሌሉ መጻሕፍትን ለምን ትጠቀማላችሁ?", screen: "ProtestantAnswer4" },
  { id: '5', title: "ኢየሱስ ብቻ አስታራቂ ሆኖ ሳለ፣ ለምን ወደ ማርያምና ቅዱሳን ትጸልያላችሁ?", screen: "ProtestantAnswer5" },
  { id: '6', title: "በአሥርቱ ትእዛዝ ምስል አትሥሩ ተብሎ ሳለ፣ ስዕላትን ለምን ታከብራላችሁ?", screen: "ProtestantAnswer6" },
  { id: '7', title: "ማርያም ሌሎች ልጆች የሏትም? 'ዘላለማዊ ድንግል' የምትሉት በምን መሠረት ነው?", screen: "ProtestantAnswer7" },
  { id: '8', title: "መዳን በእምነት ከሆነ፣ ጥምቀት ለመዳን አስፈላጊ ነው የምትሉት ለምንድነው?", screen: "ProtestantAnswer8" },
  { id: '9', title: "ሕፃናት ሳያምኑ እንዴት ይጠመቃሉ? በመጽሐፍ ቅዱስ የታለ?", screen: "ProtestantAnswer9" },
  { id: '10', title: "ቁርባን ምሳሌያዊ መታሰቢያ እንጂ፣ እንዴት እውነተኛ ሥጋና ደም ይሆናል?", screen: "ProtestantAnswer10" },
  { id: '11', title: "ያለ ቁርባን መዳን አይቻልም ማለት ነው?", screen: "ProtestantAnswer11" },
  { id: '12', title: "ኃጢአትን ለእግዚአብሔር ብቻ መናዘዝ ሲቻል፣ ለምን ለካህን ትናዘዛላችሁ?", screen: "ProtestantAnswer12" },
  { id: '13', title: "ሰባቱ ምሥጢራተ ቤተ ክርስቲያን በመጽሐፍ ቅዱስ የት ተጽፈዋል?", screen: "ProtestantAnswer13" },
  { id: '14', title: "ሁሉም አማኝ ካህን ከሆነ፣ ለምን ለተወሰኑ ሰዎች ልዩ ሥልጣን ይሰጣል?", screen: "ProtestantAnswer14" },
  { id: '15', title: "ኢየሱስ 'ማንንም አባት አትበሉ' እያለ፣ ካህናትን ለምን 'አባት' ትላላችሁ?", screen: "ProtestantAnswer15" },
  { id: '16', title: "የእናንተ ቤተ ክርስቲያን ብቻ 'እውነተኛ' ናት ማለት ትዕቢት አይደለም?", screen: "ProtestantAnswer16" },
  { id: '17', title: "ሐዋርያዊ ቅብብሎሽ አስፈላጊነቱ ምንድነው? በመጽሐፍ ቅዱስ የት አለ?", screen: "ProtestantAnswer17" },
  { id: '18', title: "ለሰውና ለፍጡር (ለቅዱሳን፣ ለታቦት፣ ለመስቀል) መስገድ ጣዖት አምልኮ አይደለም?", screen: "ProtestantAnswer18" },
  { id: '19', title: "መዳን በጸጋ ከሆነ፣ ለምን በጾም ትጋደላላችሁ?", screen: "ProtestantAnswer19" },
  { id: '20', title: "ሰው ከሞተ በኋላ ዕድል ከሌለው፣ ለምን ለሙታን ትጸልያላችሁ?", screen: "ProtestantAnswer20" },
  { id: '21', title: "መስቀልን ማምለክና ማማተብ መጽሐፍ ቅዱሳዊ መሠረት አለው?", screen: "ProtestantAnswer21" },
  { id: '22', title: "ለምን የብሉይ ኪዳን ልማዶችን (ግዝረት፣ የምግብ ሕግ) ከአዲስ ኪዳን ጋር ትቀላቅላላችሁ?", screen: "ProtestantAnswer22" },
  { id: '23', title: "ሰው ለመዳን ሃይማኖት ያስፈልገዋል?", screen: "ProtestantAnswer23" },
  { id: '24', title: "ሙታን አንዳች አያውቁም ከተባለ፣ ቅዱሳን እንዴት ጸሎታችንን ይሰማሉ?", screen: "ProtestantAnswer24" },
  { id: '25', title: "ሊቀ ካህናቱ ክርስቶስ ብቻ ከሆነ፣ ፓትርያርክና ጳጳስ ለምን ያስፈልጋል?", screen: "ProtestantAnswer25" },
  { id: '26', title: "ሥጋውንና ደሙን ብሉ የሚለው ቃል መንፈሳዊ ትርጉም እንጂ ቃል በቃል ነው?", screen: "ProtestantAnswer26" },
  { id: '27', title: "ጸሎተ ፍትሐት ከሞት በኋላ ምን ጥቅም አለው?", screen: "ProtestantAnswer27" },
  { id: '28', title: "በመስቀል ማማተብ በመጽሐፍ ቅዱስ የት ተጽፏል? ለምንስ ያስፈልጋል?", screen: "ProtestantAnswer28" },
  { id: '29', title: "መንፈስ ቅዱስ ለሁሉም ከተሰጠ፣ ክህነት ለምን ለተወሰኑ ሰዎች ብቻ ሆነ?", screen: "ProtestantAnswer29" },
  { id: '30', title: "ታቦት የብሉይ ኪዳን ጥላ አይደለምን? በአዲስ ኪዳን ለምን ተፈለገ?", screen: "ProtestantAnswer30" },
  { id: '31', title: "መላእክት የሚያገለግሉ መናፍስት እንጂ አማላጅ መሆናቸው የታለ?", screen: "ProtestantAnswer31" },
  { id: '32', title: "እግዚአብሔር ቃል መደጋገም ካልወደደ፣ ለምን ጸሎት ትደጋግማላችሁ?", screen: "ProtestantAnswer32" },
  { id: '33', title: "ከመጽሐፍ ቅዱስ ውጪ ያሉ የታሪክ መጻሕፍት በእምነት ላይ ምን ሥልጣን አላቸው?", screen: "ProtestantAnswer33" },
  { id: '34', title: "ክርስቶስ ዓለምን ቀድሷል ከተባለ፣ ለምን ውሃንና ዘይትን ትቀድሳላችሁ?", screen: "ProtestantAnswer34" },
  { id: '35', title: "ተዋሕዶ የሚለው ቃል በመጽሐፍ ቅዱስ ሳይኖር፣ ለምን የቤተ ክርስቲያን ስም ሆነ?", screen: "ProtestantAnswer35" },
  { id: '36', title: "በገድላትና ድርሳናት ያሉ ከመጽሐፍ ቅዱስ ውጪ የሆኑ ታሪኮችን ለምን ታምናላችሁ?", screen: "ProtestantAnswer36" },
  { id: '37', title: "ክርስቶስ ከሕግ ነጻ ካወጣን፣ ለምን በቀኖና ትታጠራላችሁ?", screen: "ProtestantAnswer37" },
  { id: '38', title: "ለቅዱሳን አጽም መስገድና መሳለም ጣዖት አምልኮ አይደለም?", screen: "ProtestantAnswer38" },
  { id: '39', title: "የሰው እጅ ውጤት የሆኑ ስዕላት እንዴት ተአምር ያደርጋሉ?", screen: "ProtestantAnswer39" },
  { id: '40', title: "በእመቤታችን ስም መማል 'ከቶ አትማሉ' የሚለውን ቃል አይቃረንም?", screen: "ProtestantAnswer40" },
  { id: '41', title: "የክርስቶስ መሥዋዕትነት 'ተፈጸመ' ከተባለ፣ በቅዳሴ ለምን መሥዋዕት ይቀርባል?", screen: "ProtestantAnswer41" },
  { id: '42', title: "የቤተ ክርስቲያን ትውፊት ሰብአዊ ሥርዓት (ማር 7:8) አይደለምን?", screen: "ProtestantAnswer42" },
  { id: '43', title: "ቅዱሳን ራሳቸውን 'ኃጢአተኛ' ሲሉ፣ እናንተ ለምን 'ጻድቃን' ትሏቸዋላችሁ?", screen: "ProtestantAnswer43" },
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
      <Text style={styles.heroTitle}>ከፕሮቴስታንት ለሚነሱ ጥያቄዎች መልስ</Text>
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

export default function ProtestantQuestionsScreen({ navigation }) {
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