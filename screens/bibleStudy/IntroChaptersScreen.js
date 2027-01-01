import React, { useMemo, useState } from 'react';
import { FlatList, TouchableOpacity, View, Text, TextInput } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme, themedCreate, tc } from '../../ThemeContext';
import Banner from '../../components/Banner';
import intro from '../../data/bibleStudy/intro.json';
import { clean, normalize, splitMatches } from '../../services/amharicSearch';

const SUBTITLES = {
  1: 'መግቢያ',
  2: 'የመጽሐፍ ቅዱስ አከፋፈል',
  3: 'የቅዱሳት መጻሕፍት አጠናን ዘዴ',
  4: 'የቅዱሳት መጻሕፍት አሰያየምና አቆጣጠር',
};

// Built once, so typing stays fast
const INDEX = intro.chapters.flatMap((chapter) =>
  chapter.blocks.map((block, blockIndex) => {
    const text = clean(block.text);
    return { chapter, blockIndex, text, search: normalize(text) };
  })
);

export default function IntroChaptersScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const { isDarkMode } = useTheme();
  const insets = useSafeAreaInsets();

  const q = normalize(query.trim());
  const searching = q.length >= 2;
  const results = useMemo(
    () => (searching ? INDEX.filter((item) => item.search.includes(q)) : []),
    [q, searching]
  );

  const renderChapter = (chapter) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.75}
      onPress={() => navigation.navigate('BibleStudyChapter', { chapterId: chapter.id })}
      accessibilityRole="button"
    >
      <View style={styles.numberBox}>
        <Text style={[styles.number, { color: tc('#004D40') }]}>{chapter.id}</Text>
      </View>
      <View style={styles.textWrap}>
        <Text style={styles.chapter}>{chapter.title}</Text>
        <Text style={styles.subtitle}>{SUBTITLES[chapter.id]}</Text>
      </View>
      <View style={styles.arrow}>
        <MaterialCommunityIcons name="chevron-right" size={20} color={tc('#004D40')} />
      </View>
    </TouchableOpacity>
  );

  const renderResult = (item) => {
    const at = item.search.indexOf(q);
    const start = Math.max(0, at - 30);
    const end = at + q.length + 60;
    const snippet =
      (start > 0 ? '…' : '') + item.text.slice(start, end) + (end < item.text.length ? '…' : '');

    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.75}
        onPress={() =>
          navigation.navigate('BibleStudyChapter', {
            chapterId: item.chapter.id,
            blockIndex: item.blockIndex,
            query,
          })
        }
        accessibilityRole="button"
      >
        <View style={styles.textWrap}>
          <Text style={styles.chapter}>{item.chapter.title}</Text>
          <Text style={styles.snippet}>
            {splitMatches(snippet, query).map((part, i) => (
              <Text key={i} style={part.match ? { backgroundColor: '#FFE082', color: '#111' } : null}>
                {part.text}
              </Text>
            ))}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.screen}>
      <View style={styles.searchBox}>
        <MaterialCommunityIcons name="magnify" size={22} color={tc('#004D40')} />
        <TextInput
          style={styles.input}
          placeholder="ፈልግ..."
          placeholderTextColor={tc('#4F6661')}
          value={query}
          onChangeText={setQuery}
        />
      </View>
      <FlatList
        data={searching ? results : intro.chapters}
        extraData={isDarkMode}
        keyExtractor={(item) =>
          searching ? `${item.chapter.id}-${item.blockIndex}` : `chapter-${item.id}`
        }
        renderItem={({ item }) => (searching ? renderResult(item) : renderChapter(item))}
        contentContainerStyle={[styles.list, { paddingBottom: 36 + insets.bottom }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          searching ? (
            <Text style={styles.count}>
              {results.length ? `${results.length} ውጤቶች` : 'ምንም አልተገኘም'}
            </Text>
          ) : (
            <Banner icon="book-information-variant" title={intro.title} subtitle={`አዘጋጅ፦ ${intro.author}`} />
          )
        }
      />
    </View>
  );
}

const styles = themedCreate({
  screen: { flex: 1, backgroundColor: '#FAF9F6' },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 16,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderColor: '#D4A82C',
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
  },
  input: { flex: 1, marginLeft: 8, paddingVertical: 10, fontSize: 16, color: '#111111' },
  list: { padding: 16 },
  count: { fontSize: 14, textAlign: 'center', marginBottom: 14, color: '#4F6661' },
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
  chapter: { fontSize: 13, fontWeight: '700', color: '#004D40' },
  subtitle: { fontSize: 16, fontWeight: '800', lineHeight: 24, marginTop: 4, color: '#111111' },
  snippet: { fontSize: 15, lineHeight: 25, marginTop: 4, color: '#111111' },
  arrow: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#E4F2F1',
    alignItems: 'center',
    justifyContent: 'center',
  },
});