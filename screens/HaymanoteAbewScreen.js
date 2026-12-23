import React from 'react';
import { Text, View, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { themedCreate, tc } from '../ThemeContext';

const COLORS = {
  bg: '#F7F9FA',
  card: '#FFFFFF',
  teal: '#0F7B72',
  tealSoft: '#E4F2F1',
  gold: '#D4A82C',
  text: '#1B2430',
  // header banner (deep navy + gold instead of green)
  navy: '#1F2F5C',
  navySoft: '#C9D3F0',
  goldBright: '#FFD76A',
};

// Each father: the title shown on the card + the screen registered in App.js.
// Navigation is by screen name (not by matching text), so duplicate names
// (ዮሐንስ, ቴዎዶስዮስ, ዲዮናስዮስ ...) always open the correct screen.
const FATHERS = [
  { title: 'እልመስጦአግያ', screen: 'AlmesmayaScreen' },
  { title: 'አመ ሐዋርያት', screen: 'AmeHawaryatScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ሄሬኔዎስ', screen: 'HereneosScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ አጢፎስ', screen: 'AtifosScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ አርክዎስ', screen: 'ArkyaosScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ዲዮናስዮስ', screen: 'DiyonasayosScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ አግናጥዮስ', screen: 'IgnatyosScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ጎርጎርዮስ', screen: 'GergoriosScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ እለእስክንድሮስ', screen: 'EskendrosScreen' },
  { title: 'ሃይማኖተ አበው ዘሠለስቱ ምዕት', screen: 'SelesTuMietScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ አትናቴዎስ', screen: 'AtnatewosScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ባስልዮስ', screen: 'BasleyosScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ጎርጎርዮስ', screen: 'Gergorios2Screen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ፊልክስ', screen: 'FeliksScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ አቡሊዲስ', screen: 'AbulidisScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ አዮክንድዮስ', screen: 'EyakndrosScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ሰለባስትርዮስ', screen: 'SelbestrosScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ናጣሊስ', screen: 'VetalisScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ኤፍሬም', screen: 'EfremScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ኤራቅሊስ', screen: 'EraqlisScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ሳዊርያኖስ', screen: 'SablinosScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ አፍሮስዮስ', screen: 'AfronyosScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ዮሐንስ', screen: 'YohannesScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ቴዎዶጦስ', screen: 'TewodosyosScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ኤጲፋንዮስ', screen: 'EpifanyosScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ዘጎርጎርዮስ', screen: 'ZegergoriosScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ዮሐንስ አፈወርቅ', screen: 'YohannesAfeworkScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ቴዎፍሎስ', screen: 'TewoflosScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ቄርሎስ', screen: 'QerlosScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ቴዎዶስዮስ', screen: 'Tewodosyos2Screen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ሳዊሮስ', screen: 'SayresScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ያዕቆብ', screen: 'YaqobScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ብንያሚ', screen: 'BinyamiScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ዮሐንስ', screen: 'Yohannes2Screen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ኪራኮስ', screen: 'KiriosScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ቴውዶስዮስ', screen: 'Tewodosyos3Screen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ዲዮናስዮስ', screen: 'DiosqorosScreen' },
  { title: 'ሃይማኖተ አበው ዘአባ ገብርኤል', screen: 'AbaGebrielScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ቆዝሞስ', screen: 'QozmosScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ባስልዮስ', screen: 'Baslios2Screen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ቆዝሞስ', screen: 'Qozmos2Screen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ መቃርስ', screen: 'MaqaresScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ዲዮናስዮስ', screen: 'Diosqoros2Screen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ሚናስ', screen: 'MinasScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ዲዮናስዮስ', screen: 'Diosqoros3Screen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ዮሐንስ', screen: 'Yohannes3Screen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ፊላታዎስ', screen: 'FiltawosScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ አትናቴዎስ', screen: 'Atnatewos2Screen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ዮሐንስ', screen: 'Yohannes4Screen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ዘካርያስ', screen: 'ZekariasScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ሱነትዩ', screen: 'SenutiyuScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ዲዮናስዮስ', screen: 'DionasyosScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ አክርስቶዶሎስ', screen: 'AkristodolosScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ዘዮሐንስ', screen: 'ZeyohannesScreen' },
  { title: 'ሃይማኖተ አበው ዘቅዱስ ሐቢብ', screen: 'HabibScreen' },
  { title: 'ሃይማኖተ አበው ዘዘካርያስ ይህያ', screen: 'ZekariasYihyaScreen' },
  { title: 'ቃለ ግዘት', screen: 'QalGizetScreen' },
  { title: 'ስምዓት', screen: 'SemaatScreen' },
];

/* Banner at the top of the list (scrolls with the cards) */
function HeaderBanner() {
  return (
    <View style={styles.headerBanner}>
      <View style={styles.bannerIconCircle}>
        <MaterialCommunityIcons name="book-cross" size={34} color={tc(COLORS.goldBright)} />
      </View>
      <Text style={styles.headerTitle}>ሃይማኖተ አበው በቪዲዮና በጽሑፍ</Text>
      <View style={styles.bannerDivider} />
      <Text style={styles.headerSub}>የቅዱሳን አበው ትምህርትና ሃይማኖታዊ ምስክርነት</Text>
    </View>
  );
}

/* Same card as the teaching lists: accent bar | icon box | title | chevron */
function FatherCard({ title, onPress }) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.8} onPress={onPress}>
      <View style={styles.accentBar} />
      <View style={styles.iconBox}>
        <Ionicons name="book-outline" size={26} color={COLORS.teal} />
        <Text style={styles.iconCross}>✥</Text>
      </View>
      <Text style={styles.cardText}>{title}</Text>
      <Ionicons name="chevron-forward" size={22} color={COLORS.teal} />
    </TouchableOpacity>
  );
}

export default function HaymanoteAbewScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={FATHERS}
        keyExtractor={(item) => item.screen}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={HeaderBanner}
        renderItem={({ item }) => (
          <FatherCard title={item.title} onPress={() => navigation.navigate(item.screen)} />
        )}
      />
    </View>
  );
}

const styles = themedCreate({
  container: { flex: 1, backgroundColor: COLORS.bg },
  listContent: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 30 },

  // header banner
  headerBanner: {
    backgroundColor: COLORS.navy,
    paddingVertical: 22,
    paddingHorizontal: 18,
    borderRadius: 22,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1.5,
    borderColor: COLORS.gold,
    elevation: 4,
    shadowColor: COLORS.navy,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  bannerIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 215, 106, 0.15)',
    borderWidth: 1.5,
    borderColor: COLORS.goldBright,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold', marginTop: 12, textAlign: 'center' },
  bannerDivider: { width: 60, height: 2, backgroundColor: COLORS.gold, borderRadius: 1, marginVertical: 8 },
  headerSub: { color: COLORS.navySoft, fontSize: 12, textAlign: 'center', lineHeight: 18 },

  // card (identical to the teaching lists)
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 20,
    paddingVertical: 16,
    paddingLeft: 36,
    paddingRight: 14,
    marginBottom: 14,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  accentBar: {
    position: 'absolute',
    left: 6,
    top: 14,
    bottom: 14,
    width: 5,
    borderRadius: 3,
    backgroundColor: COLORS.teal,
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: COLORS.tealSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  iconCross: { position: 'absolute', top: 7, color: COLORS.gold, fontSize: 9 },
  cardText: {
    flex: 1,
    fontSize: 16.5,
    fontWeight: '800',
    lineHeight: 26,
    color: COLORS.text,
    marginRight: 6,
  },
});