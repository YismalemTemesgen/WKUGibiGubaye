import React, { useMemo, useState } from 'react';
import {
  FlatList,
  ImageBackground,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { getMezmuratBackground } from '../data/mezmuratBackgrounds';
import generalHymns from '../data/generalHymns';

const TABS = [
  { key: 'standard', label: 'መደበኛ ምድቦች' },
  { key: 'public', label: 'የሕዝብ ምድቦች' },
  { key: 'all', label: 'ሁሉም መዝሙራት' },
];

const STANDARD_GROUPS = [
  { key: 'የበዓላት መዝሙራት', icon: 'candle' },
  { key: 'የእመቤታችን፣ የመላእክትና የቅዱሳን', icon: 'star-four-points' },
  { key: 'የዘወትር፣ የንስሐና የምስጋና', icon: 'book-open-page-variant' },
];

const CATEGORY_ORDER = [
  'የጥምቀት ምድብ',
  'የልደትና የሰብአ ሰገል ምድብ',
  'ቃና ዘገሊላ',
  'የጾምና የህማማት ምድብ',
  'የትንሣኤና የዕርገት ምድብ',
  'የእመቤታችን ምድብ',
  'የመላእክት ምድብ',
  'የቅዱሳን፣ ጻድቃንና ሰማዕታት ምድብ',
  'የምስጋናና የክብር ምድብ',
  'የንስሐና የመንፈሳዊ ሕይወት ምድብ',
  'የበገና መዝሙራት',
  'የጉዞ መዝሙራት',
  'የሃገርና የቤተክርስቲያን መዝሙራት',
];

const PUBLIC_COLLECTIONS = [
  {
    key: 'timket',
    group: 'featured',
    title: 'የጥምቀት መዝሙራት',
    description: 'የከተራና የብርሃነ ጥምቀት ዝማሬዎች',
    icon: 'water-outline',
  },
  {
    key: 'lidet',
    group: 'featured',
    title: 'የልደትና የሰብአ ሰገል',
    description: 'የብሥራትና የጌታችን ልደት መዝሙራት',
    icon: 'star-outline',
  },
  {
    key: 'mariam',
    group: 'featured',
    title: 'የእመቤታችንና ኪዳነ ምሕረት',
    description: 'የቅድስት ድንግል ማርያም ምስጋናና ኪዳነ ምሕረት',
    icon: 'crown-outline',
  },
  {
    key: 'begena',
    group: 'featured',
    title: 'የበገና መዝሙራት',
    description: 'ከቅኝት ቁጥር ጋር የተዘጋጁ የበገና ዝማሬዎች',
    icon: 'harp',
  },
  {
    key: 'gabriel',
    group: 'other',
    title: 'የቅዱስ ገብርኤል መዝሙራት',
    description: 'የሊቀ መላእክት ቅዱስ ገብርኤል ዝማሬዎች',
    icon: 'feather',
  },
  {
    key: 'mikael',
    group: 'other',
    title: 'የቅዱስ ሚካኤል መዝሙራት',
    description: 'የሊቀ መላእክት ቅዱስ ሚካኤል ዝማሬዎች',
    icon: 'shield-star-outline',
  },
  {
    key: 'kidusan',
    group: 'other',
    title: 'የቅዱሳን፣ ጻድቃንና ሰማዕታት',
    description: 'የቅዱሳን አባቶችና ሰማዕታት ዝማሬዎች',
    icon: 'account-group-outline',
  },
  {
    key: 'guzo',
    group: 'other',
    title: 'የጉዞ መዝሙራት',
    description: 'ለንግሥና ለመንፈሳዊ ጉዞ የተዘጋጁ መዝሙራት',
    icon: 'walk',
  },
  {
    key: 'kana',
    group: 'other',
    title: 'ቃና ዘገሊላ',
    description: 'የቃና ዘገሊላና የሠርግ ዝማሬዎች',
    icon: 'cup-water',
  },
  {
    key: 'tsom_neseha',
    group: 'other',
    title: 'የጾም፣ የህማማትና የንስሐ',
    description: 'የንስሐ፣ የጾምና የመንፈሳዊ ሕይወት መዝሙራት',
    icon: 'hands-pray',
  },
  {
    key: 'mesgana',
    group: 'other',
    title: 'የምስጋናና የክብር',
    description: 'እግዚአብሔርን የምናመሰግንባቸው ዝማሬዎች',
    icon: 'music-note',
  },
];

const SOURCES = [
  { key: 'all', label: 'ሁሉም' },
  { key: 'ጥምቀት', label: 'ጥምቀት' },
  { key: 'ልደት', label: 'ልደት' },
  { key: 'ኪዳነ ምሕረት', label: 'ኪዳነ ምሕረት' },
  { key: 'ገብርኤል', label: 'ገብርኤል' },
  { key: 'ሚካኤል', label: 'ሚካኤል' },
  { key: 'በገና', label: 'በገና' },
  { key: 'ጉዞ', label: 'ጉዞ' },
  { key: 'ጠቅላላ', label: 'ሌሎች' },
];

export default function GeneralMezmuratScreen() {
  const [activeTab, setActiveTab] = useState('standard');
  const [search, setSearch] = useState('');
  const [expandedGroup, setExpandedGroup] = useState('የበዓላት መዝሙራት');
  const [publicFilter, setPublicFilter] = useState('featured');
  const [selectedSource, setSelectedSource] = useState('all');
  const [activeCollection, setActiveCollection] = useState(null);
  const [selectedHymn, setSelectedHymn] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [recentIds, setRecentIds] = useState([]);
  const [fontSize, setFontSize] = useState(18);

  const subCategoriesByGroup = useMemo(() => {
    const map = {};
    for (const grp of STANDARD_GROUPS) {
      map[grp.key] = {};
    }
    for (const item of generalHymns) {
      const grpKey = item.standardGroup || 'የዘወትር፣ የንስሐና የምስጋና';
      if (!map[grpKey]) map[grpKey] = {};
      const cat = item.category || 'የምስጋናና የክብር ምድብ';
      map[grpKey][cat] = (map[grpKey][cat] || 0) + 1;
    }
    const result = {};
    for (const grpKey of Object.keys(map)) {
      result[grpKey] = Object.entries(map[grpKey])
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => {
          const ia = CATEGORY_ORDER.indexOf(a.name);
          const ib = CATEGORY_ORDER.indexOf(b.name);
          if (ia !== -1 && ib !== -1) return ia - ib;
          return b.count - a.count;
        });
    }
    return result;
  }, []);

  const groupCounts = useMemo(() => {
    const counts = {};
    for (const item of generalHymns) {
      const grpKey = item.standardGroup || 'የዘወትር፣ የንስሐና የምስጋና';
      counts[grpKey] = (counts[grpKey] || 0) + 1;
    }
    return counts;
  }, []);

  const publicCounts = useMemo(() => {
    const counts = {};
    for (const col of PUBLIC_COLLECTIONS) counts[col.key] = 0;
    for (const item of generalHymns) {
      for (const tag of item.publicTags || []) {
        if (counts[tag] !== undefined) counts[tag] += 1;
      }
    }
    return counts;
  }, []);

  const searchResults = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    return generalHymns.filter(
      (item) =>
        (item.title && item.title.toLowerCase().includes(q)) ||
        (item.lyrics && item.lyrics.toLowerCase().includes(q)) ||
        (item.preview && item.preview.toLowerCase().includes(q)) ||
        (item.category && item.category.toLowerCase().includes(q))
    );
  }, [search]);

  const collectionHymns = useMemo(() => {
    if (!activeCollection) return [];
    if (activeCollection.type === 'category') {
      return generalHymns.filter((h) => h.category === activeCollection.key);
    }
    if (activeCollection.type === 'public') {
      return generalHymns.filter((h) => (h.publicTags || []).includes(activeCollection.key));
    }
    if (activeCollection.type === 'favorites') {
      return generalHymns.filter((h) => favorites.includes(h.id));
    }
    if (activeCollection.type === 'recent') {
      return recentIds
        .map((id) => generalHymns.find((h) => h.id === id))
        .filter(Boolean);
    }
    return [];
  }, [activeCollection, favorites, recentIds]);

  const filteredHymns = useMemo(() => {
    if (selectedSource === 'all') return generalHymns;
    return generalHymns.filter((h) => h.source === selectedSource);
  }, [selectedSource]);

  const openHymn = (item) => {
    setSelectedHymn(item);
    setRecentIds((prev) => [item.id, ...prev.filter((id) => id !== item.id)].slice(0, 30));
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev]
    );
  };

  const renderHymnRow = ({ item }) => {
    const isFav = favorites.includes(item.id);
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.hymnCard}
        onPress={() => openHymn(item)}
      >
        <View style={styles.numberCircle}>
          <Text style={styles.numberText}>{item.no}</Text>
        </View>
        <View style={styles.cardBody}>
          <Text style={styles.title}>{item.title}</Text>
          {!!item.preview && (
            <Text style={styles.preview} numberOfLines={2}>
              {item.preview}
            </Text>
          )}
          <Text style={styles.meta}>
            {item.category} • {item.source}
          </Text>
        </View>
        {isFav && (
          <MaterialCommunityIcons
            name="heart"
            size={18}
            color="#004D40"
            style={{ marginRight: 6 }}
          />
        )}
        <MaterialCommunityIcons name="chevron-right" size={22} color="#52736C" />
      </TouchableOpacity>
    );
  };

  const isSearching = search.trim().length > 0;

  const screenBgIndex = useMemo(() => {
    if (activeCollection && activeCollection.title) {
      let sum = 0;
      for (let i = 0; i < activeCollection.title.length; i += 1) {
        sum += activeCollection.title.charCodeAt(i);
      }
      return sum % 10;
    }
    if (activeTab === 'public') return publicFilter === 'featured' ? 1 : 2;
    if (activeTab === 'all') return 3 + Math.max(0, SOURCES.findIndex((s) => s.key === selectedSource));
    return 0;
  }, [activeTab, activeCollection, publicFilter, selectedSource]);

  const screenBgSource = getMezmuratBackground(screenBgIndex);
  const modalBgSource = getMezmuratBackground(((selectedHymn?.no || 1) - 1));

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <ImageBackground source={screenBgSource} style={styles.bgImage} resizeMode="cover">
        <View style={styles.bgOverlay}>
      {/* Search Bar */}
      <View style={styles.searchWrap}>
        <MaterialCommunityIcons name="magnify" size={22} color="#47736B" />
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="መዝሙር ፈልግ..."
          placeholderTextColor="#8A9692"
          style={styles.searchInput}
          returnKeyType="search"
          clearButtonMode="while-editing"
        />
        {!!search && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <MaterialCommunityIcons name="close-circle" size={20} color="#8A9692" />
          </TouchableOpacity>
        )}
      </View>

      {/* Top Tabs */}
      {!isSearching && !activeCollection && (
        <View style={styles.tabBar}>
          {TABS.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <TouchableOpacity
                key={tab.key}
                style={styles.tabItem}
                onPress={() => setActiveTab(tab.key)}
              >
                <Text style={[styles.tabText, active && styles.tabTextActive]}>
                  {tab.label}
                </Text>
                {active && <View style={styles.tabIndicator} />}
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      {/* 1. Search Results Mode */}
      {isSearching ? (
        <FlatList
          data={searchResults}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          initialNumToRender={20}
          maxToRenderPerBatch={20}
          renderItem={renderHymnRow}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <MaterialCommunityIcons name="music-note-off" size={38} color="#9AA9A4" />
              <Text style={styles.emptyText}>የፈለጉት መዝሙር አልተገኘም</Text>
            </View>
          }
        />
      ) : activeCollection ? (
        /* 2. Category / Collection Drill-down View */
        <View style={{ flex: 1 }}>
          <TouchableOpacity
            style={styles.drillHeader}
            onPress={() => setActiveCollection(null)}
            activeOpacity={0.75}
          >
            <MaterialCommunityIcons name="arrow-left" size={22} color="#004D40" />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.drillTitle}>{activeCollection.title}</Text>
              <Text style={styles.drillCount}>
                {collectionHymns.length} ዝማሬዎች
              </Text>
            </View>
          </TouchableOpacity>
          <FlatList
            data={collectionHymns}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            initialNumToRender={20}
            maxToRenderPerBatch={20}
            renderItem={renderHymnRow}
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <MaterialCommunityIcons name="playlist-music-outline" size={38} color="#9AA9A4" />
                <Text style={styles.emptyText}>በዚህ ምድብ ውስጥ ዝማሬ የለም</Text>
              </View>
            }
          />
        </View>
      ) : activeTab === 'standard' ? (
        /* 3. Tab 1: መደበኛ ምድቦች */
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {STANDARD_GROUPS.map((grp) => {
            const isExpanded = expandedGroup === grp.key;
            const subs = subCategoriesByGroup[grp.key] || [];
            const total = groupCounts[grp.key] || 0;
            return (
              <View key={grp.key} style={styles.accordionCard}>
                <TouchableOpacity
                  style={styles.accordionHeader}
                  activeOpacity={0.8}
                  onPress={() => setExpandedGroup(isExpanded ? null : grp.key)}
                >
                  <View style={styles.iconCircleSmall}>
                    <MaterialCommunityIcons name={grp.icon} size={20} color="#004D40" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.accordionTitle}>{grp.key}</Text>
                    <Text style={styles.accordionSub}>{total} ዝማሬዎች</Text>
                  </View>
                  <MaterialCommunityIcons
                    name={isExpanded ? 'chevron-up' : 'chevron-down'}
                    size={24}
                    color="#004D40"
                  />
                </TouchableOpacity>

                {isExpanded && (
                  <View style={styles.subList}>
                    {subs.map((sub) => (
                      <TouchableOpacity
                        key={sub.name}
                        style={styles.subRow}
                        activeOpacity={0.75}
                        onPress={() =>
                          setActiveCollection({
                            type: 'category',
                            key: sub.name,
                            title: sub.name,
                          })
                        }
                      >
                        <Text style={styles.subName}>{sub.name}</Text>
                        <View style={styles.countBadge}>
                          <Text style={styles.countBadgeText}>{sub.count}</Text>
                        </View>
                        <MaterialCommunityIcons name="chevron-right" size={20} color="#52736C" />
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            );
          })}

          {/* የግል ምድቦች Section */}
          <View style={styles.personalSection}>
            <Text style={styles.sectionHeader}>የግል ምድቦች</Text>

            <TouchableOpacity
              style={styles.personalRow}
              activeOpacity={0.8}
              onPress={() =>
                setActiveCollection({
                  type: 'recent',
                  key: 'recent',
                  title: 'በቅርብ የታዩ ዝማሬዎች',
                })
              }
            >
              <View style={styles.iconCircleSmall}>
                <MaterialCommunityIcons name="playlist-music" size={22} color="#004D40" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.personalTitle}>በቅርብ የታዩ ዝማሬዎች</Text>
                <Text style={styles.personalSub}>{recentIds.length} ዝማሬዎች</Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={22} color="#52736C" />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.personalRow, { marginTop: 10 }]}
              activeOpacity={0.8}
              onPress={() =>
                setActiveCollection({
                  type: 'favorites',
                  key: 'favorites',
                  title: 'የተወደዱ ዝማሬዎች',
                })
              }
            >
              <View style={styles.iconCircleSmall}>
                <MaterialCommunityIcons name="heart-multiple-outline" size={21} color="#004D40" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.personalTitle}>የተወደዱ ዝማሬዎች</Text>
                <Text style={styles.personalSub}>{favorites.length} ዝማሬዎች</Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={22} color="#52736C" />
            </TouchableOpacity>
          </View>
        </ScrollView>
      ) : activeTab === 'public' ? (
        /* 4. Tab 2: የሕዝብ ምድቦች */
        <View style={{ flex: 1 }}>
          <View style={styles.publicFilterRow}>
            <TouchableOpacity
              style={[
                styles.publicChip,
                publicFilter === 'featured' && styles.publicChipActive,
              ]}
              onPress={() => setPublicFilter('featured')}
            >
              <MaterialCommunityIcons
                name="star"
                size={15}
                color={publicFilter === 'featured' ? '#FFFFFF' : '#2F4D47'}
                style={{ marginRight: 5 }}
              />
              <Text
                style={[
                  styles.publicChipText,
                  publicFilter === 'featured' && styles.publicChipTextActive,
                ]}
              >
                የተመረጡ
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.publicChip,
                publicFilter === 'other' && styles.publicChipActive,
              ]}
              onPress={() => setPublicFilter('other')}
            >
              <Text
                style={[
                  styles.publicChipText,
                  publicFilter === 'other' && styles.publicChipTextActive,
                ]}
              >
                ሌሎች
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            {PUBLIC_COLLECTIONS.filter((c) => c.group === publicFilter).map((col) => (
              <TouchableOpacity
                key={col.key}
                style={styles.publicCard}
                activeOpacity={0.8}
                onPress={() =>
                  setActiveCollection({
                    type: 'public',
                    key: col.key,
                    title: col.title,
                  })
                }
              >
                <View style={styles.publicCardTop}>
                  <View style={styles.iconCircleSmall}>
                    <MaterialCommunityIcons name={col.icon} size={21} color="#004D40" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.publicCardTitle}>{col.title}</Text>
                    <Text style={styles.publicCardDesc}>{col.description}</Text>
                  </View>
                  <MaterialCommunityIcons name="chevron-right" size={22} color="#52736C" />
                </View>
                <View style={styles.publicCardFooter}>
                  <MaterialCommunityIcons name="music-note" size={15} color="#004D40" />
                  <Text style={styles.publicCardCount}>
                    {publicCounts[col.key] || 0} ዝማሬዎች
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      ) : (
        /* 5. Tab 3: ሁሉም መዝሙራት */
        <View style={{ flex: 1 }}>
          <View style={styles.filterRow}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterScroll}
            >
              {SOURCES.map((src) => {
                const active = selectedSource === src.key;
                return (
                  <TouchableOpacity
                    key={src.key}
                    style={[styles.filterChip, active && styles.filterChipActive]}
                    onPress={() => setSelectedSource(src.key)}
                  >
                    <Text style={[styles.filterText, active && styles.filterTextActive]}>
                      {src.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
          <FlatList
            data={filteredHymns}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            initialNumToRender={20}
            maxToRenderPerBatch={20}
            windowSize={10}
            renderItem={renderHymnRow}
          />
        </View>
      )}

      {/* Full Lyrics Reader Modal */}
      <Modal
        visible={!!selectedHymn}
        animationType="slide"
        transparent
        onRequestClose={() => setSelectedHymn(null)}
      >
        <View style={styles.modalBackdrop}>
          <ImageBackground
            source={modalBgSource}
            style={styles.modalCard}
            imageStyle={styles.modalCardBgImage}
            resizeMode="cover"
          >
            <View style={styles.modalCardOverlay}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{selectedHymn?.title}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                {selectedHymn && (
                  <TouchableOpacity
                    onPress={() => toggleFavorite(selectedHymn.id)}
                    style={styles.closeBtn}
                  >
                    <MaterialCommunityIcons
                      name={favorites.includes(selectedHymn.id) ? 'heart' : 'heart-outline'}
                      size={20}
                      color="#004D40"
                    />
                  </TouchableOpacity>
                )}
                <TouchableOpacity onPress={() => setSelectedHymn(null)} style={styles.closeBtn}>
                  <MaterialCommunityIcons name="close" size={22} color="#004D40" />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.modalMetaRow}>
              <Text style={styles.modalMeta}>
                ቁጥር {selectedHymn?.no} • {selectedHymn?.category}
              </Text>
              <View style={styles.fontControls}>
                <TouchableOpacity
                  style={styles.fontBtn}
                  onPress={() => setFontSize((s) => Math.max(14, s - 2))}
                >
                  <Text style={styles.fontBtnText}>A-</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.fontBtn}
                  onPress={() => setFontSize((s) => Math.min(26, s + 2))}
                >
                  <Text style={styles.fontBtnText}>A+</Text>
                </TouchableOpacity>
              </View>
            </View>

            <ScrollView style={styles.modalScroll} showsVerticalScrollIndicator={false}>
              <Text style={[styles.modalBody, { fontSize, lineHeight: fontSize * 1.65 }]}>
                {selectedHymn?.lyrics || selectedHymn?.preview}
              </Text>
            </ScrollView>
            </View>
          </ImageBackground>
        </View>
      </Modal>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAF8F5' },
  bgImage: { flex: 1 },
  bgOverlay: { flex: 1, backgroundColor: 'rgba(250, 248, 245, 0.80)' },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.93)',
    marginHorizontal: 16,
    marginTop: 12,
    paddingHorizontal: 14,
    height: 46,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#E3E8E5',
    elevation: 2,
  },
  searchInput: { flex: 1, marginLeft: 9, color: '#202624', fontSize: 15, paddingVertical: 0 },
  tabBar: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E3E8E5',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    position: 'relative',
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6E7F7A',
  },
  tabTextActive: {
    color: '#004D40',
    fontWeight: '700',
  },
  tabIndicator: {
    position: 'absolute',
    bottom: 0,
    width: '65%',
    height: 3,
    borderRadius: 2,
    backgroundColor: '#004D40',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 36,
  },
  accordionCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.93)',
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E9E6',
    borderLeftWidth: 4,
    borderLeftColor: '#004D40',
    elevation: 2,
    overflow: 'hidden',
  },
  accordionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  iconCircleSmall: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E0F2F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  accordionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A2421',
  },
  accordionSub: {
    fontSize: 12,
    color: '#5F716C',
    marginTop: 2,
  },
  subList: {
    borderTopWidth: 1,
    borderTopColor: '#EDF1EF',
    backgroundColor: '#FCFDFC',
  },
  subRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F4F2',
  },
  subName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#202B27',
    marginRight: 8,
  },
  countBadge: {
    backgroundColor: '#E8F3F1',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 12,
    marginRight: 6,
  },
  countBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#004D40',
  },
  personalSection: {
    marginTop: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.93)',
    borderRadius: 14,
    padding: 15,
    borderWidth: 1,
    borderColor: '#E5E9E6',
    elevation: 1,
  },
  sectionHeader: {
    fontSize: 15,
    fontWeight: '700',
    color: '#004D40',
    marginBottom: 12,
  },
  personalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAF8F5',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E8ECEA',
  },
  personalTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A2421',
  },
  personalSub: {
    fontSize: 12,
    color: '#5F716C',
    marginTop: 2,
  },
  publicFilterRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 12,
    gap: 10,
  },
  publicChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#E8F0EE',
  },
  publicChipActive: {
    backgroundColor: '#004D40',
  },
  publicChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2F4D47',
  },
  publicChipTextActive: {
    color: '#FFFFFF',
  },
  publicCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.93)',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E9E6',
    borderLeftWidth: 4,
    borderLeftColor: '#004D40',
    elevation: 2,
  },
  publicCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  publicCardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A2421',
  },
  publicCardDesc: {
    fontSize: 13,
    color: '#5F716C',
    marginTop: 3,
  },
  publicCardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F0F4F2',
    gap: 5,
  },
  publicCardCount: {
    fontSize: 12,
    fontWeight: '600',
    color: '#004D40',
  },
  drillHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.93)',
    marginHorizontal: 16,
    marginTop: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E3E8E5',
  },
  drillTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#004D40',
  },
  drillCount: {
    fontSize: 12,
    color: '#5F716C',
    marginTop: 1,
  },
  filterRow: { marginTop: 10, marginBottom: 4 },
  filterScroll: { paddingHorizontal: 16, gap: 8 },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#E8F0EE',
  },
  filterChipActive: { backgroundColor: '#004D40' },
  filterText: { fontSize: 13, fontWeight: '600', color: '#2F4D47' },
  filterTextActive: { color: '#FFFFFF' },
  listContent: { padding: 16, paddingBottom: 32 },
  hymnCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.93)',
    borderRadius: 13,
    padding: 13,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E9E6',
    elevation: 1,
  },
  numberCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E0F2F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  numberText: { color: '#004D40', fontWeight: 'bold', fontSize: 13 },
  cardBody: { flex: 1, marginRight: 6 },
  title: { fontSize: 15, fontWeight: '700', color: '#1A2421' },
  preview: { fontSize: 13, color: '#4B5955', marginTop: 3, lineHeight: 19 },
  meta: { fontSize: 11, color: '#6E7F7A', marginTop: 4 },
  emptyState: { alignItems: 'center', paddingTop: 55, gap: 10 },
  emptyText: { color: '#77847F', fontSize: 14 },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 16,
  },
  modalCard: {
    backgroundColor: '#FAF8F5',
    borderRadius: 16,
    maxHeight: '82%',
    borderWidth: 1,
    borderColor: '#E5E9E6',
    overflow: 'hidden',
  },
  modalCardBgImage: {
    borderRadius: 16,
  },
  modalCardOverlay: {
    padding: 18,
    backgroundColor: 'rgba(250, 248, 245, 0.83)',
    borderRadius: 16,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#004D40', flex: 1, marginRight: 8 },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#E0F2F1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E9E6',
  },
  modalMeta: { fontSize: 12, color: '#5F716C', flex: 1, marginRight: 8 },
  fontControls: { flexDirection: 'row', gap: 6 },
  fontBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: '#E0F2F1',
  },
  fontBtnText: { fontSize: 12, fontWeight: '700', color: '#004D40' },
  modalScroll: { maxHeight: 420 },
  modalBody: { color: '#1F1F1F' },
});
