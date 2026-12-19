import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const MENU_CONFIG = {
  AbnetMenu: {
    title: 'የግቢ ጉባዬ አብነት',
    subtitle: 'የቃልና የዜማ ትምህርቶችን ይምረጡ',
    items: [
      {
        id: 'qal',
        title: 'የቃል ትምህርቶች',
        subtitle: 'የዘወትር ጸሎት፣ ይዌድስዋ መላእክት፣ አንቀጸ ብርሃን፣ መልክአ ማርያም፣ መልክአ ኢየሱስ',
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
    subtitle: 'የቃል ጸሎቶችና ምስጋናዎች',
    items: [
      {
        id: 'zeweter',
        title: 'የዘወትር ጸሎት',
        icon: 'hands-pray',
        target: 'ZeweterTselot',
      },
      {
        id: 'yewedswa',
        title: 'ይዌድስዋ መላእክት',
        icon: 'book-cross',
        target: 'YewedswaMelaekt',
      },
      {
        id: 'anqetse',
        title: 'አንቀጸ ብርሃን',
        icon: 'white-balance-sunny',
        target: 'AnqetseBirhan',
      },
      {
        id: 'melkea_mariam',
        title: 'መልክአ ማርያም',
        icon: 'book-open-page-variant',
        target: 'MelkeaMariam',
      },
      {
        id: 'melkea_iyesus',
        title: 'መልክአ ኢየሱስ',
        icon: 'book-open-variant',
        target: 'MelkeaIyesus',
      },
    ],
  },
  AbnetZemaLessons: {
    title: 'የዜማ ትምህርቶች',
    subtitle: 'የአብነት ዜማ ትምህርቶች',
    items: [
      {
        id: 'akwakwam',
        title: 'የአቋቋም ዜማዎች',
        icon: 'music-clef-treble',
        target: 'AbnetZemaAkwakwam',
      },
      {
        id: 'qene',
        title: 'የቅኔ ትምህርት',
        icon: 'feather',
        target: 'AbnetZemaQene',
      },
      {
        id: 'digna',
        title: 'የድጓ ትምህርት',
        icon: 'book-music',
        target: 'AbnetZemaDigna',
      },
      {
        id: 'other',
        title: 'ሌሎች ዜማዎች',
        icon: 'dots-horizontal-circle-outline',
        target: 'OtherZema',
      },
    ],
  },
  ZeweterTselot: { title: 'የዘወትር ጸሎት', items: [] },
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

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {!!config.subtitle && <Text style={styles.subtitle}>{config.subtitle}</Text>}

        {config.items.length > 0 ? (
          config.items.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.8}
              style={styles.card}
              onPress={() => navigation.navigate(item.target, { userId })}
              accessibilityRole="button"
            >
              <View style={styles.iconCircle}>
                <MaterialCommunityIcons name={item.icon || 'book-open-variant'} size={24} color="#004D40" />
              </View>
              <View style={styles.textWrap}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                {!!item.subtitle && <Text style={styles.cardSubtitle}>{item.subtitle}</Text>}
              </View>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{index + 1}</Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={24} color="#52736C" />
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyCard}>
            <MaterialCommunityIcons name="book-clock-outline" size={44} color="#004D40" />
            <Text style={styles.emptyTitle}>{config.title}</Text>
            <Text style={styles.emptyDesc}>የዚህ ክፍል ትምህርትና ጽሑፍ በቅርብ ቀን ይጨመራል።</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF8F5',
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
  },
  card: {
    backgroundColor: '#FFFFFF',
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
    backgroundColor: '#FFFFFF',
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
