import React from 'react';
import { View, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { themedCreate } from '../ThemeContext';

export default function Banner({ icon, title, subtitle }) {
  return (
    <View style={styles.banner}>
      <View style={styles.circle}>
        <MaterialCommunityIcons name={icon} size={32} color="#FFD76A" />
      </View>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.line} />
      <Text style={styles.sub}>{subtitle}</Text>
    </View>
  );
}

const styles = themedCreate({
  banner: { backgroundColor: '#004D40', borderRadius: 22, borderWidth: 1.5, borderColor: '#D4A82C', alignItems: 'center', padding: 20, marginBottom: 16 },
  circle: { width: 60, height: 60, borderRadius: 30, borderWidth: 1.5, borderColor: '#FFD76A', alignItems: 'center', justifyContent: 'center' },
  title: { color: '#FFFFFF', fontSize: 19, fontWeight: 'bold', marginTop: 10, textAlign: 'center' },
  line: { width: 50, height: 2, backgroundColor: '#D4A82C', marginVertical: 8 },
  sub: { color: '#CDE5E0', fontSize: 13, textAlign: 'center' },
});