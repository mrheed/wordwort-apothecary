// Brewing: what the word in the cauldron would do to the patrons at the counter.
// One word can cure several patrons at once: each pays the brew's value times the dose.

import { inBook, brewValue } from './dictionary.js';
import { cures } from './ailments.js';

export const DOSE_NAMES = ['', 'SINGLE DOSE', 'DOUBLE DOSE', 'TRIPLE DOSE'];

// A preview of the word as typed, with no side effects: the HUD shows it live.
export function previewBrew(game, word) {
  const known = word.length >= 3 && inBook(game.book, word);
  const used = game.brewed.has(word);
  const matches = game.counter.map((p) => (p && !p.leaving && word.length > 0 ? p.ailments.map((a) => a.test(word)) : []));
  const cured = game.counter.filter((p, i) => p && !p.leaving && known && !used && cures(p.ailments, word));
  const value = brewValue(word);
  const dose = cured.length;
  const pay = value.total * dose * Math.max(1, dose);
  return { word, known, used, matches, cured, value, dose, pay };
}

export function brewVerdict(preview) {
  if (preview.word.length < 3) return { kind: 'short', text: 'Brews need 3 letters or more' };
  if (!preview.known) return { kind: 'unknown', text: `“${preview.word}” is not in tonight’s recipe book` };
  if (preview.used) return { kind: 'used', text: `${preview.word} was already brewed tonight` };
  if (preview.dose === 0) return { kind: 'bottle', text: `${preview.word} cures no one here: bottle it for +${preview.value.ink}` };
  const who = preview.cured.map((p) => p.patron.name.split(' ').pop()).join(' + ');
  const sum = preview.dose > 1 ? `${preview.value.total} × ${preview.dose} cured × ${preview.dose}` : `${preview.value.total}`;
  return { kind: 'cure', text: `${DOSE_NAMES[preview.dose]} for ${who}: ${sum} = +${preview.pay}` };
}
