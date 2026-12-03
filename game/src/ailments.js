// Ailments: the word rules each patron needs their remedy to obey. Each one has an in-world
// name, a plain rule shown on its tag, and a test. A brew cures a patron when it passes all of
// that patron's ailments.

const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);

const TEMPLATES = [
  (L) => ({ key: `no-${L}`, name: `${L}-Allergy`, rule: `no letter ${L}`, test: (w) => !w.includes(L) }),
  (L) => ({ key: `starts-${L}`, name: `${L}-Fever`, rule: `starts with ${L}`, test: (w) => w[0] === L }),
  (L) => ({ key: `ends-${L}`, name: `Trailing ${L}`, rule: `ends with ${L}`, test: (w) => w[w.length - 1] === L }),
  (L) => ({ key: `twice-${L}`, name: `${L}-Hunger`, rule: `uses ${L} twice or more`, test: (w) => [...w].filter((c) => c === L).length >= 2 }),
];

const FIXED = [
  { key: 'double', name: 'Seeing Double', rule: 'has a double letter (LL, OO…)', test: (w) => /(.)\1/.test(w) },
  { key: 'circle', name: 'Full Circle', rule: 'first letter = last letter', test: (w) => w[0] === w[w.length - 1] },
  { key: 'long6', name: 'Long Wind', rule: '6 letters or more', test: (w) => w.length >= 6 },
  { key: 'long7', name: 'Endless Yawn', rule: '7 letters or more', test: (w) => w.length >= 7 },
  { key: 'short', name: 'Short Breath', rule: '4 letters or fewer', test: (w) => w.length <= 4 },
  { key: 'iso', name: 'No Echoes', rule: 'no letter used twice', test: (w) => new Set(w).size === w.length },
  { key: 'vpair', name: 'Twin Vowels', rule: 'two vowels side by side', test: (w) => [...w].some((c, i) => VOWELS.has(c) && VOWELS.has(w[i + 1])) },
];

function chunkAilment(chunk) {
  return { key: `chunk-${chunk}`, name: `Hidden ${chunk}`, rule: `hides “${chunk}” in a row`, test: (w) => w.includes(chunk) };
}

// Every ailment that makes sense for tonight's book: not impossible (at least 4 cures) and
// not trivial (no more than 55% of the book cures it).
export function candidateAilments(book) {
  const found = [...FIXED];
  for (const L of book.night.jars) for (const make of TEMPLATES) found.push(make(L));
  const chunks = new Map();
  for (const w of book.words) for (let i = 0; i + 1 < w.length; i++) {
    const c = w.slice(i, i + 2);
    if (c[0] !== c[1]) chunks.set(c, (chunks.get(c) ?? 0) + 1);
  }
  for (const [c] of [...chunks].sort((a, b) => b[1] - a[1]).slice(0, 8)) found.push(chunkAilment(c));
  return found;
}

export function ailmentsForBook(book) {
  return candidateAilments(book).filter((a) => {
    const n = book.words.filter(a.test).length;
    return n >= 4 && n <= book.words.length * 0.55;
  });
}

export function cures(ailments, word) {
  return ailments.every((a) => a.test(word));
}

export function ailmentByKey(list, key) {
  return list.find((a) => a.key === key);
}
