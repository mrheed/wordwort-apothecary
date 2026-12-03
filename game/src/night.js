// The night itself: the queue of patrons, their patience, the counter's three stools and what
// happens when a brew is served. No drawing here: the screens read this state.

import { bookForNight } from './dictionary.js';
import { ailmentsForBook, cures } from './ailments.js';
import { CAST } from './patrons.js';
import { previewBrew } from './brew.js';
import { NIGHTS } from './words/recipes.js';

export const COUNTER_SEATS = 3;
export const START_HEARTS = 3;
export const START_FEATHERS = 3;

export function newRun(rng) {
  return {
    rng, nightIndex: 0, score: 0, hearts: START_HEARTS, feathers: START_FEATHERS,
    stats: { cured: 0, lost: 0, brews: 0, bottled: 0, doubles: 0, triples: 0, best: null, longest: '', fizzles: 0 },
    reviews: [], lostTo: null,
  };
}

export function startNight(run) {
  const book = bookForNight(run.nightIndex);
  const pool = ailmentsForBook(book);
  const night = book.night;
  const cast = run.rng.shuffle(CAST);
  const queue = [];
  for (let i = 0; i < night.patrons; i++) {
    const two = run.rng.next() < night.doubleAilments;
    queue.push({ who: cast[i % cast.length], two });
  }
  Object.assign(run, {
    book, pool, night, queue, counter: new Array(COUNTER_SEATS).fill(null), brewed: new Set(),
    word: '', clock: 0, served: 0, arrivals: 0, nightOver: false, events: [],
  });
  for (let s = 0; s < COUNTER_SEATS; s++) seatNext(run, s);
  return run;
}

// Picks ailments a patron can actually be cured of with words not yet brewed tonight.
function chooseAilments(run, two) {
  const fresh = run.book.words.filter((w) => !run.brewed.has(w));
  for (let tries = 0; tries < 60; tries++) {
    const a = run.rng.pick(run.pool);
    if (!two) {
      if (fresh.filter(a.test).length >= 3) return [a];
      continue;
    }
    const b = run.rng.pick(run.pool);
    if (b.key === a.key) continue;
    if (fresh.filter((w) => a.test(w) && b.test(w)).length >= 2) return [a, b];
  }
  return [run.pool.find((a) => fresh.some(a.test)) ?? run.pool[0]];
}

function seatNext(run, seat) {
  const next = run.queue.shift();
  if (!next) { run.counter[seat] = null; return; }
  run.arrivals++;
  run.counter[seat] = {
    patron: next.who, ailments: chooseAilments(run, next.two),
    patience: run.night.patience, maxPatience: run.night.patience, leaving: null, leaveT: 0,
  };
}

export function tickNight(run, dt) {
  run.clock += dt;
  run.counter.forEach((p, seat) => {
    if (!p) return;
    if (p.leaving) {
      p.leaveT += dt;
      if (p.leaveT > 1.6) seatNext(run, seat);
      return;
    }
    p.patience -= dt;
    if (p.patience <= 0) {
      p.patience = 0; p.leaving = 'angry';
      run.hearts--; run.stats.lost++;
      run.lostTo = run.lostTo ?? { name: p.patron.name, rules: p.ailments.map((a) => a.rule), hint: exampleCure(run, p) };
      run.events.push({ kind: 'angry', seat, text: p.patron.gone, who: p.patron.name, id: p.patron.id });
    }
  });
  if (!run.nightOver && run.queue.length === 0 && run.counter.every((p) => !p)) run.nightOver = true;
}

export function exampleCure(run, p) {
  return run.book.words.find((w) => !run.brewed.has(w) && cures(p.ailments, w)) ?? null;
}

// Serve the word in the cauldron. Returns the preview it was judged by.
export function serveBrew(run) {
  const pv = previewBrew(run, run.word);
  if (pv.word.length < 3 || !pv.known || pv.used) {
    run.stats.fizzles++;
    run.events.push({ kind: 'fizzle', text: pv.word.length < 3 ? 'Too short to brew' : !pv.known ? 'Not in the recipe book' : 'Already brewed tonight' });
    return pv;
  }
  run.brewed.add(pv.word);
  run.stats.brews++;
  if (pv.word.length > run.stats.longest.length) run.stats.longest = pv.word;
  if (pv.dose === 0) {
    run.score += pv.value.ink; run.stats.bottled++;
    run.events.push({ kind: 'bottle', text: `Bottled ${pv.word} +${pv.value.ink}` });
  } else {
    run.score += pv.pay; run.stats.cured += pv.dose;
    if (pv.dose === 2) run.stats.doubles++;
    if (pv.dose === 3) { run.stats.triples++; run.hearts = Math.min(START_HEARTS, run.hearts + 1); }
    if (!run.stats.best || pv.pay > run.stats.best.pay) run.stats.best = { word: pv.word, pay: pv.pay, dose: pv.dose };
    pv.cured.forEach((p) => {
      p.leaving = 'cured';
      const seat = run.counter.indexOf(p);
      run.events.push({ kind: 'cured', seat, text: p.patron.thanks, who: p.patron.name, id: p.patron.id, pay: pv.value.total * pv.dose });
      run.reviews.push({ who: p.patron, word: pv.word });
    });
    // a cure calms the room: everyone still waiting gets 6 seconds of patience back
    run.counter.forEach((p) => { if (p && !p.leaving) p.patience = Math.min(p.maxPatience, p.patience + 6); });
    run.events.push({ kind: 'dose', dose: pv.dose, text: pv.dose > 1 ? `${['', '', 'DOUBLE', 'TRIPLE'][pv.dose]} DOSE ×${pv.dose}` : 'CURED', pay: pv.pay });
  }
  run.served++;
  run.word = '';
  return pv;
}

// An owl feather finds the word that would cure the most patrons right now.
export function featherHint(run) {
  if (run.feathers <= 0) return null;
  let best = null;
  for (const w of run.book.words) {
    if (run.brewed.has(w)) continue;
    const n = run.counter.filter((p) => p && !p.leaving && cures(p.ailments, w)).length;
    if (n > 0 && (!best || n > best.n || (n === best.n && w.length > best.w.length))) best = { w, n };
  }
  if (best) run.feathers--;
  return best;
}

export function isLastNight(run) {
  return run.nightIndex >= NIGHTS.length - 1;
}
