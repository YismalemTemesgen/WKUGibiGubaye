import React, { useState } from 'react';
import { Text, View, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themedCreate, tc } from '../ThemeContext';
import Banner from './Banner';

/* "1. ..." lines become numbered rows; other lines stay paragraphs */
function Content({ text }) {
  return text.split(/\n+/).filter((l) => l.trim()).map((line, i) => {
    // 1.  2.  or  ፩  ፪
    const match = line.match(/^\s*(?:(\d+)\.\s*|([\u1369-\u137C]+)\s+)(.*)$/);
    if (!match) return <Text key={i} style={styles.paragraph}>{line.trim()}</Text>;
    return (
      <View key={i} style={styles.item}>
        <View style={styles.number}>
          <Text style={styles.numberText}>{match[1] || match[2]}</Text>
        </View>
        <Text style={[styles.paragraph, styles.flex]}>{match[3]}</Text>
      </View>
    );
  });
}

function Card({ section, open, onPress, sub, children }) {
  return (
    <View style={sub ? styles.subCard : styles.card}>
      <TouchableOpacity style={styles.row} activeOpacity={0.7} onPress={onPress}
        accessibilityRole="button" accessibilityState={{ expanded: open }}>
        <View style={[styles.badge, open && styles.badgeOpen]}>
          <Text style={[styles.badgeText, sub && styles.badgeSmall, open && styles.badgeTextOpen]}>{section.badge}</Text>
        </View>
        <Text style={[styles.heading, sub && styles.subHeading]}>{section.title.trim()}</Text>
        <MaterialCommunityIcons name={open ? 'chevron-up' : 'chevron-down'} size={sub ? 20 : 24} color={tc('#004D40')} />
      </TouchableOpacity>
      {open && (
        <View style={styles.body}>
          {!!section.image && <Image source={section.image} style={styles.image} resizeMode="contain" />}
          <Content text={section.content} />
          {children}
        </View>
      )}
    </View>
  );
}

export default function DutiesScreen({ title, icon = 'account-group-outline', sections, openFirst, footer }) {
  const [openId, setOpenId] = useState(openFirst ? 0 : null);
  const [openSub, setOpenSub] = useState(null);

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Banner icon={icon} title={title} subtitle="ተግባርና ኃላፊነት" />
        {sections.map((section, i) => (
          <Card key={i} section={section} open={openId === i}
            onPress={() => { setOpenId(openId === i ? null : i); setOpenSub(null); }}>
            {section.subSections?.map((s, j) => (
              <Card key={j} sub section={s} open={openSub === j} onPress={() => setOpenSub(openSub === j ? null : j)} />
            ))}
          </Card>
        ))}
        {!!footer && (
          <View style={styles.card}>
            <Text style={styles.heading}>{footer}</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = themedCreate({
  container: { flex: 1, backgroundColor: '#FAF9F6' },
  scroll: { padding: 16, paddingBottom: 30 },
  flex: { flex: 1 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 18, borderLeftWidth: 5, borderLeftColor: '#D4A82C', padding: 14, marginBottom: 12, elevation: 3 },
  subCard: { backgroundColor: '#F7FAF9', borderRadius: 14, borderWidth: 1, borderColor: '#D4E4E0', padding: 10, marginTop: 10 },
  row: { flexDirection: 'row', alignItems: 'center', minHeight: 46 },
  badge: { minWidth: 40, height: 40, paddingHorizontal: 6, borderRadius: 13, backgroundColor: '#E4F2F1', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  badgeOpen: { backgroundColor: '#004D40' },
  badgeText: { fontSize: 17, fontWeight: 'bold', color: '#004D40' },
  badgeSmall: { fontSize: 12 },
  badgeTextOpen: { color: '#FFD76A' },
  heading: { flex: 1, fontSize: 15.5, fontWeight: '800', lineHeight: 24, color: '#111111', marginRight: 6 },
  subHeading: { fontSize: 14, lineHeight: 22 },
  body: { marginTop: 12, borderTopWidth: 1, borderTopColor: '#ECECEC', paddingTop: 12 },
  image: { width: '100%', height: undefined, aspectRatio: 428 / 390, marginBottom: 12 },
  item: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 12 },
  number: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#E4F2F1', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  numberText: { fontSize: 12, fontWeight: 'bold', color: '#004D40' },
  paragraph: { fontSize: 15, lineHeight: 26, color: '#333333', marginBottom: 4 },
});