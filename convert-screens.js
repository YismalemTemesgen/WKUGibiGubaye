// Run from the project root:  node convert-screens.js
// Replaces StyleSheet.create( with themedCreate( in every file under ./screens
// and adds the import, so the styles follow dark mode automatically.
const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const SCREENS = path.join(ROOT, 'screens');
const THEME = path.join(ROOT, 'ThemeContext');

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return walk(p);
    return /\.(js|jsx)$/.test(e.name) ? [p] : [];
  });
}

function lastImportEnd(src) {
  let end = 0, m;
  const a = /^import\s[\s\S]*?from\s*['"][^'"]+['"];?/gm;
  const b = /^import\s*['"][^'"]+['"];?/gm;
  while ((m = a.exec(src))) end = Math.max(end, m.index + m[0].length);
  while ((m = b.exec(src))) end = Math.max(end, m.index + m[0].length);
  return end;
}

if (!fs.existsSync(SCREENS)) { console.log('No ./screens folder here. Run this from the project root.'); process.exit(1); }

let converted = 0, already = 0;
const noStyles = [];

for (const file of walk(SCREENS)) {
  let src = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
  if (src.includes('themedCreate')) {
    // converted in an earlier run: only add the icon-color part if it is missing
    let changed = false;
    src = src.split('\n').map((ln) => {
      if (ln.includes('<QRCode')) return ln;
      return ln.replace(/(\bcolor=)"(#[0-9a-fA-F]{3,6})"/g, (m, a, c) => { changed = true; return `${a}{tc('${c}')}`; });
    }).join('\n');
    if (changed && !/\btc\b[^(]*\}\s*from/.test(src)) {
      src = src.replace(/import \{ themedCreate \}/, 'import { themedCreate, tc }');
    }
    if (changed) { fs.writeFileSync(file, src, 'utf8'); converted++; } else already++;
    continue;
  }
  if (!src.includes('StyleSheet.create(')) { noStyles.push(path.relative(ROOT, file)); continue; }

  src = src.replace(/StyleSheet\.create\(/g, 'themedCreate(');

  // icon / text colors written directly in JSX:  color="#004D40"  ->  color={tc('#004D40')}
  // (QR codes are skipped: they must stay black on white)
  let usesTc = false;
  src = src.split('\n').map((ln) => {
    if (ln.includes('<QRCode')) return ln;
    return ln.replace(/(\bcolor=)"(#[0-9a-fA-F]{3,6})"/g, (m, a, c) => { usesTc = true; return `${a}{tc('${c}')}`; });
  }).join('\n');

  let rel = path.relative(path.dirname(file), THEME).split(path.sep).join('/');
  if (!rel.startsWith('.')) rel = './' + rel;
  const line = `\nimport { themedCreate${usesTc ? ', tc' : ''} } from '${rel}';`;

  const end = lastImportEnd(src);
  src = end ? src.slice(0, end) + line + src.slice(end) : line.trimStart() + '\n' + src;

  fs.writeFileSync(file, src, 'utf8');
  converted++;
}

console.log(`Converted: ${converted}   Already done: ${already}   No StyleSheet.create: ${noStyles.length}`);
if (noStyles.length) {
  console.log('\nThese files do not use StyleSheet.create (inline styles or shared styles). Send me one if they stay light:');
  noStyles.forEach((f) => console.log('  ' + f));
}