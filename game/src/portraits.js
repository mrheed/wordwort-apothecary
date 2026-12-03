// Draws each patron as a small inline SVG: one silhouette per body type, so the counter reads
// at a glance (ghost, knight, witch, monk, goblin, owl, candle, mushroom, moth, frog).

const eyes = (x1, x2, y, r = 6, mood = 'ok') => {
  const pupil = mood === 'cured' ? `<path d="M${x1 - 6} ${y} q6 -7 12 0 M${x2 - 6} ${y} q6 -7 12 0" stroke="#1b1020" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
    : `<circle cx="${x1}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x2}" cy="${y}" r="${r}" fill="#fff"/>
       <circle cx="${x1 + 1}" cy="${y + 1}" r="${r * 0.55}" fill="#1b1020"/><circle cx="${x2 + 1}" cy="${y + 1}" r="${r * 0.55}" fill="#1b1020"/>`;
  const brow = mood === 'cross' ? `<path d="M${x1 - 8} ${y - 12} l14 5 M${x2 + 8} ${y - 12} l-14 5" stroke="#1b1020" stroke-width="3.5" stroke-linecap="round"/>` : '';
  return pupil + brow;
};
const mouth = (x, y, mood) => mood === 'cured'
  ? `<path d="M${x - 10} ${y} q10 11 20 0" stroke="#1b1020" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
  : mood === 'cross' ? `<path d="M${x - 9} ${y + 5} q9 -8 18 0" stroke="#1b1020" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
  : `<path d="M${x - 7} ${y + 2} h14" stroke="#1b1020" stroke-width="3.5" stroke-linecap="round"/>`;

const BODIES = {
  ghost: (p, m) => `<path d="M30 190 V80 a50 50 0 0 1 100 0 V190 l-17 -14 -16 14 -17 -14 -16 14 -17 -14z" fill="${p.color}" stroke="#1b1020" stroke-width="4"/>
    <circle cx="58" cy="140" r="5" fill="${p.accent}"/><circle cx="104" cy="160" r="7" fill="${p.accent}" opacity=".7"/>
    ${eyes(62, 98, 88, 8, m)}${mouth(80, 116, m)}
    <path d="M62 40 l18 -26 18 26" fill="${p.accent}" stroke="#1b1020" stroke-width="3"/>`,
  knight: (p, m) => `<rect x="34" y="120" width="92" height="76" rx="18" fill="#8f9aa8" stroke="#1b1020" stroke-width="4"/>
    <path d="M40 120 a40 46 0 0 1 80 0 v-10 h-80z" fill="${p.color}"/><rect x="38" y="52" width="84" height="76" rx="34" fill="${p.color}" stroke="#1b1020" stroke-width="4"/>
    <rect x="46" y="82" width="68" height="18" rx="6" fill="#1b1020"/>${m === 'cured' ? eyes(66, 94, 92, 5, m) : `<circle cx="66" cy="91" r="4" fill="#f2b552"/><circle cx="94" cy="91" r="4" fill="#f2b552"/>`}
    <path d="M80 52 q20 -40 46 -36 q-22 8 -30 38z" fill="${p.accent}" stroke="#1b1020" stroke-width="3"/>
    <path d="M80 136 v50 M60 160 h40" stroke="${p.accent}" stroke-width="8"/>`,
  witch: (p, m) => `<path d="M36 196 q6 -70 44 -78 q38 8 44 78z" fill="${p.accent}" stroke="#1b1020" stroke-width="4"/>
    <circle cx="80" cy="96" r="34" fill="${p.color}" stroke="#1b1020" stroke-width="4"/>
    <path d="M28 68 h104 l-30 -8 -18 -56 -24 30 -6 26z" fill="${p.accent}" stroke="#1b1020" stroke-width="4"/>
    <rect x="58" y="54" width="44" height="8" fill="#f2b552"/>${eyes(68, 92, 92, 6, m)}
    <path d="M80 98 l8 14 h-12z" fill="#5f9a4f" stroke="#1b1020" stroke-width="2.5"/>${mouth(80, 118, m)}`,
  monk: (p, m) => `<path d="M30 196 q4 -86 50 -96 q46 10 50 96z" fill="${p.color}" stroke="#1b1020" stroke-width="4"/>
    <path d="M38 104 a42 46 0 0 1 84 0 v14 h-84z" fill="${p.color}" stroke="#1b1020" stroke-width="4"/>
    <ellipse cx="80" cy="104" rx="28" ry="30" fill="#f0c9a0" stroke="#1b1020" stroke-width="3"/>
    ${m === 'cured' ? eyes(70, 90, 100, 5, m) : '<path d="M63 100 h12 M85 100 h12" stroke="#1b1020" stroke-width="3.5" stroke-linecap="round"/>'}${mouth(80, 118, m)}
    <rect x="52" y="150" width="56" height="8" rx="4" fill="${p.accent}"/><circle cx="80" cy="176" r="8" fill="${p.accent}"/>`,
  goblin: (p, m) => `<rect x="40" y="128" width="80" height="68" rx="16" fill="${p.accent}" stroke="#1b1020" stroke-width="4"/>
    <path d="M44 92 l-38 -22 36 42z M116 92 l38 -22 -36 42z" fill="${p.color}" stroke="#1b1020" stroke-width="4"/>
    <ellipse cx="80" cy="96" rx="40" ry="38" fill="${p.color}" stroke="#1b1020" stroke-width="4"/>${eyes(64, 96, 88, 8, m)}
    <ellipse cx="80" cy="104" rx="8" ry="10" fill="#7e9a35"/>${mouth(80, 120, m)}
    <rect x="56" y="150" width="48" height="40" fill="#f6ead2" stroke="#1b1020" stroke-width="3"/>`,
  owl: (p, m) => `<ellipse cx="80" cy="128" rx="54" ry="66" fill="${p.color}" stroke="#1b1020" stroke-width="4"/>
    <path d="M34 80 l-6 -30 26 18z M126 80 l6 -30 -26 18z" fill="${p.color}" stroke="#1b1020" stroke-width="4"/>
    <ellipse cx="80" cy="150" rx="32" ry="38" fill="${p.accent}"/>
    <circle cx="60" cy="96" r="18" fill="#fff" stroke="#1b1020" stroke-width="4"/><circle cx="100" cy="96" r="18" fill="#fff" stroke="#1b1020" stroke-width="4"/>
    ${m === 'cured' ? eyes(60, 100, 98, 5, m) : '<circle cx="61" cy="97" r="8" fill="#1b1020"/><circle cx="101" cy="97" r="8" fill="#1b1020"/>'}
    <path d="M78 96 h4" stroke="#1b1020" stroke-width="4"/><path d="M72 110 l8 14 8 -14z" fill="#f2b552" stroke="#1b1020" stroke-width="3"/>`,
  candle: (p, m) => `<rect x="46" y="70" width="68" height="126" rx="10" fill="${p.color}" stroke="#1b1020" stroke-width="4"/>
    <path d="M46 84 q12 18 22 2 q10 22 22 0 q12 20 24 0" fill="#fff4d6" stroke="#1b1020" stroke-width="3"/>
    <path d="M80 70 v-12" stroke="#1b1020" stroke-width="4"/>
    <path d="M80 8 q22 26 0 50 q-22 -24 0 -50z" fill="${p.accent}" stroke="#1b1020" stroke-width="3"/><path d="M80 28 q8 12 0 24 q-8 -12 0 -24z" fill="#ffe27a"/>
    ${eyes(66, 94, 120, 7, m)}${mouth(80, 146, m)}`,
  mushroom: (p, m) => `<rect x="52" y="106" width="56" height="90" rx="20" fill="#f6ead2" stroke="#1b1020" stroke-width="4"/>
    <path d="M14 112 q4 -84 66 -88 q62 4 66 88z" fill="${p.color}" stroke="#1b1020" stroke-width="4"/>
    <circle cx="48" cy="70" r="10" fill="${p.accent}"/><circle cx="96" cy="52" r="12" fill="${p.accent}"/><circle cx="118" cy="88" r="8" fill="${p.accent}"/>
    ${eyes(68, 92, 138, 6, m)}${mouth(80, 162, m)}`,
  moth: (p, m) => `<path d="M80 110 q-80 -70 -70 10 q4 40 70 10z M80 110 q80 -70 70 10 q-4 40 -70 10z" fill="${p.color}" stroke="#1b1020" stroke-width="4"/>
    <circle cx="40" cy="104" r="12" fill="${p.accent}"/><circle cx="120" cy="104" r="12" fill="${p.accent}"/>
    <ellipse cx="80" cy="150" rx="24" ry="46" fill="#8a7353" stroke="#1b1020" stroke-width="4"/>
    <circle cx="80" cy="92" r="26" fill="#d8c7a3" stroke="#1b1020" stroke-width="4"/>
    <path d="M70 68 q-14 -40 -34 -50 M90 68 q14 -40 34 -50" stroke="#1b1020" stroke-width="4" fill="none"/>
    ${eyes(70, 90, 90, 6, m)}${mouth(80, 106, m)}`,
  frog: (p, m) => `<ellipse cx="80" cy="150" rx="58" ry="46" fill="${p.color}" stroke="#1b1020" stroke-width="4"/>
    <ellipse cx="80" cy="112" rx="56" ry="36" fill="${p.color}" stroke="#1b1020" stroke-width="4"/>
    <circle cx="52" cy="84" r="18" fill="${p.color}" stroke="#1b1020" stroke-width="4"/><circle cx="108" cy="84" r="18" fill="${p.color}" stroke="#1b1020" stroke-width="4"/>
    ${eyes(52, 108, 84, 9, m)}<path d="M50 120 q30 ${m === 'cross' ? -8 : 16} 60 0" stroke="#1b1020" stroke-width="4" fill="none"/>
    <path d="M24 66 h112 l-18 -8 h-76z" fill="${p.accent}" stroke="#1b1020" stroke-width="3"/><path d="M44 58 q36 -36 72 0z" fill="${p.accent}" stroke="#1b1020" stroke-width="3"/>`,
};

// mood: 'ok' | 'cross' (patience low) | 'cured'
export function portraitSVG(patron, mood = 'ok') {
  return `<svg viewBox="0 0 160 200" class="portrait" aria-label="${patron.name}">${BODIES[patron.body](patron, mood)}</svg>`;
}
