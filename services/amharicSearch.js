// [variant row, standard row] in the Ethiopic Unicode table
const ROWS = [
  [0x1210, 0x1200], // ሐ → ሀ
  [0x1280, 0x1200], // ኀ → ሀ
  [0x1220, 0x1230], // ሠ → ሰ
  [0x12d0, 0x12a0], // ዐ → አ
  [0x1340, 0x1338], // ፀ → ጸ
];

const MAP = {};
ROWS.forEach(([from, to]) => {
  for (let vowel = 0; vowel < 7; vowel++) {
    MAP[String.fromCharCode(from + vowel)] = String.fromCharCode(to + vowel);
  }
});
// ሃ and ኣ sound the same as ሀ and አ
['ሃ', 'ሓ', 'ኃ'].forEach((c) => (MAP[c] = 'ሀ'));
['ኣ', 'ዓ'].forEach((c) => (MAP[c] = 'አ'));

// One character in, one character out, so match positions also fit the original text
export const normalize = (text) =>
  Array.from(text, (c) => MAP[c] || c.toLowerCase()).join('');

// The PDF's bullet symbols have no normal font glyph, so show them as "•"
export const clean = (text) => text.replace(/\s*[\uF000-\uF0FF]\s*/g, '\n• ').trim();

export const splitMatches = (text, query) => {
  const q = normalize(query.trim());
  if (!q) return [{ text, match: false }];
  const haystack = normalize(text);
  const parts = [];
  let from = 0;
  let at = haystack.indexOf(q);
  while (at !== -1) {
    if (at > from) parts.push({ text: text.slice(from, at), match: false });
    parts.push({ text: text.slice(at, at + q.length), match: true });
    from = at + q.length;
    at = haystack.indexOf(q, from);
  }
  if (from < text.length) parts.push({ text: text.slice(from), match: false });
  return parts;
};