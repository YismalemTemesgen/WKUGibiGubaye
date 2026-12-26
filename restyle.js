// Run from the project folder:  node restyle.js
const fs = require('fs');
const path = require('path');

const ICONS = {
  EducationServiceScreen: 'school-outline',
  LanguageServiceScreen: 'translate',
  MemberCareServiceScreen: 'account-heart-outline',
  MezmurServiceScreen: 'music',
  DevelopmentServiceScreen: 'sprout-outline',
  PropertyServiceScreen: 'calculator-variant-outline',
  BachCoordinatinServiceScreen: 'calendar-month-outline',
};

fs.mkdirSync('screens_backup', { recursive: true });

for (const file of fs.readdirSync('screens').filter((f) => f.endsWith('.js'))) {
  const full = path.join('screens', file);
  const backup = path.join('screens_backup', file);
  // Always convert from the original, so a bad earlier run gets repaired
  const current = fs.readFileSync(full, 'utf8');
  const code = fs.readFileSync(fs.existsSync(backup) ? backup : full, 'utf8').replace(/\r\n/g, '\n');
  // a title-only card written below the list
  const footer = code.match(/<View style=\{styles\.sectionBox\}>\s*<Text style=\{styles\.sectionHeading\}>\s*([^<{]+?)\s*<\/Text>\s*<\/View>/);
  // already converted correctly: leave it, so your later text edits are kept
  const done = current.includes('<DutiesScreen') && !current.includes('useState');
  if (done && (!footer || current.includes('footer='))) continue;

  const start = code.indexOf('const sections = [');
  const fn = code.indexOf('export default function');
  const toggle = code.indexOf('const toggleExpand');
  const title = code.match(/styles\.mainTitle\}>\s*([^<{]+?)\s*<\/Text>/);
  const name = code.match(/export default function (\w+)/);
  if (start < 0 || fn < 0 || toggle < 0 || !title || !name) continue; // not a duties screen

  const imports = [...code.matchAll(/^import .*;$/gm)].pop();
  const afterImports = imports.index + imports[0].length;
  let data = code.slice(afterImports, fn).trim(); // constants above the screen
  if (start > fn) {
    // sections were written inside the screen
    const inside = code.slice(start, toggle).trimEnd().replace(/\n {2}/g, '\n');
    data = `${data}\n\n${inside}`.trim();
  }

  const openFirst = /\[expandedId, setExpandedId\] = useState\('/.test(code) ? ' openFirst' : '';
  const icon = ICONS[name[1]] || 'account-group-outline';
  const extra = footer ? ` footer="${footer[1]}"` : '';
  const result = `import React from 'react';
import DutiesScreen from '../components/DutiesScreen';

${data}

export default function ${name[1]}() {
  return <DutiesScreen title="${title[1]}" icon="${icon}" sections={sections}${openFirst}${extra} />;
}
`;
  if (!fs.existsSync(backup)) fs.copyFileSync(full, backup);
  fs.writeFileSync(full, result);
  console.log('Updated', full);
}