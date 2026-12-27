# Relique: India pilot

Seven open prompts, 25 seconds each, one accepted answer per prompt, retries while time remains, rarer answers score more.

- `cultures/india.js`: prompts, accepted answers, spellings, rarity tiers and tier wording. Edit this to change content.
- `js/match.js`: spelling, transliteration and combined answers ("nutella dosa"). The `mix` block in a pack says which words may combine.
- `js/game.js`: rules, timer, scoring, tier names and points, screens.
- `js/scene.js`: the painted world (2D canvas) and the 3D finds (three.js 0.160.0 in `js/vendor`). `js/sound.js`: sounds. `css/style.css`: the layout. The look follows the shared Relique style used by the globe.
- `test/match.test.js`: run `node test/match.test.js` after any content change.

- `globe/`: an optional 3D globe at `/globe/`, linked from the first and last screens. The game never depends on it. `globe/js/digs.js` lists the seven cultures, `globe/js/looks.js` holds each one's colours, `globe/js/models.js` the landmarks and relics, `globe/js/main.js` the globe (three.js 0.180.0 in `globe/js/three`). Only India has questions; the other six dig straight to a relic. Finishing a round here marks India's relic as found there, through the best score saved on the device.

Open the site through a web server (`python3 -m http.server`), because the globe loads its map data with `fetch`.

To add a culture: copy `cultures/india.js`, change its key, id, name, layers and prompts, load it in `index.html`, and set `PACK` in `js/game.js`. The buried buildings, skyline and five finds in `js/scene.js` are Indian, so another culture needs its own set of those.

The layers are a simplified timeline, not one real site. An answer's depth means rarity, not age.

## Guesses to confirm
- Every rarity tier, and the points (10, 25, 45, 70, 100).
- English prompts, web only, mostly tested in Chromium.
- One round only. It does not change by day yet.

## Sources
Wikipedia, read December 2026: Shah Rukh Khan filmography, List of Indian sweets and desserts, List of languages by number of native speakers in India, List of Indian folk dances, List of Indian musical instruments, List of festivals in India. List of characters in the Mahabharata, List of characters in Ramayana, List of Indian dishes and Languages of India were added for the larger lists. The bulk lines, many aliases and most short notes come from general knowledge and still need a second check.

Globe map: country shapes from Natural Earth through world-atlas 2.0.2. Relief from Mapzen Terrain Tiles on AWS, which combine open elevation data including SRTM, GMTED2010 and ETOPO1.
