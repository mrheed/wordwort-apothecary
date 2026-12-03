// Screenshot states: ?shot=play|title|triple|end sets up one exact, frozen moment of a real
// game so the maker's screenshots are reproducible renders of this code.

import { CAST } from './patrons.js';
import { candidateAilments, ailmentByKey } from './ailments.js';
import { startNight, newRun, serveBrew } from './night.js';
import { makeRandom } from './random.js';
import { popText } from './popups.js';
import { ICON } from './icons.js';

const who = (id) => CAST.find((p) => p.id === id);

function seat(run, id, keys, patience) {
  const all = candidateAilments(run.book);
  return { patron: who(id), ailments: keys.map((k) => ailmentByKey(all, k)), patience, maxPatience: run.night.patience, leaving: null, leaveT: 0 };
}

function playScene(app, ui, nightIndex) {
  const run = newRun(makeRandom(7));
  run.nightIndex = nightIndex;
  startNight(run);
  app.run = run; app.mode = 'play'; app.frozen = true;
  ui.showOverlay('');
  return run;
}

export function applyShot(shot, app, ui) {
  if (!shot) return false;
  const pops = document.getElementById('pops');
  if (shot === 'title') {
    playScene(app, ui, 0); ui.drawStatic();
    app.mode = 'title'; ui.showOverlay(ui.titleScreen());
    return true;
  }
  if (shot === 'play') {
    const run = playScene(app, ui, 1);
    run.score = 186; run.hearts = 2; run.feathers = 2; run.clock = 212;
    ['DANCE', 'LILAC', 'IDEAL', 'NEEDLE'].forEach((w) => run.brewed.add(w));
    run.queue.length = 3;
    run.counter = [
      seat(run, 'vellum', ['long6', 'starts-C'], 41),
      seat(run, 'tumbleby', ['double'], 12),
      seat(run, 'gristle', ['chunk-AN'], 58),
    ];
    run.word = 'CANDLE';
    app.log = ['<b>DANCE</b> cured Morel + Wick <em>+48</em>', ICON.flask + ' Bottled LILAC +7', '<b>IDEAL</b> cured Hoo <em>+9</em>', '<em>Duke Dustwing</em> stormed off', '<b>NEEDLE</b> cured Barnaby + Mags <em>+56</em>'];
    app.bubbles = [null, { kind: 'angry', text: 'Hurry, chemist! My visor sticks!', id: 'tumbleby' }, null];
    ui.drawStatic(); ui.drawAll();
    popText(pops, 'CANDLE cures Vellum + Gristle → DOUBLE DOSE', 640, 372, '', true);
    return true;
  }
  if (shot === 'triple') {
    const run = playScene(app, ui, 2);
    run.score = 431; run.hearts = 3; run.feathers = 1; run.clock = 455;
    ['SHOUT', 'TORCH', 'ROOTS', 'CRUST', 'HUTCH'].forEach((w) => run.brewed.add(w));
    run.queue.length = 2;
    run.counter = [
      seat(run, 'mags', ['circle', 'no-H'], 30),
      seat(run, 'hoo', ['vpair', 'long6'], 47),
      seat(run, 'barnaby', ['chunk-CO', 'no-R'], 22),
    ];
    run.word = 'SCOUTS';
    app.log = ['<b>SHOUT</b> cured Wick + Hush <em>+44</em>', '<b>TORCH</b> cured Morel <em>+17</em>', '<b>ROOTS</b> cured Vellum + Gristle <em>+36</em>', '<b>CRUST</b> cured Dustwing <em>+11</em>', ICON.flask + ' Bottled HUTCH +10'];
    app.bubbles = [null, { kind: 'cured', text: 'A most erudite tonic, indeed!', id: 'hoo' }, null];
    ui.drawStatic(); ui.drawAll();
    popText(pops, 'TRIPLE DOSE ×3   +117 coins   +1 heart', 640, 372, 'big', true);
    return true;
  }
  if (shot === 'end') {
    const run = playScene(app, ui, 2);
    run.score = 642; run.hearts = 1;
    Object.assign(run.stats, { cured: 17, lost: 2, brews: 23, bottled: 4, doubles: 5, triples: 1, fizzles: 3, longest: 'STALEMATE', best: { word: 'SCOUTS', pay: 117, dose: 3 } });
    run.reviews = [
      { who: who('mags'), word: 'SCOUTS' }, { who: who('hoo'), word: 'SCOUTS' }, { who: who('vellum'), word: 'CANDLE' },
      { who: who('wick'), word: 'SHOUT' }, { who: who('gristle'), word: 'CANDLE' }, { who: who('tumbleby'), word: 'SMALL' },
    ];
    app.mode = 'final'; ui.drawStatic(); ui.drawAll();
    ui.showOverlay(ui.finalScreen(run, true));
    return true;
  }
  return false;
}
