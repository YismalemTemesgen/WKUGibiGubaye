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
   `screen` = name of the answer screen (AtheistAnswer1, AtheistAnswer2 ...).
   Register it in App.js and it opens automatically.
   Until then, a "coming soon" alert is shown.                           */
const QUESTIONS = [
  'እግዚአብሔርን ማን ፈጠረው? ለፈጣሪስ ፈጣሪ አያስፈልገውም?',
  'አምላክ በእርግጥ አለ? ተጨባጭ ማረጋገጫውስ ምንድነው?',
  'እግዚአብሔር ሁሉን ቻይ ከሆነ፣ ሊያነሳው የማይችለውን ድንጋይ መፍጠር ይችላል?',
  'ዓለም በዝግመተ ለውጥ ሂደት ከተገኘች፣ ፈጣሪ ለምን ያስፈልጋል?',
  'ሃይማኖት የሰው ልጅ በጭንቅ ጊዜ የፈጠረው ሥነ-ልቦናዊ መጽናኛ አይደለም?',
  'አምላክ ካለ፣ በዓለም ላይ ይህ ሁሉ ግፍና ስቃይ ለምን ይፈቀዳል?',
  'መጽሐፍ ቅዱስ ከሳይንስ ግኝቶች ጋር የሚጋጩ ታሪኮችን አልያዘም?',
  'የዘላለም ቅጣት (ገሃነም) ከአምላክ ፍጹም አፍቃሪነት ጋር እንዴት ይጣጣማል?',
  'እግዚአብሔር መኖሩን ለምን ለሁሉም በግልጽ አያሳይም? ለምን ይደበቃል?',
  'ሃይማኖት የጦርነትና የጥላቻ መንስኤ አይደለምን?',
  'ሳይንስ ሁሉንም ክስተቶች ማብራራት ከቻለ፣ ለመለኮታዊ ኃይል ምን ቦታ ይተርፋል?',
  'የአምላክ ሕልውና በታሪክ ወይም በሳይንስ ተጨባጭ ማስረጃ አለው?',
  'የአምላክ ሕልውና ተጨባጭ ማረጋገጫ ከሌለው፣ የማረጋገጫ መሰረቱ ምንድነው?',
  'ተፈጥሯዊ ማብራሪያዎች በቂ ከሆኑ፣ መለኮታዊ ጣልቃ ገብነትን መጨመር ለምን አስፈለገ?',
  'ሳይንስ የእግዚአብሔርን ክፍተት እየቀነሰ ከሆነ፣ ለአምላክ ምን ቦታ ይቀራል?',
  'የአጽናፈ ዓለሙ አወቃቀር ለዲዛይን ማስረጃ ነው ወይስ በቂ ተፈጥሯዊ ማብራሪያ አለው?',
  'የአምላክ ሁሉን ቻይነትና ፍጹም መልካምነት ከክፋት ህልውና ጋር አይጋጭም?',
  'ከንቱ ስቃይና የክፋት ብዛት ሁሉን አፍቃሪ አምላክ መኖሩን አይቃረንም?',
  'አምላክ ራሱን መደበቁ ከፍቅሩና ከሁሉን ቻይነቱ ጋር እንዴት ይጣረሳል?',
  'የአምላክ ኦንቶሎጂያዊ ሁኔታ እንደ አስፈላጊ ህልውና የእውቀት መሰረት አለው?',
  'የአምላክ ሕልውና በሳይንስ የማይረጋገጥ ከሆነ፣ እንደ ምክንያታዊ እውነት እንዴት ሊቀበል ይችላል?',
  'ንቃተ ህሊና የአንጎል ውጤት ከሆነ፣ ለመንፈሳዊ ነፍስ ምን ቦታ ይሰጣል?',
  'ሰዎች ያለ አምላክ እምነትም ሥነ ምግባር ማሳየት ከቻሉ፣ አምላክ ለሥነ ምግባር ለምን ያስፈልጋል?',
  'የሥነ ምግባር ምንጭ አምላክ ነው ወይስ የዝግመተ ለውጥ ውጤት?',
  'የሰው ልጅ መንፈሳዊ እምነቶች የዝግመተ ለውጥ ውጤት እንጂ የአምላክን ሕልውና ያሳያሉ?',
  'ሃይማኖታዊ ልምምዶች በእውቀት አድልኦ ወይም በኒውሮሳይንስ ሊብራሩ ይችላሉ?',
  'የሃይማኖቶች ብዝሃነትና ግጭት ሁሉን አዋቂ አምላክ መኖሩን እንዴት ያስረዳል?',
  'የተዋሕዶ አምላክ ጽንሰ ሐሳብ በፍልስፍናዊ ማስረጃ የተደገፈ ነው ወይስ በባህል?',
].map((title, i) => ({
  n: i + 1,
  title,
  screen: `AtheistAnswer${i + 1}`,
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

      <Text style={styles.heroTitle}>ለኤቴኢስቶችና ለዓለማውያን{'\n'}ፍልስፍናዎች መልስ</Text>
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
export default function AtheistQuestionsScreen({ navigation }) {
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