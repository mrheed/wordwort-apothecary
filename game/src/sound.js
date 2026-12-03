// Tiny WebAudio blips: a glass clink per letter, a bubbling chord for a cure, a buzz for a fizzle.

let ctx = null;
function audio() {
  if (!ctx) { try { ctx = new AudioContext(); } catch { ctx = null; } }
  return ctx;
}

function tone(freq, start, length, type = 'sine', gain = 0.12) {
  const a = audio(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, a.currentTime + start);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + start + length);
  o.connect(g).connect(a.destination);
  o.start(a.currentTime + start); o.stop(a.currentTime + start + length);
}

export const sfx = {
  letter: () => tone(880 + Math.random() * 200, 0, 0.08, 'triangle', 0.06),
  cure: (dose) => [523, 659, 784, 1046].slice(0, 2 + dose).forEach((f, i) => tone(f, i * 0.08, 0.35, 'sine', 0.1)),
  fizzle: () => tone(140, 0, 0.25, 'sawtooth', 0.06),
  angry: () => { tone(220, 0, 0.2, 'square', 0.05); tone(160, 0.15, 0.3, 'square', 0.05); },
};
