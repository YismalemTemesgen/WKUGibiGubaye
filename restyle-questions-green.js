// Run from the project folder:  node restyle-questions-green.js
// Gives every question list the design of OrthodoxAnswersScreen.
const fs = require('fs');
const path = require('path');

const read = (f) => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const template = read('screens/OrthodoxAnswersScreen.js');

// Returns the array literal starting at "[", skipping brackets inside strings and comments
function arrayAt(code, start) {
  const re = /'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`|\/\/[^\n]*|\/\*[\s\S]*?\*\/|[\[\]]/g;
  re.lastIndex = start;
  let depth = 0;
  for (let m; (m = re.exec(code)); ) {
    if (m[0] === '[') depth++;
    else if (m[0] === ']' && --depth === 0) return code.slice(start, re.lastIndex);
  }
  return null;
}

// Finds the question list in an existing screen, whatever the array is called
function questionsIn(code) {
  for (const m of code.matchAll(/const \w+ = (?=\[)/g)) {
    try {
      const list = new Function('return ' + arrayAt(code, m.index + m[0].length))();
      const items = list.map((x) => (typeof x === 'string'
        ? { title: x }
        : { title: x.title || x.question || x.q, screen: x.screen }));
      if (items.length && items.every((x) => /[\u1200-\u137F]/.test(x.title || ''))) return items;
    } catch (e) { /* not a plain data array */ }
  }
  return null;
}

// Replaces one part of the template, and stops if that part is not there
function swap(code, find, text) {
  if (!find.test(code)) throw new Error('OrthodoxAnswersScreen.js has changed: ' + find);
  return code.replace(find, () => text);
}

const categories = [...template.matchAll(/title: '([^']+)', icon: '[^']+', screen: '(\w+)'/g)];

for (const [, title, route] of categories) {
  const name = route + 'Screen';
  const file = path.join('screens', name + '.js');
  if (!fs.existsSync(file)) {
    console.log('Not found, skipped:', file);
    continue;
  }
  const old = read(file);
  const items = questionsIn(old);
  if (!items) {
    console.log('NOT changed (no questions read, send me this file):', file);
    continue;
  }
  const used = old.match(/`(\w+?)\$\{/); // keep the answer route names you already use
  const prefix = used ? used[1] : route.replace(/Questions$/, 'Answer');

  const list = items
    .map((x, i) => "  { id: '" + (i + 1) + "', title: " + JSON.stringify(x.title) + ', screen: ' + JSON.stringify(x.screen || prefix + (i + 1)) + ' },')
    .join('\n');

  let code = swap(template, /const CATEGORIES = \[[\s\S]*?\n\];/, 'const CATEGORIES = [\n' + list + '\n];');
  code = swap(code, />ኦርቶዶክሳዊ መልሶች</, '>' + title + '<');
  code = swap(code, /\{count\} ርዕሶች/, '{count} ጥያቄዎች');
  code = swap(code, /<MaterialCommunityIcons name=\{item\.icon\}[^\n]*\/>/, '<Text style={styles.number}>{item.id}</Text>');
  code = swap(code, /if \(item\.screen\) \{/, 'if ((navigation.getState()?.routeNames || []).includes(item.screen)) {');
  code = swap(code, /'በዚህ ርዕስ ስር ያሉ[^']*'/, "'የዚህ ጥያቄ መልስ በቅርብ ቀን ይጫናል!'");
  code = swap(code, /function OrthodoxAnswersScreen/, 'function ' + name);
  code = swap(code, /\n {2}iconBox: \{/, "\n  number: { fontSize: 17, fontWeight: 'bold', color: '#004D40' },\n  iconBox: {");

  fs.mkdirSync('screens_backup_green', { recursive: true });
  const backup = path.join('screens_backup_green', name + '.js');
  if (!fs.existsSync(backup)) fs.copyFileSync(file, backup);
  fs.writeFileSync(file, code);
  console.log('Updated', file, '(' + items.length + ' questions)');
}