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
import gibiGubaeHymns from '../data/gibiGubaeHymns';

const TABS = [
  { key: 'standard', label: 'መደበኛ ምድቦች' },
  { key: 'public', label: 'የሕዝብ ምድቦች' },
  { key: 'volumes', label: 'በጥራዝ' },
];

const STANDARD_GROUPS = [
  { key: 'የዘወትር መዝሙር', icon: 'book-open-page-variant' },
  { key: 'የቅዱሳን መዝሙር', icon: 'star-four-points' },
  { key: 'የበዓል መዝሙር', icon: 'candle' },
];

const PUBLIC_COLLECTIONS = [
  {
    key: 'mesgana',
    group: 'featured',
    title: 'የምስጋና',
    description: 'እግዚአብሔርን የምናመሰግንበት ዝማሬዎች',
    icon: 'music-note',
  },
  {
    key: 'metsnagna',
    group: 'featured',
    title: 'መፅናኛ ዝማሬዎች',
    description: 'ለከፋችሁ ለዘናችሁ መፅናኛ ዝማሬዎች',
    icon: 'heart-outline',
  },
  {
    key: 'mariam',
    group: 'featured',
    title: 'የድንግል ማርያም መዝሙሮች',
    description: 'የእመቤታችን የቅድስት ድንግል ማርያም ምስጋና',
    icon: 'crown-outline',
  },
  {
    key: 'neseha',
    group: 'featured',
    title: 'የንስሐ መዝሙሮች',
    description: 'የንስሐና የምሕረት ልመና ዝማሬዎች',
    icon: 'hands-pray',
  },
  {
    key: 'melaekt',
    group: 'other',
    title: 'የቅዱሳን መላእክት',
    description: 'የቅዱስ ሚካኤል፣ ገብርኤል እና ሌሎች መላእክት',
    icon: 'feather',
  },
  {
    key: 'kidusan',
    group: 'other',
    title: 'የቅዱሳንና ሰማዕታት',
    description: 'የጻድቃን፣ የሰማዕታትና የሐዋርያት ዝማሬዎች',
    icon: 'account-group-outline',
  },
  {
    key: 'tsom_meskel',
    group: 'other',
    title: 'የጾምና የመስቀል',
    description: 'ለዐቢይ ጾም፣ ለስቅለትና ለመስቀል በዓል',
    icon: 'cross',
  },
  {
    key: 'bealat',
    group: 'other',
    title: 'የታላላቅ በዓላት',
    description: 'ለልደት፣ ለጥምቀት፣ ለቃና ዘገሊላና ለትንሣኤ',
    icon: 'calendar-star',
  },
];

const VOLUMES = [
  { key: 'all', label: 'ሁሉም' },
  { key: 1, label: 'ጥራዝ 1' },
  { key: 2, label: 'ጥራዝ 2' },
  { key: 3, label: 'ጥራዝ 3' },
  { key: 4, label: 'ጥራዝ 4' },
];

export default function GibiMezmuratScreen() {
  const [activeTab, setActiveTab] = useState('standard');
  const [search, setSearch] = useState('');
  const [expandedGroup, setExpandedGroup] = useState('የዘወትር መዝሙር');
  const [publicFilter, setPublicFilter] = useState('featured');
  const [selectedVolume, setSelectedVolume] = useState('all');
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
    for (const item of gibiGubaeHymns) {
      const grpKey = item.standardGroup || 'የዘወትር መዝሙር';
      if (!map[grpKey]) map[grpKey] = {};
      const cat = item.category || 'መዝሙር ዘዘወትር';
      map[grpKey][cat] = (map[grpKey][cat] || 0) + 1;
    }
    const result = {};
    for (const grpKey of Object.keys(map)) {
      result[grpKey] = Object.entries(map[grpKey])
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count);
    }
    return result;
  }, []);

  const groupCounts = useMemo(() => {
    const counts = {};
    for (const item of gibiGubaeHymns) {
      const grpKey = item.standardGroup || 'የዘወትር መዝሙር';
      counts[grpKey] = (counts[grpKey] || 0) + 1;
    }
    return counts;
  }, []);

  const publicCounts = useMemo(() => {
    const counts = {};
    for (const col of PUBLIC_COLLECTIONS) counts[col.key] = 0;
    for (const item of gibiGubaeHymns) {
      for (const tag of item.publicTags || []) {
        if (counts[tag] !== undefined) counts[tag] += 1;
      }
    }
    return counts;
  }, []);

  const searchResults = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    return gibiGubaeHymns.filter(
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
      return gibiGubaeHymns.filter((h) => h.category === activeCollection.key);
    }
    if (activeCollection.type === 'public') {
      return gibiGubaeHymns.filter((h) => (h.publicTags || []).includes(activeCollection.key));
    }
    if (activeCollection.type === 'favorites') {
      return gibiGubaeHymns.filter((h) => favorites.includes(h.id));
    }
    if (activeCollection.type === 'recent') {
      return recentIds
        .map((id) => gibiGubaeHymns.find((h) => h.id === id))
        .filter(Boolean);
    }
    return [];
  }, [activeCollection, favorites, recentIds]);

  const volumeHymns = useMemo(() => {
    if (selectedVolume === 'all') return gibiGubaeHymns;
    return gibiGubaeHymns.filter((h) => h.volume === selectedVolume);
  }, [selectedVolume]);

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
            ጥራዝ {item.volume} • {item.category}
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
    if (activeTab === 'volumes') return selectedVolume === 'all' ? 3 : 3 + (Number(selectedVolume) || 1);
    return 0;
  }, [activeTab, activeCollection, publicFilter, selectedVolume]);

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

      {/* Top Tabs (hidden while searching or inside a category drill-down) */}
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
        /* 3. Tab 1: መደበኛ ምድቦች (Matches image_7459a7.png in project light teal theme) */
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
        /* 4. Tab 2: የሕዝብ ምድቦች (Matches image_745667.png in project light teal theme) */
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
        /* 5. Tab 3: በጥራዝ (Volume 1-4 Filter + Full List) */
        <View style={{ flex: 1 }}>
          <View style={styles.filterRow}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterScroll}
            >
              {VOLUMES.map((vol) => {
                const active = selectedVolume === vol.key;
                return (
                  <TouchableOpacity
                    key={String(vol.key)}
                    style={[styles.filterChip, active && styles.filterChipActive]}
                    onPress={() => setSelectedVolume(vol.key)}
                  >
                    <Text style={[styles.filterText, active && styles.filterTextActive]}>
                      {vol.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
          <FlatList
            data={volumeHymns}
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
                ጥራዝ {selectedHymn?.volume} • ቁጥር {selectedHymn?.no} • {selectedHymn?.category}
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
