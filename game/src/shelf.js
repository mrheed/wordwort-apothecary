// The jar shelf: tonight's seven letter jars (click or type them), the brew buttons, and the
// two side panels: the brew log and how much of the recipe book has been found.

import { letterInk } from './dictionary.js';
import { ICON } from './icons.js';

const JAR_COLORS = ['#7fd06a', '#f2b552', '#5cc3b5', '#ff8f70', '#c79bf2', '#e8d65a', '#8fb8ff'];

export function drawShelf(el, run, hot) {
  const jars = run.night.jars.map((c, i) => `<div class="jar ${hot === c ? 'hot' : ''}" data-letter="${c}" style="--jar:${JAR_COLORS[i]}"><b>${c}</b><small>${letterInk(c)} ink</small></div>`).join('');
  el.innerHTML = `${jars}<div class="btns"><button class="btn" data-act="brew">Enter: Brew</button><button class="btn alt" data-act="clear">Esc Clear</button><button class="btn alt" data-act="hint">? Hint ${ICON.feather}${run.feathers}</button></div>`;
}

export function drawLedger(el, log) {
  const lines = log.slice(-5).reverse().map((l) => `<div class="logline">${l}</div>`).join('') || '<div class="logline small">Nothing brewed yet tonight.</div>';
  el.innerHTML = `<div class="panel"><h3>${ICON.scroll} Brew log</h3>${lines}</div>`;
}

export function drawBookMeter(el, run) {
  const found = run.brewed.size, total = run.book.words.length;
  const waiting = run.queue.length;
  el.innerHTML = `<div class="panel"><h3>${ICON.book} Recipe book: ${run.night.name}</h3>
    <div class="bigstat">${found} <span class="small">of ${total} words brewed</span></div>
    <div class="meter"><i style="width:${(100 * found) / total}%"></i></div>
    <div class="small">Letters may repeat · 3+ letters · each word once a night</div>
    <div class="small">${ICON.door} ${waiting} more patron${waiting === 1 ? '' : 's'} waiting in the lane</div></div>`;
}
