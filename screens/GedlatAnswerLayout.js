import React from 'react';
import { StyleSheet, Text, View, ScrollView, Pressable, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themedCreate, tc } from '../ThemeContext';

/* **...** marks the teal highlighted words.
   Works with plain strings AND mixed children (strings + <B>/<Text> elements). */
const rich = (node) => {
  if (node === null || node === undefined || typeof node === 'boolean') return null;

  if (typeof node === 'string') {
    if (!node.includes('**')) return node;
    return node.split('**').map((part, i) =>
      i % 2 ? <Text key={i} style={styles.hl}>{part}</Text> : part
    );
  }

  if (Array.isArray(node)) {
    return node.map((child, i) =>
      typeof child === 'string'
        ? <React.Fragment key={i}>{rich(child)}</React.Fragment>
        : child
    );
  }

  // single element (e.g. <B>), number, etc.
  return node;
};

export const P = ({ children }) => <Text style={styles.p}>{rich(children)}</Text>;

export const Quote = ({ children }) => (
  <View style={styles.quote}>
    <Text style={styles.quoteText}>{rich(children)}</Text>
  </View>
);

export default function GedlatAnswerLayout({ navigation, question, children }) {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#EDE9E3" />
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={12} style={styles.back}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={tc('#26211F')} />
        </Pressable>
        <Text style={styles.headerTitle}>ኦርቶዶክሳዊ መልሶች</Text>
        <View style={styles.back} />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.label}>ጥያቄ</Text>
          <Text style={styles.question}>{question}</Text>
        </View>
        <Text style={styles.answerTitle}>ምላሽ</Text>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = themedCreate({
  container: { flex: 1, backgroundColor: '#F7F5F0' },
  header: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#EDE9E3', padding: 14, borderBottomWidth: 1, borderBottomColor: '#DDD8D0' },
  back: { width: 32 },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 17, fontWeight: '800', color: '#26211F' },
  content: { padding: 14, paddingBottom: 40 },
  card: { backgroundColor: '#FFF', borderRadius: 22, borderWidth: 1, borderColor: '#E2DED8', padding: 18, marginBottom: 24 },
  label: { fontSize: 13, fontWeight: '800', color: '#6E4A50', marginBottom: 8 },
  question: { fontSize: 18, lineHeight: 30, fontWeight: '800', color: '#26211F' },
  answerTitle: { fontSize: 18, fontWeight: '800', color: '#6E4A50', marginBottom: 10 },
  p: { fontSize: 16, lineHeight: 30, color: '#34302D', marginBottom: 18 },
  hl: { color: '#00796B', fontWeight: '800' },
  quote: { backgroundColor: '#FFF', borderLeftWidth: 4, borderLeftColor: '#00796B', borderRadius: 12, padding: 16, marginBottom: 18 },
  quoteText: { fontSize: 16, lineHeight: 28, fontWeight: '700', color: '#00695C' },
});