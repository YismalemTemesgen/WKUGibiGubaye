import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const MEZMURAT_MENUS = [
  {
    id: 'general',
    title: 'ጠቅላላ መዝሙራት',
    subtitle: 'የተለያዩ መንፈሳዊ መዝሙራት',
    icon: 'music-note-eighth',
    target: 'GeneralMezmurat',
  },
  {
    id: 'gibi',
    title: 'የግቢ ጉባዬ መዝሙራት',
    subtitle: 'የግቢ ጉባኤ መዝሙራት (ጥራዝ 1–4)',
    icon: 'music-box-multiple',
    target: 'GibiMezmurat',
  },
];

export default function MezmuratMenuScreen({ navigation, route }) {
  const userId = route?.params?.userId;

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.subtitle}>የመዝሙራት ክፍልን ይምረጡ</Text>

        {MEZMURAT_MENUS.map((item, index) => (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.8}
            style={styles.card}
            onPress={() => navigation.navigate(item.target, { userId })}
            accessibilityRole="button"
          >
            <View style={styles.iconCircle}>
              <MaterialCommunityIcons name={item.icon} size={25} color="#004D40" />
            </View>
            <View style={styles.textWrap}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{index + 1}</Text>
            </View>
            <MaterialCommunityIcons name="chevron-right" size={24} color="#52736C" />
          </TouchableOpacity>
        ))}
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
    padding: 16,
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
    width: 46,
    height: 46,
    borderRadius: 23,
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
});
