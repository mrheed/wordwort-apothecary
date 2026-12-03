// Small inline SVG icons (no emoji fonts needed): coin, heart, feather, moon, candle, check,
// cross, flask, book, scroll and door. Each returns markup sized by the surrounding font.

const svg = (body, vb = '0 0 24 24') => `<svg class="icon" viewBox="${vb}" aria-hidden="true">${body}</svg>`;

export const ICON = {
  coin: svg('<circle cx="12" cy="12" r="10" fill="#f2b552" stroke="#1b1020" stroke-width="2"/><circle cx="12" cy="12" r="6" fill="none" stroke="#a8691c" stroke-width="2"/><path d="M12 8v8" stroke="#a8691c" stroke-width="2"/>'),
  heart: svg('<path d="M12 21 C-2 11 4 1 12 7 C20 1 26 11 12 21z" fill="#ff6b5e" stroke="#1b1020" stroke-width="2"/>'),
  heartEmpty: svg('<path d="M12 21 C-2 11 4 1 12 7 C20 1 26 11 12 21z" fill="none" stroke="#ff6b5e" stroke-width="2.4"/>'),
  feather: svg('<path d="M20 3 C8 4 4 12 5 20 C13 19 20 13 20 3z" fill="#f6ead2" stroke="#1b1020" stroke-width="2"/><path d="M4 21 L16 8" stroke="#1b1020" stroke-width="2"/>'),
  moon: svg('<path d="M15 3 A9 9 0 1 0 21 15 A7 7 0 0 1 15 3z" fill="#fff2c4" stroke="#1b1020" stroke-width="1.5"/>'),
  candle: svg('<rect x="8" y="10" width="8" height="12" rx="1" fill="#f4dfae" stroke="#1b1020" stroke-width="1.5"/><path d="M12 2 C16 6 14 9 12 9 C10 9 8 6 12 2z" fill="#ff8a3d"/>'),
  check: svg('<path d="M5 12.5 L10 17 L19 7" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>'),
  cross: svg('<path d="M6 6 L18 18 M18 6 L6 18" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/>'),
  flask: svg('<path d="M9 2h6v6l5 10a3 3 0 0 1-3 4H7a3 3 0 0 1-3-4l5-10z" fill="#7fd06a" stroke="#1b1020" stroke-width="2"/>'),
  book: svg('<path d="M3 4h7a2 2 0 0 1 2 2v15a2 2 0 0 0-2-2H3zM21 4h-7a2 2 0 0 0-2 2v15a2 2 0 0 1 2-2h7z" fill="#c79bf2" stroke="#1b1020" stroke-width="1.8"/>'),
  scroll: svg('<rect x="4" y="3" width="16" height="18" rx="2" fill="#f6ead2" stroke="#1b1020" stroke-width="2"/><path d="M8 8h8M8 12h8M8 16h5" stroke="#1b1020" stroke-width="1.8"/>'),
  door: svg('<rect x="5" y="2" width="14" height="20" rx="2" fill="#a66d45" stroke="#1b1020" stroke-width="2"/><circle cx="15" cy="12" r="1.6" fill="#f2b552"/>'),
};

// The badge on an ailment tag: a big letter or symbol saying what the rule is about.
export function ailmentBadge(a) {
  const [kind, arg] = a.key.split('-');
  const map = {
    no: `<s>${arg}</s>`, starts: `${arg}…`, ends: `…${arg}`, twice: `${arg}${arg}`, chunk: arg,
    double: 'xx', circle: 'A·A', long6: '6+', long7: '7+', short: '≤4', iso: '1×', vpair: 'VV',
  };
  return `<span class="badge">${map[kind] ?? '?'}</span>`;
}
