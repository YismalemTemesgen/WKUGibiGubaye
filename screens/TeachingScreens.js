import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { themedCreate } from '../ThemeContext'; // npx expo install @expo/vector-icons

const COLORS = {
  bg: '#F7F9FA',
  card: '#FFFFFF',
  teal: '#0F7B72',
  tealSoft: '#E4F2F1',
  gold: '#D4A82C',
  text: '#1B2430',
};

/* ---------------------------------------------------------------
   Decorative header (pinned: stays at the top while the list
   scrolls underneath): gold lines + crosses on both sides of a
   white circle holding the book icon
---------------------------------------------------------------- */
function OrnamentHeader() {
  return (
    <View style={styles.ornamentRow}>
      <View style={styles.goldLine} />
      <Text style={styles.ornament}>✥</Text>
      <View style={styles.circle}>
        <Text style={styles.circleCross}>✥</Text>
        <Ionicons name="book-outline" size={38} color={COLORS.teal} />
      </View>
      <Text style={styles.ornament}>✥</Text>
      <View style={styles.goldLine} />
    </View>
  );
}

/* ---------------------------------------------------------------
   One card row: teal accent bar | icon box | title | chevron
---------------------------------------------------------------- */
function TeachingCard({ title, onPress }) {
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

/* ---------------------------------------------------------------
   Safe navigation: opens the screen if it is registered in App.js,
   otherwise shows the same "coming soon" alert the home screen uses
---------------------------------------------------------------- */
function go(navigation, item) {
  const registered = navigation.getState()?.routeNames || [];
  if (registered.includes(item.screen)) {
    navigation.navigate(item.screen);
  } else {
    alert(`${item.title} ገጽ በቅርብ ቀን ይዘጋጃል!`);
  }
}

/* ---------------------------------------------------------------
   Reusable list screen
---------------------------------------------------------------- */
export function TeachingList({ items, onSelect, showHeader = true }) {
  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      {showHeader ? <OrnamentHeader /> : null}
      <FlatList
        data={items}
        keyExtractor={(item, i) => item.screen || String(i)}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TeachingCard title={item.title} onPress={() => onSelect(item)} />
        )}
      />
    </SafeAreaView>
  );
}

/* ---------------------------------------------------------------
   Screen 1: main categories ("መሠረታዊ ትምህርቶች")
---------------------------------------------------------------- */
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
  return (
    <TeachingList
      items={CATEGORIES}
      onSelect={(item) => go(navigation, item)}
    />
  );
}

/* ---------------------------------------------------------------
   Screen 2: Orthodox salvation teachings
---------------------------------------------------------------- */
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
  return (
    <TeachingList
      items={SALVATION}
      onSelect={(item) => go(navigation, item)}
    />
  );
}

/* ---------------------------------------------------------------
   Other category lists (same data/screen names as your old screen)
---------------------------------------------------------------- */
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

/* ---------------------------------------------------------------
   Five Pillars of Mystery ("5ቱ አዕማደ ምሥጢራት")
---------------------------------------------------------------- */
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

/* ---------------------------------------------------------------
   Seven Sacraments of the Church ("7ቱ ምሥጢራተ ቤተክርስትያን")
---------------------------------------------------------------- */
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

/* ---------------------------------------------------------------
   Honor of the Holy Virgin Mary ("ክብረ ቅድስት ድንግል ማርያም")
---------------------------------------------------------------- */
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

/* ---------------------------------------------------------------
   Honor of Saints, Righteous & Martyrs ("ክብረ ቅዱሳን፣ ጻድቃን፣ ሰማእታት")
---------------------------------------------------------------- */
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

/* ---------------------------------------------------------------
   Honor of Holy Angels ("ክብረ መላእክተ ቅዱሳን")
---------------------------------------------------------------- */
const ANGELS = [
  { title: 'ነገረ መላእክት', screen: 'AngelsDoctrine' },
  { title: 'የቅዱሳን መላእክት አማላጅነት', screen: 'AngelsIntercession' },
  { title: 'ስግደት ለቅዱሳን መላእክት', screen: 'BowingToAngels' },
  { title: 'እንዳታደርገው ተጠንቀቅ ‹‹አትስገድልኝ›› ራእ19÷10', screen: 'Rev1910' },
];

export function AngelsListScreen({ navigation }) {
  return <TeachingList items={ANGELS} onSelect={(item) => go(navigation, item)} />;
}

/* ---------------------------------------------------------------
   Church & Ecumenical Councils ("ቤተ ክርስቲያን እና ዓለምአቀፍ ጉባኤያት")
---------------------------------------------------------------- */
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

/* ---------------------------------------------------------------
   Church Order / Rites ("ሥርዓተ ቤተ ክርስቲያን")
---------------------------------------------------------------- */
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

/* ---------------------------------------------------------------
   Tabot in the New Testament ("ታቦት በሐዲስ ኪዳን")
---------------------------------------------------------------- */
const TABOT = [
  { title: 'ታቦት በሐዲስ ኪዳን?', screen: 'TabotInNewTestament' },
  { title: 'እነዚህ ሁሉ ታቦቶች ከየት መጡ?', screen: 'TabotOrigin' },
  { title: 'ታቦቱ በቤተ ክርስትያን(በቅዱሳን ስም ይሰየማል?)', screen: 'TabotSaintsNames' },
];

export function TabotListScreen({ navigation }) {
  return <TeachingList items={TABOT} onSelect={(item) => go(navigation, item)} />;
}

/* ---------------------------------------------------------------
   Bible & Canon ("መጽሐፍ ቅዱስና ቀኖና")
---------------------------------------------------------------- */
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

/* ---------------------------------------------------------------
   Apocrypha & Tradition ("አዋልድ መጽሐፍት፣ ትውፊት")
---------------------------------------------------------------- */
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

/* ---------------------------------------------------------------
   Honor of the Holy Cross ("ክብረ ቅዱስ መስቀል")
---------------------------------------------------------------- */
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
  container: { flex: 1, backgroundColor: COLORS.bg },
  listContent: { paddingHorizontal: 24, paddingTop: 14, paddingBottom: 30 },

  // ornament header
  ornamentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    marginBottom: 12,
    paddingHorizontal: 0,
    backgroundColor: COLORS.bg,
    zIndex: 1,
  },
  goldLine: { flex: 1, height: 1, backgroundColor: COLORS.gold, opacity: 0.7 },
  ornament: { color: COLORS.gold, fontSize: 14, marginHorizontal: 2 },
  circle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 6,
    elevation: 6,
    shadowColor: COLORS.teal,
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 3 },
  },
  circleCross: { position: 'absolute', top: 8, color: COLORS.gold, fontSize: 14 },

  // card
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