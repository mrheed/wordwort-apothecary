// Draws the three stools at the counter: each patron's portrait, name card, ailment tags with
// a live ✓/✗ against the word in the cauldron, patience bar and speech bubble.

import { portraitSVG } from './portraits.js';
import { cures } from './ailments.js';
import { ICON, ailmentBadge } from './icons.js';

let lastKey = '';

function seatMood(p, word) {
  if (p.leaving === 'cured') return 'cured';
  if (p.leaving === 'angry' || p.patience < p.maxPatience * 0.3) return 'cross';
  return 'ok';
}

function seatHTML(p, word, bubble, valid) {
  if (!p) return `<div class="seat empty">an empty stool…</div>`;
  const live = word.length > 0 && !p.leaving;
  const match = live && valid && cures(p.ailments, word);
  const cls = ['seat', p.leaving ?? '', match ? 'match' : ''].join(' ');
  const tags = p.ailments.map((a) => {
    const state = live ? (a.test(word) ? 'pass' : 'fail') : '';
    const mark = state === 'pass' ? ICON.check : state === 'fail' ? ICON.cross : '';
    return `<div class="ail ${state}">${ailmentBadge(a)}<div><div class="an">${a.name}</div><div class="ar">${a.rule}</div></div><span class="ok">${mark}</span></div>`;
  }).join('');
  const b = bubble && bubble.id === p.patron.id ? `<div class="bubble ${bubble.kind === 'cured' ? 'good' : 'bad'}">${bubble.text}</div>` : '';
  return `<div class="${cls}">${b}${portraitSVG(p.patron, seatMood(p, word))}
    <div class="card-patron"><div class="pname">${p.patron.name}</div><div class="ptitle">${p.patron.title}</div>${tags}
      <div class="patience"><i style="width:${(100 * p.patience) / p.maxPatience}%"></i></div>
      <div class="plabel">PATIENCE ${Math.ceil(p.patience)}s</div></div></div>`;
}

export function drawCounter(el, run, bubbles, validWord) {
  const word = run.word;
  const key = JSON.stringify([word, validWord, run.counter.map((p) => p && [p.patron.id, p.leaving, p.patience < p.maxPatience * 0.3, Math.ceil(p.patience)]), bubbles.map((b) => b && b.text)]);
  if (key === lastKey) return;
  lastKey = key;
  el.innerHTML = run.counter.map((p, i) => seatHTML(p, word, bubbles[i], validWord)).join('');
}
