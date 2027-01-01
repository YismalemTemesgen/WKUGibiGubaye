import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme, themedCreate, tc } from '../../ThemeContext';
import genesis from '../../data/bibleStudy/qa/genesis.json';
import exodus from '../../data/bibleStudy/qa/exodus.json';
import leviticus from '../../data/bibleStudy/qa/leviticus.json';
import numbers from '../../data/bibleStudy/qa/numbers.json';
import deuteronomy from '../../data/bibleStudy/qa/deuteronomy.json';
import joshua from '../../data/bibleStudy/qa/joshua.json';
import judges from '../../data/bibleStudy/qa/judges.json';
import ruth from '../../data/bibleStudy/qa/ruth.json';
import samuel1 from '../../data/bibleStudy/qa/samuel1.json';
import samuel2 from '../../data/bibleStudy/qa/samuel2.json';
import kings1 from '../../data/bibleStudy/qa/kings1.json';
import kings2 from '../../data/bibleStudy/qa/kings2.json';
import chronicles1 from '../../data/bibleStudy/qa/chronicles1.json';
import chronicles2 from '../../data/bibleStudy/qa/chronicles2.json';
import ezra from '../../data/bibleStudy/qa/ezra.json';
import nehemiah from '../../data/bibleStudy/qa/nehemiah.json';
import esther from '../../data/bibleStudy/qa/esther.json';
import job from '../../data/bibleStudy/qa/job.json';
import psalms from '../../data/bibleStudy/qa/psalms.json';
import proverbs from '../../data/bibleStudy/qa/proverbs.json';

export const QA_BY_BOOK = {
  'ኦሪት ዘፍጥረት': genesis,
  'ኦሪት ዘጸአት': exodus,
  'ኦሪት ዘሌዋውያን': leviticus,
  'ኦሪት ዘኍልቍ': numbers,
  'ኦሪት ዘዳግም': deuteronomy,
  'መጽሐፈ ኢያሱ ወልደ ነዌ': joshua,
  'መጽሐፈ መሣፍንት': judges,
  'መጽሐፈ ሩት': ruth,
  'መጽሐፈ ሳሙኤል ቀዳማዊ': samuel1,
  'መጽሐፈ ሳሙኤል ካልዕ': samuel2,
  'መጽሐፈ ነገሥት ቀዳማዊ': kings1,
  'መጽሐፈ ነገሥት ካልዕ': kings2,
  'መጽሐፈ ዜና መዋዕል ቀዳማዊ': chronicles1,
  'መጽሐፈ ዜና መዋዕል ካልዕ': chronicles2,
  'መጽሐፈ ዕዝራ': ezra,
  'መጽሐፈ ነህምያ': nehemiah,
  'መጽሐፈ አስቴር': esther,
  'መጽሐፈ ኢዮብ': job,
  'መዝሙረ ዳዊት': psalms,
  'መጽሐፈ ምሳሌ': proverbs,
};

const PAGE_SIZE = 20;

export default function QATab({ data }) {
  useTheme(); // re-render when the theme changes
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [openId, setOpenId] = useState(null);
  const [chapter, setChapter] = useState(null); // null = ሁሉም ምዕራፎች
  const chapters = [...new Set(data.items.map((item) => item.chapter))];
  const chapterLabel = data.chapterLabel || 'ምዕራፍ'; // መዝሙረ ዳዊት uses "መዝሙር"

  const q = query.trim();
  const results = q
    ? data.items.filter((item) => String(item.id) === q || item.q.includes(q) || item.a.includes(q))
    : chapter
      ? data.items.filter((item) => item.chapter === chapter)
      : data.items;

  return (
    <View>
      <Text style={styles.author}>አዘጋጅ፡- {data.author}</Text>
      <Text style={styles.authorTitle}>({data.authorTitle})</Text>

      <TextInput
        style={styles.search}
        value={query}
        onChangeText={(text) => {
          setQuery(text);
          setLimit(PAGE_SIZE);
        }}
        placeholder="ጥያቄ ይፈልጉ..."
        placeholderTextColor="#7A8C88"
      />

      {!q && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips}>
          {[null, ...chapters].map((ch) => {
            const selected = ch === chapter;
            return (
              <TouchableOpacity
                key={ch ?? 'all'}
                style={[styles.chip, selected && styles.chipOn]}
                onPress={() => {
                  setChapter(ch);
                  setLimit(PAGE_SIZE);
                  setOpenId(null);
                }}
              >
                <Text style={[styles.chipText, selected && styles.chipTextOn]}>
                  {ch ? `${chapterLabel} ${ch}` : 'ሁሉም'}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      )}

      {results.length === 0 && <Text style={styles.none}>ምንም አልተገኘም</Text>}

      {results.slice(0, limit).map((item, index) => {
        const open = item.id === openId;
        return (
          <View key={item.id}>
            {(index === 0 || results[index - 1].chapter !== item.chapter) && (
              <Text style={styles.chapterTitle}>{chapterLabel} {item.chapter}</Text>
            )}
            <View style={styles.card}>
              <TouchableOpacity
                style={styles.row}
                onPress={() => setOpenId(open ? null : item.id)}
                accessibilityRole="button"
                accessibilityState={{ expanded: open }}
              >
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.id}</Text>
                </View>
                <Text style={styles.question}>{item.q}</Text>
                <MaterialCommunityIcons
                  name={open ? 'chevron-up' : 'chevron-down'}
                  size={22}
                  color={tc('#004D40')}
                />
              </TouchableOpacity>
              {open && (
                <View style={styles.answerBox}>
                  <Text style={styles.answerLabel}>መልስ፦</Text>
                  <Text style={styles.answer} selectable>{item.a}</Text>
                </View>
              )}
            </View>
          </View>
        );
      })}

      {results.length > limit && (
        <TouchableOpacity style={styles.more} onPress={() => setLimit(limit + PAGE_SIZE)}>
          <Text style={styles.moreText}>ተጨማሪ አሳይ ({results.length - limit})</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = themedCreate({
  author: { fontSize: 14, fontWeight: '700', color: '#111111' },
  authorTitle: { fontSize: 12, color: '#4F6661', marginTop: 2, marginBottom: 12, lineHeight: 19 },
  search: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: '#111111',
    marginBottom: 12,
  },
  chips: { marginBottom: 8 },
  chip: { backgroundColor: '#FFFFFF', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8, marginRight: 8 },
  chipOn: { backgroundColor: '#004D40' },
  chipText: { fontSize: 13, fontWeight: '700', color: '#004D40' },
  chipTextOn: { color: '#FFFFFF' },
  chapterTitle: { fontSize: 15, fontWeight: '800', color: '#004D40', marginTop: 6, marginBottom: 8 },
  none: { textAlign: 'center', color: '#4F6661', marginTop: 16 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, marginBottom: 10, elevation: 2 },
  row: { flexDirection: 'row', alignItems: 'center', padding: 12 },
  badge: {
    minWidth: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#E4F2F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  badgeText: { fontSize: 13, fontWeight: '800', color: '#004D40' },
  question: { flex: 1, fontSize: 15, fontWeight: '700', lineHeight: 24, color: '#111111', marginRight: 6 },
  answerBox: {
    borderLeftWidth: 4,
    borderLeftColor: '#D4A82C',
    backgroundColor: '#E4F2F1',
    borderRadius: 12,
    marginHorizontal: 12,
    marginBottom: 12,
    padding: 12,
  },
  answerLabel: { fontSize: 14, fontWeight: '800', color: '#004D40', marginBottom: 4 },
  answer: { fontSize: 15, lineHeight: 26, color: '#111111' },
  more: { backgroundColor: '#004D40', borderRadius: 14, padding: 13, alignItems: 'center', marginTop: 4 },
  moreText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
});