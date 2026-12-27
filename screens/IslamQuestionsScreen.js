import React, { useMemo, useState } from 'react';
import { Text, View, FlatList, Pressable, Alert, TextInput, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themedCreate, tc } from '../ThemeContext';

const CATEGORIES = [
  { id: '1', title: "ሥላሴ የሚለው ቃል በመጽሐፍ ቅዱስ ውስጥ የሌለ የሰው ፈጠራ አይደለምን?", screen: "IslamAnswer1" },
  { id: '2', title: "ኢየሱስ በግልጽ 'እኔ አምላክ ነኝና አምልኩኝ' የሚል ቃል የት ተናገረ?", screen: "IslamAnswer2" },
  { id: '3', title: "ሥላሴ (1+1+1=1) የሚለው ሒሳብ ከምክንያታዊነትና ከአንድ አምላክ ጋር አይጋጭም?", screen: "IslamAnswer3" },
  { id: '4', title: "ኢየሱስ 'አምላኬ አምላኬ ለምን ተውኸኝ' ብሎ መጮኹ አምላክነቱን አይሽርም?", screen: "IslamAnswer4" },
  { id: '5', title: "አምላክ የማይሞት ከሆነ ኢየሱስ በመስቀል ላይ እንዴት ሊሞት ይችላል?", screen: "IslamAnswer5" },
  { id: '6', title: "እግዚአብሔር ልጅ አለው ማለት አጋር (ሽርክ) ማበጀትና አምላክን ማዋረድ አይደለምን?", screen: "IslamAnswer6" },
  { id: '7', title: "ሁሉን ቻይ የሆነ አምላክ ለምን በመስቀልና በደም ይቅርታን ማድረግ አስፈለገው?", screen: "IslamAnswer7" },
  { id: '8', title: "መጽሐፍ ቅዱስ በየዘመኑ የተበረዘ (ተህሪፍ) መሆኑን ልዩነቶቹ አያሳዩም?", screen: "IslamAnswer8" },
  { id: '9', title: "ለኢየሱስ መስገድ በኦሪት የታዘዘውን 'ለአምላክህ ብቻ ስገድ' የሚለውን አይቃረንም?", screen: "IslamAnswer9" },
  { id: '10', title: "ኢየሱስ 'ሕግን ልሽር አልመጣሁም' ካለ ክርስቲያኖች ለምን ሕጉን አይጠብቁም?", screen: "IslamAnswer10" },
  { id: '11', title: "ለቅዱሳን ስዕላትና ለመስቀል መስገድ ግልጽ የሆነ ጣዖት አምልኮ አይደለምን?", screen: "IslamAnswer11" },
  { id: '12', title: "ዮሐንስ 14:16 ላይ የተጠቀሰው 'ጰራቅሊጦስ' ነቢዩ መሐመድ አይደሉምን?", screen: "IslamAnswer12" },
  { id: '13', title: "ኢየሱስ 'ከእኔ የሚበልጥ አባት አለኝ' ካለ እንዴት ከአብ ጋር እኩል ይሆናል?", screen: "IslamAnswer13" },
  { id: '14', title: "አምላክ ሁሉን አዋቂ ከሆነ ኢየሱስ 'ያችን ቀንና ሰዓት አባት ብቻ እንጂ ማንም አያውቅም' ለምን አለ?", screen: "IslamAnswer14" },
  { id: '15', title: "እግዚአብሔር አምላክ ከሆነ እንዴት በሴት ማህፀን ውስጥ ተወሰነ? ይህ ክብር አይነካም?", screen: "IslamAnswer15" },
  { id: '16', title: "ክርስቶስ ለዓለም ሁሉ ከሆነ ለምን 'ወደ እስራኤል በጎች ብቻ ተልኬአለሁ' አለ?", screen: "IslamAnswer16" },
  { id: '17', title: "መጽሐፍ ቅዱስ 'እግዚአብሔር አንድ ነው' እያለ ለምን በሦስት አካላት ይከፈላል?", screen: "IslamAnswer17" },
  { id: '18', title: "በወንጌላት መካከል ያለው ልዩነት (Contradictions) መጽሐፉ የሰው ቃል መሆኑን አያሳይም?", screen: "IslamAnswer18" },
  { id: '19', title: "ኢየሱስ 'የሰው ልጅ' (Son of Man) ተብሎ መጠራቱ ፍጹም ፍጡር መሆኑን አያረጋግጥም?", screen: "IslamAnswer19" },
  { id: '20', title: "ሥላሴ ማለት ሦስት አማልክት ማምለክ አይደለም?", screen: "IslamAnswer20" },
  { id: '21', title: "ኢየሱስ ክርስቶስ ነብይ ብቻ አይደለም?", screen: "IslamAnswer21" },
  { id: '22', title: "ኢየሱስ ክርስቶስ ለእስራኤላውያን ብቻ ነው የመጣው?", screen: "IslamAnswer22" },
  { id: '23', title: "ኢየሱስ ክርስቶስ የእግዚአብሔር ልጅ አይደለም?", screen: "IslamAnswer23" },
  { id: '24', title: "ኢየሱስ ክርስቶስ በእርግጥ አምላክ ነው?", screen: "IslamAnswer24" },
  { id: '25', title: "ኢየሱስ ክርስቶስ ሊመለክ ይገባዋል?", screen: "IslamAnswer25" },
  { id: '26', title: "ኢየሱስ ክርስቶስ ተሰቅሏል ወይንስ አልተሰቀለም?", screen: "IslamAnswer26" },
  { id: '27', title: "ቁርአን መጽሐፍ ቅዱስን ለመተካት የመጣ ነው?", screen: "IslamAnswer27" },
  { id: '28', title: "መጽሐፍ ቅዱስ ተበርዟል?", screen: "IslamAnswer28" },
  { id: '29', title: "ቀደምት ቅጂዎች ስለጠፉ መጽሐፍ ቅዱስ ሊታመን ይችላል?", screen: "IslamAnswer29" },
  { id: '30', title: "ሙስሊሞች መጽሐፍ ቅዱስን ማንበብ አይጠቅባቸውም?", screen: "IslamAnswer30" },
  { id: '31', title: "መጽሐፍ ቅዱስ ውስጥ የሚጣረሱ የቁጥር ልዩነቶች አሉ?", screen: "IslamAnswer31" },
  { id: '32', title: "የመሐመድ ስም ከመጽሐፍ ቅዱስ ተሰርዟል?", screen: "IslamAnswer32" },
  { id: '33', title: "መሐመድ ከቀደምት ነብያት ጋር የሚመሳሰል ነብይ ነው?", screen: "IslamAnswer33" },
  { id: '34', title: "መሐመድ የመጣው ክርስትናን ለመታደስ ነው?", screen: "IslamAnswer34" },
  { id: '35', title: "አብርሃም ለመሥዋዕት ያቀረበው እስማኤልን ነው ወይስ ይስሐቅን?", screen: "IslamAnswer35" },
  { id: '36', title: "እግዚአብሔር ልጅ ለመውለድ ሚስት ያስፈልገዋል? (ቁርአን 6:101)", screen: "IslamAnswer36" },
  { id: '37', title: "ኢየሱስ አምላክ ከሆነ ለምን ጸለየ? አምላክ ወደ አምላክ ይጸልያል?", screen: "IslamAnswer37" },
  { id: '38', title: "መጽሐፍ ቅዱስ ውስጥ 'እኔ አምላክ ነኝ አምልኩኝ' የሚል ግልጽ ቃል ለምን የለም?", screen: "IslamAnswer38" },
  { id: '39', title: "ኢንጂል ከሰማይ የወረደ ነው ወይስ በሰው የተጻፈ የታሪክ መጽሐፍ?", screen: "IslamAnswer39" },
  { id: '40', title: "አምላክ ይራባል? ኢየሱስ ከተራበና ከተጠማ እንዴት አምላክ ይሆናል?", screen: "IslamAnswer40" },
  { id: '41', title: "'ከእኔ አብ ይበልጣል' ካለ፣ እንዴት ከአብ ጋር እኩል አምላክ ይሆናል?", screen: "IslamAnswer41" },
  { id: '42', title: "ስለ መጨረሻው ቀን የማያውቅ (ማር 13:32) እንዴት ሁሉን አዋቂ አምላክ ይሆናል?", screen: "IslamAnswer42" },
  { id: '43', title: "እግዚአብሔር አንድ ከሆነ በመጽሐፍ ቅዱስ ለምን 'እኛ' ይላል?", screen: "IslamAnswer43" },
  { id: '44', title: "እግዚአብሔር ቀኝና ግራ አለው? 'በቀኝ ተቀመጥ' ማለት ምን ማለት ነው?", screen: "IslamAnswer44" },
  { id: '45', title: "ክርስቶስ 'የፍጥረት ሁሉ በኩር' ከተባለ ፍጡር መሆኑን አያሳይም?", screen: "IslamAnswer45" },
  { id: '46', title: "ጳውሎስ ክርስትናን በጥብጦ ቀይሮታል የሚለው ክስ እውነት ነው?", screen: "IslamAnswer46" },
  { id: '47', title: "በመጽሐፍ ቅዱስ ያሉ የብልግና ታሪኮች መጽሐፉ ከፈጣሪ አለመሆኑን አያሳዩም?", screen: "IslamAnswer47" },
  { id: '48', title: "በአዲስ ኪዳን ገነት ውስጥ መብላትና መጠጣት ከሌለ ደስታው ምንድነው?", screen: "IslamAnswer48" },
  { id: '49', title: "ክርስቶስ ለኃጢአታችን ከሞተ፣ ሰዎች በፈለጉት ኃጢአት ቢኖሩ ይድናሉ?", screen: "IslamAnswer49" },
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
      <Text style={styles.heroTitle}>ከእስልምና ለሚነሱ ጥያቄዎች መልስ</Text>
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

export default function IslamQuestionsScreen({ navigation }) {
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