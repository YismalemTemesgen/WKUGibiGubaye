import React from 'react';
import { Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themedCreate, tc } from '../ThemeContext';

const departmentItems = [
  { id: '2', title: 'የሥራ አስፈጻሚ ጽ/ቤት', screen: 'ExecutiveOffice', icon: 'briefcase-outline' },
  { id: '3', title: 'የትምህርትና ሐዋርያዊ አገልግሎት ክፍል', screen: 'EducationService', icon: 'school-outline' },
  { id: '4', title: 'የቋንቋዎችና ልዩ ፍላጎቶች አገልግሎት ማስተባበሪያ ክፍል', screen: 'LanguageService', icon: 'translate' },
  { id: '5', title: 'የአባላት እንክብካቤ፥ ምክክርና አቅም ማጎልበቻ ክፍል', screen: 'MemberCareService', icon: 'account-heart-outline' },
  { id: '6', title: 'የመዝሙርና ሥነ ጥበባት ክፍል', screen: 'MezmurService', icon: 'music' },
  { id: '7', title: 'የልማትና ገቢ አሰባሰብ ክፍል', screen: 'DevelopmentService', icon: 'sprout-outline' },
  { id: '8', title: 'ሒሳብና ንብረት ክፍል', screen: 'PropertyService', icon: 'calculator-variant-outline' },
  { id: '9', title: 'የባችና መርሐ ግብራት ማስተባበሪያ ክፍል', screen: 'BatchCoordinatinService', icon: 'calendar-month-outline' },
  { id: '12', title: 'የሞያና በጎ አድራጎት ማስተባበሪያ ክፍል', screen: 'ProfessionAndCharityService', icon: 'hand-heart-outline' },
  { id: '10', title: 'የዕቅድ ክትትል፥ ሪፖርትና መረጃ ማደራጃ ክፍል', screen: 'MonitoringService', icon: 'chart-line' },
  { id: '11', title: 'የኦዲት አገልግሎት ክፍል', screen: 'AuditService', icon: 'clipboard-check-outline' },
];

export default function DepartmentsScreen({ navigation }) {
  const handlePress = (screen, title) => {
    if (screen) {
      navigation.navigate(screen);
    } else {
      alert(`${title} ገጽ በቅርብ ቀን ይዘጋጃል!`);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.banner}>
          <View style={styles.bannerIcon}>
            <MaterialCommunityIcons name="church" size={32} color="#FFD76A" />
          </View>
          <Text style={styles.bannerTitle}>ክፍላትና አገልግሎቶች</Text>
          <View style={styles.bannerLine} />
          <Text style={styles.bannerSub}>ለማንበብ ክፍሉን ይምረጡ</Text>
        </View>

        {departmentItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            activeOpacity={0.75}
            accessibilityRole="button"
            onPress={() => handlePress(item.screen, item.title)}
          >
            <View style={styles.iconBox}>
              <MaterialCommunityIcons name={item.icon} size={26} color={tc('#004D40')} />
            </View>
            <Text style={styles.cardTitle}>{item.title}</Text>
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
  scrollContainer: { padding: 16, paddingBottom: 30 },

  banner: {
    backgroundColor: '#004D40',
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: '#D4A82C',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 16,
    marginBottom: 18,
  },
  bannerIcon: {
    width: 58,
    height: 58,
    borderRadius: 29,
    borderWidth: 1.5,
    borderColor: '#FFD76A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerTitle: { color: '#FFFFFF', fontSize: 19, fontWeight: 'bold', marginTop: 10, textAlign: 'center' },
  bannerLine: { width: 50, height: 2, backgroundColor: '#D4A82C', marginVertical: 8 },
  bannerSub: { color: '#CDE5E0', fontSize: 13, textAlign: 'center' },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderLeftWidth: 5,
    borderLeftColor: '#D4A82C',
    paddingVertical: 14,
    paddingHorizontal: 14,
    marginBottom: 12,
    minHeight: 82,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: '#E4F2F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  cardTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 24,
    color: '#111111',
    marginRight: 8,
  },
  arrowCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#E4F2F1',
    alignItems: 'center',
    justifyContent: 'center',
  },
});