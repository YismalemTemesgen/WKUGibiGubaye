import React from 'react';
import {
  Text,
  View,
  FlatList,
  Pressable,
  Alert,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

/* ───────────────────────── Colors ───────────────────────── */
const COLORS = {
  bg: '#F7F9FA',
  card: '#FFFFFF',
  ink: '#1B2430',
  gold: '#F5A623',
  goldSoft: '#FFF3E0',
  goldLine: '#E8C77A',
  teal: '#0F7B7B',
};

/* ───────────────────────── Data ─────────────────────────
   `screen` = name of the answer screen (OnlyJesusAnswer1, OnlyJesusAnswer2 ...).
   Register it in App.js and it opens automatically.
   Until then, a "coming soon" alert is shown.                           */
const QUESTIONS = [
  "ሥላሴ የሚለው ቃል መጽሐፍ ቅዱስ ውስጥ የለም፤ ታዲያ ከየት መጣ?",
  "ሐዋርያት በጥምቀት ጊዜ 'በኢየሱስ ስም' ብቻ ካጠመቁ፣ እናንተ ለምን በሦስት ስም ታጠምቃላችሁ?",
  "አብ፣ ወልድና መንፈስ ቅዱስ የአንድ አምላክ የተለያዩ የሥራ መገለጫዎች (Modes) እንጂ የተለዩ አካላት ናቸውን?",
  "ኢየሱስ ራሱ አብ ከሆነ፣ ለምን ወደ አብ ጸለየ? ራሱ ወደ ራሱ ይጸልያል?",
  "በመስቀል ላይ 'አምላኬ አምላኬ ለምን ተውኸኝ' ሲል፣ ራሱ ራሱን ተወ ማለት ነው?",
  "'ከእኔ በቀር ሌላ አምላክ የለም' የሚለው ጥቅስ የሥላሴን አካላት አይክድም?",
  "መንፈስ ቅዱስ የክርስቶስ መንፈስ ከሆነ፣ እንዴት ሌላ ሦስተኛ አካል ይሆናል?",
  "እግዚአብሔር በሥጋ ተገለጠ ማለት አብ ሥጋ ሆነና በመስቀል ላይ ሞተ ማለት አይደለም?",
  "ጴጥሮስ በሐዋርያት ሥራ 2:38 ላይ የጌታን ትእዛዝ ሽሮት ነው 'በኢየሱስ ስም' ብቻ ያጠመቀው?",
  "የሥላሴ ትምህርት በኒቂያ ጉባኤ ላይ በሰዎች የተፈጠረ የፍልስፍና ውጤት አይደለም?",
  "ኢየሱስ 'እኔና አብ አንድ ነን' ካለ፣ አብና ወልድ አንድ አካል መሆናቸውን አያረጋግጥም?",
  "መጽሐፈ ምሳሌ 8:22 ላይ ጥበብ (ወልድ) ተፈጠረ የሚለው ቃል ወልድ ፍጡር መሆኑን አያሳይም?",
  "መንፈስ ቅዱስ ኃይል እንጂ አካል ካልሆነ፣ እንዴት ይናገራል ወይም ያዝናል ትላላችሁ?",
  "ኢየሱስ 'እኔ አለሁ' (I AM) ማለቱ እርሱ ራሱ የብሉይ ኪዳኑ ይሖዋ መሆኑን አያሳይም?",
  "እስጢፋኖስ ሲሞት ወደ ኢየሱስ ብቻ መጸለዩ፣ በሰማይ ኢየሱስ ብቻ መኖሩን አያሳይም?",
].map((title, i) => ({
  n: i + 1,
  title,
  screen: `OnlyJesusAnswer${i + 1}`,
}));

/* ───────────────────────── Hero icon ───────────────────────── */
function HeroIcon() {
  return (
    <View style={styles.heroRow}>
      <View style={styles.heroLine}>
        <Text style={styles.heroSpark}>✥</Text>
      </View>
      <View style={styles.heroCircle}>
        <MaterialCommunityIcons name="book-open-page-variant" size={38} color={COLORS.teal} />
        <Text style={styles.heroCross}>✝</Text>
      </View>
      <View style={styles.heroLine}>
        <Text style={styles.heroSpark}>✥</Text>
      </View>
    </View>
  );
}

/* ───────────────────────── Question card ───────────────────────── */
function QuestionCard({ title, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      android_ripple={{ color: COLORS.goldSoft }}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      accessibilityRole="button"
      accessibilityLabel={title}
    >
      <View style={styles.goldBar} />

      <View style={styles.iconCircle}>
        <MaterialCommunityIcons name="book-open-page-variant" size={26} color={COLORS.teal} />
        <Text style={styles.iconCross}>✝</Text>
      </View>

      <Text style={styles.questionText}>{title}</Text>

      <MaterialCommunityIcons name="chevron-right" size={26} color={COLORS.gold} />
    </Pressable>
  );
}

/* ───────────────────────── Screen ───────────────────────── */
export default function OnlyJesusQuestionsScreen({ navigation }) {
  const openAnswer = (item) => {
    const registered = navigation.getState()?.routeNames || [];
    if (registered.includes(item.screen)) {
      navigation.navigate(item.screen);
    } else {
      Alert.alert(item.title, 'የዚህ ጥያቄ መልስ በቅርብ ቀን ይጫናል!');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.bg} />
      <FlatList
        data={QUESTIONS}
        keyExtractor={(it) => it.screen}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={<HeroIcon />}
        renderItem={({ item }) => (
          <QuestionCard title={item.title} onPress={() => openAnswer(item)} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  listContent: { paddingHorizontal: 14, paddingBottom: 30 },

  /* hero */
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
    marginBottom: 22,
  },
  heroLine: {
    flex: 1,
    height: 1.5,
    backgroundColor: COLORS.goldLine,
    marginHorizontal: 10,
    justifyContent: 'center',
  },
  heroSpark: {
    position: 'absolute',
    color: COLORS.gold,
    fontSize: 14,
    backgroundColor: COLORS.bg,
    paddingHorizontal: 2,
  },
  heroCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
  },
  heroCross: {
    position: 'absolute',
    top: 8,
    color: COLORS.gold,
    fontSize: 14,
  },

  /* card */
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 22,
    paddingVertical: 18,
    paddingRight: 12,
    paddingLeft: 18,
    marginBottom: 14,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  cardPressed: { opacity: 0.85 },
  goldBar: {
    position: 'absolute',
    left: 6,
    top: 12,
    bottom: 12,
    width: 5,
    borderRadius: 3,
    backgroundColor: COLORS.gold,
  },
  iconCircle: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: COLORS.goldSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
    marginRight: 14,
  },
  iconCross: {
    position: 'absolute',
    top: 8,
    color: COLORS.gold,
    fontSize: 10,
  },
  questionText: {
    flex: 1,
    fontSize: 17,
    lineHeight: 28,
    fontWeight: '700',
    color: COLORS.ink,
    marginRight: 6,
  },
});