import React from 'react';
import { View, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme, themedCreate, tc } from '../../ThemeContext';
import books from '../../data/bibleStudy/books.json';
import oldNotes from '../../data/bibleStudy/notes.old.json';

// Makes book names comparable even when they are spelled differently
// (ጸ/ፀ, ሀ/ሐ/ኀ, ሰ/ሠ, አ/ዐ, "መጽሐፈ", "አንደኛ"/"ቀዳማዊ" ...)
const SAME_SOUND = [
  ['ሐሑሒሓሔሕሖኀኁኂኃኄኅኆ', 'ሀሁሂሀሄህሆሀሁሂሀሄህሆ'],
  ['ኈኊኋኌኍ', 'ሆሁሀሄሁ'],
  ['ቊቍኲኵጒጕ', 'ቁቁኩኩጉጉ'],
  ['ሠሡሢሣሤሥሦ', 'ሰሱሲሳሴስሶ'],
  ['ዐዑዒዓዔዕዖኣ', 'አኡኢአኤእኦአ'],
  ['ፀፁፂፃፄፅፆ', 'ጸጹጺጻጼጽጾ'],
  ['ሃ', 'ሀ'],
];

const unify = (text) =>
  SAME_SOUND.reduce(
    (result, [from, to]) =>
      result.replace(new RegExp(`[${from}]`, 'g'), (c) => to[from.indexOf(c)]),
    text
  );

const normalize = (name) =>
  unify(name)
    .replace(new RegExp(unify('መጽሐፈ|ትንቢተ|ኦሪት|ዘሰሎሞን'), 'g'), ' ')
    .replace(new RegExp(unify('አንደኛ|ቀዳማዊ|1ኛ'), 'g'), ' 1 ')
    .replace(new RegExp(unify('ሁለተኛ|ካልእ|ካልዕ|2ኛ'), 'g'), ' 2 ')
    .replace(new RegExp(unify('ሦስተኛ|ሣልስ|3ኛ'), 'g'), ' 3 ')
    .replace(new RegExp(unify('ኢሳያስ'), 'g'), unify('ኢሳይያስ'))
    .split(/\s+/)
    .filter(Boolean)
    .sort()
    .join(' ');

const NOTES = new Map(oldNotes.map((book) => [normalize(book.name), book.chapters]));

export default function NotesTab({ bookId }) {
  useTheme(); // re-render when the theme changes
  const book = books.find((b) => b.id === bookId);
  const chapters = book && book.testament === 'old' ? NOTES.get(normalize(book.name)) : null;

  if (!chapters) {
    if (__DEV__ && book && book.testament === 'old') {
      console.warn(`No notes matched the book "${book.name}"`);
    }
    return (
      <View style={[styles.card, styles.emptyCard]}>
        <MaterialCommunityIcons name="clock-outline" size={30} color={tc('#004D40')} />
        <Text style={styles.empty}>በቅርብ ቀን ይዘጋጃል!</Text>
      </View>
    );
  }

  return (
    <View>
      {chapters.map((chapter) => (
        <View key={`${chapter.label}-${chapter.n}`} style={styles.card}>
          <Text style={[styles.chapter, { color: tc('#004D40') }]}>
            {chapter.n ? `${chapter.label} ${chapter.n}` : chapter.label}
          </Text>
          {chapter.points.map((point, index) => (
            <View key={index} style={styles.row}>
              <Text style={[styles.bullet, { color: tc('#004D40') }]}>•</Text>
              <Text style={styles.point}>{point}</Text>
            </View>
          ))}
        </View>
      ))}
      <Text style={styles.credit}>አዘጋጅ፡- በትረ ማርያም አበባው</Text>
    </View>
  );
}

const styles = themedCreate({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  chapter: { fontSize: 14, fontWeight: '800', color: '#004D40', marginBottom: 4 },
  row: { flexDirection: 'row', marginTop: 6 },
  bullet: { fontSize: 15, lineHeight: 25, marginRight: 8, color: '#004D40' },
  point: { flex: 1, fontSize: 15, lineHeight: 25, color: '#111111' },
  emptyCard: { alignItems: 'center', padding: 28 },
  empty: { fontSize: 15, color: '#4F6661', marginTop: 10, textAlign: 'center' },
  credit: { fontSize: 13, color: '#4F6661', textAlign: 'center', marginTop: 4 },
});
