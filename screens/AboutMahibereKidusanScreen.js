import React from 'react';
import { StyleSheet, Text, View, ScrollView, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { CONTENT } from './mahibereKidusanContent';
import { themedCreate } from '../ThemeContext';

const GREEN = '#004D40';
const GOLD = '#C5A059';

const MARKER_ICONS = {
  '❖': 'rhombus',
  '▪': 'square-medium',
  '✓': 'check',
  '➢': 'chevron-right',
  '○': 'circle-outline',
};

// Make e-mail addresses and eotcmk.org links tappable
const linkFor = (text) => {
  const t = (text || '').trim();
  if (/^[\w.-]+@[\w.-]+\.\w+$/.test(t)) return `mailto:${t}`;
  if (/^eotcmk\.org(\/\S*)?$/.test(t)) return `https://${t}`;
  return null;
};

const Body = ({ block, style }) => {
  const link = linkFor(block.x);
  return (
    <Text style={style}>
      {block.lead ? <Text style={styles.lead}>{block.lead} </Text> : null}
      {link ? (
        <Text style={styles.link} onPress={() => Linking.openURL(link)}>
          {block.x}
        </Text>
      ) : (
        block.x
      )}
    </Text>
  );
};

const renderBlock = (b, i) => {
  switch (b.t) {
    case 'h1':
      return (
        <View key={i} style={styles.h1Wrap}>
          <Text style={styles.h1}>{b.x}</Text>
          <View style={styles.h1Bar} />
        </View>
      );
    case 'h2':
      return (
        <View key={i} style={styles.h2Wrap}>
          <Text style={styles.h2}>{b.x}</Text>
        </View>
      );
    case 'h3':
      return (
        <Text key={i} style={styles.h3}>
          {b.x}
        </Text>
      );
    case 'b':
      return (
        <View key={i} style={styles.bulletRow}>
          <MaterialCommunityIcons
            name={MARKER_ICONS[b.m] || 'circle-small'}
            size={18}
            color={GOLD}
            style={styles.bulletIcon}
          />
          <Body block={b} style={styles.bulletText} />
        </View>
      );
    case 'n':
      return (
        <View key={i} style={styles.numCard}>
          <Body block={b} style={styles.numText} />
        </View>
      );
    case 'end':
      return (
        <Text key={i} style={styles.end}>
          {b.x}
        </Text>
      );
    default:
      return <Body key={i} block={b} style={styles.p} />;
  }
};

export default function AboutMahibereKidusanScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Cover */}
        <View style={styles.cover}>
          <Text style={styles.coverTitle}>በእንተ ማኅበረ ቅዱሳን</Text>
          <View style={styles.coverBar} />
          <Text style={styles.coverSub}>በግቢ ጉባኤያት አገልግሎት ማስተባበሪያ</Text>
          <Text style={styles.coverSub}>የተዘጋጀ ፳፻፲፱ ዓ. ም</Text>
        </View>

        {CONTENT.map(renderBlock)}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = themedCreate({
  container: { flex: 1, backgroundColor: '#FAF9F6' },
  content: { padding: 16, paddingBottom: 40 },

  cover: {
    backgroundColor: GREEN,
    borderRadius: 16,
    paddingVertical: 24,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginBottom: 18,
  },
  coverTitle: { color: '#FFF', fontSize: 24, fontWeight: 'bold', textAlign: 'center' },
  coverBar: { width: 60, height: 3, backgroundColor: GOLD, borderRadius: 2, marginVertical: 12 },
  coverSub: { color: '#FFD700', fontSize: 14, fontWeight: '600', textAlign: 'center', lineHeight: 22 },

  h1Wrap: { alignItems: 'center', marginBottom: 14 },
  h1: { fontSize: 22, fontWeight: 'bold', color: GREEN, textAlign: 'center' },
  h1Bar: { width: 50, height: 3, backgroundColor: GOLD, borderRadius: 2, marginTop: 8 },

  h2Wrap: {
    borderLeftWidth: 4,
    borderLeftColor: GOLD,
    backgroundColor: '#E0F2F1',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginTop: 22,
    marginBottom: 12,
  },
  h2: { fontSize: 17, fontWeight: 'bold', color: GREEN, lineHeight: 24 },
  h3: { fontSize: 16, fontWeight: 'bold', color: '#1B2430', marginTop: 14, marginBottom: 8, lineHeight: 23 },

  p: { fontSize: 15.5, lineHeight: 26, color: '#222', marginBottom: 12 },
  lead: { fontWeight: 'bold', color: GREEN },
  link: { color: '#0A66C2', textDecorationLine: 'underline' },

  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8, paddingRight: 4 },
  bulletIcon: { marginTop: 4, marginRight: 6 },
  bulletText: { flex: 1, fontSize: 15.5, lineHeight: 25, color: '#222' },

  numCard: {
    backgroundColor: '#FFF',
    borderLeftWidth: 4,
    borderLeftColor: GREEN,
    borderRadius: 8,
    padding: 12,
    marginTop: 10,
    marginBottom: 10,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  numText: { fontSize: 15.5, lineHeight: 26, color: '#222' },

  end: { textAlign: 'center', fontSize: 17, fontWeight: 'bold', color: GOLD, marginTop: 24 },
});