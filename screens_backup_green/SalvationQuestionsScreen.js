import React, { useMemo, useState } from 'react';
import { Text, View, FlatList, Pressable, Alert, TextInput, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C, styles } from './answersTheme';

/* Question n opens the `SalvationAnswer{n}` screen once it is registered in App.js */
const QUESTIONS = [
  'ድኅነት/ድህነት ማለት ምን ማለት ነው?',
  'ሰው የዳነው እንዴት ነው? (የድኅነት መሠረት ምንድነው?)',
  'ድነናል እየዳንን ነው እንድናል ማለት ምን ማለት ነው?',
  'ሰው ለመዳን ምን ያስፈልገዋል? (ከሰው የሚጠበቀው ምንድነው?)',
  'ድኅነትን መፈጸም ማለትስ?',
  'ድኅነት እንዴት ይፈጸማል/ይገኛል? (በምን መንገዶች? የቤተ ክርስቲያን ሚናስ ምንድነው?)',
  'ከኦርቶዶክሳዊት ተዋህዶ ቤተክርስቲያን ውጪ ድኅነት ይኖራል?',
  'እምነት እና ሥራ በድኅነት ውስጥ ያላቸው ሚና ምንድነው?',
  'የቅድመ ውሳኔ ትምህርት በኦርቶዶክሳዊት አስተምህሮ ትክክል ነው?',
  'የድኅነት ግቡ ምንድነው? (ከኃጢአት ነፃ መሆን ብቻ ወይስ ወደ ምን ያመራል?)',
  'መካነ ንስሐ መንጽሔ እሳት በኦርቶዶክሳዊት ቤተክርስቲያን ትምህርት ቦታ አለው?',
  'ጸሎት እና ምጽዋት ለሞቱት ነፍሳት ይረዳል?',
  'ጥንተ አብሶ',
  'የአዳም ኃጢአት በሰው ዘር ላይ ያስከተለው መዘዝ ምንድነው?',
].map((title, i) => ({ id: String(i + 1), title, screen: `SalvationAnswer${i + 1}` }));

export default function SalvationQuestionsScreen({ navigation }) {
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
        <Text style={styles.heroTitle}>በነገረ ድኅነት (ስለ መዳን) የሚነሱ ጥያቄዎች</Text>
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