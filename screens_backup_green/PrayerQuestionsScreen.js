import React, { useMemo, useState } from 'react';
import { Text, View, FlatList, Pressable, Alert, TextInput, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C, styles } from './answersTheme';

/* Question n opens the `PrayerAnswer{n}` screen once it is registered in App.js */
const QUESTIONS = [
  'ጸሎተ ፍትሐት ምንድን ነው? እና ለምን ይጸለያል?',
  'ጸሎተ ፍትሐት ከመጽሐፍ ቅዱስና ከቤተ ክርስቲያን ትውፊት አንጻር ያለው መሠረት ምንድነው?',
  'ጸሎተ ፍትሐት ለሞተው ሰው ነፍስ ያለው ጠቀሜታና ገደቡ ምንድነው? የመጨረሻ ፍርድንስ ይለውጣል ወይ?',
  'ጸሎተ ፍትሐት የሚጸለየው ለየትኛው የሞተ ሰው ነው?',
  'ጸሎተ ፍትሐት ከሙታን ትንሣኤ ጋር ያለው ግንኙነት ምንድነው?',
  'ጸሎተ ፍትሐት በሚጸለይበት ጊዜ የሕያዋን (የጸሎቱን የሚያቀርቡት) ድርሻ ምንድነው?',
  'ጸሎት ምንድን ነው? እና በክርስትና ሕይወት ውስጥ ያለው መሠረታዊ አስፈላጊነት ምንድነው?',
  'በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የሚታወቁ የጸሎት ዓይነቶችና ሥርዓቶች ምንድናቸው?',
  'በቤተ ክርስቲያን የሚደረገው የጋራ ጸሎት ከግል ጸሎት አንጻር ያለው ልዩ ጠቀሜታ ምንድነው?',
  'ምልጃ በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ምን ሥፍራ አለው? ምልጃ ምንድነው?',
  'ጸሎት ከመንፈሳዊ ተጋድሎና ከበጎ ሥራ ጋር ያለው ግንኙነት ምንድነው?',
  'የሰዓታት ጸሎት በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን መንፈሳዊ ሕይወት ውስጥ ያለው ትርጉም ምንድነው?',
].map((title, i) => ({ id: String(i + 1), title, screen: `PrayerAnswer${i + 1}` }));

export default function PrayerQuestionsScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');

  const data = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? QUESTIONS.filter((it) => it.title.toLowerCase().includes(q)) : QUESTIONS;
  }, [query]);

  const openAnswer = (item) => {
    const registered = navigation.getState()?.routeNames || [];
    if (registered.includes(item.screen)) navigation.navigate(item.screen);
    else Alert.alert(item.title, 'የዚህ ጥያቄ መልስ በቅርብ ቀን ይጫናል!');
  };

  const header = (
    <View style={{ marginBottom: 6 }}>
      <View style={[styles.hero, { paddingTop: insets.top + 10 }]}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={styles.backBtn}>
          <MaterialCommunityIcons name="arrow-left" size={22} color={C.ink} />
        </Pressable>
        <View style={styles.pill}>
          <MaterialCommunityIcons name="shield-cross-outline" size={13} color={C.burgundy} />
          <Text style={styles.pillText}>ዕቅበተ እምነት</Text>
        </View>
        <Text style={styles.heroTitle}>ስለ ጸሎትና ጸሎተ ፍትሐት የሚነሱ ጥያቄዎች</Text>
        <Text style={styles.heroSub}>
          ለእያንዳንዱ ጥያቄ ከመጽሐፍ ቅዱስና ከቤተ ክርስቲያን ትምህርት የተሰጠ ምላሽ
        </Text>
        <View style={styles.statRow}>
          <View style={styles.statDot} />
          <Text style={styles.statText}>{QUESTIONS.length} ጥያቄዎች</Text>
        </View>
      </View>

      <View style={styles.searchWrap}>
        <MaterialCommunityIcons name="magnify" size={22} color={C.burgundy} />
        <TextInput
          style={styles.searchInput}
          placeholder="ጥያቄ ፈልግ..."
          placeholderTextColor={C.muted}
          value={query}
          onChangeText={setQuery}
          returnKeyType="search"
        />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={C.hero} />
      <FlatList
        data={data}
        keyExtractor={(it) => it.id}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={header}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>ምንም ውጤት አልተገኘም</Text>
          </View>
        }
        renderItem={({ item }) => (
          <Pressable
            onPress={() => openAnswer(item)}
            android_ripple={{ color: C.goldSoft }}
            style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
          >
            <View style={styles.badgeSlot}>
              <View style={styles.badge}>
                <View style={styles.badgeIcon}>
                  <Text style={{ fontSize: 15, fontWeight: '800', color: C.burgundy }}>
                    {item.id.padStart(2, '0')}
                  </Text>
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
        )}
      />
    </View>
  );
}