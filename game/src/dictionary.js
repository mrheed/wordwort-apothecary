// The recipe book for one night: which words can be brewed and what each letter is worth.

import { NIGHTS } from './words/recipes.js';

// Ink value of each letter: plain letters are cheap, awkward ones are worth more.
const INK = { A: 1, E: 1, I: 1, O: 1, U: 2, L: 1, N: 1, S: 1, T: 1, R: 1, D: 2, M: 2, C: 3, H: 3 };

export function letterInk(ch) {
  return INK[ch] ?? 2;
}

export function bookForNight(index) {
  const night = NIGHTS[index];
  const words = night.book.trim().split(/\s+/).map((w) => w.toUpperCase());
  return { night, words, set: new Set(words) };
}

export function inBook(book, word) {
  return book.set.has(word);
}

// A brew's worth: the ink of its letters plus a bonus for every letter past the fourth.
export function brewValue(word) {
  let ink = 0;
  for (const ch of word) ink += letterInk(ch);
  const lengthBonus = Math.max(0, word.length - 4) * 2;
  return { ink, lengthBonus, total: ink + lengthBonus };
}
