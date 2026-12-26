// Run from the project folder:  node restyle-education.js
const fs = require('fs');

const file = 'screens/EducationServiceScreen.js';
const code = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const start = code.indexOf('const sections = [');
const end = start < 0 ? null : /^\];/m.exec(code.slice(start));
if (!end) {
  console.error('Could not find "const sections = [ ... ];" in ' + file);
  process.exit(1);
}
const data = code.slice(start, start + end.index + end[0].length);

const head = String.raw`import React from 'react';
import { Text, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { themedCreate } from '../ThemeContext';
`;

const body = String.raw`const ONES = ['', '፩', '፪', '፫', '፬', '፭', '፮', '፯', '፰', '፱'];
const TENS = ['', '፲', '፳', '፴', '፵', '፶', '፷', '፸', '፹', '፺'];
const geez = (n) => TENS[Math.floor(n / 10)] + ONES[n % 10];

// Removes old number prefixes such as "፮፥፩ " from titles
const cleanTitle = (title) => title.trim().replace(/^[፩-፼]+(፥[፩-፼]+)+\s*/, '');

const Badge = ({ label }) => (
  <View style={styles.badge}>
    <Text style={styles.badgeText}>{label}</Text>
  </View>
);

const Body = ({ content }) =>
  content
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, i) => {
      if (line === 'የንዑስ ክፍሉ አጠቃላይ ተግባራት') {
        return <Text key={i} style={styles.heading}>{line}</Text>;
      }
      const match = line.match(/^(\d+)\.\s*(.*)$/);
      if (!match) {
        return <Text key={i} style={styles.paragraph}>{line}</Text>;
      }
      return (
        <Text key={i} style={styles.paragraph}>
          <Text style={styles.number}> {geez(Number(match[1]))} </Text>
          {' ' + match[2]}
        </Text>
      );
    });

const Block = ({ item, number }) => (
  <View>
    <View style={styles.subHeader}>
      <Badge label={number} />
      <Text style={styles.subTitle}>{cleanTitle(item.title)}</Text>
    </View>
    <View style={styles.body}>
      <Body content={item.content} />
    </View>
    {item.subSections?.map((sub, i) => (
      <Block key={i} item={sub} number={number + '፥' + geez(i + 1)} />
    ))}
  </View>
);

export default function EducationServiceScreen() {
  const [intro, ...rest] = sections;

  return (
    <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.introCard}>
          <View style={styles.row}>
            <Badge label="፩" />
            <Text style={styles.introTitle}>{intro.title}</Text>
          </View>
          <Body content={intro.content} />
        </View>

        {rest.map((item, i) => (
          <Block key={item.id} item={item} number={'፩፥' + geez(i + 1)} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = themedCreate({
  safe: { flex: 1, backgroundColor: '#F0F0F0' },
  scroll: { padding: 10, paddingBottom: 30 },
  introCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 14, marginBottom: 14, elevation: 4 },
  row: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 14 },
  introTitle: { flex: 1, fontSize: 19, fontWeight: 'bold', color: '#000000' },
  badge: { backgroundColor: '#000000', borderRadius: 5, paddingHorizontal: 5, paddingVertical: 2, marginRight: 6 },
  badgeText: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' },
  subHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#E0E0E0',
    borderRadius: 12,
    padding: 16,
    marginTop: 6,
  },
  subTitle: { flex: 1, fontSize: 15, fontWeight: 'bold', color: '#444444' },
  body: { backgroundColor: '#FFFFFF', padding: 16, paddingBottom: 2, elevation: 2 },
  heading: { fontSize: 16, fontWeight: 'bold', textAlign: 'center', color: '#000000', marginVertical: 12 },
  paragraph: { fontSize: 16, lineHeight: 24, color: '#000000', marginBottom: 14 },
  number: { backgroundColor: '#000000', color: '#FFFFFF', fontWeight: 'bold', fontSize: 13 },
});
`;

fs.mkdirSync('screens_backup_education', { recursive: true });
const backup = 'screens_backup_education/EducationServiceScreen.js';
if (!fs.existsSync(backup)) fs.copyFileSync(file, backup);
fs.writeFileSync(file, head + '\n' + data + '\n\n' + body);
console.log('Updated', file);