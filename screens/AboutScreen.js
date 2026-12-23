import React from 'react';
import { Text, View, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themedCreate, tc } from '../ThemeContext';

function OptionCard({ icon, title, subtitle, onPress }) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.75} onPress={onPress} accessibilityRole="button">
      <View style={styles.iconBox}>
        <MaterialCommunityIcons name={icon} size={30} color={tc('#004D40')} />
      </View>
      <View style={styles.textWrap}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardSubtitle}>{subtitle}</Text>
      </View>
      <View style={styles.arrowCircle}>
        <MaterialCommunityIcons name="chevron-right" size={20} color={tc('#004D40')} />
      </View>
    </TouchableOpacity>
  );
}

export default function AboutScreen({ navigation }) {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.banner}>
        <View style={styles.bannerIcon}>
          <MaterialCommunityIcons name="information-outline" size={32} color="#FFD76A" />
        </View>
        <Text style={styles.bannerTitle}>ስለ ወልቂጤ ዩኒቨርሲቲ እና ስለ ግቢ ጉባኤያችን</Text>
        <View style={styles.bannerLine} />
        <Text style={styles.bannerSub}>እባክዎ ማወቅ የሚፈልጉትን ይምረጡ።</Text>
      </View>

      <OptionCard
        icon="office-building"
        title="ስለ ወልቂጤ ዩኒቨርሲቲ"
        subtitle="About Wolkite University"
        onPress={() => navigation.navigate('WolkiteInfo')}
      />
      <OptionCard
        icon="church"
        title="ስለ ግቢ ጉባኤያችን በአጭሩ"
        subtitle="About Our Gibi Gubaye"
        onPress={() =>
          Alert.alert('ግቢ ጉባኤያችን', 'ስለ ወልቂጤ ዩኒቨርሲቲ ግቢ ጉባኤ የሚገልጽ ዝርዝር መረጃ በቅርብ ቀን ይዘጋጃል!')
        }
      />
    </ScrollView>
  );
}

const styles = themedCreate({
  container: { flex: 1, backgroundColor: '#FAF9F6' },
  content: { padding: 16, paddingBottom: 30 },

  banner: {
    backgroundColor: '#004D40',
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: '#D4A82C',
    alignItems: 'center',
    paddingVertical: 22,
    paddingHorizontal: 18,
    marginBottom: 18,
  },
  bannerIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1.5,
    borderColor: '#FFD76A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    lineHeight: 28,
    marginTop: 12,
    textAlign: 'center',
  },
  bannerLine: { width: 50, height: 2, backgroundColor: '#D4A82C', marginVertical: 8 },
  bannerSub: { color: '#CDE5E0', fontSize: 13, textAlign: 'center' },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderLeftWidth: 5,
    borderLeftColor: '#D4A82C',
    padding: 16,
    minHeight: 92,
    marginBottom: 14,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#E4F2F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  textWrap: { flex: 1, marginRight: 8 },
  cardTitle: { fontSize: 16, fontWeight: '800', color: '#111111', lineHeight: 24 },
  cardSubtitle: { fontSize: 12, color: '#4F6661', marginTop: 4 },
  arrowCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#E4F2F1',
    alignItems: 'center',
    justifyContent: 'center',
  },
});