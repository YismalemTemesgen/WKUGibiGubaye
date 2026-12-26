// Run from the project folder:  node restyle-lists.js
// Gives the ReligionList, TheologyList and ChristologyList screens the same fonts as FallAndNature (SalvationList).
const fs = require('fs');
const path = require('path');

const NAMES = ['Christology', 'Miaphysitism', 'OneIncarnateNature', 'WhoIsJesus', 'ChristReconciliation',
  'John2017', 'John1427', 'Matt2746', 'Eph13', 'John146', 'Rom834', 'Heb724', 'John121', 'Tim25',
  'Heb57', 'Heb924', 'AcceptChrist',
  // ReligionList
  'ReligionNature', 'FaithAndReligion', 'HowFaithReligion', 'OrthodoxTewahedo', 'FaithAndTruth',
  'DogmaAndCanon', 'HolyTradition',
  // TheologyList
  'HlawinaEgziabiher', 'MismireHirit', 'BahriyEgziabiher', 'HolyTrinity', 'HolySpiritGlory'];
const MARK = '/* salvation-fonts */';

const STYLES = `
  ${MARK}
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  scrollContainer: { paddingHorizontal: 16, paddingTop: 24, paddingBottom: 48 },
  mainTitle: { fontSize: 24, lineHeight: 46, fontWeight: '600', color: '#1FA394', textAlign: 'center',
    paddingBottom: 16, marginBottom: 30, borderBottomWidth: 1, borderBottomColor: '#E3E6E8' },
  sectionBox: { marginBottom: 8 },
  headingRow: { flexDirection: 'row', alignItems: 'stretch', marginTop: 18, marginBottom: 14 },
  verticalBar: { width: 5, backgroundColor: '#1FA394', marginRight: 14 },
  sectionHeading: { flex: 1, fontSize: 21, lineHeight: 42, fontWeight: 'bold', color: '#1B1B1B' },
  paragraph: { fontSize: 17, lineHeight: 34, color: '#1B1B1B', textAlign: 'justify', marginBottom: 18 },
  boldText: { fontWeight: 'bold', color: '#00796B', textDecorationLine: 'underline',
    textDecorationStyle: 'dotted', textDecorationColor: '#00796B' },
  quoteBox: { backgroundColor: '#E0F2F1', borderLeftWidth: 4, borderLeftColor: '#1FA394', padding: 14, marginBottom: 18 },
  quoteText: { fontSize: 17, lineHeight: 34, fontWeight: 'bold', color: '#00796B', textAlign: 'center' },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', paddingLeft: 6, marginBottom: 16 },
  diamond: { width: 28, fontSize: 17, lineHeight: 34, color: '#00796B' },
  bulletText: { flex: 1, fontSize: 17, lineHeight: 34, color: '#1B1B1B' },
`;

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);

for (const file of walk('screens')) {
  const base = path.basename(file, '.js').replace(/Screen$/, '');
  if (!file.endsWith('.js') || !NAMES.includes(base)) continue;

  let code = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  if (code.includes(MARK)) continue;

  const block = code.match(/(const styles = (?:themedCreate|StyleSheet\.create)\(\{[\s\S]*?)(\n\}\);)/);
  if (!block || !/\bparagraph:/.test(block[1])) {
    console.log('NOT changed (different style names, send me this file):', file);
    continue;
  }

  // later keys win, so these replace the old fonts and keep your other styles
  const merged = block[1].replace(/,?\s*$/, ',') + STYLES.trimEnd() + block[2];
  code = code.replace(block[0], () => merged)
    .replace(/<MaterialCommunityIcons name="checkbox-marked-circle"[^\n]*\/>/g,
      '<Text style={styles.diamond}>◈</Text>');

  const backup = path.join('screens_backup_fonts', path.relative('screens', file));
  fs.mkdirSync(path.dirname(backup), { recursive: true });
  if (!fs.existsSync(backup)) fs.copyFileSync(file, backup);
  fs.writeFileSync(file, code);
  console.log('Updated', file);
}