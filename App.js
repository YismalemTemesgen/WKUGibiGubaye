import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, StatusBar, Image } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import SupportScreen from './screens/SupportScreen';
import WolkiteInfoScreen from './screens/WolkiteInfoScreen';
import RegisterScreen from './screens/RegisterScreen';
import CaseFormScreen from './screens/CaseFormScreen';
import AboutScreen from './screens/AboutScreen';
import QuestionSupportScreen from './screens/QuestionSupportScreen';
import HaymanoteAbewScreen from './screens/HaymanoteAbewScreen';
import GeneratedHaymanoteTopicScreen from './screens/GeneratedHaymanoteTopicScreen';
import OrthodoxAnswersScreen from './screens/OrthodoxAnswersScreen';
import extraRoutes from './screens/extraRoutes';
import AlmesmayaScreen from './screens/AlmesmayaScreen';
import AmeHawaryatScreen from './screens/AmeHawaryatScreen';
import HereneosScreen from './screens/HereneosScreen';
import AtifosScreen from './screens/AtifosScreen';
import SettingsModal from './components/SettingsModal';
import ArkyaosScreen from './screens/ArkyaosScreen';
import DiyonasayosScreen from './screens/DiyonasayosScreen';
import IgnatyosScreen from './screens/IgnatyosScreen';
import GergoriosScreen from './screens/GergoriosScreen';
import EskendrosScreen from './screens/EskendrosScreen';
import SelesTuMietScreen from './screens/SelesTuMietScreen';
import AtnatewosScreen from './screens/AtnatewosScreen';
import BasleyosScreen from './screens/BasleyosScreen';
import Gergorios2Screen from './screens/Gergorios2Screen';
import FeliksScreen from './screens/FeliksScreen';
import AbulidisScreen from './screens/AbulidisScreen';
import EyakndrosScreen from './screens/EyakndrosScreen';
import SelbestrosScreen from './screens/SelbestrosScreen';
import VetalisScreen from './screens/VetalisScreen';
import EfremScreen from './screens/EfremScreen';
import EraqlisScreen from './screens/EraqlisScreen';
import SablinosScreen from './screens/SablinosScreen';
import AfronyosScreen from './screens/AfronyosScreen';
import YohannesScreen from './screens/YohannesScreen';
import TewodosyosScreen from './screens/TewodosyosScreen';
import EpifanyosScreen from './screens/EpifanyosScreen';
import ZegergoriosScreen from './screens/ZegergoriosScreen';
import YohannesAfeworkScreen from './screens/YohannesAfeworkScreen';
import TewoflosScreen from './screens/TewoflosScreen';
import QerlosScreen from './screens/QerlosScreen';
import Tewodosyos2Screen from './screens/Tewodosyos2Screen';
import SayresScreen from './screens/SayresScreen';
import YaqobScreen from './screens/YaqobScreen';
import BinyamiScreen from './screens/BinyamiScreen';
import Yohannes2Screen from './screens/Yohannes2Screen';
import KiriosScreen from './screens/KiriosScreen';
import Tewodosyos3Screen from './screens/Tewodosyos3Screen';
import DiosqorosScreen from './screens/DiosqorosScreen';
import AbaGebrielScreen from './screens/AbaGebrielScreen';
import QozmosScreen from './screens/QozmosScreen';
import Baslios2Screen from './screens/Baslios2Screen';
import Qozmos2Screen from './screens/Qozmos2Screen';
import MaqaresScreen from './screens/MaqaresScreen';
import Diosqoros2Screen from './screens/Diosqoros2Screen';
import MinasScreen from './screens/MinasScreen';
import Diosqoros3Screen from './screens/Diosqoros3Screen';
import Yohannes3Screen from './screens/Yohannes3Screen';
import FiltawosScreen from './screens/FiltawosScreen';
import Egnatios2Screen from './screens/Egnatios2Screen';
import Atnatewos2Screen from './screens/Atnatewos2Screen';
import Yohannes4Screen from './screens/Yohannes4Screen';
import ZekariasScreen from './screens/ZekariasScreen';
import SenutiyuScreen from './screens/SenutiyuScreen';
import DionasyosScreen from './screens/DionasyosScreen';
import AkristodolosScreen from './screens/AkristodolosScreen';
import ZeyohannesScreen from './screens/ZeyohannesScreen';
import HabibScreen from './screens/HabibScreen';
import ZekariasYihyaScreen from './screens/ZekariasYihyaScreen';
import QalGizetScreen from './screens/QalGizetScreen';
import SemaatScreen from './screens/SemaatScreen';
import AkrestodolosScreen from './screens/AkrestodolosScreen';
import BasilosScreen from './screens/BasilosScreen';
import DionysiosScreen from './screens/DionysiosScreen';
import EyakndrosBatch2Screen from './screens/EyakndrosBatch2Screen';
import FeliksBatch2Screen from './screens/FeliksBatch2Screen';
import FilatawosScreen from './screens/FilatawosScreen';
import GebrielScreen from './screens/GebrielScreen';
import HabibBatch2Screen from './screens/HabibBatch2Screen';
import KaleGizetScreen from './screens/KaleGizetScreen';
import KozmosScreen from './screens/KozmosScreen';
import MekarisScreen from './screens/MekarisScreen';
import SablinosBatch2Screen from './screens/SablinosBatch2Screen';
import SelbestrosBatch2Screen from './screens/SelbestrosBatch2Screen';
import SimatScreen from './screens/SimatScreen';
import SunteyuScreen from './screens/SunteyuScreen';
import TewodosiosScreen from './screens/TewodosiosScreen';
import ZekariasYihyaBatch2Screen from './screens/ZekariasYihyaBatch2Screen';

import ExecutiveOfficeScreen from './screens/ExecutiveOfficeScreen';
import EducationServiceScreen from './screens/EducationServiceScreen';
import LanguageServiceScreen from './screens/LanguageServiceScreen';
import MemberCareServiceScreen from './screens/MemberCareServiceScreen';
import MezmurServiceScreen from './screens/MezmurServiceScreen';
import DevelopmentServiceScreen from './screens/DevelopmentServiceScreen';
import PropertyServiceScreen from './screens/PropertyServiceScreen';
import BachCoordinatinServiceScreen from './screens/bach_coordinatinService';
import ProfessionAndCharityServiceScreen from './screens/professionandcharityservice';
import MonitoringServiceScreen from './screens/moniteringservice';
import AuditServiceScreen from './screens/auditservice';

import BasicTeachingsScreen from './screens/BasicTeachingsScreen';
import ReligionNatureScreen from './screens/ReligionNatureScreen';
import FaithAndReligionScreen from './screens/FaithAndReligionScreen';
import HowFaithReligionScreen from './screens/HowFaithReligionScreen';
import OrthodoxTewahedoScreen from './screens/OrthodoxTewahedoScreen';
import FaithAndTruthScreen from './screens/FaithAndTruthScreen';
import DogmaAndCanonScreen from './screens/DogmaAndCanonScreen';
import HolyTraditionScreen from './screens/HolyTraditionScreen';
import HlawinaEgziabiherScreen from './screens/HlawinaEgziabiherScreen';
import MismireHiritScreen from './screens/MismireHiritScreen';
import BahriyEgziabiherScreen from './screens/BahriyEgziabiherScreen';
import HolyTrinityScreen from './screens/HolyTrinityScreen';
import HolySpiritGloryScreen from './screens/HolySpiritGloryScreen';

import ChristologyScreen from './screens/ChristologyScreen';
import MiaphysitismScreen from './screens/MiaphysitismScreen';
import OneIncarnateNatureScreen from './screens/OneIncarnateNatureScreen';
import WhoIsJesusScreen from './screens/WhoIsJesusScreen';
import ChristReconciliationScreen from './screens/ChristReconciliationScreen';
import John2017Screen from './screens/John2017Screen';
import John1427Screen from './screens/John1427Screen';
import DepartmentsScreen from './screens/DepartmentsScreen';
import Matt2746Screen from './screens/Matt2746Screen';
import Eph13Screen from './screens/Eph13Screen';
import John146Screen from './screens/John146Screen';
import Rom834Screen from './screens/Rom834Screen';
import Heb724Screen from './screens/Heb724Screen';
import John121Screen from './screens/John121Screen';
import Tim25Screen from './screens/Tim25Screen';
import Heb57Screen from './screens/Heb57Screen';
import Heb924Screen from './screens/Heb924Screen';
import AcceptChristScreen from './screens/AcceptChristScreen';

// የድኅነት ትምህርት ስክሪኖች (Imports)
import FallAndNatureScreen from './screens/FallAndNatureScreen';

import AnnouncementsScreen from './screens/AnnouncementsScreen';
import MezmuratMenuScreen from './screens/MezmuratMenuScreen';
import GeneralMezmuratScreen from './screens/GeneralMezmuratScreen';
import GibiMezmuratScreen from './screens/GibiMezmuratScreen';
import AbnetMenuScreen, { abnetMenuTitle } from './screens/AbnetMenuScreen';
import AbnetQedaseListScreen, { abnetQedaseListTitle } from './screens/AbnetQedaseListScreen';
import AbnetDocumentTextScreen from './screens/AbnetDocumentTextScreen';
import OtherZemaScreen from './screens/OtherZemaScreen';
import AkwakwamZemaScreen from './screens/AkwakwamZemaScreen';
import QeneZemaScreen from './screens/QeneZemaScreen';
import DignaZemaScreen from './screens/DignaZemaScreen';

// የጸሎትና የምስጋና ስክሪኖች (መልክአ ኢየሱስ፣ መልክአ ማርያም፣ አንቀጸ ብርሃን፣ ውዳሴ ማርያም)
import MelkeaIyesusScreen from './screens/MelkeaIyesusScreen';
import AnqetseBirhanScreen from './screens/AnqetseBirhanScreen';
import MelkeaMariamScreen from './screens/MelkeaMariamScreen';
import WudasieMariamScreen from './screens/WudasieMariamScreen';

const Stack = createNativeStackNavigator();
const EXACT_HAYMANOTE_TITLE = 'ሃይማኖት አበው';

let firebaseAuth = null;
let subscribeAuthState = null;

try {
  const fbConfig = require('./firebaseConfig');
  const fbAuth = require('firebase/auth');
  subscribeAuthState = fbAuth?.onAuthStateChanged || null;
  if (fbConfig?.auth) {
    firebaseAuth = fbConfig.auth;
  } else if (fbConfig?.default && fbAuth?.getAuth) {
    firebaseAuth = fbAuth.getAuth(fbConfig.default);
  }
} catch (_err) {
  firebaseAuth = null;
  subscribeAuthState = null;
}

function useActiveUserId() {
  const [userId, setUserId] = useState(() =>
    firebaseAuth?.currentUser?.uid ? String(firebaseAuth.currentUser.uid) : 'guest'
  );

  useEffect(() => {
    if (firebaseAuth?.currentUser?.uid) {
      setUserId(String(firebaseAuth.currentUser.uid));
    }
    if (firebaseAuth && typeof subscribeAuthState === 'function') {
      const unsub = subscribeAuthState(firebaseAuth, (user) => {
        setUserId(user?.uid ? String(user.uid) : 'guest');
      });
      return () => {
        if (typeof unsub === 'function') unsub();
      };
    }
  }, []);

  return userId;
}

const haymanoteAbewRoutes = new Set([
  'HaymanoteAbew',
  'GeneratedHaymanoteTopic',
  'AlmesmayaScreen',
  'AmeHawaryatScreen',
  'HereneosScreen',
  'AtifosScreen',
  'ArkyaosScreen',
  'DiyonasayosScreen',
  'IgnatyosScreen',
  'GergoriosScreen',
  'EskendrosScreen',
  'SelesTuMietScreen',
  'AtnatewosScreen',
  'BasleyosScreen',
  'Gergorios2Screen',
  'FeliksScreen',
  'AbulidisScreen',
  'EyakndrosScreen',
  'SelbestrosScreen',
  'VetalisScreen',
  'EfremScreen',
  'EraqlisScreen',
  'SablinosScreen',
  'AfronyosScreen',
  'YohannesScreen',
  'TewodosyosScreen',
  'EpifanyosScreen',
  'ZegergoriosScreen',
  'YohannesAfeworkScreen',
  'TewoflosScreen',
  'QerlosScreen',
  'Tewodosyos2Screen',
  'SayresScreen',
  'YaqobScreen',
  'BinyamiScreen',
  'Yohannes2Screen',
  'KiriosScreen',
  'Tewodosyos3Screen',
  'DiosqorosScreen',
  'AbaGebrielScreen',
  'QozmosScreen',
  'Baslios2Screen',
  'Qozmos2Screen',
  'MaqaresScreen',
  'Diosqoros2Screen',
  'MinasScreen',
  'Diosqoros3Screen',
  'Yohannes3Screen',
  'FiltawosScreen',
  'Egnatios2Screen',
  'Atnatewos2Screen',
  'Yohannes4Screen',
  'ZekariasScreen',
  'SenutiyuScreen',
  'DionasyosScreen',
  'AkristodolosScreen',
  'ZeyohannesScreen',
  'HabibScreen',
  'ZekariasYihyaScreen',
  'QalGizetScreen',
  'SemaatScreen',
  'AkrestodolosScreen',
  'BasilosScreen',
  'DionysiosScreen',
  'EyakndrosBatch2Screen',
  'FeliksBatch2Screen',
  'FilatawosScreen',
  'GebrielScreen',
  'HabibBatch2Screen',
  'KaleGizetScreen',
  'KozmosScreen',
  'MekarisScreen',
  'SablinosBatch2Screen',
  'SelbestrosBatch2Screen',
  'SimatScreen',
  'SunteyuScreen',
  'TewodosiosScreen',
  'ZekariasYihyaBatch2Screen',
]);

function HaymanoteSettingsButton({ isDarkMode, setIsDarkMode }) {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <TouchableOpacity
        accessibilityRole="button"
        accessibilityLabel="Open settings"
        onPress={() => setVisible(true)}
        style={{
          width: 44,
          height: 44,
          marginRight: 4,
          borderRadius: 22,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'rgba(255, 255, 255, 0.12)',
        }}
      >
        <MaterialCommunityIcons name="cog" size={25} color="#B0CBC6" />
      </TouchableOpacity>
      <SettingsModal
        visible={visible}
        onClose={() => setVisible(false)}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
      />
    </>
  );
}

const menuItems = [
  { id: '1', title: 'ስለ ወልቂጤ ዩኒቨርሲቲ ግቢ ጉባኤ', icon: 'church', screen: 'About' },
  { id: '2', title: 'አዲስ ተመዝጋቢ', icon: 'account-plus', screen: 'Register' },
  { id: '3', title: 'ዕቅበተ እምነት (የኬዝ መመዝገቢያ)', icon: 'shield-check', screen: 'CaseForm' },
  { id: '4', title: 'ክፍላትና አገልግሎቶች', icon: 'grid', screen: 'Departments' },
  { id: '5', title: 'ማስታወቂያ', icon: 'bullhorn', screen: 'Announcements' },
  { id: '6', title: 'መሠረታዊ ትምህርቶች', icon: 'book-open-variant', screen: 'Books' },
  { id: '7', title: 'ኦርቶዶክሳዊ መልሶች', icon: 'help-circle-outline', screen: 'OrthodoxAnswers' },
  { id: '8', title: EXACT_HAYMANOTE_TITLE, icon: 'book-cross', screen: 'HaymanoteAbew' },
  { id: '9', title: 'መዝሙራት', icon: 'music-note', screen: 'Hymns' },
  { id: '10', title: 'ግቢ ጉባኤውን ለመረዳት', icon: 'hand-heart', screen: 'Support' },
  { id: '11', title: 'የግቢ ጉባኤውን ታሪክ እና ደረጃ', icon: 'history', screen: 'History' },
  { id: '12', title: 'ጥያቄ አለዎት(ሀሳብና አስተያየት)?', icon: 'comment-question-outline', screen: 'Feedback' },
  { id: '13', title: 'የግቢ ጉባዬ አብነት', icon: 'book-open-page-variant', screen: 'Abnet' },
  { id: '14', title: 'መልክአ ኢየሱስ', icon: 'book-open-variant', screen: 'MelkeaIyesus' },
  { id: '15', title: 'መልክአ ማርያም', icon: 'book-open-page-variant', screen: 'MelkeaMariam' },
  { id: '16', title: 'አንቀጸ ብርሃን', icon: 'white-balance-sunny', screen: 'AnqetseBirhan' },
  { id: '17', title: 'ውዳሴ ማርያም', icon: 'hands-pray', screen: 'WudasieMariam' },
];

function HomeScreen({ navigation, isDarkMode, setIsDarkMode, userId }) {
  const [modalVisible, setModalVisible] = useState(false);

  const dynamicStyles = {
    bgContainer: isDarkMode ? '#121212' : '#FAF9F6',
    cardBg: isDarkMode ? '#1E1E1E' : '#FFF',
    textColor: isDarkMode ? '#FFF' : '#111',
    subTextColor: isDarkMode ? '#AAA' : '#666',
    iconCircleBg: isDarkMode ? '#2A3A38' : '#E0F2F1',
    iconColor: isDarkMode ? '#80CBC4' : '#004D40',
  };

  const handlePress = (screen, title) => {
    if (screen === 'About') {
      navigation.navigate('About', { userId });
    } else if (screen === 'Register') {
      navigation.navigate('Register', { userId });
    } else if (screen === 'CaseForm') {
      navigation.navigate('CaseForm', { userId });
    } else if (screen === 'Support') {
      navigation.navigate('Support', { userId });
    } else if (screen === 'Feedback') {
      navigation.navigate('Feedback', { userId });
    } else if (screen === 'HaymanoteAbew') {
      navigation.navigate('HaymanoteAbew', { userId });
    } else if (screen === 'OrthodoxAnswers') {
      navigation.navigate('OrthodoxAnswers', { userId });
    } else if (screen === 'Books') {
      navigation.navigate('BasicTeachings', { userId });
    } else if (screen === 'Departments') {
      navigation.navigate('Departments', { userId });
    } else if (screen === 'Announcements') {
      navigation.navigate('Announcements', { userId });
    } else if (screen === 'Hymns') {
      navigation.navigate('Hymns', { userId });
    } else if (screen === 'Abnet') {
      navigation.navigate('AbnetMenu', { userId });
    } else if (screen === 'MelkeaIyesus') {
      navigation.navigate('MelkeaIyesus', { userId });
    } else if (screen === 'MelkeaMariam') {
      navigation.navigate('MelkeaMariam', { userId });
    } else if (screen === 'AnqetseBirhan') {
      navigation.navigate('AnqetseBirhan', { userId });
    } else if (screen === 'WudasieMariam') {
      navigation.navigate('WudasieMariam', { userId });
    } else {
      alert(`${title} ገጽ በቅርብ ቀን ይዘጋጃል!`);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: dynamicStyles.bgContainer }]} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#004D40" />

      {/* Top Header Bar */}
      <View style={styles.headerBar}>
        <TouchableOpacity style={styles.menuButton} onPress={() => setModalVisible(true)}>
          <MaterialCommunityIcons name="menu" size={26} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerBarTitle}>ወልቂጤ ዩኒቨርሲቲ ግቢ ጉባኤ</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Welcome Banner */}
        <View style={styles.welcomeBanner}>
          <Image
            source={require('./assets/abune-melketsedek.jpg')}
            style={styles.bgImageAbsolute}
            resizeMode="cover"
          />

          <View style={styles.overlay}>
            <View style={styles.logoWrapper}>
              <Image
                source={require('./assets/wku-logo.jpg')}
                style={styles.logoImage}
                resizeMode="contain"
              />
            </View>

            <Text style={[styles.amharicWelcome, { color: '#FFF' }]}>
              ወልቂጤ ዩኒቨርሲቲ ግቢ ጉባኤ
            </Text>

            <Text style={styles.englishWelcome}>
              WELCOME TO WOLKITE UNIVERSITY GIBI GUBAYE SERVICE
            </Text>

            <Text style={[styles.subHelpText, { color: '#EEE' }]}>
              ምን ይፈልጋሉ፤ ምን እንረዳዎ?
            </Text>
          </View>
        </View>

        {/* Grid Container */}
        <View style={styles.patternContainer}>
          <View style={styles.gridContainer}>
            {menuItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[styles.cardHalf, { backgroundColor: dynamicStyles.cardBg }]}
                activeOpacity={0.7}
                onPress={() => handlePress(item.screen, item.title)}
              >
                <View style={[styles.iconContainer, { backgroundColor: dynamicStyles.iconCircleBg }]}>
                  <MaterialCommunityIcons name={item.icon} size={26} color={dynamicStyles.iconColor} />
                </View>
                <Text style={[styles.cardTitle, { color: dynamicStyles.textColor }]} numberOfLines={2}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <SettingsModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
      />
    </SafeAreaView>
  );
}

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const userId = useActiveUserId();

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={({ route }) => ({
            headerStyle: { backgroundColor: '#004D40' },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: 'bold' },
            headerRight: haymanoteAbewRoutes.has(route.name)
              ? () => (
                  <HaymanoteSettingsButton
                    isDarkMode={isDarkMode}
                    setIsDarkMode={setIsDarkMode}
                  />
                )
              : undefined,
          })}
        >
          <Stack.Screen name="Home" options={{ headerShown: false }}>
            {(props) => (
              <HomeScreen
                {...props}
                isDarkMode={isDarkMode}
                setIsDarkMode={setIsDarkMode}
                userId={userId}
              />
            )}
          </Stack.Screen>

          <Stack.Screen name="About" component={AboutScreen} options={{ title: 'ስለ ወልቂጤ ዩኒቨርሲቲ' }} />
          <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'አዲስ ተመዝጋቢ' }} />
          <Stack.Screen name="CaseForm" component={CaseFormScreen} options={{ title: 'የኬዝ መመዝገቢያ ፎርም' }} />
          <Stack.Screen name="WolkiteInfo" component={WolkiteInfoScreen} options={{ title: 'ስለ ወልቂጤ ዩኒቨርሲቲ' }} />
          <Stack.Screen name="Support" component={SupportScreen} options={{ title: 'ግቢ ጉባኤውን ለመረዳት' }} />
          <Stack.Screen name="Feedback" component={QuestionSupportScreen} options={{ title: 'ጥያቄ አለዎት(ሀሳብና አስተያየት)?' }} />
          <Stack.Screen name="HaymanoteAbew" options={{ title: EXACT_HAYMANOTE_TITLE }}>
            {(props) => (
              <HaymanoteAbewScreen
                {...props}
                userId={props.route?.params?.userId || userId}
              />
            )}
          </Stack.Screen>
          <Stack.Screen
            name="GeneratedHaymanoteTopic"
            options={({ route }) => ({ title: route.params?.title ?? 'የአበው ጽሑፍ' })}
          >
            {(props) => (
              <GeneratedHaymanoteTopicScreen
                {...props}
                userId={props.route?.params?.userId || userId}
              />
            )}
          </Stack.Screen>
          <Stack.Screen name="OrthodoxAnswers" component={OrthodoxAnswersScreen} options={{ title: 'ኦርቶዶክሳዊ መልሶች' }} />
          <Stack.Screen name="Departments" component={DepartmentsScreen} options={{ title: 'የግቢ ጉባኤ ክፍላትና አገልግሎቶች' }} />
          <Stack.Screen name="Announcements" component={AnnouncementsScreen} options={{ title: 'ማስታወቂያዎች' }} />
          <Stack.Screen name="Hymns" component={MezmuratMenuScreen} options={{ title: 'መዝሙራት' }} />
          <Stack.Screen
            name="AbnetMenu"
            component={AbnetMenuScreen}
            options={{ title: abnetMenuTitle('AbnetMenu') }}
          />
          <Stack.Screen
            name="AbnetLessons"
            component={AbnetMenuScreen}
            options={{ title: abnetMenuTitle('AbnetLessons') }}
          />
          <Stack.Screen
            name="ZeweterTselot"
            component={AbnetMenuScreen}
            options={{ title: abnetMenuTitle('ZeweterTselot') }}
          />
          <Stack.Screen
            name="YewedswaMelaekt"
            component={AbnetMenuScreen}
            options={{ title: abnetMenuTitle('YewedswaMelaekt') }}
          />
          <Stack.Screen
            name="AbnetZemaLessons"
            component={AbnetMenuScreen}
            options={{ title: abnetMenuTitle('AbnetZemaLessons') }}
          />
          <Stack.Screen
            name="AbnetZemaBooks"
            component={AbnetMenuScreen}
            options={{ title: abnetMenuTitle('AbnetZemaBooks') }}
          />
          <Stack.Screen
            name="AbnetZemaOther"
            component={AbnetMenuScreen}
            options={{ title: abnetMenuTitle('AbnetZemaOther') }}
          />
          <Stack.Screen
            name="OtherZema"
            component={OtherZemaScreen}
            options={{ title: 'ሌሎች ዜማዎች' }}
          />
          <Stack.Screen
            name="AbnetZemaAkwakwam"
            component={AkwakwamZemaScreen}
            options={{ title: 'የአቋቋም ዜማዎች' }}
          />
          <Stack.Screen
            name="AbnetZemaQene"
            component={QeneZemaScreen}
            options={{ title: 'የቅኔ ትምህርት' }}
          />
          <Stack.Screen
            name="AbnetZemaDigna"
            component={DignaZemaScreen}
            options={{ title: 'የድጓ ትምህርት' }}
          />
          <Stack.Screen
            name="AbnetZemaMewasat"
            component={AbnetMenuScreen}
            options={{ title: abnetMenuTitle('AbnetZemaMewasat') }}
          />
          <Stack.Screen
            name="AbnetZemaSaatat"
            component={AbnetMenuScreen}
            options={{ title: abnetMenuTitle('AbnetZemaSaatat') }}
          />
          <Stack.Screen
            name="AbnetZemaDawit"
            component={AbnetMenuScreen}
            options={{ title: abnetMenuTitle('AbnetZemaDawit') }}
          />
          <Stack.Screen
            name="AbnetQedase"
            component={AbnetMenuScreen}
            options={{ title: abnetMenuTitle('AbnetQedase') }}
          />
          <Stack.Screen
            name="AbnetQedaseEzel"
            component={AbnetQedaseListScreen}
            options={{ title: abnetQedaseListTitle('AbnetQedaseEzel') }}
          />
          <Stack.Screen
            name="AbnetQedaseGeez"
            component={AbnetQedaseListScreen}
            options={{ title: abnetQedaseListTitle('AbnetQedaseGeez') }}
          />
          <Stack.Screen
            name="AbnetDocumentText"
            component={AbnetDocumentTextScreen}
            options={({ route }) => ({ title: route.params?.title || 'ጽሑፍ' })}
          />
          <Stack.Screen
            name="AbnetInfo"
            component={AbnetMenuScreen}
            options={{ title: abnetMenuTitle('AbnetInfo') }}
          />
          <Stack.Screen
            name="GeneralMezmurat"
            component={GeneralMezmuratScreen}
            options={{ title: 'ጠቅላላ መዝሙራት', headerStyle: { backgroundColor: '#004D40' }, headerTintColor: '#FFFFFF' }}
          />
          <Stack.Screen
            name="GibiMezmurat"
            component={GibiMezmuratScreen}
            options={{ title: 'የግቢ ጉባዬ መዝሙራት', headerStyle: { backgroundColor: '#004D40' }, headerTintColor: '#FFFFFF' }}
          />

          {/* የጸሎትና የምስጋና ስክሪኖች */}
          <Stack.Screen name="MelkeaIyesus" component={MelkeaIyesusScreen} options={{ title: 'መልክአ ኢየሱስ' }} />
          <Stack.Screen name="MelkeaMariam" component={MelkeaMariamScreen} options={{ title: 'መልክአ ማርያም' }} />
          <Stack.Screen name="AnqetseBirhan" component={AnqetseBirhanScreen} options={{ title: 'አንቀጸ ብርሃን' }} />
          <Stack.Screen name="WudasieMariam" component={WudasieMariamScreen} options={{ title: 'ውዳሴ ማርያም' }} />

          {/* የመሠረታዊ ትምህርትና ድኅነት ስክሪኖች */}
          <Stack.Screen name="BasicTeachings" component={BasicTeachingsScreen} options={{ title: 'መሠረታዊ ትምህርቶች' }} />
          <Stack.Screen name="ReligionNature" component={ReligionNatureScreen} options={{ title: 'የሃይማኖት ባሕርይ' }} />
          <Stack.Screen name="FaithAndReligion" component={FaithAndReligionScreen} options={{ title: 'እምነትና ሃይማኖት' }} />
          <Stack.Screen name="HowFaithReligion" component={HowFaithReligionScreen} options={{ title: 'ሃይማኖት እንዴት ይገኛል?' }} />
          <Stack.Screen name="OrthodoxTewahedo" component={OrthodoxTewahedoScreen} options={{ title: 'ኦርቶዶክስ ተዋሕዶ' }} />
          <Stack.Screen name="FaithAndTruth" component={FaithAndTruthScreen} options={{ title: 'እምነትና እውነት' }} />
          <Stack.Screen name="DogmaAndCanon" component={DogmaAndCanonScreen} options={{ title: 'ዶግማና ቀኖና' }} />
          <Stack.Screen name="HolyTradition" component={HolyTraditionScreen} options={{ title: 'ትውፊት' }} />
          <Stack.Screen name="HlawinaEgziabiher" component={HlawinaEgziabiherScreen} options={{ title: 'ሕላዌ እግዚአብሔር' }} />
          <Stack.Screen name="MismireHirit" component={MismireHiritScreen} options={{ title: 'ምስጢረ ሥላሴ' }} />
          <Stack.Screen name="BahriyEgziabiher" component={BahriyEgziabiherScreen} options={{ title: 'ባሕርየ እግዚአብሔር' }} />
          <Stack.Screen name="HolyTrinity" component={HolyTrinityScreen} options={{ title: 'ቅድስት ሥላሴ' }} />
          <Stack.Screen name="HolySpiritGlory" component={HolySpiritGloryScreen} options={{ title: 'ክብረ መንፈስ ቅዱስ' }} />
          <Stack.Screen name="Christology" component={ChristologyScreen} options={{ title: 'ክርስቶሎጂ' }} />
          <Stack.Screen name="Miaphysitism" component={MiaphysitismScreen} options={{ title: 'ተዋሕዶ' }} />
          <Stack.Screen name="OneIncarnateNature" component={OneIncarnateNatureScreen} options={{ title: 'አንድ ባሕርይ የተዋሐደ' }} />
          <Stack.Screen name="WhoIsJesus" component={WhoIsJesusScreen} options={{ title: 'ኢየሱስ ክርስቶስ ማን ነው?' }} />
          <Stack.Screen name="ChristReconciliation" component={ChristReconciliationScreen} options={{ title: 'የክርስቶስ ማስታረቅ' }} />
          <Stack.Screen name="John2017" component={John2017Screen} options={{ title: 'ዮሐ 20:17' }} />
          <Stack.Screen name="John1427" component={John1427Screen} options={{ title: 'ዮሐ 14:27' }} />
          <Stack.Screen name="Matt2746" component={Matt2746Screen} options={{ title: 'ማቴ 27:46' }} />
          <Stack.Screen name="Eph13" component={Eph13Screen} options={{ title: 'ኤፌ 1:3' }} />
          <Stack.Screen name="John146" component={John146Screen} options={{ title: 'ዮሐ 14:6' }} />
          <Stack.Screen name="Rom834" component={Rom834Screen} options={{ title: 'ሮሜ 8:34' }} />
          <Stack.Screen name="Heb724" component={Heb724Screen} options={{ title: 'ዕብ 7:24' }} />
          <Stack.Screen name="John121" component={John121Screen} options={{ title: 'ዮሐ 1:21' }} />
          <Stack.Screen name="Tim25" component={Tim25Screen} options={{ title: '1ጢሞ 2:5' }} />
          <Stack.Screen name="Heb57" component={Heb57Screen} options={{ title: 'ዕብ 5:7' }} />
          <Stack.Screen name="Heb924" component={Heb924Screen} options={{ title: 'ዕብ 9:24' }} />
          <Stack.Screen name="AcceptChrist" component={AcceptChristScreen} options={{ title: 'ክርስቶስን መቀበል' }} />
          <Stack.Screen name="FallAndNature" component={FallAndNatureScreen} options={{ title: 'ውድቀትና ባሕርይ' }} />

          {/* ክፍሎችና አገልግሎቶች ገጾች */}
          <Stack.Screen name="ExecutiveOffice" component={ExecutiveOfficeScreen} options={{ title: 'የሥራ አስፈጻሚ ጽ/ቤት' }} />
          <Stack.Screen name="EducationService" component={EducationServiceScreen} options={{ title: 'የትምህርትና ሐዋርያዊ አገልግሎት ክፍል' }} />
          <Stack.Screen name="LanguageService" component={LanguageServiceScreen} options={{ title: 'የቋንቋዎችና ልዩ ፍላጎቶች አገልግሎት ክፍል' }} />
          <Stack.Screen name="MemberCareService" component={MemberCareServiceScreen} options={{ title: 'የአባላት እንክብካቤ፣ ምክክርና አቅም ማጎልበቻ ክፍል' }} />
          <Stack.Screen name="MezmurService" component={MezmurServiceScreen} options={{ title: 'የመዝሙርና ሥነ ጥበባት ክፍል' }} />
          <Stack.Screen name="DevelopmentService" component={DevelopmentServiceScreen} options={{ title: 'የልማትና ገቢ አሰባሰብ ክፍል' }} />
          <Stack.Screen name="PropertyService" component={PropertyServiceScreen} options={{ title: 'ሒሳብና ንብረት ክፍል' }} />
          <Stack.Screen name="BatchCoordinatinService" component={BachCoordinatinServiceScreen} options={{ title: 'የባችና መርሐ ግብራት ማስተባበሪያ ክፍል' }} />
          <Stack.Screen name="ProfessionAndCharityService" component={ProfessionAndCharityServiceScreen} options={{ title: 'የሞያና በጎ አድራጎት ማስተባበሪያ ክፍል' }} />
          <Stack.Screen name="MonitoringService" component={MonitoringServiceScreen} options={{ title: 'የዕቅድ ክትትል፥ ሪፖርትና መረጃ ማደራጃ ክፍል' }} />
          <Stack.Screen name="AuditService" component={AuditServiceScreen} options={{ title: 'የኦዲት አገልግሎት ክፍል' }} />

          {/* ሃይማኖተ አበው የንባብ ገጾች */}
          <Stack.Screen name="AlmesmayaScreen" component={AlmesmayaScreen} options={{ title: 'እልመስጦአግያ' }} />
          <Stack.Screen name="AmeHawaryatScreen" component={AmeHawaryatScreen} options={{ title: 'አመ ሐዋርያት' }} />
          <Stack.Screen name="HereneosScreen" component={HereneosScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ሄሬኔዎስ' }} />
          <Stack.Screen name="AtifosScreen" component={AtifosScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ አጢፎስ' }} />
          <Stack.Screen name="ArkyaosScreen" component={ArkyaosScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ አርክያኦስ' }} />
          <Stack.Screen name="DiyonasayosScreen" component={DiyonasayosScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ዲዮናስዮስ' }} />
          <Stack.Screen name="IgnatyosScreen" component={IgnatyosScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ እግናጥዮስ' }} />
          <Stack.Screen name="GergoriosScreen" component={GergoriosScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ገርጎሪዮስ' }} />
          <Stack.Screen name="EskendrosScreen" component={EskendrosScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ እስክንድሮስ' }} />
          <Stack.Screen name="SelesTuMietScreen" component={SelesTuMietScreen} options={{ title: 'ሃይማኖተ አበው ዘሠለስቱ ምዕት' }} />
          <Stack.Screen name="AtnatewosScreen" component={AtnatewosScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ አትናቴዎስ' }} />
          <Stack.Screen name="BasleyosScreen" component={BasleyosScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ባስልዮስ' }} />
          <Stack.Screen name="Gergorios2Screen" component={Gergorios2Screen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ገርጎሪዮስ' }} />
          <Stack.Screen name="FeliksScreen" component={FeliksScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ፊሊክስ' }} />
          <Stack.Screen name="AbulidisScreen" component={AbulidisScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ አቡሊዲስ' }} />
          <Stack.Screen name="EyakndrosScreen" component={EyakndrosScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ እያክንድሮስ' }} />
          <Stack.Screen name="SelbestrosScreen" component={SelbestrosScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ስልብስትሮስ' }} />
          <Stack.Screen name="VetalisScreen" component={VetalisScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ቪጣሊስ' }} />
          <Stack.Screen name="EfremScreen" component={EfremScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ኤፍሬም' }} />
          <Stack.Screen name="EraqlisScreen" component={EraqlisScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ኤራቅሊስ' }} />
          <Stack.Screen name="SablinosScreen" component={SablinosScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ሳብሊኖስ' }} />
          <Stack.Screen name="AfronyosScreen" component={AfronyosScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ አፍሮንዮስ' }} />
          <Stack.Screen name="YohannesScreen" component={YohannesScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ዮሐንስ' }} />
          <Stack.Screen name="TewodosyosScreen" component={TewodosyosScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ቴዎዶስዮስ' }} />
          <Stack.Screen name="EpifanyosScreen" component={EpifanyosScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ኤጲፋንዮስ' }} />
          <Stack.Screen name="ZegergoriosScreen" component={ZegergoriosScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ዘገርጎሪዮስ' }} />
          <Stack.Screen name="YohannesAfeworkScreen" component={YohannesAfeworkScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ዮሐንስ አፈወርቅ' }} />
          <Stack.Screen name="TewoflosScreen" component={TewoflosScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ቴዎፍሎስ' }} />
          <Stack.Screen name="QerlosScreen" component={QerlosScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ቄርሎስ' }} />
          <Stack.Screen name="Tewodosyos2Screen" component={Tewodosyos2Screen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ቴዎዶስዮስ' }} />
          <Stack.Screen name="SayresScreen" component={SayresScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ሳይረስ' }} />
          <Stack.Screen name="YaqobScreen" component={YaqobScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ያዕቆብ' }} />
          <Stack.Screen name="BinyamiScreen" component={BinyamiScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ብንያሚ' }} />
          <Stack.Screen name="Yohannes2Screen" component={Yohannes2Screen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ዮሐንስ' }} />
          <Stack.Screen name="KiriosScreen" component={KiriosScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ኪሪኦስ' }} />
          <Stack.Screen name="Tewodosyos3Screen" component={Tewodosyos3Screen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ቴዎዶስዮስ' }} />
          <Stack.Screen name="DiosqorosScreen" component={DiosqorosScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ዲዮስቆሮስ' }} />
          <Stack.Screen name="AbaGebrielScreen" component={AbaGebrielScreen} options={{ title: 'ሃይማኖተ አበው ዘአባ ገብርኤል' }} />
          <Stack.Screen name="QozmosScreen" component={QozmosScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ቆዝሞስ' }} />
          <Stack.Screen name="Baslios2Screen" component={Baslios2Screen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ባስልዮስ' }} />
          <Stack.Screen name="Qozmos2Screen" component={Qozmos2Screen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ቆዝሞስ' }} />
          <Stack.Screen name="MaqaresScreen" component={MaqaresScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ መቃርስ' }} />
          <Stack.Screen name="Diosqoros2Screen" component={Diosqoros2Screen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ዲዮስቆሮስ' }} />
          <Stack.Screen name="MinasScreen" component={MinasScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ሚናስ' }} />
          <Stack.Screen name="Diosqoros3Screen" component={Diosqoros3Screen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ዲዮስቆሮስ' }} />
          <Stack.Screen name="Yohannes3Screen" component={Yohannes3Screen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ዮሐንስ' }} />
          <Stack.Screen name="FiltawosScreen" component={FiltawosScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ፊልታዎስ' }} />
          <Stack.Screen name="Egnatios2Screen" component={Egnatios2Screen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ እግናጥዮስ' }} />
          <Stack.Screen name="Atnatewos2Screen" component={Atnatewos2Screen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ አትናቴዎስ' }} />
          <Stack.Screen name="Yohannes4Screen" component={Yohannes4Screen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ዮሐንስ' }} />
          <Stack.Screen name="ZekariasScreen" component={ZekariasScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ዘካርያስ' }} />
          <Stack.Screen name="SenutiyuScreen" component={SenutiyuScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ስኑትዩ' }} />
          <Stack.Screen name="DionasyosScreen" component={DionasyosScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ዲዮናስዮስ' }} />
          <Stack.Screen name="AkristodolosScreen" component={AkristodolosScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ አክርስቶዶሎስ' }} />
          <Stack.Screen name="ZeyohannesScreen" component={ZeyohannesScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ዘዮሐንስ' }} />
          <Stack.Screen name="HabibScreen" component={HabibScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ሐቢብ' }} />
          <Stack.Screen name="ZekariasYihyaScreen" component={ZekariasYihyaScreen} options={{ title: 'ሃይማኖተ አበው ዘቅዱስ ዘካርያስ ይሕያ' }} />
          <Stack.Screen name="QalGizetScreen" component={QalGizetScreen} options={{ title: 'ሃይማኖተ አበው ቃለ ግዝት' }} />
          <Stack.Screen name="SemaatScreen" component={SemaatScreen} options={{ title: 'ሃይማኖተ አበው ስምዓት' }} />
          <Stack.Screen name="AkrestodolosScreen" component={AkrestodolosScreen} options={{ title: 'ሃይማኖተ አበው ዘአክሬስቶዶሎስ' }} />
          <Stack.Screen name="BasilosScreen" component={BasilosScreen} options={{ title: 'ሃይማኖተ አበው ዘባስልዮስ' }} />
          <Stack.Screen name="DionysiosScreen" component={DionysiosScreen} options={{ title: 'ሃይማኖተ አበው ዘዲዮናስዮስ' }} />
          <Stack.Screen name="EyakndrosBatch2Screen" component={EyakndrosBatch2Screen} options={{ title: 'ሃይማኖተ አበው ዘእያክንድሮስ' }} />
          <Stack.Screen name="FeliksBatch2Screen" component={FeliksBatch2Screen} options={{ title: 'ሃይማኖተ አበው ዘፊሊክስ' }} />
          <Stack.Screen name="FilatawosScreen" component={FilatawosScreen} options={{ title: 'ሃይማኖተ አበው ዘፊላታዎስ' }} />
          <Stack.Screen name="GebrielScreen" component={GebrielScreen} options={{ title: 'ሃይማኖተ አበው ዘገብርኤል' }} />
          <Stack.Screen name="HabibBatch2Screen" component={HabibBatch2Screen} options={{ title: 'ሃይማኖተ አበው ዘሐቢብ' }} />
          <Stack.Screen name="KaleGizetScreen" component={KaleGizetScreen} options={{ title: 'ሃይማኖተ አበው ቃለ ግዝት' }} />
          <Stack.Screen name="KozmosScreen" component={KozmosScreen} options={{ title: 'ሃይማኖተ አበው ዘቆዝሞስ' }} />
          <Stack.Screen name="MekarisScreen" component={MekarisScreen} options={{ title: 'ሃይማኖተ አበው ዘመቃርስ' }} />
          <Stack.Screen name="SablinosBatch2Screen" component={SablinosBatch2Screen} options={{ title: 'ሃይማኖተ አበው ዘሳብሊኖስ' }} />
          <Stack.Screen name="SelbestrosBatch2Screen" component={SelbestrosBatch2Screen} options={{ title: 'ሃይማኖተ አበው ዘስልብስትሮስ' }} />
          <Stack.Screen name="SimatScreen" component={SimatScreen} options={{ title: 'ሃይማኖተ አበው ስምዓት' }} />
          <Stack.Screen name="SunteyuScreen" component={SunteyuScreen} options={{ title: 'ሃይማኖተ አበው ዘስኑትዩ' }} />
          <Stack.Screen name="TewodosiosScreen" component={TewodosiosScreen} options={{ title: 'ሃይማኖተ አበው ዘቴዎዶስዮስ' }} />
          <Stack.Screen name="ZekariasYihyaBatch2Screen" component={ZekariasYihyaBatch2Screen} options={{ title: 'ሃይማኖተ አበው ዘዘካርያስ ይሕያ' }} />
          {extraRoutes.map(({ name, component, ownHeader }) => (
            <Stack.Screen
              key={name}
              name={name}
              component={component}
              options={ownHeader ? { headerShown: false } : { title: '' }}
            />
          ))}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF9F6',
  },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#004D40',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  menuButton: {
    padding: 4,
    marginRight: 10,
  },
  headerBarTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  welcomeBanner: {
    position: 'relative',
    minHeight: 210,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  bgImageAbsolute: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  overlay: {
    backgroundColor: 'rgba(0, 55, 45, 0.72)',
    paddingVertical: 24,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  logoWrapper: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    overflow: 'hidden',
  },
  logoImage: {
    width: 64,
    height: 64,
  },
  amharicWelcome: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  englishWelcome: {
    fontSize: 11,
    color: '#E0F2F1',
    textAlign: 'center',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  subHelpText: {
    fontSize: 14,
    textAlign: 'center',
  },
  patternContainer: {
    padding: 12,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  cardHalf: {
    width: '48.5%',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
});
