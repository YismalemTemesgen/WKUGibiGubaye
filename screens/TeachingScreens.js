import React from 'react';
import { Text, View, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themedCreate, tc } from '../ThemeContext';

// Icons for the main categories. Other items get a book icon.
const ICONS = {
  ReligionList: 'hands-pray',
  TheologyList: 'triangle-outline',
  ChristologyList: 'cross',
  SalvationList: 'heart-plus-outline',
  FivePillarsList: 'pillar',
  SevenSacramentsList: 'numeric-7-circle-outline',
  MaryList: 'flower-tulip-outline',
  SaintsList: 'account-group-outline',
  AngelsList: 'feather',
  ChurchCouncilsList: 'bank-outline',
  ChurchOrderList: 'candle',
  TabotList: 'church',
  BibleCanonList: 'book-cross',
  ApocryphaList: 'script-text-outline',
  HolyCrossList: 'cross-outline',
};

/* Green and gold banner (scrolls with the cards) */
function Banner({ count }) {
  return (
    <View style={styles.banner}>
      <View style={styles.bannerIcon}>
        <MaterialCommunityIcons name="book-cross" size={32} color="#FFD76A" />
      </View>
      <Text style={styles.bannerTitle}>ኦርቶዶክሳዊ ትምህርት</Text>
      <View style={styles.bannerLine} />
      <Text style={styles.bannerSub}>{count} ርዕሶች</Text>
    </View>
  );
}

/* One card: icon box | title | arrow */
function TeachingCard({ title, icon, onPress }) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.75} onPress={onPress} accessibilityRole="button">
      <View style={styles.iconBox}>
        <MaterialCommunityIcons name={icon} size={28} color={tc('#004D40')} />
      </View>
      <Text style={styles.cardText}>{title}</Text>
      <View style={styles.arrowCircle}>
        <MaterialCommunityIcons name="chevron-right" size={20} color={tc('#004D40')} />
      </View>
    </TouchableOpacity>
  );
}

/* Opens the screen if it is registered in App.js, otherwise "coming soon" */
function go(navigation, item) {
  const registered = navigation.getState()?.routeNames || [];
  if (registered.includes(item.screen)) {
    navigation.navigate(item.screen);
  } else {
    alert(`${item.title} ገጽ በቅርብ ቀን ይዘጋጃል!`);
  }
}

/* Reusable list screen */
export function TeachingList({ items, onSelect, showHeader = true }) {
  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <FlatList
        data={items}
        keyExtractor={(item, i) => item.screen || String(i)}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={showHeader ? <Banner count={items.length} /> : null}
        renderItem={({ item }) => (
          <TeachingCard
            title={item.title}
            icon={ICONS[item.screen] || 'book-open-variant'}
            onPress={() => onSelect(item)}
          />
        )}
      />
    </SafeAreaView>
  );
}

/* ---------- Screen 1: main categories ---------- */
const CATEGORIES = [
  { title: 'ትምህርተ ሃይማኖት', screen: 'ReligionList' },
  { title: 'ነገረ መለኮት (ነገረ እግዚአብሔር)', screen: 'TheologyList' },
  { title: 'ነገረ ክርስቶስ', screen: 'ChristologyList' },
  { title: 'ኦርቶዶክሳዊ የድኅነት ትምህርት', screen: 'SalvationList' },
  { title: '5ቱ አዕማደ ምሥጢራት', screen: 'FivePillarsList' },
  { title: '7ቱ ምሥጢራተ ቤተክርስትያን', screen: 'SevenSacramentsList' },
  { title: 'ክብረ ቅድስት ድንግል ማርያም', screen: 'MaryList' },
  { title: 'ክብረ ቅዱሳን፣ ጻድቃን፣ ሰማእታት', screen: 'SaintsList' },
  { title: 'ክብረ መላእክተ ቅዱሳን', screen: 'AngelsList' },
  { title: 'ቤተ ክርስቲያን እና ዓለምአቀፍ ጉባኤያት', screen: 'ChurchCouncilsList' },
  { title: 'ሥርዓተ ቤተ ክርስቲያን', screen: 'ChurchOrderList' },
  { title: 'ታቦት በሐዲስ ኪዳን', screen: 'TabotList' },
  { title: 'መጽሐፍ ቅዱስና ቀኖና', screen: 'BibleCanonList' },
  { title: 'አዋልድ መጽሐፍት፣ ትውፊት', screen: 'ApocryphaList' },
  { title: 'ክብረ ቅዱስ መስቀል', screen: 'HolyCrossList' },
];

export function BasicTeachingsScreen({ navigation }) {
  return <TeachingList items={CATEGORIES} onSelect={(item) => go(navigation, item)} />;
}

/* ---------- Salvation ---------- */
const SALVATION = [
  { title: 'የሰው ልጅ ውድቀትና የባሕርይ መታወክ (ድቀተ ባሕርይ)', screen: 'FallAndNature' },
  { title: 'የድኅነት ትርጉምና አስፈላጊነት', screen: 'SalvationMeaning' },
  { title: 'የአምላክ ሰው መሆንና የዓለም ቤዛነት', screen: 'IncarnationAndRedemption' },
  { title: 'የክርስቶስ ሕማም፣ ሞትና ትንሣኤ ለድኅነታችን', screen: 'ChristSufferingAndResurrection' },
  { title: 'ከምን እና እንዴት ዳንን? (ዓላማውና መንገዱ)', screen: 'FaithAndPurpose' },
  { title: 'ሰው የዳነው እንዴት ነው? (የእግዚአብሔር የማዳን ሥራ)', screen: 'HowManIsSaved' },
  { title: 'ኦርቶዶክሳዊ የድኅነት ገጽታዎች (ድነናል፣ እየዳንን ነው፣ እንድናለን)', screen: 'SalvationAspects' },
  { title: 'አምስቱ አዕማደ ምሥጢራትና ድኅነት', screen: 'SacramentsAndSalvation' },
  { title: 'ጥምቀት፣ ልጅነትና የንስሐ ሕይወት', screen: 'BaptismAndNewLife' },
  { title: 'የቅዱስ ሥጋውና ክቡር ደሙ ሕይወት (ቁርባን)', screen: 'HolyCommunionLife' },
  { title: 'ሰው ለመዳን ምን ያስፈልገዋል? (እምነት፣ ምግባርና ጸጋ)', screen: 'WhySalvationIsNeeded' },
  { title: 'የእያንዳንዱ ሰው ድኅነትና የሰው ነፃ ፈቃድ', screen: 'FreeWillAndSalvation' },
  { title: 'የአመቤታችንና የቅዱሳን አማላጅነት በድኅነት ሕይወት', screen: 'SaintsAndSalvation' },
  { title: 'የቤተ ክርስቲያን አንድነትና የቅዱሳን ኅብረት', screen: 'ChurchUnityAndCommunion' },
  { title: 'ጽድቅ፣ ኩነኔና የዘላለም ሕይወት', screen: 'GloryAndEternalLife' },
];

export function SalvationListScreen({ navigation }) {
  return <TeachingList items={SALVATION} onSelect={(item) => go(navigation, item)} />;
}

/* ---------- Religion, Theology, Christology ---------- */
const RELIGION = [
  { title: 'የሃይማኖት ምንነትና አስፈላጊነት', screen: 'ReligionNature' },
  { title: 'እምነት እና ሃይማኖት', screen: 'FaithAndReligion' },
  { title: 'አንዲት እምነት / ሃይማኖት', screen: 'HowFaithReligion' },
  { title: 'ኦርቶዶክስ ተዋሕዶ', screen: 'OrthodoxTewahedo' },
  { title: 'የእውቀት እምነትና የእውነት እምነት', screen: 'FaithAndTruth' },
  { title: 'ዶግማ እና ቀኖና', screen: 'DogmaAndCanon' },
  { title: 'ቅዱስ ትውፊት', screen: 'HolyTradition' },
];

const THEOLOGY = [
  { title: 'ሀልዎተ እግዚአብሔር', screen: 'HlawinaEgziabiher' },
  { title: 'ምሥጢረ ኩነት አምላካዊ', screen: 'MismireHirit' },
  { title: 'ባሕርያተ እግዚአብሔር', screen: 'BahriyEgziabiher' },
  { title: 'የእግዚአብሔር አንድነትና ሦስትነት (ምሥጢረ ሥላሴ)', screen: 'HolyTrinity' },
  { title: 'የመንፈስ ቅዱስ መለኮታዊ ክብር', screen: 'HolySpiritGlory' },
];

const CHRISTOLOGY = [
  { title: 'የነገረ ክርስቶስ መግቢያ (Christology)', screen: 'Christology' },
  { title: 'ነገረ ተዋሕዶ Miaphysitism', screen: 'Miaphysitism' },
  { title: 'አንድ ባሕርይ One incarnate Nature', screen: 'OneIncarnateNature' },
  { title: 'ኢየሱስ ክርስቶስ ማን ነው?', screen: 'WhoIsJesus' },
  { title: 'የክርስቶስ የማስታረቅ አገልግሎት', screen: 'ChristReconciliation' },
  { title: 'ወደ አምላኬና ወደ አምላካችሁ [ዮሐ 20:17]', screen: 'John2017' },
  { title: 'ከእኔ አብ ይበልጣል [ዮሐ 14:27]', screen: 'John1427' },
  { title: 'አምላኬ አምላኬ ለምን ተውከኝ [ማቴ 27:46]', screen: 'Matt2746' },
  { title: 'የኢየሱስ ክርስቶስ አምላክና አባት [ኤፌ 1:3]', screen: 'Eph13' },
  { title: 'በእኔ በቀር ወደ አብ የሚመጣ የለም [ዮሐ 14:6]', screen: 'John146' },
  { title: 'ስለ እኛ የሚማልደው [ሮሜ 8:34]', screen: 'Rom834' },
  { title: 'ስለ እነርሱ ሊያማልድ [ዕብ 7:24]', screen: 'Heb724' },
  { title: 'ከአብ ዘንድ ጠበቃ አለን? ጰራቅሊጦስ አለን! [1ኛ ዮሐ 2:1]', screen: 'John121Screen' },
  { title: 'የአዲስ ኪዳን መካከለኛ [1ኛ ጢሞ 2:5]', screen: 'Tim25' },
  { title: 'ጸሎትና ምልጃን አቀረበ [ዕብ 5:7]', screen: 'Heb57' },
  { title: 'ስለ እኛ አሁን ይታይ ዘንድ [ዕብ 9:24]', screen: 'Heb924' },
  { title: 'ክርስቶስን እንደግል አዳኝ አድርገህ ተቀበለው?', screen: 'AcceptChrist' },
];

export function ReligionListScreen({ navigation }) {
  return <TeachingList items={RELIGION} onSelect={(item) => go(navigation, item)} />;
}
export function TheologyListScreen({ navigation }) {
  return <TeachingList items={THEOLOGY} onSelect={(item) => go(navigation, item)} />;
}
export function ChristologyListScreen({ navigation }) {
  return <TeachingList items={CHRISTOLOGY} onSelect={(item) => go(navigation, item)} />;
}

/* ---------- 5ቱ አዕማደ ምሥጢራት ---------- */
const FIVE_PILLARS = [
  { title: 'ምሥጢረ ሥላሴ', screen: 'PillarTrinity' },
  { title: 'ምሥጢረ ሥጋዌ', screen: 'PillarIncarnation' },
  { title: 'ምሥጢረ ጥምቀት', screen: 'PillarBaptism' },
  { title: 'ምሥጢረ ቁርባን', screen: 'PillarCommunion' },
  { title: 'ምሥጢረ ትንሣኤ ሙታን', screen: 'PillarResurrection' },
];

export function FivePillarsListScreen({ navigation }) {
  return <TeachingList items={FIVE_PILLARS} onSelect={(item) => go(navigation, item)} />;
}

/* ---------- 7ቱ ምሥጢራተ ቤተክርስትያን ---------- */
const SEVEN_SACRAMENTS = [
  { title: 'ምሥጢረ ጥምቀት', screen: 'SacramentBaptism' },
  { title: 'ምሥጢረ ሜሮን', screen: 'SacramentMeron' },
  { title: 'ምሥጢረ ቁርባን', screen: 'SacramentCommunion' },
  { title: 'ምሥጢረ ክህነት', screen: 'SacramentPriesthood' },
  { title: 'ምሥጢረ ተክሊል', screen: 'SacramentMatrimony' },
  { title: 'ምሥጢረ ንስሃ', screen: 'SacramentRepentance' },
  { title: 'ምሥጢረ ቀንዲል', screen: 'SacramentUnction' },
];

export function SevenSacramentsListScreen({ navigation }) {
  return <TeachingList items={SEVEN_SACRAMENTS} onSelect={(item) => go(navigation, item)} />;
}

/* ---------- ክብረ ቅድስት ድንግል ማርያም ---------- */
const MARY = [
  { title: 'የእመቤታችን ንጽሕናዋና ቅድስናዋ', screen: 'MaryPurity' },
  { title: 'ነገረ ጥንተ አብሶ/ ድቀተ ባህርይ እና እመቤታችን', screen: 'MaryOriginalSin' },
  { title: 'የእመቤታችን ዘላለማዊ ድንግልና', screen: 'MaryVirginity' },
  { title: 'እመቤታችን የአምላክ እናትነት (ወላዲተ አምላክ)', screen: 'MaryTheotokos' },
  { title: 'እጮኛ : ሳይገናኙ [ማቴ1÷18]', screen: 'MaryBetrothed' },
  { title: 'የበኩር ልጇን እስክትወልድ ድረስ[ማቴ1:25]', screen: 'MaryFirstborn' },
  { title: 'ወንድሞቹና እህቶቹ [ማቴ13:55]', screen: 'MaryBrothers' },
  { title: 'የእመቤታችን አማላጅነቷ', screen: 'MaryIntercession' },
  { title: 'አንቺ ሴት ከአንቺ ጋር ምን አለኝ[ዮሐ2:4]', screen: 'MaryWoman' },
  { title: 'ድንግል ማርያም በመጽሐፍ ቅዱስ', screen: 'MaryInBible' },
  { title: 'ዕረፍቷ፣ ትንሣኤዋና ዕርገቷ', screen: 'MaryDormition' },
  { title: 'ቤተ ክርስትያን ስለ ድንግል ማርያም ለምን ታስተምራለች?', screen: 'WhyChurchTeachesMary' },
  { title: 'ለምን ኪዳነ ምህረት ትባላለች?', screen: 'WhyKidaneMihret' },
  { title: 'ሴቲቱ ማን ናት?[ራእይ 12፥1]', screen: 'WomanOfRevelation' },
];

export function MaryListScreen({ navigation }) {
  return <TeachingList items={MARY} onSelect={(item) => go(navigation, item)} />;
}

/* ---------- ክብረ ቅዱሳን፣ ጻድቃን፣ ሰማእታት ---------- */
const SAINTS = [
  { title: 'ነገረ ቅዱሳን: ለምን ስለቅዱስን እንማራለን?', screen: 'SaintsWhyLearn' },
  { title: 'የባህሪ ቅድስና የጸጋ ቅድስና', screen: 'SaintsNaturalAndGraceHoliness' },
  { title: 'ቤተክርስቲያን ቅዱሳን የምትላቸው እነማንን ነው?', screen: 'WhoAreSaints' },
  { title: 'የቅዱሳኑ ክብራቸው በቤተክርስቲያን', screen: 'SaintsHonorInChurch' },
  { title: 'አማላጅነታቸው በአጸደ ሥጋ', screen: 'SaintsIntercessionInBody' },
  { title: 'አማላጅነታቸው በአጸደ ነፍስ', screen: 'SaintsIntercessionInSoul' },
  { title: 'ያልሞተ ውሻ ከሞተ አንበሳ ይሻላል[መክ 9:4]', screen: 'LivingDogBetterThanDeadLion' },
];

export function SaintsListScreen({ navigation }) {
  return <TeachingList items={SAINTS} onSelect={(item) => go(navigation, item)} />;
}

/* ---------- ክብረ መላእክተ ቅዱሳን ---------- */
const ANGELS = [
  { title: 'ነገረ መላእክት', screen: 'AngelsDoctrine' },
  { title: 'የቅዱሳን መላእክት አማላጅነት', screen: 'AngelsIntercession' },
  { title: 'ስግደት ለቅዱሳን መላእክት', screen: 'BowingToAngels' },
  { title: 'እንዳታደርገው ተጠንቀቅ ‹‹አትስገድልኝ›› ራእ19÷10', screen: 'Rev1910' },
];

export function AngelsListScreen({ navigation }) {
  return <TeachingList items={ANGELS} onSelect={(item) => go(navigation, item)} />;
}

/* ---------- ቤተ ክርስቲያን እና ዓለምአቀፍ ጉባኤያት ---------- */
const CHURCH_COUNCILS = [
  { title: 'የቤተክርስቲያን ትርጉም', screen: 'ChurchMeaning' },
  { title: 'አሐቲ ቤተክርስቲያን', screen: 'OneChurch' },
  { title: 'የአማናዊት ቤተክርስቲያን ምስጢራዊ ስያሜዎች', screen: 'ChurchMysticalNames' },
  { title: 'ቤተክርስቲያን በዘመነ ሐዋርያት', screen: 'ChurchApostolicAge' },
  { title: 'ጉባኤ ኒቂያ', screen: 'CouncilNicea' },
  { title: 'ጉባኤ ቁስጥንጥንያ', screen: 'CouncilConstantinople' },
  { title: 'ጉባኤ ኤፌሶን', screen: 'CouncilEphesus' },
  { title: 'ጉባኤ ኬልቆዶንና የአባቶች ተጋድሎ', screen: 'CouncilChalcedon' },
  { title: 'እውነተኛው የቤተ ክርስቲያን ድምፅ የትኛው ነው?', screen: 'TrueChurchVoice' },
];

export function ChurchCouncilsListScreen({ navigation }) {
  return <TeachingList items={CHURCH_COUNCILS} onSelect={(item) => go(navigation, item)} />;
}

/* ---------- ሥርዓተ ቤተ ክርስቲያን ---------- */
const CHURCH_ORDER = [
  { title: 'ሥርዓተ ቅዳሴ', screen: 'OrderLiturgy' },
  { title: 'ስግደት', screen: 'OrderProstration' },
  { title: 'ጾም', screen: 'OrderFasting' },
  { title: 'ጸበል', screen: 'OrderHolyWater' },
  { title: 'ሱባኤ', screen: 'OrderSubae' },
  { title: 'ቅዱሳት ስዕላት', screen: 'OrderHolyIcons' },
  { title: 'እምነትና ሥራ', screen: 'OrderFaithAndWorks' },
  { title: 'ስእለት', screen: 'OrderVows' },
  { title: 'በዓላት', screen: 'OrderFeasts' },
  { title: 'ምጽዋት', screen: 'OrderAlms' },
  { title: 'የጽዋ ማህበር', screen: 'OrderTsewaMahber' },
  { title: 'ዕጣን መንፈሳዊ አገልግሎት', screen: 'OrderIncense' },
  { title: 'መብራት (ጧፍ፣ ሻማ)', screen: 'OrderLamps' },
];

export function ChurchOrderListScreen({ navigation }) {
  return <TeachingList items={CHURCH_ORDER} onSelect={(item) => go(navigation, item)} />;
}

/* ---------- ታቦት በሐዲስ ኪዳን ---------- */
const TABOT = [
  { title: 'ታቦት በሐዲስ ኪዳን?', screen: 'TabotInNewTestament' },
  { title: 'እነዚህ ሁሉ ታቦቶች ከየት መጡ?', screen: 'TabotOrigin' },
  { title: 'ታቦቱ በቤተ ክርስትያን(በቅዱሳን ስም ይሰየማል?)', screen: 'TabotSaintsNames' },
];

export function TabotListScreen({ navigation }) {
  return <TeachingList items={TABOT} onSelect={(item) => go(navigation, item)} />;
}

/* ---------- መጽሐፍ ቅዱስና ቀኖና ---------- */
const BIBLE_CANON = [
  { title: 'የመጽሐፍ ቅዱስ ታሪክና ትርጉም', screen: 'BibleHistory' },
  { title: 'የመጽሐፍ ቅዱስ ቀኖና', screen: 'BibleCanon' },
  { title: 'የብሉይ ኪዳን መጽሐፍት ዝርዝር ጥናት', screen: 'OldTestamentBooks' },
  { title: 'የሐዲስ ኪዳን መጽሐፍት ዝርዝር ጥናት', screen: 'NewTestamentBooks' },
  { title: 'ኦርቶዶክሳዊ የመጽሐፍ ቅዱስ አረዳድ', screen: 'OrthodoxBibleUnderstanding' },
];

export function BibleCanonListScreen({ navigation }) {
  return <TeachingList items={BIBLE_CANON} onSelect={(item) => go(navigation, item)} />;
}

/* ---------- አዋልድ መጽሐፍት፣ ትውፊት ---------- */
const APOCRYPHA = [
  { title: 'ቅዱስ ትውፊት (Holy Tradition)', screen: 'ApocryphaHolyTradition' },
  { title: 'አዋልድ መጽሐፍት', screen: 'ApocryphaBooks' },
  { title: 'ዜና አበው', screen: 'ZenaAbew' },
  { title: 'መጽሕፍተ መነኮሳት', screen: 'MonasticBooks' },
  { title: 'ገድላት', screen: 'Gedlat' },
  { title: 'ድርሳናት', screen: 'Dersanat' },
  { title: 'ስንክሳር', screen: 'Senkesar' },
];

export function ApocryphaListScreen({ navigation }) {
  return <TeachingList items={APOCRYPHA} onSelect={(item) => go(navigation, item)} />;
}

/* ---------- ክብረ ቅዱስ መስቀል ---------- */
const HOLY_CROSS = [
  { title: 'ክርስቶስ በመስቀሉ', screen: 'ChristByHisCross' },
  { title: 'ለቅዱስ መስቀል ክብር', screen: 'HonorToHolyCross' },
  { title: 'ማማተብ', screen: 'SignOfTheCross' },
  { title: 'መስቀል መሳለም (መሳም)', screen: 'KissingTheCross' },
  { title: 'በመስቀል መባረክ', screen: 'BlessingWithCross' },
  { title: 'ማዕተብ', screen: 'Maateb' },
  { title: 'መስቀል የአባታችን ገዳይ ነው?', screen: 'CrossKillerOfFather' },
];

export function HolyCrossListScreen({ navigation }) {
  return <TeachingList items={HOLY_CROSS} onSelect={(item) => go(navigation, item)} />;
}

// default export (named exports above also work)
export default BasicTeachingsScreen;

const styles = themedCreate({
  container: { flex: 1, backgroundColor: '#FAF9F6' },
  listContent: { padding: 16, paddingBottom: 30 },
  banner: {
    backgroundColor: '#004D40',
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: '#D4A82C',
    alignItems: 'center',
    padding: 20,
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
  bannerTitle: { color: '#FFFFFF', fontSize: 19, fontWeight: 'bold', marginTop: 10 },
  bannerLine: { width: 50, height: 2, backgroundColor: '#D4A82C', marginVertical: 8 },
  bannerSub: { color: '#CDE5E0', fontSize: 13 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderLeftWidth: 5,
    borderLeftColor: '#D4A82C',
    padding: 14,
    minHeight: 84,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#E4F2F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  cardText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '800',
    lineHeight: 25,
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