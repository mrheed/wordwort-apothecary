// Full-screen cards: the how-to-play title, the night intro, the end of a night and the dawn
// (or closing) screen with the run's stats and what to try next time.

import { CAST } from './patrons.js';
import { portraitSVG } from './portraits.js';
import { NIGHTS } from './words/recipes.js';

const tiles = (w) => [...w].map((c) => `<div class="tile">${c}</div>`).join('');

export function titleScreen() {
  return `<div class="sheet">
    <h1>Wordwort Apothecary</h1>
    <h2>A night shop on Mossgate Lane, where every remedy is a word, and one good word can cure a whole queue.</h2>
    <div class="cast">${CAST.map((p) => `<figure>${portraitSVG(p)}<figcaption>${p.name.split(' ').pop()}</figcaption></figure>`).join('')}</div>
    <div class="howgrid">
      <div class="how"><h3>1 · The patrons</h3><p>Ten odd regulars line up at your counter. Each wears a card of <b>ailments</b>: word rules their remedy must obey.</p>
        <ul><li><b>E-Allergy</b>: no letter E</li><li><b>Seeing Double</b>: a double letter</li><li><b>Full Circle</b>: first letter = last</li></ul></div>
      <div class="how"><h3>2 · The twist</h3><p>You brew <b>one word at a time</b> and it is served to <b>everyone</b> at the counter. Every patron whose rules it obeys is cured.</p>
        <p>Cure two at once for a <b>DOUBLE DOSE ×2</b>; three for a <b>TRIPLE DOSE ×3</b> and a heart back.</p></div>
      <div class="how"><h3>3 · Controls</h3><p>Type letters (or click the jars) · <span class="kbd">Enter</span> brew · <span class="kbd">Backspace</span> undo · <span class="kbd">Esc</span> clear · <span class="kbd">?</span> owl-feather hint (3 a run)</p>
        <p>Only tonight's <b>7 jars</b> exist; letters may repeat. Each word once a night. Green ticks and red crosses show live on every card as you type.</p></div>
    </div>
    <div class="example">Example: patrons want <b>no E</b> and <b>a double letter</b> → ${tiles('SMALL')} cures both: <b style="color:#2f8a2a">DOUBLE DOSE ×2</b></div>
    <div class="go"><button class="btn" data-act="start">Open the shop (Enter)</button> &nbsp; 3 nights · ${NIGHTS.map((n) => n.name).join(' → ')}</div>
  </div>`;
}

export function nightIntro(run) {
  const n = run.night;
  return `<div class="sheet nightcard">
    <h1>Night ${run.nightIndex + 1}: ${n.name}</h1>
    <h2>${n.twist}</h2>
    <div class="example">Tonight's jars: ${tiles(n.jars.join(''))}</div>
    <div class="example">${n.patrons} patrons · ${n.patience}s of patience each · ${n.book.trim().split(/\s+/).length} words in the recipe book</div>
    <div class="go"><button class="btn" data-act="night">Unbolt the door (Enter)</button></div>
  </div>`;
}

function statGrid(run) {
  const s = run.stats;
  return `<div class="statgrid">
    <div class="stat"><b>${run.score}</b><span>coins earned</span></div>
    <div class="stat"><b>${s.cured}</b><span>patrons cured</span></div>
    <div class="stat"><b>${s.doubles} / ${s.triples}</b><span>double / triple doses</span></div>
    <div class="stat"><b>${s.best ? s.best.word : '–'}</b><span>best brew ${s.best ? `+${s.best.pay}` : ''}</span></div>
  </div>`;
}

export function nightEnd(run) {
  return `<div class="sheet"><h1>Dawn over ${run.night.name}</h1><h2>The lane goes quiet. You count the coins and dust the jars.</h2>
    ${statGrid(run)}
    <div class="go"><button class="btn" data-act="next">Next night (Enter)</button></div></div>`;
}

export function finalScreen(run, won) {
  const s = run.stats;
  const reviews = run.reviews.slice(-6).map((r) => `<div class="review">${portraitSVG(r.who, 'cured')}<div><b>${r.who.name}</b> on <b>${r.word}</b>: “${r.who.thanks}”</div></div>`).join('');
  const lesson = won
    ? `<div class="lesson win"><b>The shop survives all three nights!</b> Longest brew: <b>${s.longest || '–'}</b>. Next time: hunt words that obey two cards at once; doubles pay four times a single.</div>`
    : `<div class="lesson"><b>Closed by ${run.lostTo ? run.lostTo.name : 'the lane'}:</b> their rules were <b>${run.lostTo ? run.lostTo.rules.join(' + ') : '…'}</b> and the bar ran out.
       ${run.lostTo && run.lostTo.hint ? `A cure was <b>${run.lostTo.hint}</b>.` : ''} Tip: serve the patron with the shortest bar first, and spend an owl feather when stuck.</div>`;
  return `<div class="sheet"><h1>${won ? 'Dawn! The Shop Survives' : 'The Shop Is Closed'}</h1>
    <h2>Night ${run.nightIndex + 1} of ${NIGHTS.length} · ${s.brews} brews · ${s.fizzles} fizzles · ${s.lost} patrons lost</h2>
    ${statGrid(run)}<div class="reviews">${reviews}</div>${lesson}
    <div class="go"><button class="btn" data-act="restart">Brew again (Enter or any key)</button></div></div>`;
}
