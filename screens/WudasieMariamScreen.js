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
import { wudasieMariamDaysData } from '../data/wudasieMariamText';
import { getAbnetBackground } from '../data/abnetBackgrounds';

export default function WudasieMariamScreen() {
  const [lang, setLang] = useState('geez');
  const [selectedDayId, setSelectedDayId] = useState('senuy');
  const [fontSize, setFontSize] = useState(18);

  const selectedDay =
    wudasieMariamDaysData.find((d) => d.id === selectedDayId) || wudasieMariamDaysData[0];
  const items = lang === 'geez' ? selectedDay.geez : selectedDay.amh;
  const bgIndex = lang === 'geez' ? 8 : 7;

  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground
        source={getAbnetBackground(bgIndex)}
        style={styles.bgImage}
        resizeMode="cover"
      >
        <View style={styles.bgOverlay}>
          {/* ቋንቋ መቀየሪያ እና የፊደል መጠን */}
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

          {/* የ7ቱ ቀናት መምረጫ */}
          <View style={styles.daysBarWrap}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.daysRow}
            >
              {wudasieMariamDaysData.map((day) => {
                const active = day.id === selectedDayId;
                return (
                  <TouchableOpacity
                    key={day.id}
                    style={[styles.dayChip, active && styles.dayChipActive]}
                    onPress={() => setSelectedDayId(day.id)}
                  >
                    <Text style={[styles.dayChipText, active && styles.dayChipTextActive]}>
                      {day.title}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            <Text style={styles.headerTitle}>
              {selectedDay.title} ({lang === 'geez' ? 'በግእዝ' : 'በአማርኛ'})
            </Text>
            <Text style={styles.subHeaderTitle}>{selectedDay.subtitle}</Text>

            {items.length > 0 ? (
              items.map((item) => (
                <View key={`${selectedDay.id}-${lang}-${item.id}`} style={styles.card}>
                  <Text style={styles.sectionTitle}>{item.title}</Text>
                  <Text style={[styles.prayerText, { fontSize, lineHeight: fontSize * 1.7 }]}>
                    {item.text}
                  </Text>
                </View>
              ))
            ) : (
              <View style={styles.emptyCard}>
                <Text style={styles.emptyTitle}>በቅርብ ቀን ይጨመራል</Text>
                <Text style={styles.emptySubtitle}>
                  የ{selectedDay.title} {lang === 'geez' ? 'የግእዝ' : 'የአማርኛ'} ጽሑፍ ገና አልተጨመረም።
                </Text>
              </View>
            )}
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
    paddingBottom: 8,
  },
  tabRow: {
    flexDirection: 'row',
    backgroundColor: '#E0F2F1',
    borderRadius: 10,
    padding: 3,
  },
  tabBtn: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 8,
  },
  tabBtnActive: {
    backgroundColor: '#004D40',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#004D40',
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
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#E0F2F1',
  },
  fontBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#004D40',
  },
  daysBarWrap: {
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E9E6',
  },
  daysRow: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    gap: 8,
  },
  dayChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.90)',
    borderWidth: 1,
    borderColor: '#CBE0DC',
  },
  dayChipActive: {
    backgroundColor: '#004D40',
    borderColor: '#004D40',
  },
  dayChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#004D40',
  },
  dayChipTextActive: {
    color: '#FFFFFF',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#004D40',
    marginTop: 4,
  },
  subHeaderTitle: {
    fontSize: 13,
    color: '#4F6662',
    marginBottom: 14,
    marginTop: 2,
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
  emptyCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.93)',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#80CBC4',
    marginTop: 8,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#004D40',
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#4F6662',
    textAlign: 'center',
  },
});
