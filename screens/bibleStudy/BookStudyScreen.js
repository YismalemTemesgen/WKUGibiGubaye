import React, { useState } from 'react';
import { ScrollView, TouchableOpacity, View, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme, themedCreate, tc } from '../../ThemeContext';
import Banner from '../../components/Banner';
import books from '../../data/bibleStudy/books.json';
import NotesTab from '../../components/bibleStudy/NotesTab';
import ChapterNotes, { NOTES_BY_BOOK } from '../../components/bibleStudy/ChapterNotes';
import QATab, { QA_BY_BOOK } from '../../components/bibleStudy/QATab';
import QuizTab from '../../components/bibleStudy/QuizTab';

const TABS = [
  { id: 'notes', label: 'ማስታወሻ', icon: 'notebook-outline', title: (n) => `የ${n} ማስታወሻ` },
  { id: 'qa', label: 'ጥያቄና መልስ', icon: 'comment-question-outline', title: (n) => `${n} ላይ የተነሡ ጥያቄዎችና መልሶቻቸው` },
  { id: 'quiz', label: 'ፈተና', icon: 'clipboard-check-outline', title: (n) => `ከ${n} የወጡ ጥያቄዎችን ለመስራት` },
];

export default function BookStudyScreen({ route }) {
  const book = books.find((b) => b.id === route.params.bookId);
  const [activeId, setActiveId] = useState('notes');
  useTheme(); // re-render when the theme changes
  const insets = useSafeAreaInsets();

  const activeTab = TABS.find((tab) => tab.id === activeId);

  const renderContent = () => {
    if (activeId === 'notes') {
      const notes = NOTES_BY_BOOK[book.name];
      return notes ? <ChapterNotes key={book.id} data={notes} /> : <NotesTab bookId={book.id} />;
    }
    if (activeId === 'quiz') return <QuizTab key={book.id} bookName={book.name} />;
    const qa = QA_BY_BOOK[book.name];
    if (qa) return <QATab key={book.id} data={qa} />;
    return (
      <View style={styles.emptyCard}>
        <MaterialCommunityIcons name="clock-outline" size={30} color={tc('#004D40')} />
        <Text style={styles.empty}>በቅርብ ቀን ይዘጋጃል!</Text>
      </View>
    );
  };

  return (
    <View style={styles.screen}>
      <View style={styles.tabBar}>
        {TABS.map((tab) => {
          const selected = tab.id === activeId;
          const color = selected ? '#FFFFFF' : tc('#004D40');
          return (
            <TouchableOpacity
              key={tab.id}
              style={[styles.tab, selected && { backgroundColor: '#004D40', borderBottomColor: '#D4A82C' }]}
              onPress={() => setActiveId(tab.id)}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
            >
              <MaterialCommunityIcons name={tab.icon} size={22} color={color} />
              <Text style={[styles.tabLabel, { color }]}>{tab.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: 36 + insets.bottom }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Banner icon="book-cross" title={book.name} subtitle="የመጽሐፍ ቅዱስ ጥናት" />

        <View style={styles.heading}>
          <Text style={styles.title}>{activeTab.title(book.titleName)}</Text>
        </View>

        {renderContent()}
      </ScrollView>
    </View>
  );
}

const styles = themedCreate({
  screen: { flex: 1, backgroundColor: '#FAF9F6' },
  tabBar: {
    flexDirection: 'row',
    margin: 16,
    marginBottom: 0,
    padding: 5,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    borderRadius: 14,
    paddingVertical: 8,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  tabLabel: { fontSize: 12, fontWeight: '700', marginTop: 3 },
  content: { padding: 16 },
  heading: {
    backgroundColor: '#E4F2F1',
    borderRadius: 16,
    borderLeftWidth: 5,
    borderLeftColor: '#D4A82C',
    padding: 14,
    marginBottom: 14,
  },
  title: { fontSize: 16, fontWeight: '800', lineHeight: 26, color: '#111111' },
  emptyCard: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 28,
  },
  empty: { fontSize: 15, color: '#4F6661', marginTop: 10, textAlign: 'center' },
});