import React, { useEffect, useRef, useState } from 'react';
import { FlatList, TouchableOpacity, View, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme, themedCreate, tc } from '../../ThemeContext';
import intro from '../../data/bibleStudy/intro.json';
import { clean, splitMatches } from '../../services/amharicSearch';

export default function IntroReaderScreen({ route }) {
  const { chapterId, blockIndex, query = '' } = route.params;
  const chapter = intro.chapters.find((c) => c.id === chapterId);
  const [fontSize, setFontSize] = useState(17);
  const listRef = useRef(null);
  const retries = useRef(0);
  const timer = useRef(null);
  const { isDarkMode } = useTheme();
  const insets = useSafeAreaInsets();

  const jump = () =>
    listRef.current?.scrollToIndex({ index: blockIndex, viewPosition: 0.1 });

  useEffect(() => {
    if (blockIndex !== undefined) timer.current = setTimeout(jump, 300);
    return () => clearTimeout(timer.current);
  }, [blockIndex]);

  // Far-away blocks aren't drawn yet: scroll close, then try again
  const onScrollToIndexFailed = ({ index, averageItemLength }) => {
    if (retries.current >= 30) return;
    retries.current += 1;
    listRef.current?.scrollToOffset({ offset: index * averageItemLength, animated: false });
    timer.current = setTimeout(jump, 100);
  };

  const renderBlock = ({ item, index }) => {
    const isHeading = item.type === 'heading';
    const size = isHeading ? fontSize + 2 : fontSize;
    return (
      <Text
        selectable
        style={[
          isHeading ? styles.heading : styles.paragraph,
          { fontSize: size, lineHeight: size * 1.7 },
          index === blockIndex && { backgroundColor: isDarkMode ? '#263D3A' : '#E0F2F1' },
        ]}
      >
        {splitMatches(clean(item.text), query).map((part, i) => (
          <Text key={i} style={part.match ? { backgroundColor: '#FFE082', color: '#111' } : null}>
            {part.text}
          </Text>
        ))}
      </Text>
    );
  };

  const sizeButton = (label, step) => (
    <TouchableOpacity
      style={styles.sizeButton}
      onPress={() => setFontSize((s) => Math.min(26, Math.max(14, s + step)))}
      accessibilityRole="button"
    >
      <Text style={[styles.sizeText, { color: tc('#004D40') }]}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.screen}>
      <View style={styles.toolbar}>
        <Text style={styles.chapterTitle}>{chapter.title}</Text>
        {sizeButton('ፊ −', -1)}
        {sizeButton('ፊ +', 1)}
      </View>
      <FlatList
        ref={listRef}
        style={styles.page}
        data={chapter.blocks}
        extraData={isDarkMode}
        keyExtractor={(_, index) => String(index)}
        renderItem={renderBlock}
        onScrollToIndexFailed={onScrollToIndexFailed}
        contentContainerStyle={[styles.content, { paddingBottom: 24 + insets.bottom }]}
      />
    </View>
  );
}

const styles = themedCreate({
  screen: { flex: 1, backgroundColor: '#FAF9F6' },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderLeftWidth: 5,
    borderLeftColor: '#D4A82C',
    marginHorizontal: 16,
    marginTop: 12,
    padding: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  chapterTitle: { flex: 1, fontSize: 15, fontWeight: '800', color: '#004D40' },
  sizeButton: {
    backgroundColor: '#E4F2F1',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginLeft: 8,
  },
  sizeText: { fontSize: 15, fontWeight: '700', color: '#004D40' },
  page: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    marginHorizontal: 16,
    marginTop: 12,
  },
  content: { paddingHorizontal: 16, paddingTop: 16 },
  heading: { fontWeight: '800', marginTop: 10, marginBottom: 8, color: '#004D40' },
  paragraph: { marginBottom: 14, color: '#1A1A1A' },
});