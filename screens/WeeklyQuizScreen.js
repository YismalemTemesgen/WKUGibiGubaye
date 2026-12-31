import React from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';
import { WEEKLY_QUIZ_SEED } from '../data/weeklyQuizSeed';

export default function WeeklyQuizScreen({ navigation }) {
  const { isDarkMode } = useTheme();
  const card = isDarkMode ? '#1E1E1E' : '#FFF';
  const text = isDarkMode ? '#FFF' : '#111';
  const circle = isDarkMode ? '#2A3A38' : '#E0F2F1';
  const teal = isDarkMode ? '#80CBC4' : '#004D40';
  const parts = [...WEEKLY_QUIZ_SEED].sort((a, b) => b.partNumber - a.partNumber);

  return (
    <ScrollView contentContainerStyle={styles.grid}>
      <View style={[styles.intro, { backgroundColor: card }]}>
        <Text style={[styles.introTitle, { color: teal }]}>
          🎉 የወልቂጤ ዩኒቨርሲቲ ግቢ ጉባኤ ሚድያ ክፍል የሚያዘጋጀው የሳምንቱ መንፈሳዊ ጥያቄ ተጀምሯል 🎉
        </Text>
        <Text style={[styles.introText, { color: text }]}>
          ✨ ይህ በየሳምንቱ በሚድያ ክፍል እየተዘጋጀ በዕለተ ቀዳሚት ሰንበት ከምሽቱ 2:00 የሚቀርብላችሁ የሳምንቱ መንፈሳዊ ጥያቄ የተሰኘ መርሐ ግብራችን አሁን ተጀምሯል።
        </Text>
        <Text style={[styles.verse, { color: text, borderLeftColor: teal, backgroundColor: circle }]}>
          "የአስተዋይ ልብ እውቀትን ያገኛል፥ የጠቢባንም ጆሮ እውቀትን ትፈልጋለች።"{'\n'}መጽሐፈ ምሳሌ 18:15
        </Text>
        <Text style={[styles.introText, styles.sign, { color: text }]}>✝️ የወልቂጤ ዩኒቨርሲቲ ግቢ ጉባኤ ✝️</Text>
      </View>
      {parts.map((part) => (
        <TouchableOpacity
          key={part.partNumber}
          style={[styles.card, { backgroundColor: card }]}
          activeOpacity={0.7}
          onPress={() => navigation.navigate('QuizPlay', { partNumber: part.partNumber })}
        >
          <View style={[styles.circle, { backgroundColor: circle }]}>
            <MaterialCommunityIcons name="head-question-outline" size={28} color={teal} />
          </View>
          <Text style={[styles.title, { color: text }]}>ክፍል {part.partNumber}</Text>
          <Text style={{ color: teal }}>{part.questions.length} ጥያቄዎች</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', padding: 14, paddingBottom: 40 },
  card: { width: '48.5%', minHeight: 132, borderRadius: 20, padding: 14, marginBottom: 14, alignItems: 'center', justifyContent: 'center', elevation: 3 },
  intro: { width: '100%', borderRadius: 20, padding: 18, marginBottom: 14, elevation: 3 },
  introTitle: { fontSize: 17, fontWeight: '800', lineHeight: 26, textAlign: 'center', marginBottom: 12 },
  introText: { fontSize: 15, lineHeight: 24 },
  verse: { fontSize: 15, lineHeight: 24, borderLeftWidth: 4, borderRadius: 8, padding: 12, marginVertical: 14 },
  sign: { textAlign: 'center', fontWeight: '700' },
  circle: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  title: { fontSize: 16, fontWeight: '700', marginBottom: 2 },
});