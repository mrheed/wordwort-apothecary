// Wordwort Apothecary: boots the shop, runs the frame loop and moves between the screens
// (title → night intro → play → dawn → … → final). Game rules live in night.js and brew.js.

import { makeRandom } from './random.js';
import { newRun, startNight, tickNight, serveBrew, featherHint, isLastNight } from './night.js';
import { previewBrew } from './brew.js';
import { drawHud } from './hud.js';
import { drawCounter } from './counter.js';
import { drawCauldron } from './cauldron.js';
import { drawShelf, drawLedger, drawBookMeter } from './shelf.js';
import { drawCards } from './cards.js';
import { popText, seatPoint } from './popups.js';
import { titleScreen, nightIntro, nightEnd, finalScreen } from './screens.js';
import { bindInput } from './input.js';
import { sfx } from './sound.js';
import { ICON } from './icons.js';
import { applyShot } from './shots.js';

const $ = (id) => document.getElementById(id);
const stage = $('stage');
const params = new URLSearchParams(location.search);
const MAX_WORD = 10;

export const app = {
  mode: 'title', run: null, log: [], bubbles: [null, null, null], bubbleT: [0, 0, 0], hot: null, shake: 0, frozen: false,
};

function fitStage() {
  const s = Math.min(window.innerWidth / 1280, window.innerHeight / 800);
  stage.style.transform = `scale(${s})`;
}

function showOverlay(html) {
  const o = $('overlay');
  o.innerHTML = html;
  o.classList.toggle('hidden', !html);
}

export function newGame(seed) {
  app.run = newRun(makeRandom(seed));
  startNight(app.run);
  app.log = [];
  app.mode = 'intro';
  showOverlay(nightIntro(app.run));
  drawStatic();
}

function drawStatic() {
  drawCards($('cards'));
  drawShelf($('shelf'), app.run, app.hot);
}

function handleEvents() {
  const run = app.run;
  for (const ev of run.events.splice(0)) {
    if (ev.kind === 'cured' || ev.kind === 'angry') {
      app.bubbles[ev.seat] = { kind: ev.kind, text: ev.text, id: ev.id };
      app.bubbleT[ev.seat] = 2.2;
      const pt = seatPoint(ev.seat);
      if (ev.kind === 'cured') popText($('pops'), `+${ev.pay} coins`, pt.x + 60, pt.y - 40);
      else { popText($('pops'), '−1 heart', pt.x, pt.y - 40, 'bad'); sfx.angry(); app.log.push(`<em>${ev.who}</em> stormed off`); }
    } else if (ev.kind === 'dose') {
      popText($('pops'), `${ev.text}  +${ev.pay}`, 640, 420, ev.dose > 1 ? 'big' : '');
      sfx.cure(ev.dose);
    } else if (ev.kind === 'bottle') {
      popText($('pops'), ev.text, 640, 430);
      app.log.push(`${ICON.flask} ${ev.text}`);
    } else if (ev.kind === 'fizzle') {
      popText($('pops'), ev.text, 640, 430, 'bad');
      app.shake = 0.4; sfx.fizzle();
    }
  }
}

function brew() {
  const run = app.run;
  const pv = serveBrew(run);
  if (pv.dose > 0) app.log.push(`<b>${pv.word}</b> cured ${pv.cured.map((p) => p.patron.name.split(' ').pop()).join(' + ')} <em>+${pv.pay}</em>`);
  handleEvents();
  drawShelf($('shelf'), run, app.hot);
}

function useFeather() {
  const run = app.run;
  const hint = featherHint(run);
  if (!hint) { popText($('pops'), 'No feathers left', 640, 430, 'bad'); return; }
  run.word = hint.w;
  popText($('pops'), `Professor Hoo whispers: ${hint.w} (cures ${hint.n})`, 640, 420);
  drawShelf($('shelf'), run, app.hot);
}

const handlers = {
  letter(ch) {
    if (app.mode !== 'play') return handlers.any();
    const run = app.run;
    if (!run.night.jars.includes(ch)) {
      popText($('pops'), `No ${ch} jar tonight`, 640, 430, 'bad');
      app.shake = 0.3;
      return;
    }
    if (run.word.length < MAX_WORD) { run.word += ch; sfx.letter(); }
    app.hot = ch; setTimeout(() => { app.hot = null; drawShelf($('shelf'), app.run, null); }, 120);
    drawShelf($('shelf'), run, ch);
  },
  back() { if (app.mode === 'play') app.run.word = app.run.word.slice(0, -1); },
  clear() { if (app.mode === 'play') app.run.word = ''; },
  hint() { if (app.mode === 'play') useFeather(); },
  enter() {
    if (app.mode === 'play') brew();
    else handlers.any();
  },
  any() {
    if (app.mode === 'title') newGame(Number(params.get('seed')) || Date.now());
    else if (app.mode === 'intro') { app.mode = 'play'; showOverlay(''); }
    else if (app.mode === 'nightEnd') {
      app.run.nightIndex++;
      startNight(app.run);
      app.log = [];
      app.mode = 'intro'; showOverlay(nightIntro(app.run)); drawStatic();
    } else if (app.mode === 'final') { app.mode = 'title'; handlers.any(); }
  },
  action(act) {
    if (act === 'brew') return handlers.enter();
    if (act === 'clear') return handlers.clear();
    if (act === 'hint') return handlers.hint();
    handlers.any();
  },
};

function endOfNight() {
  const run = app.run;
  if (run.hearts <= 0) { app.mode = 'final'; showOverlay(finalScreen(run, false)); return; }
  if (isLastNight(run)) { app.mode = 'final'; showOverlay(finalScreen(run, true)); return; }
  app.mode = 'nightEnd'; showOverlay(nightEnd(run));
}

export function drawAll() {
  const run = app.run;
  if (!run) return;
  const pv = previewBrew(run, run.word);
  drawHud($('hud'), run);
  drawCounter($('counter'), run, app.bubbles, pv.known && !pv.used);
  drawCauldron($('cauldron'), pv, app.shake > 0);
  drawLedger($('ledger'), app.log);
  drawBookMeter($('bookmeter'), run);
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (app.mode === 'play' && !app.frozen) {
    tickNight(app.run, dt);
    handleEvents();
    if (app.run.hearts <= 0 || app.run.nightOver) endOfNight();
  }
  app.shake = Math.max(0, app.shake - dt);
  app.bubbleT = app.bubbleT.map((t, i) => { const n = t - dt; if (n <= 0 && t > 0) app.bubbles[i] = null; return n; });
  drawAll();
  requestAnimationFrame(frame);
}

window.addEventListener('resize', fitStage);
fitStage();
bindInput(stage, handlers);
if (!applyShot(params.get('shot'), app, { newGame, showOverlay, drawStatic, drawAll, titleScreen, finalScreen, nightIntro })) {
  showOverlay(titleScreen());
  app.run = newRun(makeRandom(1)); startNight(app.run); drawStatic();
}
requestAnimationFrame(frame);
