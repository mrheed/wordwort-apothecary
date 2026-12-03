// The cauldron: the word being brewed as big letter tiles, and one verdict line that says,
// before you press Enter, exactly what this brew would do.

import { letterInk } from './dictionary.js';
import { brewVerdict } from './brew.js';

export function drawCauldron(el, preview, shaking) {
  const verdict = brewVerdict(preview);
  const tiles = preview.word.length === 0
    ? `<div class="tile ghost">type a word from tonight’s jars…</div>`
    : [...preview.word].map((c) => `<div class="tile">${c}<sub>${letterInk(c)}</sub></div>`).join('');
  const tone = preview.word.length < 3 ? '' : verdict.kind;
  const line = preview.word.length === 0 ? '<div class="verdict short">Enter = brew · Esc = clear · ? = owl feather hint</div>' : `<div class="verdict ${verdict.kind}">${verdict.text}</div>`;
  el.innerHTML = `<div class="tiles cauldron-word ${tone} ${shaking ? 'shake' : ''}">${tiles}</div>${line}`;
}
