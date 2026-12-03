# wordwort-apothecary

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/mrheed/wordwort-apothecary/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/mrheed/wordwort-apothecary/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Wordwort Apothecary** is a word game set in a night shop on Mossgate Lane, where every remedy is a word.
You serve one word at a time to everyone at the counter, so a single clever word can cure the whole queue.

![cover](screenshots/1-cover-double-dose.jpg)

## Rules

- Each night the shop stocks **7 letter jars**. Build words from them (letters may repeat, 3+ letters). Every word must be in that night's recipe book, and each word can be brewed once a night.
- Patrons sit at the counter wearing **ailments**: word rules such as *E-Allergy* (no letter E), *Seeing Double* (has a double letter), *Full Circle* (first letter = last), *Hidden AN* (contains "AN"), *No Echoes* (no repeated letter), *Long Wind* (6+ letters).
- A brew cures **every** patron whose ailments it obeys. Two cured at once is a **DOUBLE DOSE ×2**, three is a **TRIPLE DOSE ×3** and wins back a heart.
- Coins = (letter ink + 2 per letter past the 4th) × patrons cured × dose.
- Patience bars run down. When one empties, the patron storms off and you lose a heart. Lose all 3 and the shop closes. Survive three nights (Mossgate Market, Candlewick Fog, Owlmoon Hollow) to reach dawn.
- As you type, every ailment tag shows a live tick or cross, and one verdict line says exactly what the brew will do before you serve it.

## Controls

Type letters (or click jars) · **Enter** brew · **Backspace** undo · **Esc** clear · **?** owl-feather hint (3 per run). After a run ends, any key restarts.

## The wordplay

It's Oulipo-style constrained writing turned into a shop. The puzzle isn't finding *a* word. It's finding the one word that satisfies two or three different constraints at once from only seven letters.

## Run it

```sh
node serve.ts            # then open http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # hand-in: copies game/ + screenshots/, writes dossier.json
```

Static files under `game/`: no build step, no network, no libraries.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
