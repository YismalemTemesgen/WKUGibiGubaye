import React from 'react';
import { FlatList, TouchableOpacity, View, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme, themedCreate, tc } from '../../ThemeContext';
import Banner from '../../components/Banner';
import books from '../../data/bibleStudy/books.json';

const HEADERS = {
  old: { title: 'የብሉይ ኪዳን የመጽሐፍ ቅዱስ ጥናት', icon: 'script-text-outline' },
  new: { title: 'የሐዲስ ኪዳን የመጽሐፍ ቅዱስ ጥናት', icon: 'cross' },
};

export default function BookListScreen({ route, navigation }) {
  const { testament } = route.params; // 'old' or 'new'
  const { isDarkMode } = useTheme(); // re-render when the theme changes
  const insets = useSafeAreaInsets();
  const header = HEADERS[testament];

  const data = books
    .filter((book) => book.testament === testament)
    .sort((a, b) => a.order - b.order);

  const openBook = (book) => {
    navigation.navigate('BibleStudyBook', { bookId: book.id, title: book.name });
  };

  const renderBook = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.75}
      onPress={() => openBook(item)}
      accessibilityRole="button"
    >
      <View style={styles.numberBox}>
        <Text style={[styles.number, { color: tc('#004D40') }]}>{item.order}</Text>
      </View>
      <View style={styles.textWrap}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.subtitle}>
          {item.chapters} {item.chapters === 1 ? 'ምዕራፍ' : 'ምዕራፎች'}
        </Text>
      </View>
      <View style={styles.arrow}>
        <MaterialCommunityIcons name="chevron-right" size={20} color={tc('#004D40')} />
      </View>
    </TouchableOpacity>
  );

  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={[styles.list, { paddingBottom: 36 + insets.bottom }]}
      data={data}
      extraData={isDarkMode}
      keyExtractor={(item) => String(item.id)}
      renderItem={renderBook}
      ListHeaderComponent={
        <Banner icon={header.icon} title={header.title} subtitle="ማጥናት የሚፈልጉትን መጽሐፍ ይምረጡ" />
      }
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = themedCreate({
  screen: { flex: 1, backgroundColor: '#FAF9F6' },
  list: { padding: 16 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderLeftWidth: 5,
    borderLeftColor: '#D4A82C',
    padding: 16,
    minHeight: 94,
    marginBottom: 14,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  numberBox: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#E4F2F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  number: { fontSize: 18, fontWeight: '800', color: '#004D40' },
  textWrap: { flex: 1, marginRight: 8 },
  title: { fontSize: 16, fontWeight: '800', lineHeight: 24, color: '#111111' },
  subtitle: { fontSize: 13, color: '#4F6661', marginTop: 4 },
  arrow: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#E4F2F1',
    alignItems: 'center',
    justifyContent: 'center',
  },
});