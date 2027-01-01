import React from 'react';
import { ScrollView, TouchableOpacity, View, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themedCreate, tc } from '../../ThemeContext';
import Banner from '../../components/Banner';

const SECTIONS = [
  { id: 'intro', title: 'የመጽሐፍ ቅዱስ ጥናት መግቢያ', subtitle: 'ጥናቱን ከዚህ ይጀምሩ', icon: 'book-information-variant' },
  { id: 'old', title: 'የብሉይ ኪዳን የመጽሐፍ ቅዱስ ጥናት', subtitle: 'የብሉይ ኪዳን መጻሕፍት', icon: 'script-text-outline' },
  { id: 'new', title: 'የሐዲስ ኪዳን የመጽሐፍ ቅዱስ ጥናት', subtitle: 'የሐዲስ ኪዳን መጻሕፍት', icon: 'cross' },
];

export default function BibleStudyHomeScreen({ navigation }) {
  const openSection = (section) => {
    if (section.id === 'intro') {
      navigation.navigate('BibleStudyIntro');
      return;
    }
    navigation.navigate('BibleStudyBookList', { testament: section.id });
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
      <Banner icon="book-cross" title="የመጽሐፍ ቅዱስ ጥናት" subtitle="ማጥናት የሚፈልጉትን ክፍል ይምረጡ" />

      {SECTIONS.map((section) => (
        <TouchableOpacity
          key={section.id}
          style={styles.card}
          activeOpacity={0.75}
          onPress={() => openSection(section)}
          accessibilityRole="button"
        >
          <View style={styles.iconBox}>
            <MaterialCommunityIcons name={section.icon} size={30} color={tc('#004D40')} />
          </View>
          <View style={styles.textWrap}>
            <Text style={styles.title}>{section.title}</Text>
            <Text style={styles.subtitle}>{section.subtitle}</Text>
          </View>
          <View style={styles.arrow}>
            <MaterialCommunityIcons name="chevron-right" size={20} color={tc('#004D40')} />
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = themedCreate({
  screen: { flex: 1, backgroundColor: '#FAF9F6' },
  list: { padding: 16, paddingBottom: 36 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderLeftWidth: 5,
    borderLeftColor: '#D4A82C',
    padding: 16,
    minHeight: 94,
    marginBottom: 14,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#E4F2F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  textWrap: { flex: 1, marginRight: 8 },
  title: { fontSize: 16, fontWeight: '800', lineHeight: 24, color: '#111111' },
  subtitle: { fontSize: 13, color: '#4F6661', marginTop: 4 },
  arrow: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#E4F2F1',
    alignItems: 'center',
    justifyContent: 'center',
  },
});