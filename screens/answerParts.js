import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { C } from './answersTheme';
import { themedCreate } from '../ThemeContext';

export const B = ({ children }) => <Text style={s.bold}>{children}</Text>;
export const H = ({ children }) => <Text style={s.heading}>{children}</Text>;

export const Verse = ({ children }) => (
  <View style={s.verseBox}>
    <Text style={s.verseText}>{children}</Text>
  </View>
);

export const Bullet = ({ label, mark = '◈', indent = 6, children }) => (
  <View style={[s.row, { paddingLeft: indent }]}>
    <Text style={s.mark}>{mark}</Text>
    <Text style={s.body}>
      {label ? <Text style={s.bold}>{label} </Text> : null}
      {children}
    </Text>
  </View>
);

const s = themedCreate({
  bold: { fontWeight: '800', color: C.burgundy },
  heading: { fontSize: 19, lineHeight: 34, fontWeight: '800', color: '#0F8B83', marginTop: 26, marginBottom: 6 },
  verseBox: { backgroundColor: '#F0FBFA', borderLeftWidth: 5, borderLeftColor: '#0F8B83', borderRadius: 10, padding: 18, marginVertical: 16 },
  verseText: { fontSize: 17, lineHeight: 34, fontWeight: '700', fontStyle: 'italic', color: '#0B6F69' },
  row: { flexDirection: 'row', alignItems: 'flex-start', marginVertical: 8 },
  mark: { fontSize: 18, lineHeight: 34, color: '#0F8B83', marginRight: 10 },
  body: { flex: 1, fontSize: 17, lineHeight: 34, color: '#1B2430' },
});