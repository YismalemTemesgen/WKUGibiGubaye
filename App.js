import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, StatusBar, Image } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Theme (light / dark) shared by every screen
import { ThemeProvider, useTheme } from './ThemeContext';

// Local notifications (prayer reminders + always-on Friday reminder)
import { initNotifications } from './notificationService';

import SettingsModal from './components/SettingsModal';

// Teaching list screens (BasicTeachings + all the list pages)
import {
  BasicTeachingsScreen,
  ReligionListScreen,
  TheologyListScreen,
  ChristologyListScreen,
  SalvationListScreen,
  FivePillarsListScreen,
  SevenSacramentsListScreen,
  MaryListScreen,
  SaintsListScreen,
  AngelsListScreen,
  ChurchCouncilsListScreen,
  ChurchOrderListScreen,
  TabotListScreen,
  BibleCanonListScreen,
  ApocryphaListScreen,
  HolyCrossListScreen,
} from './screens/TeachingScreens';

// Hymns / Abnet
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

// Prayer screens
import MelkeaIyesusScreen from './screens/MelkeaIyesusScreen';
import AnqetseBirhanScreen from './screens/AnqetseBirhanScreen';
import MelkeaMariamScreen from './screens/MelkeaMariamScreen';
import WudasieMariamScreen from './screens/WudasieMariamScreen';

import GeneratedHaymanoteTopicScreen from './screens/GeneratedHaymanoteTopicScreen';
import extraRoutes from './screens/extraRoutes';

// All other screens
import AboutScreen from './screens/AboutScreen';
import AboutMahibereKidusanScreen from './screens/AboutMahibereKidusanScreen';
import RegisterScreen from './screens/RegisterScreen';
import HistoryScreen from './screens/HistoryScreen';
import LoginScreen from './screens/LoginScreen';
import ReportEditorScreen from './screens/ReportEditorScreen';
import CaseFormScreen from './screens/CaseFormScreen';
import WolkiteInfoScreen from './screens/WolkiteInfoScreen';
import SupportScreen from './screens/SupportScreen';
import QuestionSupportScreen from './screens/QuestionSupportScreen';
import MehareneAbScreen from './screens/MehareneAbScreen';
import OrthodoxAnswersScreen from './screens/OrthodoxAnswersScreen';
import ProtestantQuestionsScreen from './screens/ProtestantQuestionsScreen';
import IslamQuestionsScreen from './screens/IslamQuestionsScreen';
import OnlyJesusQuestionsScreen from './screens/OnlyJesusQuestionsScreen';
import AtheistQuestionsScreen from './screens/AtheistQuestionsScreen';
import TrinityQuestionsScreen from './screens/TrinityQuestionsScreen';
import TrinityAnswer1Screen from './screens/TrinityAnswer1Screen';
import TrinityAnswer2Screen from './screens/TrinityAnswer2Screen';
import TrinityAnswer3Screen from './screens/TrinityAnswer3Screen';
import TrinityAnswer4Screen from './screens/TrinityAnswer4Screen';
import TrinityAnswer5Screen from './screens/TrinityAnswer5Screen';
import TrinityAnswer6Screen from './screens/TrinityAnswer6Screen';
import TrinityAnswer7Screen from './screens/TrinityAnswer7Screen';
import TrinityAnswer8Screen from './screens/TrinityAnswer8Screen';
import TrinityAnswer9Screen from './screens/TrinityAnswer9Screen';
import TrinityAnswer10Screen from './screens/TrinityAnswer10Screen';
import TrinityAnswer11Screen from './screens/TrinityAnswer11Screen';
import TrinityAnswer12Screen from './screens/TrinityAnswer12Screen';
import TrinityAnswer13Screen from './screens/TrinityAnswer13Screen';
import TrinityAnswer14Screen from './screens/TrinityAnswer14Screen';
import ChristologyQuestionsScreen from './screens/ChristologyQuestionsScreen';
import ChristologyAnswer1Screen from './screens/ChristologyAnswer1Screen';
import ChristologyAnswer2Screen from './screens/ChristologyAnswer2Screen';
import ChristologyAnswer3Screen from './screens/ChristologyAnswer3Screen';
import ChristologyAnswer4Screen from './screens/ChristologyAnswer4Screen';
import ChristologyAnswer5Screen from './screens/ChristologyAnswer5Screen';
import ChristologyAnswer6Screen from './screens/ChristologyAnswer6Screen';
import ChristologyAnswer7Screen from './screens/ChristologyAnswer7Screen';
import ChristologyAnswer8Screen from './screens/ChristologyAnswer8Screen';
import ChristologyAnswer9Screen from './screens/ChristologyAnswer9Screen';
import ChristologyAnswer10Screen from './screens/ChristologyAnswer10Screen';
import ChristologyAnswer11Screen from './screens/ChristologyAnswer11Screen';
import ChristologyAnswer12Screen from './screens/ChristologyAnswer12Screen';
import ChristologyAnswer13Screen from './screens/ChristologyAnswer13Screen';
import ChristologyAnswer14Screen from './screens/ChristologyAnswer14Screen';
import ChristologyAnswer15Screen from './screens/ChristologyAnswer15Screen';
import ChristologyAnswer16Screen from './screens/ChristologyAnswer16Screen';
import ChristologyAnswer17Screen from './screens/ChristologyAnswer17Screen';
import ChristologyAnswer18Screen from './screens/ChristologyAnswer18Screen';
import ChristologyAnswer19Screen from './screens/ChristologyAnswer19Screen';
import ChristologyAnswer20Screen from './screens/ChristologyAnswer20Screen';
import GeneralFaithQuestionsScreen from './screens/GeneralFaithQuestionsScreen';
import GeneralFaithAnswer1Screen from './screens/GeneralFaithAnswer1Screen';
import GeneralFaithAnswer2Screen from './screens/GeneralFaithAnswer2Screen';
import GeneralFaithAnswer3Screen from './screens/GeneralFaithAnswer3Screen';
import GeneralFaithAnswer4Screen from './screens/GeneralFaithAnswer4Screen';
import GeneralFaithAnswer5Screen from './screens/GeneralFaithAnswer5Screen';
import GeneralFaithAnswer6Screen from './screens/GeneralFaithAnswer6Screen';
import GeneralFaithAnswer7Screen from './screens/GeneralFaithAnswer7Screen';
import GeneralFaithAnswer8Screen from './screens/GeneralFaithAnswer8Screen';
import GeneralFaithAnswer9Screen from './screens/GeneralFaithAnswer9Screen';
import GeneralFaithAnswer10Screen from './screens/GeneralFaithAnswer10Screen';
import GeneralFaithAnswer11Screen from './screens/GeneralFaithAnswer11Screen';
import GeneralFaithAnswer12Screen from './screens/GeneralFaithAnswer12Screen';
import GeneralFaithAnswer13Screen from './screens/GeneralFaithAnswer13Screen';
import GeneralFaithAnswer14Screen from './screens/GeneralFaithAnswer14Screen';
import GeneralFaithAnswer15Screen from './screens/GeneralFaithAnswer15Screen';
import GeneralFaithAnswer16Screen from './screens/GeneralFaithAnswer16Screen';
import GeneralFaithAnswer17Screen from './screens/GeneralFaithAnswer17Screen';
import AtheistAnswer1Screen from './screens/AtheistAnswer1Screen';
import AtheistAnswer2Screen from './screens/AtheistAnswer2Screen';
import AtheistAnswer3Screen from './screens/AtheistAnswer3Screen';
import AtheistAnswer4Screen from './screens/AtheistAnswer4Screen';
import AtheistAnswer5Screen from './screens/AtheistAnswer5Screen';
import AtheistAnswer6Screen from './screens/AtheistAnswer6Screen';
import AtheistAnswer7Screen from './screens/AtheistAnswer7Screen';
import AtheistAnswer8Screen from './screens/AtheistAnswer8Screen';
import AtheistAnswer9Screen from './screens/AtheistAnswer9Screen';
import AtheistAnswer10Screen from './screens/AtheistAnswer10Screen';
import AtheistAnswer11Screen from './screens/AtheistAnswer11Screen';
import AtheistAnswer12Screen from './screens/AtheistAnswer12Screen';
import AtheistAnswer13Screen from './screens/AtheistAnswer13Screen';
import AtheistAnswer14Screen from './screens/AtheistAnswer14Screen';
import AtheistAnswer15Screen from './screens/AtheistAnswer15Screen';
import AtheistAnswer16Screen from './screens/AtheistAnswer16Screen';
import AtheistAnswer17Screen from './screens/AtheistAnswer17Screen';
import AtheistAnswer18Screen from './screens/AtheistAnswer18Screen';
import AtheistAnswer19Screen from './screens/AtheistAnswer19Screen';
import AtheistAnswer20Screen from './screens/AtheistAnswer20Screen';
import AtheistAnswer21Screen from './screens/AtheistAnswer21Screen';
import AtheistAnswer22Screen from './screens/AtheistAnswer22Screen';
import AtheistAnswer23Screen from './screens/AtheistAnswer23Screen';
import AtheistAnswer24Screen from './screens/AtheistAnswer24Screen';
import AtheistAnswer25Screen from './screens/AtheistAnswer25Screen';
import AtheistAnswer26Screen from './screens/AtheistAnswer26Screen';
import AtheistAnswer27Screen from './screens/AtheistAnswer27Screen';
import AtheistAnswer28Screen from './screens/AtheistAnswer28Screen';
import OnlyJesusAnswer1Screen from './screens/OnlyJesusAnswer1Screen';
import OnlyJesusAnswer2Screen from './screens/OnlyJesusAnswer2Screen';
import OnlyJesusAnswer3Screen from './screens/OnlyJesusAnswer3Screen';
import OnlyJesusAnswer4Screen from './screens/OnlyJesusAnswer4Screen';
import OnlyJesusAnswer5Screen from './screens/OnlyJesusAnswer5Screen';
import OnlyJesusAnswer6Screen from './screens/OnlyJesusAnswer6Screen';
import OnlyJesusAnswer7Screen from './screens/OnlyJesusAnswer7Screen';
import OnlyJesusAnswer8Screen from './screens/OnlyJesusAnswer8Screen';
import OnlyJesusAnswer9Screen from './screens/OnlyJesusAnswer9Screen';
import OnlyJesusAnswer10Screen from './screens/OnlyJesusAnswer10Screen';
import OnlyJesusAnswer11Screen from './screens/OnlyJesusAnswer11Screen';
import OnlyJesusAnswer12Screen from './screens/OnlyJesusAnswer12Screen';
import OnlyJesusAnswer13Screen from './screens/OnlyJesusAnswer13Screen';
import OnlyJesusAnswer14Screen from './screens/OnlyJesusAnswer14Screen';
import OnlyJesusAnswer15Screen from './screens/OnlyJesusAnswer15Screen';
import IslamAnswer1Screen from './screens/IslamAnswer1Screen';
import IslamAnswer2Screen from './screens/IslamAnswer2Screen';
import IslamAnswer3Screen from './screens/IslamAnswer3Screen';
import IslamAnswer4Screen from './screens/IslamAnswer4Screen';
import IslamAnswer5Screen from './screens/IslamAnswer5Screen';
import IslamAnswer6Screen from './screens/IslamAnswer6Screen';
import IslamAnswer7Screen from './screens/IslamAnswer7Screen';
import IslamAnswer8Screen from './screens/IslamAnswer8Screen';
import IslamAnswer9Screen from './screens/IslamAnswer9Screen';
import IslamAnswer10Screen from './screens/IslamAnswer10Screen';
import IslamAnswer11Screen from './screens/IslamAnswer11Screen';
import IslamAnswer12Screen from './screens/IslamAnswer12Screen';
import IslamAnswer13Screen from './screens/IslamAnswer13Screen';
import IslamAnswer14Screen from './screens/IslamAnswer14Screen';
import IslamAnswer15Screen from './screens/IslamAnswer15Screen';
import IslamAnswer16Screen from './screens/IslamAnswer16Screen';
import IslamAnswer17Screen from './screens/IslamAnswer17Screen';
import IslamAnswer18Screen from './screens/IslamAnswer18Screen';
import IslamAnswer19Screen from './screens/IslamAnswer19Screen';
import IslamAnswer20Screen from './screens/IslamAnswer20Screen';
import IslamAnswer21Screen from './screens/IslamAnswer21Screen';
import IslamAnswer22Screen from './screens/IslamAnswer22Screen';
import IslamAnswer23Screen from './screens/IslamAnswer23Screen';
import IslamAnswer24Screen from './screens/IslamAnswer24Screen';
import IslamAnswer25Screen from './screens/IslamAnswer25Screen';
import IslamAnswer26Screen from './screens/IslamAnswer26Screen';
import IslamAnswer27Screen from './screens/IslamAnswer27Screen';
import IslamAnswer28Screen from './screens/IslamAnswer28Screen';
import IslamAnswer29Screen from './screens/IslamAnswer29Screen';
import IslamAnswer30Screen from './screens/IslamAnswer30Screen';
import IslamAnswer31Screen from './screens/IslamAnswer31Screen';
import IslamAnswer32Screen from './screens/IslamAnswer32Screen';
import IslamAnswer33Screen from './screens/IslamAnswer33Screen';
import IslamAnswer34Screen from './screens/IslamAnswer34Screen';
import IslamAnswer35Screen from './screens/IslamAnswer35Screen';
import IslamAnswer36Screen from './screens/IslamAnswer36Screen';
import IslamAnswer37Screen from './screens/IslamAnswer37Screen';
import IslamAnswer38Screen from './screens/IslamAnswer38Screen';
import IslamAnswer39Screen from './screens/IslamAnswer39Screen';
import IslamAnswer40Screen from './screens/IslamAnswer40Screen';
import IslamAnswer41Screen from './screens/IslamAnswer41Screen';
import IslamAnswer42Screen from './screens/IslamAnswer42Screen';
import IslamAnswer43Screen from './screens/IslamAnswer43Screen';
import IslamAnswer44Screen from './screens/IslamAnswer44Screen';
import IslamAnswer45Screen from './screens/IslamAnswer45Screen';
import IslamAnswer46Screen from './screens/IslamAnswer46Screen';
import IslamAnswer47Screen from './screens/IslamAnswer47Screen';
import IslamAnswer48Screen from './screens/IslamAnswer48Screen';
import IslamAnswer49Screen from './screens/IslamAnswer49Screen';
import ProtestantAnswer1Screen from './screens/ProtestantAnswer1Screen';
import ProtestantAnswer2Screen from './screens/ProtestantAnswer2Screen';
import ProtestantAnswer3Screen from './screens/ProtestantAnswer3Screen';
import ProtestantAnswer4Screen from './screens/ProtestantAnswer4Screen';
import ProtestantAnswer5Screen from './screens/ProtestantAnswer5Screen';
import ProtestantAnswer6Screen from './screens/ProtestantAnswer6Screen';
import ProtestantAnswer7Screen from './screens/ProtestantAnswer7Screen';
import ProtestantAnswer8Screen from './screens/ProtestantAnswer8Screen';
import ProtestantAnswer9Screen from './screens/ProtestantAnswer9Screen';
import ProtestantAnswer10Screen from './screens/ProtestantAnswer10Screen';
import ProtestantAnswer11Screen from './screens/ProtestantAnswer11Screen';
import ProtestantAnswer12Screen from './screens/ProtestantAnswer12Screen';
import ProtestantAnswer13Screen from './screens/ProtestantAnswer13Screen';
import ProtestantAnswer14Screen from './screens/ProtestantAnswer14Screen';
import ProtestantAnswer15Screen from './screens/ProtestantAnswer15Screen';
import ProtestantAnswer16Screen from './screens/ProtestantAnswer16Screen';
import ProtestantAnswer17Screen from './screens/ProtestantAnswer17Screen';
import ProtestantAnswer18Screen from './screens/ProtestantAnswer18Screen';
import ProtestantAnswer19Screen from './screens/ProtestantAnswer19Screen';
import ProtestantAnswer20Screen from './screens/ProtestantAnswer20Screen';
import ProtestantAnswer21Screen from './screens/ProtestantAnswer21Screen';
import ProtestantAnswer22Screen from './screens/ProtestantAnswer22Screen';
import ProtestantAnswer23Screen from './screens/ProtestantAnswer23Screen';
import ProtestantAnswer24Screen from './screens/ProtestantAnswer24Screen';
import ProtestantAnswer25Screen from './screens/ProtestantAnswer25Screen';
import ProtestantAnswer26Screen from './screens/ProtestantAnswer26Screen';
import ProtestantAnswer27Screen from './screens/ProtestantAnswer27Screen';
import ProtestantAnswer28Screen from './screens/ProtestantAnswer28Screen';
import ProtestantAnswer29Screen from './screens/ProtestantAnswer29Screen';
import ProtestantAnswer30Screen from './screens/ProtestantAnswer30Screen';
import ProtestantAnswer31Screen from './screens/ProtestantAnswer31Screen';
import ProtestantAnswer32Screen from './screens/ProtestantAnswer32Screen';
import ProtestantAnswer33Screen from './screens/ProtestantAnswer33Screen';
import ProtestantAnswer34Screen from './screens/ProtestantAnswer34Screen';
import ProtestantAnswer35Screen from './screens/ProtestantAnswer35Screen';
import ProtestantAnswer36Screen from './screens/ProtestantAnswer36Screen';
import ProtestantAnswer37Screen from './screens/ProtestantAnswer37Screen';
import ProtestantAnswer38Screen from './screens/ProtestantAnswer38Screen';
import ProtestantAnswer39Screen from './screens/ProtestantAnswer39Screen';
import ProtestantAnswer40Screen from './screens/ProtestantAnswer40Screen';
import ProtestantAnswer41Screen from './screens/ProtestantAnswer41Screen';
import ProtestantAnswer42Screen from './screens/ProtestantAnswer42Screen';
import ProtestantAnswer43Screen from './screens/ProtestantAnswer43Screen';
import DepartmentsScreen from './screens/DepartmentsScreen';
import AnnouncementsScreen from './screens/AnnouncementsScreen';
import ExecutiveOfficeScreen from './screens/ExecutiveOfficeScreen';
import EducationServiceScreen from './screens/EducationServiceScreen';
import LanguageServiceScreen from './screens/LanguageServiceScreen';
import MemberCareServiceScreen from './screens/MemberCareServiceScreen';
import BachCoordinatinServiceScreen from './screens/bach_coordinatinService';
import MezmurServiceScreen from './screens/MezmurServiceScreen';
import DevelopmentServiceScreen from './screens/DevelopmentServiceScreen';
import PropertyServiceScreen from './screens/PropertyServiceScreen';
import ProfessionAndCharityServiceScreen from './screens/professionandcharityservice';
import MonitoringServiceScreen from './screens/moniteringservice';
import AuditServiceScreen from './screens/auditservice';
import AlmesmayaScreen from './screens/AlmesmayaScreen';
import AmeHawaryatScreen from './screens/AmeHawaryatScreen';
import HereneosScreen from './screens/HereneosScreen';
import AtifosScreen from './screens/AtifosScreen';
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
import Matt2746Screen from './screens/Matt2746Screen';
import Eph13Screen from './screens/Eph13Screen';
import John146Screen from './screens/John146Screen';
import Heb57Screen from './screens/Heb57Screen';
import Heb924Screen from './screens/Heb924Screen';
import AcceptChristScreen from './screens/AcceptChristScreen';
import FallAndNatureScreen from './screens/FallAndNatureScreen';
import SalvationMeaningScreen from './screens/SalvationMeaningScreen';
import HowManIsSavedScreen from './screens/HowManIsSavedScreen';
import SalvationAspectsScreen from './screens/SalvationAspectsScreen';
import SacramentsAndSalvationScreen from './screens/SacramentsAndSalvationScreen';
import BaptismAndNewLifeScreen from './screens/BaptismAndNewLifeScreen';
import HolyCommunionLifeScreen from './screens/HolyCommunionLifeScreen';
import PillarTrinityScreen from './screens/PillarTrinityScreen';
import PillarIncarnationScreen from './screens/PillarIncarnationScreen';
import PillarBaptismScreen from './screens/PillarBaptismScreen';
import PillarCommunionScreen from './screens/PillarCommunionScreen';
import PillarResurrectionScreen from './screens/PillarResurrectionScreen';
import SacramentBaptismScreen from './screens/SacramentBaptismScreen';
import SacramentMeronScreen from './screens/SacramentMeronScreen';
import SacramentCommunionScreen from './screens/SacramentCommunionScreen';
import SacramentPriesthoodScreen from './screens/SacramentPriesthoodScreen';
import SacramentMatrimonyScreen from './screens/SacramentMatrimonyScreen';
import SacramentRepentanceScreen from './screens/SacramentRepentanceScreen';
import SacramentUnctionScreen from './screens/SacramentUnctionScreen';
import MaryPurityScreen from './screens/MaryPurityScreen';
import MaryOriginalSinScreen from './screens/MaryOriginalSinScreen';
import MaryVirginityScreen from './screens/MaryVirginityScreen';
import MaryTheotokosScreen from './screens/MaryTheotokosScreen';
import MaryBetrothedScreen from './screens/MaryBetrothedScreen';
import MaryFirstbornScreen from './screens/MaryFirstbornScreen';
import MaryBrothersScreen from './screens/MaryBrothersScreen';
import MaryIntercessionScreen from './screens/MaryIntercessionScreen';
import MaryWomanScreen from './screens/MaryWomanScreen';
import MaryInBibleScreen from './screens/MaryInBibleScreen';
import MaryDormitionScreen from './screens/MaryDormitionScreen';
import WhyChurchTeachesMaryScreen from './screens/WhyChurchTeachesMaryScreen';
import WhyKidaneMihretScreen from './screens/WhyKidaneMihretScreen';
import WomanOfRevelationScreen from './screens/WomanOfRevelationScreen';
import SaintsWhyLearnScreen from './screens/SaintsWhyLearnScreen';
import SaintsNaturalAndGraceHolinessScreen from './screens/SaintsNaturalAndGraceHolinessScreen';
import WhoAreSaintsScreen from './screens/WhoAreSaintsScreen';
import SaintsHonorInChurchScreen from './screens/SaintsHonorInChurchScreen';
import SaintsIntercessionInBodyScreen from './screens/SaintsIntercessionInBodyScreen';
import SaintsIntercessionInSoulScreen from './screens/SaintsIntercessionInSoulScreen';
import LivingDogBetterThanDeadLionScreen from './screens/LivingDogBetterThanDeadLionScreen';
import AngelsDoctrineScreen from './screens/AngelsDoctrineScreen';
import AngelsIntercessionScreen from './screens/AngelsIntercessionScreen';
import BowingToAngelsScreen from './screens/BowingToAngelsScreen';
import Rev1910Screen from './screens/Rev1910Screen';
import ChurchMeaningScreen from './screens/ChurchMeaningScreen';
import OneChurchScreen from './screens/OneChurchScreen';
import ChurchMysticalNamesScreen from './screens/ChurchMysticalNamesScreen';
import ChurchApostolicAgeScreen from './screens/ChurchApostolicAgeScreen';
import CouncilNiceaScreen from './screens/CouncilNiceaScreen';
import CouncilConstantinopleScreen from './screens/CouncilConstantinopleScreen';
import CouncilEphesusScreen from './screens/CouncilEphesusScreen';
import CouncilChalcedonScreen from './screens/CouncilChalcedonScreen';
import TrueChurchVoiceScreen from './screens/TrueChurchVoiceScreen';
import OrderLiturgyScreen from './screens/OrderLiturgyScreen';
import OrderProstrationScreen from './screens/OrderProstrationScreen';
import OrderFastingScreen from './screens/OrderFastingScreen';
import OrderHolyWaterScreen from './screens/OrderHolyWaterScreen';
import OrderSubaeScreen from './screens/OrderSubaeScreen';
import OrderHolyIconsScreen from './screens/OrderHolyIconsScreen';
import OrderFaithAndWorksScreen from './screens/OrderFaithAndWorksScreen';
import OrderVowsScreen from './screens/OrderVowsScreen';
import OrderFeastsScreen from './screens/OrderFeastsScreen';
import OrderAlmsScreen from './screens/OrderAlmsScreen';
import OrderTsewaMahberScreen from './screens/OrderTsewaMahberScreen';
import OrderIncenseScreen from './screens/OrderIncenseScreen';
import OrderLampsScreen from './screens/OrderLampsScreen';
import TabotInNewTestamentScreen from './screens/TabotInNewTestamentScreen';
import TabotOriginScreen from './screens/TabotOriginScreen';
import TabotSaintsNamesScreen from './screens/TabotSaintsNamesScreen';
import BibleHistoryScreen from './screens/BibleHistoryScreen';
import BibleCanonScreen from './screens/BibleCanonScreen';
import OldTestamentBooksScreen from './screens/OldTestamentBooksScreen';
import NewTestamentBooksScreen from './screens/NewTestamentBooksScreen';
import OrthodoxBibleUnderstandingScreen from './screens/OrthodoxBibleUnderstandingScreen';
import ApocryphaHolyTraditionScreen from './screens/ApocryphaHolyTraditionScreen';
import ApocryphaBooksScreen from './screens/ApocryphaBooksScreen';
import ZenaAbewScreen from './screens/ZenaAbewScreen';
import MonasticBooksScreen from './screens/MonasticBooksScreen';
import GedlatScreen from './screens/GedlatScreen';
import DersanatScreen from './screens/DersanatScreen';
import SenkesarScreen from './screens/SenkesarScreen';
import ChristByHisCrossScreen from './screens/ChristByHisCrossScreen';
import HonorToHolyCrossScreen from './screens/HonorToHolyCrossScreen';
import SignOfTheCrossScreen from './screens/SignOfTheCrossScreen';
import KissingTheCrossScreen from './screens/KissingTheCrossScreen';
import BlessingWithCrossScreen from './screens/BlessingWithCrossScreen';
import MaatebScreen from './screens/MaatebScreen';
import CrossKillerOfFatherScreen from './screens/CrossKillerOfFatherScreen';
import SalvationQuestionsScreen from './screens/SalvationQuestionsScreen';
import SalvationAnswer1Screen from './screens/SalvationAnswer1Screen';
import SalvationAnswer2Screen from './screens/SalvationAnswer2Screen';
import SalvationAnswer3Screen from './screens/SalvationAnswer3Screen';
import SalvationAnswer4Screen from './screens/SalvationAnswer4Screen';
import SalvationAnswer5Screen from './screens/SalvationAnswer5Screen';
import SalvationAnswer6Screen from './screens/SalvationAnswer6Screen';
import SalvationAnswer7Screen from './screens/SalvationAnswer7Screen';
import SalvationAnswer8Screen from './screens/SalvationAnswer8Screen';
import SalvationAnswer9Screen from './screens/SalvationAnswer9Screen';
import SalvationAnswer10Screen from './screens/SalvationAnswer10Screen';
import SalvationAnswer11Screen from './screens/SalvationAnswer11Screen';
import SalvationAnswer12Screen from './screens/SalvationAnswer12Screen';
import SalvationAnswer13Screen from './screens/SalvationAnswer13Screen';
import SalvationAnswer14Screen from './screens/SalvationAnswer14Screen';
import MaryQuestionsScreen from './screens/MaryQuestionsScreen';
import MaryAnswer1Screen from './screens/MaryAnswer1Screen';
import MaryAnswer2Screen from './screens/MaryAnswer2Screen';
import MaryAnswer3Screen from './screens/MaryAnswer3Screen';
import MaryAnswer4Screen from './screens/MaryAnswer4Screen';
import MaryAnswer5Screen from './screens/MaryAnswer5Screen';
import MaryAnswer6Screen from './screens/MaryAnswer6Screen';
import MaryAnswer7Screen from './screens/MaryAnswer7Screen';
import MaryAnswer8Screen from './screens/MaryAnswer8Screen';
import MaryAnswer9Screen from './screens/MaryAnswer9Screen';
import MaryAnswer10Screen from './screens/MaryAnswer10Screen';
import MaryAnswer11Screen from './screens/MaryAnswer11Screen';
import MaryAnswer12Screen from './screens/MaryAnswer12Screen';
import SaintsQuestionsScreen from './screens/SaintsQuestionsScreen';
import SaintsAnswer1Screen from './screens/SaintsAnswer1Screen';
import SaintsAnswer2Screen from './screens/SaintsAnswer2Screen';
import SaintsAnswer3Screen from './screens/SaintsAnswer3Screen';
import SaintsAnswer4Screen from './screens/SaintsAnswer4Screen';
import SaintsAnswer5Screen from './screens/SaintsAnswer5Screen';
import SaintsAnswer6Screen from './screens/SaintsAnswer6Screen';
import SaintsAnswer7Screen from './screens/SaintsAnswer7Screen';
import SaintsAnswer8Screen from './screens/SaintsAnswer8Screen';
import SaintsAnswer9Screen from './screens/SaintsAnswer9Screen';
import ChurchQuestionsScreen from './screens/ChurchQuestionsScreen';
import ChurchAnswer1Screen from './screens/ChurchAnswer1Screen';
import ChurchAnswer2Screen from './screens/ChurchAnswer2Screen';
import ChurchAnswer3Screen from './screens/ChurchAnswer3Screen';
import ChurchAnswer4Screen from './screens/ChurchAnswer4Screen';
import ChurchAnswer5Screen from './screens/ChurchAnswer5Screen';
import ChurchAnswer6Screen from './screens/ChurchAnswer6Screen';
import ChurchAnswer7Screen from './screens/ChurchAnswer7Screen';
import ChurchAnswer8Screen from './screens/ChurchAnswer8Screen';
import ChurchAnswer9Screen from './screens/ChurchAnswer9Screen';
import ChurchAnswer10Screen from './screens/ChurchAnswer10Screen';
import ChurchAnswer11Screen from './screens/ChurchAnswer11Screen';
import GedlatDersanatQuestionsScreen from './screens/GedlatDersanatQuestionsScreen';
import GedlatDersanatAnswer1Screen from './screens/GedlatDersanatAnswer1Screen';
import GedlatDersanatAnswer2Screen from './screens/GedlatDersanatAnswer2Screen';
import GedlatDersanatAnswer3Screen from './screens/GedlatDersanatAnswer3Screen';
import GedlatDersanatAnswer4Screen from './screens/GedlatDersanatAnswer4Screen';
import GedlatDersanatAnswer5Screen from './screens/GedlatDersanatAnswer5Screen';
import GedlatDersanatAnswer6Screen from './screens/GedlatDersanatAnswer6Screen';
import GedlatDersanatAnswer7Screen from './screens/GedlatDersanatAnswer7Screen';
import GedlatDersanatAnswer8Screen from './screens/GedlatDersanatAnswer8Screen';
import GedlatDersanatAnswer9Screen from './screens/GedlatDersanatAnswer9Screen';
import GedlatDersanatAnswer10Screen from './screens/GedlatDersanatAnswer10Screen';
import GedlatDersanatAnswer11Screen from './screens/GedlatDersanatAnswer11Screen';
import GedlatDersanatAnswer12Screen from './screens/GedlatDersanatAnswer12Screen';
import GedlatDersanatAnswer13Screen from './screens/GedlatDersanatAnswer13Screen';
import GedlatDersanatAnswer14Screen from './screens/GedlatDersanatAnswer14Screen';
import GedlatDersanatAnswer15Screen from './screens/GedlatDersanatAnswer15Screen';
import GedlatDersanatAnswer16Screen from './screens/GedlatDersanatAnswer16Screen';
import PrayerQuestionsScreen from './screens/PrayerQuestionsScreen';
import PrayerAnswer1Screen from './screens/PrayerAnswer1Screen';
import PrayerAnswer2Screen from './screens/PrayerAnswer2Screen';
import PrayerAnswer3Screen from './screens/PrayerAnswer3Screen';
import PrayerAnswer4Screen from './screens/PrayerAnswer4Screen';
import PrayerAnswer5Screen from './screens/PrayerAnswer5Screen';
import PrayerAnswer6Screen from './screens/PrayerAnswer6Screen';
import PrayerAnswer7Screen from './screens/PrayerAnswer7Screen';
import PrayerAnswer8Screen from './screens/PrayerAnswer8Screen';
import PrayerAnswer9Screen from './screens/PrayerAnswer9Screen';
import PrayerAnswer10Screen from './screens/PrayerAnswer10Screen';
import PrayerAnswer11Screen from './screens/PrayerAnswer11Screen';
import PrayerAnswer12Screen from './screens/PrayerAnswer12Screen';
import CommunionQuestionsScreen from './screens/CommunionQuestionsScreen';
import CommunionAnswer1Screen from './screens/CommunionAnswer1Screen';
import CommunionAnswer2Screen from './screens/CommunionAnswer2Screen';
import CommunionAnswer3Screen from './screens/CommunionAnswer3Screen';
import CommunionAnswer4Screen from './screens/CommunionAnswer4Screen';
import CommunionAnswer5Screen from './screens/CommunionAnswer5Screen';
import CommunionAnswer6Screen from './screens/CommunionAnswer6Screen';
import CommunionAnswer7Screen from './screens/CommunionAnswer7Screen';
import CommunionAnswer8Screen from './screens/CommunionAnswer8Screen';
import CommunionAnswer9Screen from './screens/CommunionAnswer9Screen';
import CommunionAnswer10Screen from './screens/CommunionAnswer10Screen';
import CommunionAnswer11Screen from './screens/CommunionAnswer11Screen';
import CommunionAnswer12Screen from './screens/CommunionAnswer12Screen';
import CommunionAnswer13Screen from './screens/CommunionAnswer13Screen';
import RepentanceQuestionsScreen from './screens/RepentanceQuestionsScreen';
import RepentanceAnswer1Screen from './screens/RepentanceAnswer1Screen';
import RepentanceAnswer2Screen from './screens/RepentanceAnswer2Screen';
import RepentanceAnswer3Screen from './screens/RepentanceAnswer3Screen';
import RepentanceAnswer4Screen from './screens/RepentanceAnswer4Screen';
import RepentanceAnswer5Screen from './screens/RepentanceAnswer5Screen';
import RepentanceAnswer6Screen from './screens/RepentanceAnswer6Screen';
import BaptismQuestionsScreen from './screens/BaptismQuestionsScreen';
import BaptismAnswer1Screen from './screens/BaptismAnswer1Screen';
import BaptismAnswer2Screen from './screens/BaptismAnswer2Screen';
import BaptismAnswer3Screen from './screens/BaptismAnswer3Screen';
import BaptismAnswer4Screen from './screens/BaptismAnswer4Screen';
import BaptismAnswer5Screen from './screens/BaptismAnswer5Screen';
import BaptismAnswer6Screen from './screens/BaptismAnswer6Screen';
import HaymanoteAbewScreen from './screens/HaymanoteAbewScreen';
import BegenaAdminScreen from './screens/BegenaAdminScreen';

import explicitRouteNames from './explicitRouteNames';
import TselotZezewetrScreen from './screens/TselotZezewetrScreen';
import YewedswaMelaektScreen from './screens/YewedswaMelaektScreen';
import WeeklyQuizScreen from './screens/WeeklyQuizScreen';
import QuizPlayScreen from './screens/QuizPlayScreen';

import BibleStudyHomeScreen from './screens/bibleStudy/BibleStudyHomeScreen';
import BookListScreen from './screens/bibleStudy/BookListScreen';
import IntroChaptersScreen from './screens/bibleStudy/IntroChaptersScreen';
import IntroReaderScreen from './screens/bibleStudy/IntroReaderScreen';
import BookStudyScreen from './screens/bibleStudy/BookStudyScreen';


const Stack = createNativeStackNavigator();
const EXACT_HAYMANOTE_TITLE = 'ሃይማኖት አበው';

// Centered header used by the teaching list screens (light / dark aware)
const makeListHeader = (isDark) => (title) => ({
  title,
  headerTitleAlign: 'center',
  headerShadowVisible: false,
  headerStyle: { backgroundColor: isDark ? '#1E1E1E' : '#F7F9FA' },
  headerTintColor: isDark ? '#EEEEEE' : '#1B2430',
  headerTitleStyle: { fontWeight: '800', fontSize: 18 },
});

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
  { id: '3', title: 'ዕቅበተ እምነት (የኬዝ መመዝገቢያ)', icon: 'shield-check', screen: 'CaseForm' },
  { id: '7', title: 'ኦርቶዶክሳዊ መልሶች', icon: 'help-circle-outline', screen: 'OrthodoxAnswers' },
  { id: '8', title: EXACT_HAYMANOTE_TITLE, icon: 'book-cross', screen: 'HaymanoteAbew' },
  { id: '6', title: 'መሠረታዊ ትምህርቶች', icon: 'book-open-variant', screen: 'Books' },
  { id: '12', title: 'ጥያቄ አለዎት(ሀሳብና አስተያየት)?', icon: 'comment-question-outline', screen: 'Feedback' },
  { id: '2', title: 'አዲስ ተመዝጋቢ', icon: 'account-plus', screen: 'Register' },
  { id: '4', title: 'ክፍላትና አገልግሎቶች', icon: 'grid', screen: 'Departments' },
  { id: '5', title: 'ማስታወቂያ', icon: 'bullhorn', screen: 'Announcements' },
  { id: '9', title: 'መዝሙራት', icon: 'music-note', screen: 'Hymns' },
  { id: '10', title: 'ግቢ ጉባኤውን ለመረዳት', icon: 'hand-heart', screen: 'Support' },
  { id: '14', title: 'ስለ ማኅበረ ቅዱሳን', icon: 'account-group', screen: 'AboutMahibereKidusan' },
  { id: '15', title: 'የሳምንቱ መንፈሳዊ ጥያቄዎች', icon: 'head-question-outline', screen: 'WeeklyQuiz' },
  { id: '11', title: 'የግቢ ጉባኤውን ታሪክ እና ደረጃ', icon: 'history', screen: 'History' },
  { id: '13', title: 'የግቢ ጉባዬ አብነት', icon: 'book-open-page-variant', screen: 'Abnet' },
  { id: '16', title: 'የመጽሐፍ ቅዱስ ጥናት', icon: 'book-search-outline', screen: 'BibleStudy' },
];

function HomeScreen({ navigation, userId }) {
  // Dark mode comes from the shared theme context
  const { isDarkMode, setIsDarkMode } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);

  const dynamicStyles = {
    bgContainer: isDarkMode ? '#121212' : '#FAF9F6',
    cardBg: isDarkMode ? '#1E1E1E' : '#FFF',
    textColor: isDarkMode ? '#FFF' : '#111',
    iconCircleBg: isDarkMode ? '#2A3A38' : '#E0F2F1',
    iconColor: isDarkMode ? '#80CBC4' : '#004D40',
  };

  const handlePress = (screen, title) => {
    if (screen === 'WeeklyQuiz') {
      navigation.navigate('WeeklyQuiz');
    } else if (screen === 'About') {
      navigation.navigate('About', { userId });
    } else if (screen === 'Register') {
      navigation.navigate('Register', { userId });
    } else if (screen === 'History') {
      navigation.navigate('History', { userId });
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
    } else if (screen === 'AboutMahibereKidusan') {
      navigation.navigate('AboutMahibereKidusan');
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
    } else if (screen === 'BibleStudy') {
  navigation.navigate('BibleStudyHome');
    } else {
      alert(title + ' ገጽ በቅርብ ቀን ይዘጋጃል!');
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: dynamicStyles.bgContainer }]} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#004D40" />

      {/* Top Header Bar */}
      <View style={styles.headerBar}>
        <TouchableOpacity style={styles.menuButton} onPress={() => setModalVisible(true)}>
          <MaterialCommunityIcons name="menu" size={28} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerBarTitle}>ወልቂጤ ዩኒቨርሲቲ ግቢ ጉባኤ</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Welcome Banner */}
        <View style={styles.welcomeBanner}>
          <Image
            source={require('./assets/gibGubaye.jpg')}
            style={styles.bgImageAbsolute}
            resizeMode="cover"
          />

          <View style={styles.bannerContent}>
            <View style={styles.logoWrapper}>
              <Image
                source={require('./assets/wku-logo.jpg')}
                style={styles.logoImage}
                resizeMode="contain"
              />
            </View>

            <Text style={styles.amharicWelcome}>ወልቂጤ ዩኒቨርሲቲ ግቢ ጉባኤ</Text>

            <Text style={styles.englishWelcome}>
              WELCOME TO WOLKITE UNIVERSITY GIBI GUBAYE SERVICE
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
                  <MaterialCommunityIcons name={item.icon} size={28} color={dynamicStyles.iconColor} />
                </View>
                <Text style={[styles.cardTitle, { color: dynamicStyles.textColor }]} numberOfLines={2}>
                  {item.title}
                </Text>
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

function AppNavigator() {
  const { isDarkMode, setIsDarkMode } = useTheme();
  const userId = useActiveUserId();
  const listHeader = makeListHeader(isDarkMode);

  // Ask for notification permission and re-apply saved reminders + the Friday reminder on every app start
  useEffect(() => {
    initNotifications();
  }, []);

  const baseTheme = isDarkMode ? DarkTheme : DefaultTheme;
  const navTheme = {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      background: isDarkMode ? '#121212' : '#FAF9F6',
      card: isDarkMode ? '#00332C' : '#004D40',
      text: '#FFFFFF',
    },
  };

  return (
    <NavigationContainer key={isDarkMode ? 'dark' : 'light'} theme={navTheme}>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={({ route }) => ({
          headerStyle: { backgroundColor: isDarkMode ? '#00332C' : '#004D40' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
          contentStyle: { backgroundColor: isDarkMode ? '#121212' : '#FAF9F6' },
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
            {(props) => <HomeScreen {...props} userId={userId} />}
          </Stack.Screen>

          <Stack.Screen name="WeeklyQuiz" component={WeeklyQuizScreen} options={{ title: 'የሳምንቱ መንፈሳዊ ጥያቄዎች' }} />
          <Stack.Screen name="QuizPlay" component={QuizPlayScreen} options={({ route }) => ({ title: `ክፍል ${route.params.partNumber}` })} />
          <Stack.Screen name="About" component={AboutScreen} options={{ title: 'ስለ ወልቂጤ ዩኒቨርሲቲ' }} />
          <Stack.Screen name="AboutMahibereKidusan" component={AboutMahibereKidusanScreen} options={{ title: 'ስለ ማኅበረ ቅዱሳን' }} />
          <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'አዲስ ተመዝጋቢ' }} />
          <Stack.Screen
            name="History"
            component={HistoryScreen}
            options={({ navigation }) => ({
              title: 'ታሪክ እና ደረጃ',
              headerRight: () => (
                <TouchableOpacity onPress={() => navigation.navigate('Login')} accessibilityLabel="Login">
                  <MaterialCommunityIcons name="account-circle" size={28} color="#FFF" />
                </TouchableOpacity>
              ),
            })}
          />
          <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'መግቢያ' }} />
          <Stack.Screen name="ReportEditor" component={ReportEditorScreen} options={{ title: 'የዓመት ሪፖርት' }} />
          <Stack.Screen name="CaseForm" component={CaseFormScreen} options={{ title: 'የኬዝ መመዝገቢያ ፎርም' }} />
          <Stack.Screen name="WolkiteInfo" component={WolkiteInfoScreen} options={{ title: 'ስለ ወልቂጤ ዩኒቨርሲቲ' }} />
          <Stack.Screen name="Support" component={SupportScreen} options={{ title: 'ግቢ ጉባኤውን ለመረዳት' }} />
          <Stack.Screen name="Feedback" component={QuestionSupportScreen} options={{ title: 'ጥያቄ አለዎት(ሀሳብና አስተያየት)?' }} />
          <Stack.Screen name="MehareneAb" component={MehareneAbScreen} options={{ title: 'መሐረነ አብ' }} />
          <Stack.Screen name="OrthodoxAnswers" component={OrthodoxAnswersScreen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantQuestions" component={ProtestantQuestionsScreen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamQuestions" component={IslamQuestionsScreen} options={{ headerShown: false }} />
          <Stack.Screen name="OnlyJesusQuestions" component={OnlyJesusQuestionsScreen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistQuestions" component={AtheistQuestionsScreen} options={{ headerShown: false }} />
          {/* በትምህርተ ሥላሴ ላይ የሚነሱ ጥያቄዎች */}
          <Stack.Screen name="TrinityQuestions" component={TrinityQuestionsScreen} options={{ headerShown: false }} />
          <Stack.Screen name="TrinityAnswer1" component={TrinityAnswer1Screen} options={{ headerShown: false }} />
          <Stack.Screen name="TrinityAnswer2" component={TrinityAnswer2Screen} options={{ headerShown: false }} />
          <Stack.Screen name="TrinityAnswer3" component={TrinityAnswer3Screen} options={{ headerShown: false }} />
          <Stack.Screen name="TrinityAnswer4" component={TrinityAnswer4Screen} options={{ headerShown: false }} />
          <Stack.Screen name="TrinityAnswer5" component={TrinityAnswer5Screen} options={{ headerShown: false }} />
          <Stack.Screen name="TrinityAnswer6" component={TrinityAnswer6Screen} options={{ headerShown: false }} />
          <Stack.Screen name="TrinityAnswer7" component={TrinityAnswer7Screen} options={{ headerShown: false }} />
          <Stack.Screen name="TrinityAnswer8" component={TrinityAnswer8Screen} options={{ headerShown: false }} />
          <Stack.Screen name="TrinityAnswer9" component={TrinityAnswer9Screen} options={{ headerShown: false }} />
          <Stack.Screen name="TrinityAnswer10" component={TrinityAnswer10Screen} options={{ headerShown: false }} />
          <Stack.Screen name="TrinityAnswer11" component={TrinityAnswer11Screen} options={{ headerShown: false }} />
          <Stack.Screen name="TrinityAnswer12" component={TrinityAnswer12Screen} options={{ headerShown: false }} />
          <Stack.Screen name="TrinityAnswer13" component={TrinityAnswer13Screen} options={{ headerShown: false }} />
          <Stack.Screen name="TrinityAnswer14" component={TrinityAnswer14Screen} options={{ headerShown: false }} />
          {/* በነገረ ክርስቶስ ላይ የሚነሱ ጥያቄዎች */}
          <Stack.Screen name="ChristologyQuestions" component={ChristologyQuestionsScreen} options={{ headerShown: false }} />
          <Stack.Screen name="ChristologyAnswer1" component={ChristologyAnswer1Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChristologyAnswer2" component={ChristologyAnswer2Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChristologyAnswer3" component={ChristologyAnswer3Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChristologyAnswer4" component={ChristologyAnswer4Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChristologyAnswer5" component={ChristologyAnswer5Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChristologyAnswer6" component={ChristologyAnswer6Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChristologyAnswer7" component={ChristologyAnswer7Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChristologyAnswer8" component={ChristologyAnswer8Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChristologyAnswer9" component={ChristologyAnswer9Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChristologyAnswer10" component={ChristologyAnswer10Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChristologyAnswer11" component={ChristologyAnswer11Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChristologyAnswer12" component={ChristologyAnswer12Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChristologyAnswer13" component={ChristologyAnswer13Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChristologyAnswer14" component={ChristologyAnswer14Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChristologyAnswer15" component={ChristologyAnswer15Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChristologyAnswer16" component={ChristologyAnswer16Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChristologyAnswer17" component={ChristologyAnswer17Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChristologyAnswer18" component={ChristologyAnswer18Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChristologyAnswer19" component={ChristologyAnswer19Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChristologyAnswer20" component={ChristologyAnswer20Screen} options={{ headerShown: false }} />
          {/* ሃይማኖትና እምነት ላይ የሚነሱ አጠቃላይ ጥያቄዎች */}
          <Stack.Screen name="GeneralFaithQuestions" component={GeneralFaithQuestionsScreen} options={{ headerShown: false }} />
          <Stack.Screen name="GeneralFaithAnswer1" component={GeneralFaithAnswer1Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GeneralFaithAnswer2" component={GeneralFaithAnswer2Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GeneralFaithAnswer3" component={GeneralFaithAnswer3Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GeneralFaithAnswer4" component={GeneralFaithAnswer4Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GeneralFaithAnswer5" component={GeneralFaithAnswer5Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GeneralFaithAnswer6" component={GeneralFaithAnswer6Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GeneralFaithAnswer7" component={GeneralFaithAnswer7Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GeneralFaithAnswer8" component={GeneralFaithAnswer8Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GeneralFaithAnswer9" component={GeneralFaithAnswer9Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GeneralFaithAnswer10" component={GeneralFaithAnswer10Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GeneralFaithAnswer11" component={GeneralFaithAnswer11Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GeneralFaithAnswer12" component={GeneralFaithAnswer12Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GeneralFaithAnswer13" component={GeneralFaithAnswer13Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GeneralFaithAnswer14" component={GeneralFaithAnswer14Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GeneralFaithAnswer15" component={GeneralFaithAnswer15Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GeneralFaithAnswer16" component={GeneralFaithAnswer16Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GeneralFaithAnswer17" component={GeneralFaithAnswer17Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer1" component={AtheistAnswer1Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer2" component={AtheistAnswer2Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer3" component={AtheistAnswer3Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer4" component={AtheistAnswer4Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer5" component={AtheistAnswer5Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer6" component={AtheistAnswer6Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer7" component={AtheistAnswer7Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer8" component={AtheistAnswer8Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer9" component={AtheistAnswer9Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer10" component={AtheistAnswer10Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer11" component={AtheistAnswer11Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer12" component={AtheistAnswer12Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer13" component={AtheistAnswer13Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer14" component={AtheistAnswer14Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer15" component={AtheistAnswer15Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer16" component={AtheistAnswer16Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer17" component={AtheistAnswer17Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer18" component={AtheistAnswer18Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer19" component={AtheistAnswer19Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer20" component={AtheistAnswer20Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer21" component={AtheistAnswer21Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer22" component={AtheistAnswer22Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer23" component={AtheistAnswer23Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer24" component={AtheistAnswer24Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer25" component={AtheistAnswer25Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer26" component={AtheistAnswer26Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer27" component={AtheistAnswer27Screen} options={{ headerShown: false }} />
          <Stack.Screen name="AtheistAnswer28" component={AtheistAnswer28Screen} options={{ headerShown: false }} />
          <Stack.Screen name="OnlyJesusAnswer1" component={OnlyJesusAnswer1Screen} options={listHeader('ኦርቶዶክሳዊ መልሶች')} />
          <Stack.Screen name="OnlyJesusAnswer2" component={OnlyJesusAnswer2Screen} options={listHeader('ኦርቶዶክሳዊ መልሶች')} />
          <Stack.Screen name="OnlyJesusAnswer3" component={OnlyJesusAnswer3Screen} options={listHeader('ኦርቶዶክሳዊ መልሶች')} />
          <Stack.Screen name="OnlyJesusAnswer4" component={OnlyJesusAnswer4Screen} options={listHeader('ኦርቶዶክሳዊ መልሶች')} />
          <Stack.Screen name="OnlyJesusAnswer5" component={OnlyJesusAnswer5Screen} options={listHeader('ኦርቶዶክሳዊ መልሶች')} />
          <Stack.Screen name="OnlyJesusAnswer6" component={OnlyJesusAnswer6Screen} options={listHeader('ኦርቶዶክሳዊ መልሶች')} />
          <Stack.Screen name="OnlyJesusAnswer7" component={OnlyJesusAnswer7Screen} options={listHeader('ኦርቶዶክሳዊ መልሶች')} />
          <Stack.Screen name="OnlyJesusAnswer8" component={OnlyJesusAnswer8Screen} options={listHeader('ኦርቶዶክሳዊ መልሶች')} />
          <Stack.Screen name="OnlyJesusAnswer9" component={OnlyJesusAnswer9Screen} options={listHeader('ኦርቶዶክሳዊ መልሶች')} />
          <Stack.Screen name="OnlyJesusAnswer10" component={OnlyJesusAnswer10Screen} options={listHeader('ኦርቶዶክሳዊ መልሶች')} />
          <Stack.Screen name="OnlyJesusAnswer11" component={OnlyJesusAnswer11Screen} options={listHeader('ኦርቶዶክሳዊ መልሶች')} />
          <Stack.Screen name="OnlyJesusAnswer12" component={OnlyJesusAnswer12Screen} options={listHeader('ኦርቶዶክሳዊ መልሶች')} />
          <Stack.Screen name="OnlyJesusAnswer13" component={OnlyJesusAnswer13Screen} options={listHeader('ኦርቶዶክሳዊ መልሶች')} />
          <Stack.Screen name="OnlyJesusAnswer14" component={OnlyJesusAnswer14Screen} options={listHeader('ኦርቶዶክሳዊ መልሶች')} />
          <Stack.Screen name="OnlyJesusAnswer15" component={OnlyJesusAnswer15Screen} options={listHeader('ኦርቶዶክሳዊ መልሶች')} />
          <Stack.Screen name="IslamAnswer1" component={IslamAnswer1Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer2" component={IslamAnswer2Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer3" component={IslamAnswer3Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer4" component={IslamAnswer4Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer5" component={IslamAnswer5Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer6" component={IslamAnswer6Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer7" component={IslamAnswer7Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer8" component={IslamAnswer8Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer9" component={IslamAnswer9Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer10" component={IslamAnswer10Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer11" component={IslamAnswer11Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer12" component={IslamAnswer12Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer13" component={IslamAnswer13Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer14" component={IslamAnswer14Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer15" component={IslamAnswer15Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer16" component={IslamAnswer16Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer17" component={IslamAnswer17Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer18" component={IslamAnswer18Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer19" component={IslamAnswer19Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer20" component={IslamAnswer20Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer21" component={IslamAnswer21Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer22" component={IslamAnswer22Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer23" component={IslamAnswer23Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer24" component={IslamAnswer24Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer25" component={IslamAnswer25Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer26" component={IslamAnswer26Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer27" component={IslamAnswer27Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer28" component={IslamAnswer28Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer29" component={IslamAnswer29Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer30" component={IslamAnswer30Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer31" component={IslamAnswer31Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer32" component={IslamAnswer32Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer33" component={IslamAnswer33Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer34" component={IslamAnswer34Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer35" component={IslamAnswer35Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer36" component={IslamAnswer36Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer37" component={IslamAnswer37Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer38" component={IslamAnswer38Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer39" component={IslamAnswer39Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer40" component={IslamAnswer40Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer41" component={IslamAnswer41Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer42" component={IslamAnswer42Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer43" component={IslamAnswer43Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer44" component={IslamAnswer44Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer45" component={IslamAnswer45Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer46" component={IslamAnswer46Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer47" component={IslamAnswer47Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer48" component={IslamAnswer48Screen} options={{ headerShown: false }} />
          <Stack.Screen name="IslamAnswer49" component={IslamAnswer49Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer1" component={ProtestantAnswer1Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer2" component={ProtestantAnswer2Screen} options={listHeader('ኦርቶዶክሳዊ መልሶች')} />
          <Stack.Screen name="ProtestantAnswer3" component={ProtestantAnswer3Screen} options={listHeader('ኦርቶዶክሳዊ መልሶች')} />
          <Stack.Screen name="ProtestantAnswer4" component={ProtestantAnswer4Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer5" component={ProtestantAnswer5Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer6" component={ProtestantAnswer6Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer7" component={ProtestantAnswer7Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer8" component={ProtestantAnswer8Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer9" component={ProtestantAnswer9Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer10" component={ProtestantAnswer10Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer11" component={ProtestantAnswer11Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer12" component={ProtestantAnswer12Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer13" component={ProtestantAnswer13Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer14" component={ProtestantAnswer14Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer15" component={ProtestantAnswer15Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer16" component={ProtestantAnswer16Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer17" component={ProtestantAnswer17Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer18" component={ProtestantAnswer18Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer19" component={ProtestantAnswer19Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer20" component={ProtestantAnswer20Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer21" component={ProtestantAnswer21Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer22" component={ProtestantAnswer22Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer23" component={ProtestantAnswer23Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer24" component={ProtestantAnswer24Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer25" component={ProtestantAnswer25Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer26" component={ProtestantAnswer26Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer27" component={ProtestantAnswer27Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer28" component={ProtestantAnswer28Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer29" component={ProtestantAnswer29Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer30" component={ProtestantAnswer30Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer31" component={ProtestantAnswer31Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer32" component={ProtestantAnswer32Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer33" component={ProtestantAnswer33Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer34" component={ProtestantAnswer34Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer35" component={ProtestantAnswer35Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer36" component={ProtestantAnswer36Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer37" component={ProtestantAnswer37Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer38" component={ProtestantAnswer38Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer39" component={ProtestantAnswer39Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer40" component={ProtestantAnswer40Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer41" component={ProtestantAnswer41Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer42" component={ProtestantAnswer42Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ProtestantAnswer43" component={ProtestantAnswer43Screen} options={{ headerShown: false }} />
          <Stack.Screen name="HaymanoteAbew" options={{ title: EXACT_HAYMANOTE_TITLE, headerStyle: { backgroundColor: isDarkMode ? '#141C36' : '#1F2F5C' } }}>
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
          <Stack.Screen name="Departments" component={DepartmentsScreen} options={{ title: 'የግቢ ጉባኤ ክፍላትና አገልግሎቶች' }} />
          <Stack.Screen name="Announcements" component={AnnouncementsScreen} options={{ title: 'ማስታወቂያዎች' }} />
          <Stack.Screen name="Hymns" component={MezmuratMenuScreen} options={{ title: 'መዝሙራት' }} />
          <Stack.Screen name="AbnetMenu" component={AbnetMenuScreen} options={{ title: abnetMenuTitle('AbnetMenu') }} />
          <Stack.Screen name="AbnetLessons" component={AbnetMenuScreen} options={{ title: abnetMenuTitle('AbnetLessons') }} />
          <Stack.Screen name="ZeweterTselot" component={AbnetMenuScreen} options={{ title: abnetMenuTitle('ZeweterTselot') }} />
          <Stack.Screen name="AbnetZemaLessons" component={AbnetMenuScreen} options={{ title: abnetMenuTitle('AbnetZemaLessons') }} />
          <Stack.Screen name="AbnetZemaBooks" component={AbnetMenuScreen} options={{ title: abnetMenuTitle('AbnetZemaBooks') }} />
          <Stack.Screen name="AbnetZemaOther" component={AbnetMenuScreen} options={{ title: abnetMenuTitle('AbnetZemaOther') }} />
          <Stack.Screen name="OtherZema" component={OtherZemaScreen} options={{ title: 'ሌሎች ዜማዎች' }} />
          <Stack.Screen name="AbnetZemaAkwakwam" component={AkwakwamZemaScreen} options={{ title: 'የአቋቋም ዜማዎች' }} />
          <Stack.Screen name="AbnetZemaQene" component={QeneZemaScreen} options={{ title: 'የቅኔ ትምህርት' }} />
          <Stack.Screen name="AbnetZemaDigna" component={DignaZemaScreen} options={{ title: 'የድጓ ትምህርት' }} />
          <Stack.Screen name="AbnetZemaMewasat" component={AbnetMenuScreen} options={{ title: abnetMenuTitle('AbnetZemaMewasat') }} />
          <Stack.Screen name="AbnetZemaSaatat" component={AbnetMenuScreen} options={{ title: abnetMenuTitle('AbnetZemaSaatat') }} />
          <Stack.Screen name="AbnetZemaDawit" component={AbnetMenuScreen} options={{ title: abnetMenuTitle('AbnetZemaDawit') }} />
          <Stack.Screen name="AbnetQedase" component={AbnetMenuScreen} options={{ title: abnetMenuTitle('AbnetQedase') }} />
          <Stack.Screen name="AbnetQedaseEzel" component={AbnetQedaseListScreen} options={{ title: abnetQedaseListTitle('AbnetQedaseEzel') }} />
          <Stack.Screen name="AbnetQedaseGeez" component={AbnetQedaseListScreen} options={{ title: abnetQedaseListTitle('AbnetQedaseGeez') }} />
          <Stack.Screen
            name="AbnetDocumentText"
            component={AbnetDocumentTextScreen}
            options={({ route }) => ({ title: route.params?.title || 'ጽሑፍ' })}
          />
          <Stack.Screen name="AbnetInfo" component={AbnetMenuScreen} options={{ title: abnetMenuTitle('AbnetInfo') }} />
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
          <Stack.Screen name="TselotZezewetr" component={TselotZezewetrScreen} options={{ title: 'ጸሎት ዘዘወትር' }} />
          <Stack.Screen name="AnqetseBirhan" component={AnqetseBirhanScreen} options={{ title: 'አንቀጸ ብርሃን' }} />
          <Stack.Screen name="YewedswaMelaekt" component={YewedswaMelaektScreen} options={{ title: 'ይዌድስዋ መላእክት' }} />
          <Stack.Screen name="MelkeaIyesus" component={MelkeaIyesusScreen} options={{ title: 'መልክአ ኢየሱስ' }} />
          <Stack.Screen name="MelkeaMariam" component={MelkeaMariamScreen} options={{ title: 'መልክአ ማርያም' }} />
          <Stack.Screen name="WudasieMariam" component={WudasieMariamScreen} options={{ title: 'ውዳሴ ማርያም' }} />
          {/* ክፍሎችና አገልግሎቶች ገጾች */}
          <Stack.Screen name="ExecutiveOffice" component={ExecutiveOfficeScreen} options={{ title: 'የሥራ አስፈጻሚ ጽ/ቤት' }} />
          <Stack.Screen name="EducationService" component={EducationServiceScreen} options={{ title: 'የትምህርትና ሐዋርያዊ አገልግሎት ክፍል' }} />
          <Stack.Screen name="LanguageService" component={LanguageServiceScreen} options={{ title: 'የቋንቋዎችና ልዩ ፍላጎቶች አገልግሎት ክፍል' }} />
          <Stack.Screen name="MemberCareService" component={MemberCareServiceScreen} options={{ title: 'የአባላት እንክብካቤ፣ ምክክርና አቅም ማጎልበቻ ክፍል' }} />
          <Stack.Screen name="BachCoordinatinService" component={BachCoordinatinServiceScreen} options={{ title: 'የባች ማስተባበሪያ አገልግሎት ክፍል' }} />
          <Stack.Screen name="MezmurService" component={MezmurServiceScreen} options={{ title: 'የመዝሙርና ሥነ ጥበባት ክፍል' }} />
          <Stack.Screen name="DevelopmentService" component={DevelopmentServiceScreen} options={{ title: 'የልማትና ገቢ አሰባሰብ ክፍል' }} />
          <Stack.Screen name="PropertyService" component={PropertyServiceScreen} options={{ title: 'ሒሳብና ንብረት ክፍል' }} />
          <Stack.Screen name="ProfessionAndCharityService" component={ProfessionAndCharityServiceScreen} options={{ title: 'የሞያና በጎ አድራጎት ማስተባበሪያ ክፍል' }} />
          <Stack.Screen name="MonitoringService" component={MonitoringServiceScreen} options={{ title: 'የዕቅድ ክትትል፥ ሪፖርትና መረጃ ማደራጃ ክፍል' }} />
          <Stack.Screen name="AuditService" component={AuditServiceScreen} options={{ title: 'የኦዲት አገልግሎት ክፍል' }} />
          <Stack.Screen name="BatchCoordinatinService" component={BachCoordinatinServiceScreen} options={{ title: 'የባችና መርሐ ግብራት ማስተባበሪያ ክፍል' }} />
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
          {/* መሠረታዊ ትምህርቶች: ዋና ዝርዝር እና የዝርዝር ገጾች */}
          <Stack.Screen name="BasicTeachings" component={BasicTeachingsScreen} options={listHeader('መሠረታዊ ትምህርቶች')} />
          <Stack.Screen name="ReligionList" component={ReligionListScreen} options={listHeader('ትምህርተ ሃይማኖት')} />
          <Stack.Screen name="TheologyList" component={TheologyListScreen} options={listHeader('ነገረ መለኮት')} />
          <Stack.Screen name="ChristologyList" component={ChristologyListScreen} options={listHeader('ነገረ ክርስቶስ')} />
          <Stack.Screen name="SalvationList" component={SalvationListScreen} options={listHeader('ኦርቶዶክሳዊ የድኅነት ትምህርት')} />
          <Stack.Screen name="ReligionNature" component={ReligionNatureScreen} options={{ title: 'የሃይማኖት ምንነትና አስፈላጊነት' }} />
          <Stack.Screen name="FaithAndReligion" component={FaithAndReligionScreen} options={{ title: 'እምነት እና ሃይማኖት' }} />
          <Stack.Screen name="HowFaithReligion" component={HowFaithReligionScreen} options={{ title: 'አንዲት እምነት / ሃይማኖት' }} />
          <Stack.Screen name="OrthodoxTewahedo" component={OrthodoxTewahedoScreen} options={{ title: 'ኦርቶዶክስ ተዋሕዶ' }} />
          <Stack.Screen name="FaithAndTruth" component={FaithAndTruthScreen} options={{ title: 'የእውቀት እምነትና የእውነት እምነት' }} />
          <Stack.Screen name="DogmaAndCanon" component={DogmaAndCanonScreen} options={{ title: 'ዶግማ እና ቀኖና' }} />
          <Stack.Screen name="HolyTradition" component={HolyTraditionScreen} options={{ title: 'ቅዱስ ትውፊት' }} />
          <Stack.Screen name="HlawinaEgziabiher" component={HlawinaEgziabiherScreen} options={{ title: 'ህላዌና እግዚአብሔር' }} />
          <Stack.Screen name="MismireHirit" component={MismireHiritScreen} options={{ title: 'ምሥጢረ ሕረት አርዓያዊ' }} />
          <Stack.Screen name="BahriyEgziabiher" component={BahriyEgziabiherScreen} options={{ title: 'ባሕርየ እግዚአብሔር' }} />
          <Stack.Screen name="HolyTrinity" component={HolyTrinityScreen} options={{ title: 'ምሥጢረ ሥላሴ' }} />
          <Stack.Screen name="HolySpiritGlory" component={HolySpiritGloryScreen} options={{ title: 'የመንፈስ ቅዱስ መለኮታዊ ክብር' }} />
          <Stack.Screen name="Christology" component={ChristologyScreen} options={{ title: 'የነገረ ክርስቶስ መግቢያ' }} />
          <Stack.Screen name="Miaphysitism" component={MiaphysitismScreen} options={{ title: 'ነገረ ተዋሕዶ' }} />
          <Stack.Screen name="OneIncarnateNature" component={OneIncarnateNatureScreen} options={{ title: 'አንድ ባሕርይ' }} />
          <Stack.Screen name="WhoIsJesus" component={WhoIsJesusScreen} options={{ title: 'ኢየሱስ ክርስቶስ ማን ነው?' }} />
          <Stack.Screen name="ChristReconciliation" component={ChristReconciliationScreen} options={{ title: 'የክርስቶስ የማስታረቅ አገልግሎት' }} />
          <Stack.Screen name="John2017" component={John2017Screen} options={{ title: 'ወደ አምላኬና ወደ አምላካችሁ' }} />
          <Stack.Screen name="John1427" component={ChristologyAnswer12Screen} options={{ headerShown: false }} />
          <Stack.Screen name="Matt2746" component={Matt2746Screen} options={{ title: 'አምላኬ አምላኬ ለምን ተውኸኝ' }} />
          <Stack.Screen name="Eph13" component={Eph13Screen} options={{ title: 'የኢየሱስ ክርስቶስ አምላክና አባት' }} />
          <Stack.Screen name="John146" component={John146Screen} options={{ title: 'በእርሱ በቀር ወደ አብ የሚመጣ የለም' }} />
          <Stack.Screen name="Rom834" component={ChristologyAnswer10Screen} options={{ headerShown: false }} />
          <Stack.Screen name="Heb724" component={ChristologyAnswer9Screen} options={{ headerShown: false }} />
          <Stack.Screen name="John121Screen" component={ChristologyAnswer11Screen} options={{ headerShown: false }} />
          <Stack.Screen name="Tim25" component={ChristologyAnswer14Screen} options={{ headerShown: false }} />
          <Stack.Screen name="Heb57" component={Heb57Screen} options={{ title: 'ጸሎትንና ምልጃን አቀረበ' }} />
          <Stack.Screen name="Heb924" component={Heb924Screen} options={{ title: 'ስለ እኛ አሁን ይታይ ዘንድ' }} />
          <Stack.Screen name="AcceptChrist" component={AcceptChristScreen} options={{ title: 'ክርስቶስን አዳኝ አድርገው ተቀብለውታል?' }} />
          {/* የድኅነት ትምህርት ስክሪኖች */}
          <Stack.Screen name="FallAndNature" component={FallAndNatureScreen} options={{ title: 'የሰውን ልጅ ውድቀትና የባሕርይ መታደስ' }} />
          <Stack.Screen name="SalvationMeaning" component={SalvationMeaningScreen} options={{ title: 'የድኅነት ትርጉምና አስፈላጊነት' }} />
          <Stack.Screen name="HowManIsSaved" component={HowManIsSavedScreen} options={{ title: 'ሰው የዳነው እንዴት ነው?' }} />
          <Stack.Screen name="SalvationAspects" component={SalvationAspectsScreen} options={{ title: 'ኦርቶዶክሳዊ የድኅነት ገጽታዎች' }} />
          <Stack.Screen name="SacramentsAndSalvation" component={SacramentsAndSalvationScreen} options={{ title: 'አምስቱ አዕማደ ምሥጢራትና ድኅነት' }} />
          <Stack.Screen name="BaptismAndNewLife" component={BaptismAndNewLifeScreen} options={{ title: 'ጥምቀት ፣ ልጅነትና የንስሐ ሕይወት' }} />
          <Stack.Screen name="HolyCommunionLife" component={HolyCommunionLifeScreen} options={{ title: 'የቅዱስ ሥጋውና ክቡር ደሙ ሕይወት' }} />
          <Stack.Screen name="FivePillarsList" component={FivePillarsListScreen} options={listHeader('5ቱ አዕማደ ምሥጢራት')} />
          <Stack.Screen name="PillarTrinity" component={PillarTrinityScreen} options={{ title: 'ምሥጢረ ሥላሴ' }} />
          <Stack.Screen name="PillarIncarnation" component={PillarIncarnationScreen} options={{ title: 'ምሥጢረ ሥጋዌ' }} />
          <Stack.Screen name="PillarBaptism" component={PillarBaptismScreen} options={{ title: 'ምሥጢረ ጥምቀት' }} />
          <Stack.Screen name="PillarCommunion" component={PillarCommunionScreen} options={{ title: 'ምሥጢረ ቁርባን' }} />
          <Stack.Screen name="PillarResurrection" component={PillarResurrectionScreen} options={{ title: 'ምሥጢረ ትንሣኤ ሙታን' }} />
          <Stack.Screen name="SevenSacramentsList" component={SevenSacramentsListScreen} options={listHeader('7ቱ ምሥጢራተ ቤተክርስትያን')} />
          <Stack.Screen name="SacramentBaptism" component={SacramentBaptismScreen} options={listHeader('ምሥጢረ ጥምቀት')} />
          <Stack.Screen name="SacramentMeron" component={SacramentMeronScreen} options={listHeader('ምሥጢረ ሜሮን')} />
          <Stack.Screen name="SacramentCommunion" component={SacramentCommunionScreen} options={listHeader('ምሥጢረ ቁርባን')} />
          <Stack.Screen name="SacramentPriesthood" component={SacramentPriesthoodScreen} options={listHeader('ምሥጢረ ክህነት')} />
          <Stack.Screen name="SacramentMatrimony" component={SacramentMatrimonyScreen} options={listHeader('ምሥጢረ ተክሊል')} />
          <Stack.Screen name="SacramentRepentance" component={SacramentRepentanceScreen} options={listHeader('ምሥጢረ ንስሐ')} />
          <Stack.Screen name="SacramentUnction" component={SacramentUnctionScreen} options={listHeader('ምሥጢረ ቀንዲል')} />
          {/* ክብረ ቅድስት ድንግል ማርያም */}
          <Stack.Screen name="MaryList" component={MaryListScreen} options={listHeader('ክብረ ቅድስት ድንግል ማርያም')} />
          <Stack.Screen name="MaryPurity" component={MaryPurityScreen} options={{ title: 'የእመቤታችን ንጽሕናዋና ቅድስናዋ' }} />
          <Stack.Screen name="MaryOriginalSin" component={MaryOriginalSinScreen} options={{ title: 'ነገረ ጥንተ አብሶ/ ድቀተ ባህርይ እና እመቤታችን' }} />
          <Stack.Screen name="MaryVirginity" component={MaryVirginityScreen} options={{ title: 'የእመቤታችን ዘላለማዊ ድንግልና' }} />
          <Stack.Screen name="MaryTheotokos" component={MaryTheotokosScreen} options={{ title: 'እመቤታችን የአምላክ እናትነት (ወላዲተ አምላክ)' }} />
          <Stack.Screen name="MaryBetrothed" component={MaryBetrothedScreen} options={{ title: 'እጮኛ : ሳይገናኙ [ማቴ1:18]' }} />
          <Stack.Screen name="MaryFirstborn" component={MaryFirstbornScreen} options={listHeader('የበኩር ልጇን እስክትወልድ ድረስ[ማቴ1:25]')} />
          <Stack.Screen name="MaryBrothers" component={MaryBrothersScreen} options={listHeader('ወንድሞቹና እህቶቹ [ማቴ13:55]')} />
          <Stack.Screen name="MaryIntercession" component={MaryIntercessionScreen} options={listHeader('የእመቤታችን አማላጅነቷ')} />
          <Stack.Screen name="MaryWoman" component={MaryWomanScreen} options={listHeader('አንቺ ሴት ከአንቺ ጋር ምን አለኝ[ዮሐ2:4]')} />
          <Stack.Screen name="MaryInBible" component={MaryInBibleScreen} options={listHeader('ድንግል ማርያም በመጽሐፍ ቅዱስ')} />
          <Stack.Screen name="MaryDormition" component={MaryDormitionScreen} options={listHeader('ዕረፍቷ፣ ትንሣኤዋና ዕርገቷ')} />
          <Stack.Screen name="WhyChurchTeachesMary" component={WhyChurchTeachesMaryScreen} options={listHeader('ቤተ ክርስትያን ስለ ድንግል ማርያም ለምን ታስተምራለች?')} />
          <Stack.Screen name="WhyKidaneMihret" component={WhyKidaneMihretScreen} options={listHeader('ለምን ኪዳነ ምህረት ትባላለች?')} />
          <Stack.Screen name="WomanOfRevelation" component={WomanOfRevelationScreen} options={listHeader('ሴቲቱ ማን ናት?[ራእይ 12፥1]')} />
          {/* ክብረ ቅዱሳን፣ ጻድቃን፣ ሰማእታት */}
          <Stack.Screen name="SaintsList" component={SaintsListScreen} options={listHeader('ክብረ ቅዱሳን፣ ጻድቃን፣ ሰማእታት')} />
          <Stack.Screen name="SaintsWhyLearn" component={SaintsWhyLearnScreen} options={listHeader('ነገረ ቅዱሳን: ለምን ስለቅዱስን እንማራለን?')} />
          <Stack.Screen name="SaintsNaturalAndGraceHoliness" component={SaintsNaturalAndGraceHolinessScreen} options={listHeader('የባህሪ ቅድስና የጸጋ ቅድስና')} />
          <Stack.Screen name="WhoAreSaints" component={WhoAreSaintsScreen} options={listHeader('ቤተክርስቲያን ቅዱሳን የምትላቸው እነማንን ነው?')} />
          <Stack.Screen name="SaintsHonorInChurch" component={SaintsHonorInChurchScreen} options={listHeader('የቅዱሳኑ ክብራቸው በቤተክርስቲያን')} />
          <Stack.Screen name="SaintsIntercessionInBody" component={SaintsIntercessionInBodyScreen} options={listHeader('አማላጅነታቸው በአጸደ ሥጋ')} />
          <Stack.Screen name="SaintsIntercessionInSoul" component={SaintsIntercessionInSoulScreen} options={listHeader('አማላጅነታቸው በአጸደ ነፍስ')} />
          <Stack.Screen name="LivingDogBetterThanDeadLion" component={LivingDogBetterThanDeadLionScreen} options={listHeader('ያልሞተ ውሻ ከሞተ አንበሳ ይሻላል[መክ 9:4]')} />
          {/* ክብረ መላእክተ ቅዱሳን */}
          <Stack.Screen name="AngelsList" component={AngelsListScreen} options={listHeader('ክብረ መላእክተ ቅዱሳን')} />
          <Stack.Screen name="AngelsDoctrine" component={AngelsDoctrineScreen} options={listHeader('ነገረ መላእክት')} />
          <Stack.Screen name="AngelsIntercession" component={AngelsIntercessionScreen} options={listHeader('የቅዱሳን መላእክት አማላጅነት')} />
          <Stack.Screen name="BowingToAngels" component={BowingToAngelsScreen} options={listHeader('ስግደት ለቅዱሳን መላእክት')} />
          <Stack.Screen name="Rev1910" component={Rev1910Screen} options={listHeader('አትስገድልኝ [ራእ 19÷10]')} />
          {/* ቤተ ክርስቲያን እና ዓለምአቀፍ ጉባኤያት */}
          <Stack.Screen name="ChurchCouncilsList" component={ChurchCouncilsListScreen} options={listHeader('ቤተ ክርስቲያን እና ጉባኤያት')} />
          <Stack.Screen name="ChurchMeaning" component={ChurchMeaningScreen} options={{ title: 'የቤተክርስቲያን ትርጉም' }} />
          <Stack.Screen name="OneChurch" component={OneChurchScreen} options={{ title: 'አሐቲ ቤተክርስቲያን' }} />
          <Stack.Screen name="ChurchMysticalNames" component={ChurchMysticalNamesScreen} options={{ title: 'የቤተክርስቲያን ምስጢራዊ ስያሜዎች' }} />
          <Stack.Screen name="ChurchApostolicAge" component={ChurchApostolicAgeScreen} options={{ title: 'ቤተክርስቲያን በዘመነ ሐዋርያት' }} />
          <Stack.Screen name="CouncilNicea" component={CouncilNiceaScreen} options={{ title: 'ጉባኤ ኒቂያ' }} />
          <Stack.Screen name="CouncilConstantinople" component={CouncilConstantinopleScreen} options={{ title: 'ጉባኤ ቁስጥንጥንያ' }} />
          <Stack.Screen name="CouncilEphesus" component={CouncilEphesusScreen} options={{ title: 'ጉባኤ ኤፌሶን' }} />
          <Stack.Screen name="CouncilChalcedon" component={CouncilChalcedonScreen} options={{ title: 'ጉባኤ ኬልቄዶንና የአባቶች ተጋድሎ' }} />
          <Stack.Screen name="TrueChurchVoice" component={TrueChurchVoiceScreen} options={{ title: 'እውነተኛው የቤተ ክርስቲያን ድምፅ የትኛው ነው?' }} />
          {/* ሥርዓተ ቤተ ክርስቲያን */}
          <Stack.Screen name="ChurchOrderList" component={ChurchOrderListScreen} options={listHeader('ሥርዓተ ቤተ ክርስቲያን')} />
          <Stack.Screen name="OrderLiturgy" component={OrderLiturgyScreen} options={{ title: 'ሥርዓተ ቅዳሴ' }} />
          <Stack.Screen name="OrderProstration" component={OrderProstrationScreen} options={listHeader('ስግደት')} />
          <Stack.Screen name="OrderFasting" component={OrderFastingScreen} options={listHeader('ጾም')} />
          <Stack.Screen name="OrderHolyWater" component={OrderHolyWaterScreen} options={{ title: 'ጸበል' }} />
          <Stack.Screen name="OrderSubae" component={OrderSubaeScreen} options={listHeader('ሱባኤ')} />
          <Stack.Screen name="OrderHolyIcons" component={OrderHolyIconsScreen} options={listHeader('ቅዱሳት ስዕላት')} />
          <Stack.Screen name="OrderFaithAndWorks" component={OrderFaithAndWorksScreen} options={listHeader('እምነትና ሥራ')} />
          <Stack.Screen name="OrderVows" component={OrderVowsScreen} options={listHeader('ስእለት')} />
          <Stack.Screen name="OrderFeasts" component={OrderFeastsScreen} options={listHeader('በዓላት')} />
          <Stack.Screen name="OrderAlms" component={OrderAlmsScreen} options={listHeader('ምጽዋት')} />
          <Stack.Screen name="OrderTsewaMahber" component={OrderTsewaMahberScreen} options={listHeader('የጽዋ ማህበር')} />
          <Stack.Screen name="OrderIncense" component={OrderIncenseScreen} options={listHeader('ዕጣን መንፈሳዊ አገልግሎት')} />
          <Stack.Screen name="OrderLamps" component={OrderLampsScreen} options={listHeader('መብራት (ጧፍ፣ ሻማ)')} />
          {/* ታቦት በሐዲስ ኪዳን */}
          <Stack.Screen name="TabotList" component={TabotListScreen} options={listHeader('ታቦት በሐዲስ ኪዳን')} />
          <Stack.Screen name="TabotInNewTestament" component={TabotInNewTestamentScreen} options={listHeader('ታቦት በሐዲስ ኪዳን?')} />
          <Stack.Screen name="TabotOrigin" component={TabotOriginScreen} options={listHeader('እነዚህ ሁሉ ታቦቶች ከየት መጡ?')} />
          <Stack.Screen name="TabotSaintsNames" component={TabotSaintsNamesScreen} options={listHeader('ታቦቱ በቤተ ክርስትያን(በቅዱሳን ስም ይሰየማል?)')} />
          {/* መጽሐፍ ቅዱስና ቀኖና */}
          <Stack.Screen name="BibleCanonList" component={BibleCanonListScreen} options={listHeader('መጽሐፍ ቅዱስና ቀኖና')} />
          <Stack.Screen name="BibleHistory" component={BibleHistoryScreen} options={listHeader('የመጽሐፍ ቅዱስ ታሪክና ትርጉም')} />
          <Stack.Screen name="BibleCanon" component={BibleCanonScreen} options={listHeader('የመጽሐፍ ቅዱስ ቀኖና')} />
          <Stack.Screen name="OldTestamentBooks" component={OldTestamentBooksScreen} options={{ title: 'የብሉይ ኪዳን መጽሐፍት ዝርዝር ጥናት' }} />
          <Stack.Screen name="NewTestamentBooks" component={NewTestamentBooksScreen} options={{ title: 'የሐዲስ ኪዳን መጽሐፍት ዝርዝር ጥናት' }} />
          <Stack.Screen name="OrthodoxBibleUnderstanding" component={OrthodoxBibleUnderstandingScreen} options={{ title: 'ኦርቶዶክሳዊ የመጽሐፍ ቅዱስ አረዳድ' }} />
          {/* አዋልድ መጽሐፍት፣ ትውፊት */}
          <Stack.Screen name="ApocryphaList" component={ApocryphaListScreen} options={listHeader('አዋልድ መጽሐፍት፣ ትውፊት')} />
          <Stack.Screen name="ApocryphaHolyTradition" component={ApocryphaHolyTraditionScreen} options={listHeader('ቅዱስ ትውፊት (Holy Tradition)')} />
          <Stack.Screen name="ApocryphaBooks" component={ApocryphaBooksScreen} options={listHeader('አዋልድ መጽሐፍት')} />
          <Stack.Screen name="ZenaAbew" component={ZenaAbewScreen} options={listHeader('ዜና አበው')} />
          <Stack.Screen name="MonasticBooks" component={MonasticBooksScreen} options={listHeader('መጽሕፍተ መነኮሳት')} />
          <Stack.Screen name="Gedlat" component={GedlatScreen} options={listHeader('ገድላት')} />
          <Stack.Screen name="Dersanat" component={DersanatScreen} options={listHeader('ድርሳናት')} />
          <Stack.Screen name="Senkesar" component={SenkesarScreen} options={listHeader('ስንክሳር')} />
          {/* ክብረ ቅዱስ መስቀል */}
          <Stack.Screen name="HolyCrossList" component={HolyCrossListScreen} options={listHeader('ክብረ ቅዱስ መስቀል')} />
          <Stack.Screen name="ChristByHisCross" component={ChristByHisCrossScreen} options={{ title: 'ክርስቶስ በመስቀሉ' }} />
          <Stack.Screen name="HonorToHolyCross" component={HonorToHolyCrossScreen} options={{ title: 'ለቅዱስ መስቀል ክብር' }} />
          <Stack.Screen name="SignOfTheCross" component={SignOfTheCrossScreen} options={listHeader('ማማተብ')} />
          <Stack.Screen name="KissingTheCross" component={KissingTheCrossScreen} options={listHeader('መስቀል መሳለም (መሳም)')} />
          <Stack.Screen name="BlessingWithCross" component={BlessingWithCrossScreen} options={listHeader('በመስቀል መባረክ')} />
          <Stack.Screen name="Maateb" component={MaatebScreen} options={listHeader('ማዕተብ')} />
          <Stack.Screen name="CrossKillerOfFather" component={CrossKillerOfFatherScreen} options={listHeader('መስቀል የአባታችን ገዳይ ነው?')} />
          <Stack.Screen name="SalvationQuestions" component={SalvationQuestionsScreen} options={{ headerShown: false }} />
          <Stack.Screen name="SalvationAnswer1" component={SalvationAnswer1Screen} options={{ headerShown: false }} />
          <Stack.Screen name="SalvationAnswer2" component={SalvationAnswer2Screen} options={{ headerShown: false }} />
          <Stack.Screen name="SalvationAnswer3" component={SalvationAnswer3Screen} options={{ headerShown: false }} />
          <Stack.Screen name="SalvationAnswer4" component={SalvationAnswer4Screen} options={{ headerShown: false }} />
          <Stack.Screen name="SalvationAnswer5" component={SalvationAnswer5Screen} options={{ headerShown: false }} />
          <Stack.Screen name="SalvationAnswer6" component={SalvationAnswer6Screen} options={{ headerShown: false }} />
          <Stack.Screen name="SalvationAnswer7" component={SalvationAnswer7Screen} options={{ headerShown: false }} />
          <Stack.Screen name="SalvationAnswer8" component={SalvationAnswer8Screen} options={{ headerShown: false }} />
          <Stack.Screen name="SalvationAnswer9" component={SalvationAnswer9Screen} options={{ headerShown: false }} />
          <Stack.Screen name="SalvationAnswer10" component={SalvationAnswer10Screen} options={{ headerShown: false }} />
          <Stack.Screen name="SalvationAnswer11" component={SalvationAnswer11Screen} options={{ headerShown: false }} />
          <Stack.Screen name="SalvationAnswer12" component={SalvationAnswer12Screen} options={{ headerShown: false }} />
          <Stack.Screen name="SalvationAnswer13" component={SalvationAnswer13Screen} options={{ headerShown: false }} />
          <Stack.Screen name="SalvationAnswer14" component={SalvationAnswer14Screen} options={{ headerShown: false }} />
          {/* በወላዲተ አምላክ ማርያም ላይ የሚነሱ ጥያቄዎች */}
          <Stack.Screen name="MaryQuestions" component={MaryQuestionsScreen} options={{ headerShown: false }} />
          <Stack.Screen name="MaryAnswer1" component={MaryAnswer1Screen} options={{ headerShown: false }} />
          <Stack.Screen name="MaryAnswer2" component={MaryAnswer2Screen} options={{ headerShown: false }} />
          <Stack.Screen name="MaryAnswer3" component={MaryAnswer3Screen} options={{ headerShown: false }} />
          <Stack.Screen name="MaryAnswer4" component={MaryAnswer4Screen} options={{ headerShown: false }} />
          <Stack.Screen name="MaryAnswer5" component={MaryAnswer5Screen} options={{ headerShown: false }} />
          <Stack.Screen name="MaryAnswer6" component={MaryAnswer6Screen} options={{ headerShown: false }} />
          <Stack.Screen name="MaryAnswer7" component={MaryAnswer7Screen} options={{ headerShown: false }} />
          <Stack.Screen name="MaryAnswer8" component={MaryAnswer8Screen} options={{ headerShown: false }} />
          <Stack.Screen name="MaryAnswer9" component={MaryAnswer9Screen} options={{ headerShown: false }} />
          <Stack.Screen name="MaryAnswer10" component={MaryAnswer10Screen} options={{ headerShown: false }} />
          <Stack.Screen name="MaryAnswer11" component={MaryAnswer11Screen} options={{ headerShown: false }} />
          <Stack.Screen name="MaryAnswer12" component={MaryAnswer12Screen} options={{ headerShown: false }} />
          {/* በቅዱሳን፤ መላእክትና አማላጅነት ላይ የሚነሱ ጥያቄዎች */}
          <Stack.Screen name="SaintsQuestions" component={SaintsQuestionsScreen} options={{ headerShown: false }} />
          <Stack.Screen name="SaintsAnswer1" component={SaintsAnswer1Screen} options={{ headerShown: false }} />
          <Stack.Screen name="SaintsAnswer2" component={SaintsAnswer2Screen} options={{ headerShown: false }} />
          <Stack.Screen name="SaintsAnswer3" component={SaintsAnswer3Screen} options={{ headerShown: false }} />
          <Stack.Screen name="SaintsAnswer4" component={SaintsAnswer4Screen} options={{ headerShown: false }} />
          <Stack.Screen name="SaintsAnswer5" component={SaintsAnswer5Screen} options={{ headerShown: false }} />
          <Stack.Screen name="SaintsAnswer6" component={SaintsAnswer6Screen} options={{ headerShown: false }} />
          <Stack.Screen name="SaintsAnswer7" component={SaintsAnswer7Screen} options={{ headerShown: false }} />
          <Stack.Screen name="SaintsAnswer8" component={SaintsAnswer8Screen} options={{ headerShown: false }} />
          <Stack.Screen name="SaintsAnswer9" component={SaintsAnswer9Screen} options={{ headerShown: false }} />
          {/* ስለ ቤተ ክርስቲያንና ሐዋርያዊ ቅብብሎሽ የሚነሱ ጥያቄዎች */}
          <Stack.Screen name="ChurchQuestions" component={ChurchQuestionsScreen} options={{ headerShown: false }} />
          <Stack.Screen name="ChurchAnswer1" component={ChurchAnswer1Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChurchAnswer2" component={ChurchAnswer2Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChurchAnswer3" component={ChurchAnswer3Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChurchAnswer4" component={ChurchAnswer4Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChurchAnswer5" component={ChurchAnswer5Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChurchAnswer6" component={ChurchAnswer6Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChurchAnswer7" component={ChurchAnswer7Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChurchAnswer8" component={ChurchAnswer8Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChurchAnswer9" component={ChurchAnswer9Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChurchAnswer10" component={ChurchAnswer10Screen} options={{ headerShown: false }} />
          <Stack.Screen name="ChurchAnswer11" component={ChurchAnswer11Screen} options={{ headerShown: false }} />
          {/* በገድላትና ድርሳናት ላይ የሚነሱ ጥያቄዎች */}
          <Stack.Screen name="GedlatDersanatQuestions" component={GedlatDersanatQuestionsScreen} options={{ headerShown: false }} />
          <Stack.Screen name="GedlatDersanatAnswer1" component={GedlatDersanatAnswer1Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GedlatDersanatAnswer2" component={GedlatDersanatAnswer2Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GedlatDersanatAnswer3" component={GedlatDersanatAnswer3Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GedlatDersanatAnswer4" component={GedlatDersanatAnswer4Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GedlatDersanatAnswer5" component={GedlatDersanatAnswer5Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GedlatDersanatAnswer6" component={GedlatDersanatAnswer6Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GedlatDersanatAnswer7" component={GedlatDersanatAnswer7Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GedlatDersanatAnswer8" component={GedlatDersanatAnswer8Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GedlatDersanatAnswer9" component={GedlatDersanatAnswer9Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GedlatDersanatAnswer10" component={GedlatDersanatAnswer10Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GedlatDersanatAnswer11" component={GedlatDersanatAnswer11Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GedlatDersanatAnswer12" component={GedlatDersanatAnswer12Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GedlatDersanatAnswer13" component={GedlatDersanatAnswer13Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GedlatDersanatAnswer14" component={GedlatDersanatAnswer14Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GedlatDersanatAnswer15" component={GedlatDersanatAnswer15Screen} options={{ headerShown: false }} />
          <Stack.Screen name="GedlatDersanatAnswer16" component={GedlatDersanatAnswer16Screen} options={{ headerShown: false }} />
          {/* ስለ ጸሎትና ጸሎተ ፍትሐት የሚነሱ ጥያቄዎች */}
          <Stack.Screen name="PrayerQuestions" component={PrayerQuestionsScreen} options={{ headerShown: false }} />
          <Stack.Screen name="PrayerAnswer1" component={PrayerAnswer1Screen} options={{ headerShown: false }} />
          <Stack.Screen name="PrayerAnswer2" component={PrayerAnswer2Screen} options={{ headerShown: false }} />
          <Stack.Screen name="PrayerAnswer3" component={PrayerAnswer3Screen} options={{ headerShown: false }} />
          <Stack.Screen name="PrayerAnswer4" component={PrayerAnswer4Screen} options={{ headerShown: false }} />
          <Stack.Screen name="PrayerAnswer5" component={PrayerAnswer5Screen} options={{ headerShown: false }} />
          <Stack.Screen name="PrayerAnswer6" component={PrayerAnswer6Screen} options={{ headerShown: false }} />
          <Stack.Screen name="PrayerAnswer7" component={PrayerAnswer7Screen} options={{ headerShown: false }} />
          <Stack.Screen name="PrayerAnswer8" component={PrayerAnswer8Screen} options={{ headerShown: false }} />
          <Stack.Screen name="PrayerAnswer9" component={PrayerAnswer9Screen} options={{ headerShown: false }} />
          <Stack.Screen name="PrayerAnswer10" component={PrayerAnswer10Screen} options={{ headerShown: false }} />
          <Stack.Screen name="PrayerAnswer11" component={PrayerAnswer11Screen} options={{ headerShown: false }} />
          <Stack.Screen name="PrayerAnswer12" component={PrayerAnswer12Screen} options={{ headerShown: false }} />
          {/* በምሥጢረ ቁርባን ላይ የሚነሱ ጥያቄዎች */}
          <Stack.Screen name="CommunionQuestions" component={CommunionQuestionsScreen} options={{ headerShown: false }} />
          <Stack.Screen name="CommunionAnswer1" component={CommunionAnswer1Screen} options={{ headerShown: false }} />
          <Stack.Screen name="CommunionAnswer2" component={CommunionAnswer2Screen} options={{ headerShown: false }} />
          <Stack.Screen name="CommunionAnswer3" component={CommunionAnswer3Screen} options={{ headerShown: false }} />
          <Stack.Screen name="CommunionAnswer4" component={CommunionAnswer4Screen} options={{ headerShown: false }} />
          <Stack.Screen name="CommunionAnswer5" component={CommunionAnswer5Screen} options={{ headerShown: false }} />
          <Stack.Screen name="CommunionAnswer6" component={CommunionAnswer6Screen} options={{ headerShown: false }} />
          <Stack.Screen name="CommunionAnswer7" component={CommunionAnswer7Screen} options={{ headerShown: false }} />
          <Stack.Screen name="CommunionAnswer8" component={CommunionAnswer8Screen} options={{ headerShown: false }} />
          <Stack.Screen name="CommunionAnswer9" component={CommunionAnswer9Screen} options={{ headerShown: false }} />
          <Stack.Screen name="CommunionAnswer10" component={CommunionAnswer10Screen} options={{ headerShown: false }} />
          <Stack.Screen name="CommunionAnswer11" component={CommunionAnswer11Screen} options={{ headerShown: false }} />
          <Stack.Screen name="CommunionAnswer12" component={CommunionAnswer12Screen} options={{ headerShown: false }} />
          <Stack.Screen name="CommunionAnswer13" component={CommunionAnswer13Screen} options={{ headerShown: false }} />
          <Stack.Screen name="RepentanceQuestions" component={RepentanceQuestionsScreen} options={{ headerShown: false }} />
          <Stack.Screen name="RepentanceAnswer1" component={RepentanceAnswer1Screen} options={{ headerShown: false }} />
          <Stack.Screen name="RepentanceAnswer2" component={RepentanceAnswer2Screen} options={{ headerShown: false }} />
          <Stack.Screen name="RepentanceAnswer3" component={RepentanceAnswer3Screen} options={{ headerShown: false }} />
          <Stack.Screen name="RepentanceAnswer4" component={RepentanceAnswer4Screen} options={{ headerShown: false }} />
          <Stack.Screen name="RepentanceAnswer5" component={RepentanceAnswer5Screen} options={{ headerShown: false }} />
          <Stack.Screen name="RepentanceAnswer6" component={RepentanceAnswer6Screen} options={{ headerShown: false }} />
          {/* ምሥጢረ ጥምቀት ላይ የሚነሱ ጥያቄዎች */}
          <Stack.Screen name="BaptismQuestions" component={BaptismQuestionsScreen} options={{ headerShown: false }} />
          <Stack.Screen name="BaptismAnswer1" component={BaptismAnswer1Screen} options={{ headerShown: false }} />
          <Stack.Screen name="BaptismAnswer2" component={BaptismAnswer2Screen} options={{ headerShown: false }} />
          <Stack.Screen name="BaptismAnswer3" component={BaptismAnswer3Screen} options={{ headerShown: false }} />
          <Stack.Screen name="BaptismAnswer4" component={BaptismAnswer4Screen} options={{ headerShown: false }} />
          <Stack.Screen name="BaptismAnswer5" component={BaptismAnswer5Screen} options={{ headerShown: false }} />
          <Stack.Screen name="BegenaAdmin" component={BegenaAdminScreen} options={{ title: 'መግቢያ' }} />
          <Stack.Screen name="BibleStudyHome" component={BibleStudyHomeScreen} options={{ title: 'የመጽሐፍ ቅዱስ ጥናት' }} />
          <Stack.Screen
            name="BibleStudyBookList"
            component={BookListScreen}
            options={({ route }) => ({
              title: route.params.testament === 'old' ? 'ብሉይ ኪዳን' : 'ሐዲስ ኪዳን',
            })}
          />
          <Stack.Screen name="BibleStudyIntro" component={IntroChaptersScreen} options={{ title: 'መግቢያ' }} />
          <Stack.Screen
            name="BibleStudyChapter"
            component={IntroReaderScreen}
            options={({ route }) => ({ title: `ምዕራፍ ${route.params.chapterId}` })}
          />
          <Stack.Screen
            name="BibleStudyBook"
            component={BookStudyScreen}
            options={({ route }) => ({ title: route.params.title })}
          />

          <Stack.Screen name="BaptismAnswer6" component={BaptismAnswer6Screen} options={{ headerShown: false }} />
         {extraRoutes.filter(({ name }) => !explicitRouteNames.has(name)).map(({ name, component, ownHeader }) => (
            <Stack.Screen
              key={name}
              name={name}
              component={component}
              options={ownHeader ? { headerShown: false } : { title: '' }}
            />
          ))}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Root: theme provider + safe area wrap the whole navigator
export default function App() {
  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <AppNavigator />
      </SafeAreaProvider>
    </ThemeProvider>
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
    paddingVertical: 14,
  },
  menuButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerBarTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  welcomeBanner: {
    height: 350,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  // Pinned to the top so the face stays visible
 bgImageAbsolute: {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
},
  bannerContent: {
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingBottom: 14,
  },
  logoWrapper: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#FFF',
    borderWidth: 3,
    borderColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    overflow: 'hidden',
  },
  logoImage: {
    width: 78,
    height: 78,
  },
  amharicWelcome: {
    color: '#FFF',
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 2,
    textShadowColor: 'rgba(0, 0, 0, 0.9)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6,
  },
  englishWelcome: {
    color: '#FFD600',
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 0.4,
    textShadowColor: 'rgba(0, 0, 0, 0.9)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 5,
  },
  patternContainer: {
    padding: 14,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  cardHalf: {
    width: '48.5%',
    minHeight: 132,
    borderRadius: 20,
    paddingVertical: 18,
    paddingHorizontal: 12,
    marginBottom: 14,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
});