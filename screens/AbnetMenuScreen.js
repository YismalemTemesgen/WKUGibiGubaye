import React from 'react';
<<<<<<< HEAD
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themedCreate, tc } from '../ThemeContext';
=======
import { ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { getAbnetBackground, getAbnetBackgroundByKey } from '../data/abnetBackgrounds';
>>>>>>> origin/job

const MENU_CONFIG = {
  AbnetMenu: {
    title: 'የግቢ ጉባዬ አብነት',
    subtitle: 'የቃልና የዜማ ትምህርቶችን ይምረጡ',
    icon: 'school-outline',
    items: [
      {
        id: 'qal',
        title: 'የቃል ትምህርቶች',
        subtitle: 'ጸሎት ዘዘወትር፣ ይዌድስዋ መላእክት፣ መልክአ ኢየሱስ፣ መልክአ ማርያም፣ አንቀጸ ብርሃን፣ ውዳሴ ማርያም',
        icon: 'book-open-variant',
        target: 'AbnetLessons',
      },
      {
        id: 'zema',
        title: 'የዜማ ትምህርቶች',
        subtitle: 'የአቋቋም፣ የቅኔ፣ የድጓ እና ሌሎች ትምህርቶች',
        icon: 'music-note',
        target: 'AbnetZemaLessons',
      },
    ],
  },
  AbnetLessons: {
    title: 'የቃል ትምህርቶች',
<<<<<<< HEAD
    subtitle: 'የቃል ጸሎቶችና ምስጋናዎች',
    icon: 'book-open-variant',
    items: [
      { id: 'zeweter', title: 'የዘወትር ጸሎት', icon: 'hands-pray', target: 'ZeweterTselot' },
      { id: 'yewedswa', title: 'ይዌድስዋ መላእክት', icon: 'book-cross', target: 'YewedswaMelaekt' },
      { id: 'anqetse', title: 'አንቀጸ ብርሃን', icon: 'white-balance-sunny', target: 'AnqetseBirhan' },
      { id: 'melkea_mariam', title: 'መልክአ ማርያም', icon: 'book-open-page-variant', target: 'MelkeaMariam' },
      { id: 'melkea_iyesus', title: 'መልክአ ኢየሱስ', icon: 'cross', target: 'MelkeaIyesus' },
    ],
  },
  AbnetZemaLessons: {
    title: 'የዜማ ትምህርቶች',
    subtitle: 'የአብነት ዜማ ትምህርቶች',
    icon: 'music-note',
    items: [
      { id: 'akwakwam', title: 'የአቋቋም ዜማዎች', icon: 'music-clef-treble', target: 'AbnetZemaAkwakwam' },
      { id: 'qene', title: 'የቅኔ ትምህርት', icon: 'feather', target: 'AbnetZemaQene' },
      { id: 'digna', title: 'የድጓ ትምህርት', icon: 'book-music', target: 'AbnetZemaDigna' },
      { id: 'other', title: 'ሌሎች ዜማዎች', icon: 'dots-horizontal-circle-outline', target: 'OtherZema' },
    ],
  },
  ZeweterTselot: { title: 'የዘወትር ጸሎት', items: [] },
=======
    subtitle: 'የጸሎትና የምስጋና ትምህርቶች',
    items: [
      {
        id: 'zeweter',
        title: 'ጸሎት ዘዘወትር',
        subtitle: 'በግእዝ እና በአማርኛ',
        icon: 'hands-pray',
        target: 'TselotZezewetr',
      },
      {
        id: 'wudasie',
        title: 'ውዳሴ ማርያም',
        subtitle: 'በግእዝ እና በአማርኛ',
        icon: 'crown-outline',
        target: 'WudasieMariam',
      },
      {
        id: 'anqetse',
        title: 'አንቀጸ ብርሃን',
        subtitle: 'በግእዝ እና በአማርኛ',
        icon: 'white-balance-sunny',
        target: 'AnqetseBirhan',
      },
      {
        id: 'yewedswa',
        title: 'ይዌድስዋ መላእክት',
        subtitle: 'በግእዝ እና በአማርኛ',
        icon: 'book-cross',
        target: 'YewedswaMelaekt',
      },
      {
        id: 'melkea_mariam',
        title: 'መልክአ ማርያም',
        subtitle: 'በግእዝ እና በአማርኛ',
        icon: 'book-open-page-variant',
        target: 'MelkeaMariam',
      },
      {
        id: 'melkea_iyesus',
        title: 'መልክአ ኢየሱስ',
        subtitle: 'በግእዝ እና በአማርኛ',
        icon: 'book-open-variant',
        target: 'MelkeaIyesus',
      },
    ],
  },
>>>>>>> origin/job
  YewedswaMelaekt: { title: 'ይዌድስዋ መላእክት', items: [] },
  AbnetZemaAkwakwam: { title: 'የአቋቋም ዜማዎች', items: [] },
  AbnetZemaQene: { title: 'የቅኔ ትምህርት', items: [] },
  AbnetZemaDigna: { title: 'የድጓ ትምህርት', items: [] },
  AbnetZemaOther: { title: 'ሌሎች ትምህርቶች', items: [] },
  AbnetZemaBooks: { title: 'የዜማ መጻሕፍት', items: [] },
  AbnetZemaMewasat: { title: 'መዋሥዕት', items: [] },
  AbnetZemaSaatat: { title: 'ሰዓታት', items: [] },
  AbnetZemaDawit: { title: 'ዳዊት', items: [] },
  AbnetQedase: { title: 'ቅዳሴ', items: [] },
  AbnetInfo: { title: 'መረጃ', items: [] },
};

export function abnetMenuTitle(routeName) {
  return MENU_CONFIG[routeName]?.title || 'የግቢ ጉባዬ አብነት';
}

export default function AbnetMenuScreen({ navigation, route }) {
  const routeName = route?.name || 'AbnetMenu';
  const config = MENU_CONFIG[routeName] || MENU_CONFIG.AbnetMenu;
  const userId = route?.params?.userId;
  const bgMap = {
    AbnetMenu: 0,
    AbnetLessons: 1,
    AbnetZemaLessons: 2,
    TselotZezewetr: 7,
    ZeweterTselot: 7,
    YewedswaMelaekt: 8,
  };
  const bgSource =
    bgMap[routeName] !== undefined
      ? getAbnetBackground(bgMap[routeName])
      : getAbnetBackgroundByKey(routeName);

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <ImageBackground source={bgSource} style={styles.bgImage} resizeMode="cover">
        <View style={styles.bgOverlay}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {config.items.length > 0 ? (
          <>
            <View style={styles.banner}>
              <View style={styles.bannerIcon}>
                <MaterialCommunityIcons name={config.icon} size={32} color="#FFD76A" />
              </View>
              <Text style={styles.bannerTitle}>{config.title}</Text>
              <View style={styles.bannerLine} />
              <Text style={styles.bannerSub}>{config.subtitle}</Text>
            </View>

            {config.items.map((item) => (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.75}
                style={styles.card}
                onPress={() => navigation.navigate(item.target, { userId })}
                accessibilityRole="button"
              >
                <View style={styles.iconBox}>
                  <MaterialCommunityIcons name={item.icon} size={28} color={tc('#004D40')} />
                </View>
                <View style={styles.textWrap}>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  {!!item.subtitle && <Text style={styles.cardSubtitle}>{item.subtitle}</Text>}
                </View>
                <View style={styles.arrowCircle}>
                  <MaterialCommunityIcons name="chevron-right" size={20} color={tc('#004D40')} />
                </View>
              </TouchableOpacity>
            ))}
          </>
        ) : (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIcon}>
              <MaterialCommunityIcons name="book-clock-outline" size={44} color={tc('#004D40')} />
            </View>
            <Text style={styles.emptyTitle}>{config.title}</Text>
            <Text style={styles.emptyDesc}>የዚህ ክፍል ትምህርትና ጽሑፍ በቅርብ ቀን ይጨመራል።</Text>
          </View>
        )}
      </ScrollView>
        </View>
      </ImageBackground>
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
<<<<<<< HEAD
  bannerIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1.5,
    borderColor: '#FFD76A',
    alignItems: 'center',
    justifyContent: 'center',
=======
  bgImage: {
    flex: 1,
  },
  bgOverlay: {
    flex: 1,
    backgroundColor: 'rgba(250, 248, 245, 0.78)',
  },
  content: {
    padding: 16,
    paddingBottom: 36,
  },
  subtitle: {
    fontSize: 14,
    color: '#4F6661',
    marginBottom: 14,
    marginHorizontal: 2,
>>>>>>> origin/job
  },
  bannerTitle: { color: '#FFFFFF', fontSize: 19, fontWeight: 'bold', marginTop: 10, textAlign: 'center' },
  bannerLine: { width: 50, height: 2, backgroundColor: '#D4A82C', marginVertical: 8 },
  bannerSub: { color: '#CDE5E0', fontSize: 13, textAlign: 'center' },

  card: {
<<<<<<< HEAD
=======
    backgroundColor: 'rgba(255, 255, 255, 0.93)',
    borderRadius: 14,
    padding: 15,
    marginBottom: 12,
>>>>>>> origin/job
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderLeftWidth: 5,
    borderLeftColor: '#D4A82C',
    padding: 16,
    minHeight: 88,
    marginBottom: 14,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  iconBox: {
    width: 54,
    height: 54,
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

  emptyCard: {
<<<<<<< HEAD
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: '#D4A82C',
=======
    backgroundColor: 'rgba(255, 255, 255, 0.93)',
    borderRadius: 16,
>>>>>>> origin/job
    padding: 28,
    marginTop: 24,
    alignItems: 'center',
  },
  emptyIcon: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#E4F2F1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: { fontSize: 19, fontWeight: 'bold', color: '#004D40', marginTop: 14, marginBottom: 8, textAlign: 'center' },
  emptyDesc: { fontSize: 14, color: '#4F6661', textAlign: 'center', lineHeight: 22 },
});