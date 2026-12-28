import React from 'react';
import { ImageBackground, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { getAbnetBackground, getAbnetBackgroundByKey } from '../data/abnetBackgrounds';
import { themedCreate, tc, useTheme } from '../ThemeContext';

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
    subtitle: 'የጸሎትና የምስጋና ትምህርቶች',
    icon: 'book-open-variant',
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
  const { isDarkMode } = useTheme();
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
        <View style={[styles.bgOverlay, isDarkMode && styles.bgOverlayDark]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {config.items.length > 0 && (
          <View style={styles.banner}>
            <View style={styles.bannerIcon}>
              <MaterialCommunityIcons name={config.icon} size={32} color="#FFD76A" />
            </View>
            <Text style={styles.bannerTitle}>{config.title}</Text>
            <View style={styles.bannerLine} />
            <Text style={styles.bannerSub}>{config.subtitle}</Text>
          </View>
        )}

        {config.items.length > 0 ? (
          config.items.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.8}
              style={[styles.card, isDarkMode && styles.cardDark]}
              onPress={() => navigation.navigate(item.target, { userId })}
              accessibilityRole="button"
            >
              <View style={styles.iconCircle}>
                <MaterialCommunityIcons name={item.icon || 'book-open-variant'} size={24} color={tc('#004D40')} />
              </View>
              <View style={styles.textWrap}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                {!!item.subtitle && <Text style={styles.cardSubtitle}>{item.subtitle}</Text>}
              </View>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{index + 1}</Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={24} color={tc('#52736C')} />
            </TouchableOpacity>
          ))
        ) : (
          <View style={[styles.emptyCard, isDarkMode && styles.cardDark]}>
            <MaterialCommunityIcons name="book-clock-outline" size={44} color={tc('#004D40')} />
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
  container: {
    flex: 1,
    backgroundColor: '#FAF8F5',
  },
  bgImage: {
    flex: 1,
  },
  bgOverlay: {
    flex: 1,
    backgroundColor: 'rgba(250, 248, 245, 0.78)',
  },
  bgOverlayDark: {
    backgroundColor: 'rgba(18, 18, 18, 0.82)',
  },
  cardDark: {
    backgroundColor: 'rgba(30, 30, 30, 0.94)',
  },
  content: {
    padding: 16,
    paddingBottom: 36,
  },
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
  bannerTitle: { color: '#FFFFFF', fontSize: 19, fontWeight: 'bold', marginTop: 10, textAlign: 'center' },
  bannerLine: { width: 50, height: 2, backgroundColor: '#D4A82C', marginVertical: 8 },
  bannerSub: { color: '#CDE5E0', fontSize: 13, textAlign: 'center' },

  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.93)',
    borderRadius: 14,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E9E6',
    borderLeftWidth: 4,
    borderLeftColor: '#004D40',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E0F2F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },
  textWrap: {
    flex: 1,
    marginRight: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A2421',
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#5F716C',
    marginTop: 3,
    lineHeight: 18,
  },
  badge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#E8F3F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#004D40',
  },
  emptyCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.93)',
    borderRadius: 16,
    padding: 28,
    marginTop: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E9E6',
    elevation: 1,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#004D40',
    marginTop: 12,
    marginBottom: 6,
    textAlign: 'center',
  },
  emptyDesc: {
    fontSize: 14,
    color: '#5F716C',
    textAlign: 'center',
    lineHeight: 22,
  },
});