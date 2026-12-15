import React from 'react';
import { Text, View, ScrollView, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themedCreate } from '../ThemeContext';

/* ───────── Shared building blocks for OnlyJesusAnswerN screens ─────────
   Page      → scrolling white page
   Question  → teal boxed "ጥያቄ፦" header
   AnswerLabel → "ምላሽ፦"
   H         → bold sub-heading
   P         → justified paragraph (use <T> inside for teal bold words)
   T         → teal bold inline term
   Bullet    → diamond bullet with teal bold lead-in (lead="...")
   Quote     → teal-bar highlighted verse block                          */

export const K = {
  teal: '#0E9488',
  tealDark: '#0B7A70',
  tealSoft: '#EEFAF7',
  ink: '#222B33',
  line: '#E3E7EA',
};

export function Page({ children }) {
  return (
    <ScrollView
      style={s.page}
      contentContainerStyle={s.pageContent}
      showsVerticalScrollIndicator={false}
    >
      {children}
      <View style={s.endLine} />
    </ScrollView>
  );
}

export function Question({ text }) {
  return (
    <View style={s.qBox}>
      <Text style={s.qLabel}>ጥያቄ፦</Text>
      <Text style={s.qText}>{text}</Text>
    </View>
  );
}

export function AnswerLabel() {
  return <Text style={s.answerLabel}>ምላሽ፦</Text>;
}

export function H({ children }) {
  return <Text style={s.heading}>{children}</Text>;
}

export function P({ children }) {
  return <Text style={s.para}>{children}</Text>;
}

export function T({ children }) {
  return <Text style={s.term}>{children}</Text>;
}

export function Bullet({ lead, children }) {
  return (
    <View style={s.bulletRow}>
      <MaterialCommunityIcons
        name="rhombus-outline"
        size={16}
        color={K.teal}
        style={s.bulletIcon}
      />
      <Text style={s.bulletText}>
        {lead ? <Text style={s.lead}>{lead} </Text> : null}
        {children}
      </Text>
    </View>
  );
}

export function Quote({ children }) {
  return (
    <View style={s.quote}>
      <Text style={s.quoteText}>{children}</Text>
    </View>
  );
}

const s = themedCreate({
  page: { flex: 1, backgroundColor: '#FFFFFF' },
  pageContent: { paddingHorizontal: 16, paddingTop: 18, paddingBottom: 40 },

  qBox: {
    backgroundColor: K.tealSoft,
    borderTopWidth: 2,
    borderBottomWidth: 2,
    borderColor: K.teal,
    paddingVertical: 18,
    paddingHorizontal: 18,
    marginBottom: 34,
  },
  qLabel: {
    color: K.teal,
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 14,
  },
  qText: {
    color: K.ink,
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 36,
  },

  answerLabel: {
    color: K.teal,
    fontSize: 21,
    fontWeight: '800',
    marginBottom: 22,
  },
  heading: {
    color: K.ink,
    fontSize: 17,
    fontWeight: '700',
    lineHeight: 34,
    marginBottom: 18,
  },
  para: {
    color: K.ink,
    fontSize: 17,
    lineHeight: 38,
    textAlign: 'justify',
    marginBottom: 20,
  },
  term: { color: K.teal, fontWeight: '800' },

  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 18,
    paddingLeft: 4,
  },
  bulletIcon: { marginTop: 11, marginRight: 14 },
  bulletText: {
    flex: 1,
    color: K.ink,
    fontSize: 17,
    lineHeight: 38,
  },
  lead: { color: K.teal, fontWeight: '800' },

  quote: {
    backgroundColor: K.tealSoft,
    borderLeftWidth: 6,
    borderLeftColor: K.teal,
    borderRadius: 14,
    paddingVertical: 18,
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 22,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  quoteText: {
    color: K.tealDark,
    fontSize: 17,
    fontWeight: '700',
    lineHeight: 36,
  },

  endLine: { height: 1, backgroundColor: K.line, marginTop: 12 },
});