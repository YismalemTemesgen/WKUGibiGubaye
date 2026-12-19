import React, { useEffect, useMemo, useState } from 'react';
import {
  BackHandler,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
// NOTE: use the stub file (no images) until assets/wudasie_mariam/page-01..44.webp exist.
// When the images are ready, restore wudasieMariamDays.full.js as wudasieMariamDays.js.
import { wudasieMariamDays } from '../data/wudasieMariamDays';

export default function WudasieMariamScreen() {
  const [search, setSearch] = useState('');
  const [selectedDayTitle, setSelectedDayTitle] = useState(null);
  const { width: windowWidth } = useWindowDimensions();
  const selectedDay = wudasieMariamDays.find((day) => day.title === selectedDayTitle);

  const filteredDays = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    if (!query) return wudasieMariamDays;
    return wudasieMariamDays.filter((day) => day.title.toLocaleLowerCase().includes(query));
  }, [search]);

  useEffect(() => {
    if (!selectedDay) return undefined;
    const backAction = () => {
      setSelectedDayTitle(null);
      return true;
    };
    const handler = BackHandler.addEventListener('hardwareBackPress', backAction);
    return () => handler.remove();
  }, [selectedDay]);

  const imageWidth = Math.min(620, Math.max(280, windowWidth - 36));

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      {!selectedDay ? (
        <>
          <View style={styles.searchWrap}>
            <MaterialCommunityIcons name="magnify" size={22} color="#47736B" />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="የውዳሴ ማርያም ቀን ፈልግ..."
              placeholderTextColor="#8A9692"
              style={styles.searchInput}
              returnKeyType="search"
              clearButtonMode="while-editing"
              accessibilityLabel="የውዳሴ ማርያም ቀናትን ፈልግ"
            />
            {!!search && (
              <TouchableOpacity onPress={() => setSearch('')} accessibilityLabel="ፍለጋውን አጽዳ">
                <MaterialCommunityIcons name="close-circle" size={20} color="#8A9692" />
              </TouchableOpacity>
            )}
          </View>

          <ScrollView
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator
          >
            {filteredDays.map((day, index) => (
              <TouchableOpacity
                key={day.title}
                activeOpacity={0.82}
                style={styles.menuCard}
                onPress={() => setSelectedDayTitle(day.title)}
                accessibilityRole="button"
              >
                <View style={styles.numberCircle}>
                  <Text style={styles.numberText}>{index + 1}</Text>
                </View>
                <Text style={styles.menuText}>{day.title}</Text>
                <MaterialCommunityIcons name="chevron-right" size={25} color="#52736C" />
              </TouchableOpacity>
            ))}

            {filteredDays.length === 0 && (
              <View style={styles.emptyState}>
                <MaterialCommunityIcons name="text-search" size={36} color="#9AA9A4" />
                <Text style={styles.emptyText}>የፈለጉት ቀን አልተገኘም</Text>
              </View>
            )}
          </ScrollView>
        </>
      ) : (
        <>
          <View style={styles.readerHeader}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => setSelectedDayTitle(null)}
              accessibilityRole="button"
              accessibilityLabel="ወደ ቀናት ዝርዝር ተመለስ"
            >
              <MaterialCommunityIcons name="arrow-left" size={22} color="#075E52" />
            </TouchableOpacity>
            <Text style={styles.readerTitle}>{selectedDay.title}</Text>
            <View style={styles.backButtonPlaceholder} />
          </View>
          <ScrollView contentContainerStyle={styles.pagesContent} showsVerticalScrollIndicator>
            {selectedDay.pages.length === 0 && (
              <Text style={[styles.emptyText, styles.comingSoon]}>ገጾቹ በቅርቡ ይጨመራሉ</Text>
            )}
            {selectedDay.pages.map((page, index) => (
              <Image
                key={`${selectedDay.title}-${index}`}
                source={page.source}
                resizeMode="contain"
                style={{ width: imageWidth, height: imageWidth * page.ratio, alignSelf: 'center' }}
                accessibilityLabel={`${selectedDay.title} ግዕዝ ገጽ ${index + 1}`}
              />
            ))}
          </ScrollView>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F6F2' },
  searchWrap: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF',
    marginHorizontal: 18, marginTop: 16, marginBottom: 8, paddingHorizontal: 14,
    height: 52, borderRadius: 14, borderWidth: 1, borderColor: '#E3E8E5', elevation: 2,
  },
  searchInput: { flex: 1, marginLeft: 9, color: '#202624', fontSize: 15, paddingVertical: 0 },
  content: { paddingHorizontal: 18, paddingTop: 8, paddingBottom: 32 },
  menuCard: {
    minHeight: 72, backgroundColor: '#FFFFFF', borderRadius: 15, marginBottom: 13,
    paddingHorizontal: 15, flexDirection: 'row', alignItems: 'center',
    borderWidth: 1, borderColor: '#E5E9E6', elevation: 2,
  },
  numberCircle: {
    width: 38, height: 38, borderRadius: 19, backgroundColor: '#E2F2EF',
    alignItems: 'center', justifyContent: 'center', marginRight: 13,
  },
  numberText: { color: '#087363', fontWeight: 'bold', fontSize: 15 },
  menuText: { flex: 1, color: '#202624', fontSize: 16, fontWeight: '600' },
  emptyState: { alignItems: 'center', paddingTop: 55, gap: 10 },
  emptyText: { color: '#77847F', fontSize: 14 },
  comingSoon: { textAlign: 'center', paddingTop: 40 },
  readerHeader: {
    minHeight: 58, marginHorizontal: 18, marginTop: 10, marginBottom: 6,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  backButton: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: '#E2F2EF',
    alignItems: 'center', justifyContent: 'center',
  },
  backButtonPlaceholder: { width: 40 },
  readerTitle: { color: '#075E52', fontSize: 19, fontWeight: 'bold', textAlign: 'center' },
  pagesContent: { paddingHorizontal: 18, paddingBottom: 28, gap: 12 },
});
