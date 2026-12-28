import React, { useState } from 'react';
import {
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { anqetseBirhanData } from '../data/anqetseBirhanText';
import { anqetseBirhanAmharicData } from '../data/anqetseBirhanAmharicText';
import { getAbnetBackground } from '../data/abnetBackgrounds';

export default function AnqetseBirhanScreen() {
  const [lang, setLang] = useState('geez');
  const [fontSize, setFontSize] = useState(18);

  const items = lang === 'geez' ? anqetseBirhanData : anqetseBirhanAmharicData;
  const bgIndex = lang === 'geez' ? 2 : 3;

  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground
        source={getAbnetBackground(bgIndex)}
        style={styles.bgImage}
        resizeMode="cover"
      >
        <View style={styles.bgOverlay}>
          <View style={styles.topBar}>
            <View style={styles.tabRow}>
              <TouchableOpacity
                style={[styles.tabBtn, lang === 'geez' && styles.tabBtnActive]}
                onPress={() => setLang('geez')}
              >
                <Text style={[styles.tabText, lang === 'geez' && styles.tabTextActive]}>
                  በግእዝ
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.tabBtn, lang === 'amh' && styles.tabBtnActive]}
                onPress={() => setLang('amh')}
              >
                <Text style={[styles.tabText, lang === 'amh' && styles.tabTextActive]}>
                  በአማርኛ
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.fontControls}>
              <TouchableOpacity
                style={styles.fontBtn}
                onPress={() => setFontSize((s) => Math.max(14, s - 2))}
              >
                <Text style={styles.fontBtnText}>A-</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.fontBtn}
                onPress={() => setFontSize((s) => Math.min(26, s + 2))}
              >
                <Text style={styles.fontBtnText}>A+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            <Text style={styles.headerTitle}>
              {lang === 'geez' ? 'አንቀጸ ብርሃን (በግእዝ)' : 'አንቀጸ ብርሃን (በአማርኛ)'}
            </Text>

            {items.map((item) => (
              <View key={`${lang}-${item.id}`} style={styles.card}>
                <Text style={styles.sectionTitle}>{item.title}</Text>
                <Text style={[styles.prayerText, { fontSize, lineHeight: fontSize * 1.7 }]}>
                  {item.text}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF8F5',
  },
  bgImage: {
    flex: 1,
  },
  bgOverlay: {
    flex: 1,
    backgroundColor: 'rgba(250, 248, 245, 0.80)',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 6,
  },
  tabRow: {
    flexDirection: 'row',
    gap: 8,
  },
  tabBtn: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#E8F0EE',
  },
  tabBtnActive: {
    backgroundColor: '#004D40',
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2F4D47',
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  fontControls: {
    flexDirection: 'row',
    gap: 6,
  },
  fontBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: '#E0F2F1',
  },
  fontBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#004D40',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  headerTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#004D40',
    marginBottom: 14,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.93)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
    borderLeftWidth: 4,
    borderLeftColor: '#004D40',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#004D40',
    marginBottom: 8,
  },
  prayerText: {
    color: '#1F1F1F',
    textAlign: 'left',
  },
});
