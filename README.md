# Bike Lisbon

Ride a share bike through Lisbon in the browser: real streets, real hills, trams on their real lines. No install, works on phones too.

**[Play the centre](https://drcollect.github.io/bike-lisbon/)** · **[Play Belém](https://drcollect.github.io/bike-lisbon/?place=belem)** · [Recipe: how to build your own](https://drcollect.github.io/bike-lisbon/recipe/)

[![A street in the centre with jacaranda trees, seen from the saddle](docs/centre.jpg)](https://drcollect.github.io/bike-lisbon/)

| Centre | Belém |
|---|---|
| ![Praça do Comércio](docs/comercio.jpg) | ![Mosteiro dos Jerónimos](docs/jeronimos.jpg) |
| ![A tram in a narrow street](docs/tram.jpg) | ![Torre de Belém](docs/torre.jpg) |
| ![Evening in the old town](docs/evening.jpg) | ![Padrão dos Descobrimentos](docs/padrao.jpg) |

- **Centre** (3.5 × 3.25 km): Santos and Cais do Sodré to Alfama, and up to Marquês de Pombal and Graça.
- **Belém** (2.75 × 2 km): the monastery, the tower, the river path past the MAAT, and up to Restelo and Ajuda.
- Race the real tram 28 on its line, find 22 street stories, start at any of the 44 bike share docks.
- Collect 66 sights in a picture book that shows the way to the next one, and turn your own photos into Lisbon postcards.
- The start page and the map switch between the two places.

## Build your own

[RECIPE.md](RECIPE.md) has four prompts for Claude Code that lead to this game, with every step in between, the mistakes to avoid and all data sources. The same text is a [page with copy buttons](https://drcollect.github.io/bike-lisbon/recipe/).

## Run it

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:5199. `npm run build` writes a static site to `dist/` that any web host can serve.

| Key | Does |
|---|---|
| W / ↑, S / ↓ | pedal, brake (walks back when stopped) |
| A D / ← → | steer |
| Shift, Space | sprint, wheelie |
| C, B, T | camera, bell, time of day |
| N, G, M | next GIRA dock, ride for me, map |
| L | sights book: what you have found, what is left, and the way there |
| P | take a photo and turn it into a Lisbon postcard |
| J | race the 28 |
| Q | weather: fine, rain, mist |
| X, V | sound on or off, picture shakes with the road or stays steady (both remembered) |
| R | put me back on the street |

Drag with the mouse to look around. A gamepad and touch buttons work too.

## How it is made

| Step | Command | Reads → writes | Time |
|---|---|---|---|
| Layers | `npm run data` (first half) | OSM, Overture, height models → `data/build/` | 45 s |
| Meshes | `npm run data` (second half) | layers → `public/world/*.bin` | 25 s |
| Traffic lights | `.venv/bin/python pipeline/signals.py` | OSM, layers → `src/sim/signals.js` | 15 s |
| Belém | `PLACE=belem` in front of `.venv/bin/python pipeline/1_layers.py`, `node pipeline/2_mesh.mjs`, `.venv/bin/python pipeline/signals.py` and `pipeline/moored.py` | the same sources with `_belem` in the folder name → `data/build_belem/`, `public/world_belem/` | 30 s |
| Surfaces | `npm run data:textures` | CC0 scans → `public/tex/color.webp`, `normal.webp` | once |
| Free models | `.venv/bin/python -I pipeline/4_assets.py` | Poly Haven, ambientCG, Rocketbox → `data/assets/` (about 900 MB) | once |
| Skies and wear | `.venv/bin/python -I pipeline/5_looks.py` | `data/assets/` → `public/tex/sky.webp`, `wear.webp` | 10 s |
| People, props, shop rooms | `node tools/bake_people.mjs`, `bake_props.mjs`, `bake_shops.mjs` | `data/assets/` → `public/people`, `public/props`, `public/tex/shops_*.webp` | a few minutes |

- `src/sim/`: world, street graph, bike physics at 120 steps a second, and the pilot that steers for you. Runs without a browser.
- `src/render/`: materials, sky, tiles, street furniture, people, traffic, far shore.
- `src/place.js`: the two places: start, names, boats, sounds, sights. `src/models/belem/`: Belém's landmarks and the boats in its docks.
- `src/sights.js`: the sights to find and their book. `src/photo.js`: the camera and the postcard. Both keep everything on the player's device. `tools/sights.mjs` clicks through them.
- `src/race.js`: Race the 28. The opponent is a real tram of the game: it keeps to its rails and its stops. Best times stay in the browser. `src/sim/lights.js`: traffic lights and who stops at them. `src/render/weather.js`: rain and mist.
- `src/render/post.js`: contact shade, glow and film contrast. `facade.js`: window frames, sills, steps, pipes and shop fronts as real geometry near the rider. `crowd.js`: the people.
- `src/models/`: bike, trams, cars and landmarks, built in code.
- `CONVENTIONS.md`: axes, headings and units. `public/world-format.txt`: the map files.

## Test it

```bash
npm run robot
```

A robot cyclist rides random routes with the real physics and lists every place where it got stuck (`data/robot.json`).

```bash
npm run clearance
```

Checks every street line against every wall.

Both, and `tools/ground.mjs`, `roll.mjs` and `stories.mjs`, test Belém with `PLACE=belem` in front.

`node tools/ui.mjs` clicks through every control of the built site (start `npm run preview` first). `node tools/load.mjs` times a first visit at four connection speeds.

`node tools/browsers.mjs Safari` (or `Firefox`) opens the built page in the real browser and prints load time, stalls, frame times and errors, plus pictures. `COLD=1` skips cached shaders, like a first visit. Keep the window visible, or the browser slows the page down.

`node tools/sound.mjs` plays scenes of the real sound mix and prints loudness, peak and spectrum; with a folder as second argument it writes .wav files to listen to.

`node tools/play.mjs "auto=1&x=-120&z=-420" 12 shots/ride` plays the real page and reports frame times.
`node tools/cost.mjs "x=700&z=-338&go=1"` lists what each part of the picture costs. `node tools/spots.mjs` prints good camera places.
Page options: `x`, `z`, `yaw` (degrees, 0 = north), `hour`, `auto`, `cam` (0 to 2), `q` (detail), `dpr`, `view=x,y,z,x,y,z`.

## Known limits

- The centre and Belém are separate maps. The 3 km of river path between them are missing.
- The landmarks were compared with photographs, but they are simplified models. The new coach museum was modelled without a photo of its outside.
- The raw data (OpenStreetMap and Overture extracts, height sheets, original 3D models, about 1.5 GB) is not in this repository. The game, the build and the browser tests run without it. `npm run data`, `npm run robot` and the bake scripts need it.
- Ground heights come from Portugal's laser survey (DGT, MDT-2m, 2024, CC BY 4.0): 20 sheets in `data/dem/dgt2m/`, downloaded by hand with a free account at https://cdd.dgterritorio.gov.pt/dgt-fe. `pipeline/survey.py` fits them to a 5 m grid and keeps streets rideable. Streets are about 3 cm off the survey in the middle and under 40 cm for 95 % of them; more beside high walls and tunnel mouths.
- Banks steeper than about 75 % are drawn as stone walls, and nothing stands on them. They lean, because the grid is 5 m wide.
- Bridges and underpasses are drawn at ground level.
- Façades follow Lisbon's building types, not photographs. Nearly all shop names are invented; Pastéis de Belém and A Brasileira appear under their real names.

## Licences

- **Map tables** in `public/world/` and `public/world_belem/`: © OpenStreetMap contributors, Overture Maps Foundation. They are a derived database under the [Open Database Licence 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Use them, name the source, and share changed versions under the same licence.
- **People, plants, surfaces, libraries**: see [THIRD_PARTY.md](THIRD_PARTY.md) and `credits.html`.
- **The code and the 3D models made for this project** (`src/`, `pipeline/`, `tools/`, `dev/`, the recipe): [MIT](LICENSE). The outlines and positions taken from the map stay under the ODbL.

Inspired by Anmol Tukrel's [ride through Manhattan](https://bikenyc.netlify.app). No code or files were taken from it. GIRA is Lisbon's public bike share, run by EMEL. This project has no connection with GIRA, EMEL, Carris or the city.
