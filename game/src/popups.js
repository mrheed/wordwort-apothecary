// Floating text: coin pops over a cured patron and a big dose banner over the cauldron.

export function popText(layer, text, x, y, kind = '', still = false) {
  const el = document.createElement('div');
  el.className = `pop ${kind} ${still ? 'still' : ''}`;
  el.textContent = text;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  layer.appendChild(el);
  if (!still) setTimeout(() => el.remove(), 1700);
  return el;
}

// Seat centres on the 1280×800 stage, for placing pops over a patron.
export function seatPoint(seat) {
  return { x: 220 + seat * 416, y: 150 };
}
