import React, { useMemo, useState } from 'react';
import { Text, View, FlatList, Pressable, Alert, TextInput, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C, styles } from './answersTheme';

/* Question n opens the `GedlatDersanatAnswer{n}` screen once it is registered in App.js */
const QUESTIONS = [
  'ገድል ምንድነው? በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ትውፊት ያላቸው ቦታና ጥቅም ምንድነው?',
  'ድርሳን ምንድነው? በቤተ ክርስቲያን ሥርዓተ አምልኮና አስተምህሮ ያለው ሥፍራ ምን ያህል ነው?',
  'ገድልና ድርሳን ሳንቀበል ኦርቶዶክስ መሆን እንችላለን?',
  'ገድልና ድርሳን ለድኅነት ጠቀሜታ አላቸው?',
  'በገድላት እና በድርሳናት ውስጥ ስህተት ወይም ልዩነቶች ሊገኙ ይችላሉ? ይህስ በእነርሱ ላይ ባለ እምነት ላይ ምን ተጽዕኖ ያሳድራል?',
  'በገድላትና በድርሳናት ውስጥ ተጽፈው የሚገኙ ቃልኪዳኖች ከድኅነት ጋር እንዴት ይጣጣማሉ? የመጽሐፍ ቅዱስን ትምህርትስ አይቃረኑም?',
  'እመቤታችን ዓለም ሳይፈጠር በአምላክ ኅሊና ታስባ ትኖር ነበር?',
  'ተአምሯን የሰማ ሥጋውን ደሙን እንደ ተቀበለ ይሆንለታል?',
  'ፍጥረት ሁሉ እመቤታችንን ለማመስገን ተፈጠረ የሚለው ምን ማለት ነው?',
  'ገድለ ተክለ ሃይማኖት ‘ሰይጣን ተጠመቀ’ ይላል?',
  '‘የእናንተ ጌታና አምላክ ተክለ ሃይማኖት ነው’ የሚለውን እንዴት እንረዳዋለን?',
  'ገድለ ተክለ ሃይማኖት ‘የተክለ ሃይማኖት ሕማም (ብድብድ) ከክርስቶስ ደም ጋር እኩል ነው’ ይላል?',
  '‘ወደ መቃብርህ የሄደውን ወደ መቃብሬ እንደ ሄደ አደርገዋለሁ’ ማለት ምን ማለት ነው?',
  '‘እባብን የገደለ ይጽድቃል’ ማለት ምን ማለት ነው?',
  'አቡነ ተክለ ሃይማኖት የሰማዕታትን ዋጋ ያገኙበት ሕመም ምንድን ነው?',
  'የአቡነ አረጋዊና የዘንዶው ታሪክ እንዴት ይተረጎማል?',
].map((title, i) => ({ id: String(i + 1), title, screen: `GedlatDersanatAnswer${i + 1}` }));

export default function GedlatDersanatQuestionsScreen({ navigation }) {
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
        <Text style={styles.heroTitle}>በገድላትና ድርሳናት ላይ የሚነሱ ጥያቄዎች</Text>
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