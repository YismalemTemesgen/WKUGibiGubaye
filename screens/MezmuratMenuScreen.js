import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themedCreate, tc } from '../ThemeContext';

const MEZMURAT_MENUS = [
  {
    id: 'general',
    title: 'ጠቅላላ መዝሙራት',
    subtitle: 'የተለያዩ መንፈሳዊ መዝሙራት',
    icon: 'music-note-eighth',
    target: 'GeneralMezmurat',
  },
  {
    id: 'gibi',
    title: 'የግቢ ጉባኤ መዝሙራት',
    subtitle: 'የግቢ ጉባኤ መዝሙራት (ጥራዝ 1–4)',
    icon: 'music-box-multiple',
    target: 'GibiMezmurat',
  },
];

export default function MezmuratMenuScreen({ navigation, route }) {
  const userId = route?.params?.userId;

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.banner}>
          <View style={styles.bannerIcon}>
            <MaterialCommunityIcons name="music" size={32} color="#FFD76A" />
          </View>
          <Text style={styles.bannerTitle}>መዝሙራት</Text>
          <View style={styles.bannerLine} />
          <Text style={styles.bannerSub}>የመዝሙራት ክፍልን ይምረጡ</Text>
        </View>

        {MEZMURAT_MENUS.map((item) => (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.75}
            style={styles.card}
            onPress={() => navigation.navigate(item.target, { userId })}
            accessibilityRole="button"
          >
            <View style={styles.iconBox}>
              <MaterialCommunityIcons name={item.icon} size={30} color={tc('#004D40')} />
            </View>
            <View style={styles.textWrap}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
            </View>
            <View style={styles.arrowCircle}>
              <MaterialCommunityIcons name="chevron-right" size={20} color={tc('#004D40')} />
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = themedCreate({
  container: { flex: 1, backgroundColor: '#FAF9F6' },
  content: { padding: 16, paddingBottom: 36 },

  banner: {
    backgroundColor: '#004D40',
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: '#D4A82C',
    alignItems: 'center',
    paddingVertical: 22,
    paddingHorizontal: 16,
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
  bannerTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: 'bold', marginTop: 10 },
  bannerLine: { width: 50, height: 2, backgroundColor: '#D4A82C', marginVertical: 8 },
  bannerSub: { color: '#CDE5E0', fontSize: 13 },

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
  cardTitle: { fontSize: 17, fontWeight: '800', color: '#111111', lineHeight: 25 },
  cardSubtitle: { fontSize: 13, color: '#4F6661', marginTop: 4, lineHeight: 20 },
  arrowCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#E4F2F1',
    alignItems: 'center',
    justifyContent: 'center',
  },
});