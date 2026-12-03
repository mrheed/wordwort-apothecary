// The three rule cards along the bottom edge: the whole game in three sentences.

export function drawCards(el) {
  el.innerHTML = `
    <div class="rcard"><div class="num">1</div><div><h4>Brew a word from the jars</h4><p>Type letters from tonight’s 7 jars (reuse allowed). It must be in the recipe book.</p></div></div>
    <div class="rcard"><div class="num">2</div><div><h4>One word, many cures</h4><p>Obey EVERY ailment on a patron’s card to cure them. Cure 2 at once ×2, 3 at once ×3 and +1 heart.</p></div></div>
    <div class="rcard"><div class="num">3</div><div><h4>Mind their patience</h4><p>When a bar runs out the patron storms off: −1 heart. Lose all 3 and the shop closes.</p></div></div>`;
}
