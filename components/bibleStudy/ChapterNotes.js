import React from 'react';
import { View, Text } from 'react-native';
import { useTheme, themedCreate } from '../../ThemeContext';
import joshua from '../../data/bibleStudy/notes/joshua.json';

// Add more books here. The key must match the book name in books.json.
export const NOTES_BY_BOOK = {
  'መጽሐፈ ኢያሱ ወልደ ነዌ': joshua,
};

export default function ChapterNotes({ data }) {
  useTheme(); // re-render when the theme changes

  return (
    <View>
      <Text style={styles.author}>አዘጋጅ፡- {data.author}</Text>
      {data.chapters.map((chapter) => (
        <View key={chapter.n} style={styles.card}>
          <Text style={styles.chapterTitle}>ምዕራፍ {chapter.n}</Text>
          {chapter.points.map((point, i) => (
            <View key={i} style={styles.row}>
              <View style={styles.dot} />
              <Text style={styles.point} selectable>{point}</Text>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = themedCreate({
  author: { fontSize: 14, fontWeight: '700', color: '#111111', marginBottom: 12 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 14, marginBottom: 10, elevation: 2 },
  chapterTitle: { fontSize: 15, fontWeight: '800', color: '#004D40', marginBottom: 8 },
  row: { flexDirection: 'row', marginBottom: 6 },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#D4A82C', marginTop: 10, marginRight: 10 },
  point: { flex: 1, fontSize: 15, lineHeight: 26, color: '#111111' },
});