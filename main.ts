// Wordwort Apothecary's hand-in (Node 22, standard library only). It copies the static game
// (game/) and the maker's screenshots (screenshots/) to /output, then writes /output/dossier.json
// with make.fun's vendored library. Outside the grader, MAKEFUN_OUTPUT_DIR replaces /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's own limits, so a local run refuses exactly what the grader would.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// The judge sees the game through 3 or 4 screenshots, the first by name the cover: say so early.
function checkScreenshots(): void {
  const shots = readdirSync(join(repoDir, 'screenshots')).filter((n) => !n.startsWith('.')).sort();
  if (shots.length < 3 || shots.length > 4) console.error(`main.ts: screenshots/ holds ${shots.length} images (3 to 4 wanted)`);
  else console.log(`cover: ${shots[0]} (+${shots.length - 1} more)`);
}

function handIn(): void {
  checkScreenshots();
  mkdirSync(join(outDir, 'screenshots'), { recursive: true });
  cpSync(join(repoDir, 'game'), join(outDir, 'game'), { recursive: true });
  cpSync(join(repoDir, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
  try {
    writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
    console.log(`Wordwort Apothecary handed in to ${outDir}`);
  } catch (err) {
    if (!(err instanceof DossierError)) throw err;
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  }
}

handIn();
