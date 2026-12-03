// The top bar: shop name, night and clock, score, hearts of reputation and owl feathers.

import { NIGHTS } from './words/recipes.js';
import { START_HEARTS } from './night.js';
import { ICON } from './icons.js';

function clockText(seconds) {
  const minutes = 21 * 60 + Math.floor(seconds); // the shop opens at 9 PM; a real second is one shop minute
  const h = Math.floor(minutes / 60) % 24, m = minutes % 60;
  const h12 = ((h + 11) % 12) + 1;
  return `${h12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
}

export function drawHud(el, run) {
  const hearts = ICON.heart.repeat(Math.max(0, run.hearts)) + ICON.heartEmpty.repeat(Math.max(0, START_HEARTS - run.hearts));
  el.innerHTML = `<div class="logo">WORDWORT<small>APOTHECARY</small></div>
    <div class="hud-chip">${ICON.moon} Night <b>${run.nightIndex + 1}/${NIGHTS.length}</b> · ${run.night.name}</div>
    <div class="hud-chip">${ICON.candle} ${clockText(run.clock)}</div>
    <div class="hud-spacer"></div>
    <div class="hud-chip">${ICON.coin} Coins <b>${run.score}</b></div>
    <div class="hud-chip">Reputation <span class="hearts">${hearts}</span></div>
    <div class="hud-chip">${ICON.feather} Feathers <b>${run.feathers}</b></div>`;
}
