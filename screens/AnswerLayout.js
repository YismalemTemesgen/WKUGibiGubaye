import React from 'react';
import { Text, View, ScrollView, Pressable, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { C, styles } from './answersTheme';
import { themedCreate } from '../ThemeContext';

/* ───────────────────────── Text helpers ─────────────────────────
   <P>      paragraph
   <B>      highlighted (bold, burgundy) words inside a paragraph
   <Quote>  verse / key sentence in a highlighted block
   <Bullet> diamond-bullet item                                     */
export function P({ children, style }) {
  return <Text style={[local.para, style]}>{children}</Text>;
}

export function B({ children }) {
  return <Text style={local.bold}>{children}</Text>;
}

export function Quote({ children }) {
  return (
    <View style={local.quote}>
      <Text style={local.quoteText}>{children}</Text>
    </View>
  );
}

export function Bullet({ children }) {
  return (
    <View style={local.bulletRow}>
      <Text style={local.bulletMark}>◈</Text>
      <Text style={[local.para, local.bulletText]}>{children}</Text>
    </View>
  );
}

/* ───────────────────────── Layout ───────────────────────── */
export default function AnswerLayout({ navigation, question, children }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={C.hero} />

      {/* Header */}
      <View style={[local.header, { paddingTop: insets.top + 8 }]}>
        <Pressable
          onPress={() => navigation.goBack()}
          hitSlop={10}
          style={({ pressed }) => [local.headerSide, pressed && { opacity: 0.6 }]}
          accessibilityRole="button"
          accessibilityLabel="ተመለስ"
        >
          <MaterialCommunityIcons name="arrow-left" size={24} color={C.ink} />
        </Pressable>
        <Text style={local.headerTitle}>ኦርቶዶክሳዊ መልሶች</Text>
        <View style={local.headerSide} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={local.content}
      >
        {/* Question card */}
        <View style={local.qCard}>
          <Text style={local.qLabel}>ጥያቄ</Text>
          <Text style={local.qText}>{question}</Text>
        </View>

        {/* Answer */}
        <Text style={local.answerLabel}>ምላሽ</Text>
        {children}
      </ScrollView>
    </View>
  );
}

const local = themedCreate({
  header: {
    backgroundColor: C.hero,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 14,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(0,0,0,0.12)',
  },
  headerSide: { width: 36, alignItems: 'flex-start', justifyContent: 'center' },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '800',
    color: C.ink,
  },

  content: { paddingHorizontal: 16, paddingTop: 18, paddingBottom: 40 },

  qCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.10)',
    paddingVertical: 18,
    paddingHorizontal: 18,
    marginBottom: 26,
  },
  qLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: C.burgundy,
    marginBottom: 8,
  },
  qText: {
    fontSize: 20,
    lineHeight: 34,
    fontWeight: '800',
    color: C.ink,
  },

  answerLabel: {
    fontSize: 19,
    fontWeight: '800',
    color: C.burgundy,
    marginBottom: 14,
    marginLeft: 2,
  },

  para: {
    fontSize: 18,
    lineHeight: 34,
    color: C.ink,
    marginBottom: 18,
  },
  bold: { fontWeight: '800', color: C.burgundy },

  quote: {
    borderLeftWidth: 5,
    borderLeftColor: C.burgundy,
    backgroundColor: C.goldSoft,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 18,
  },
  quoteText: {
    fontSize: 18,
    lineHeight: 32,
    fontWeight: '800',
    color: C.burgundy,
  },

  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 4 },
  bulletMark: {
    width: 26,
    fontSize: 18,
    lineHeight: 34,
    color: C.burgundy,
  },
  bulletText: { flex: 1 },
});