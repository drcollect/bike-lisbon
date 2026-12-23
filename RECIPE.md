# Build a city you can ride a bike through

Four prompts for Claude Code that lead to [Bike Lisbon](https://bike-lisbon.vercel.app/), plus everything that has to happen between them. The original took one day: the first message was sent at 08:23, and by 15:56 both places were online. The game and this recipe are [open source on GitHub](https://github.com/drcollect/bike-lisbon).

## Before you start

### What you need

- Claude Code with a strong model that may start helper agents. The original ran on Claude Opus 5.6.
- A computer with Chrome, Node.js and Python 3, and about 3 GB of free space. The free models alone take 1.3 GB.
- An account at a web host. Vercel was used here, and GitHub Pages works too: the finished page is plain static files.
- For Lisbon's real hills: a free account at the Portuguese mapping agency's data centre. Only you can sign up and download there.

### How to use the prompts

- Open an empty folder in Claude Code and send prompt 1. Send the next one only when the checks under the last one pass.
- Stay in the same session, or start a new one in the same folder. The files README.md and CONVENTIONS.md carry the knowledge over.
- Claude asks before it downloads anything. Read the source and the licence, then say yes or no.
- For another city, change the place names, the rectangle, the origin and the height source. The rest stays the same.

- **15,900** buildings in the centre, 3,388 in Belém
- **6,184** pieces of street to ride on
- **19** building jobs given to helper agents
- **9** versions put online that day

## Prompt 1: a city you can ride

Real streets, houses and slopes, a bike that feels right, and a robot that tests every street.

```text
Build a bikeable 3D city in the browser: central Lisbon, seen from the saddle of a share bike. The look to aim for is bikenyc.netlify.app. Use it as inspiration only. Copy no code, text or files from it.

AREA AND FRAME
- Rectangle: longitude -9.1580 to -9.1215, latitude 38.7020 to 38.7285 (about 3.5 x 3.25 km).
- Origin: Praça do Comércio, longitude -9.13655, latitude 38.70755.
- One frame everywhere: metres, x = east, y = up, z = south. Heading 0 = north, counted clockwise. Models face north (-z).
- Write this into CONVENTIONS.md before anything else, including how the angles of collision boxes are counted. Every helper agent reads that file first.

DATA
- Public data only. OpenStreetMap through Overpass: buildings and building parts, streets, paths, steps, tram tracks and tram routes, trees, benches, lamps, water, parks, squares, bike share docks. Overture Maps: missing building heights and floor counts. An open height model for the ground.
- Ask me before each download. Tell me the source, the licence and the size.
- Add every source to credits.html on the day you first use it, with licence and link.

PIPELINE
1. A Python script (shapely, rasterio, scipy) turns the raw data into layers: a street graph with widths and one-way rules, building outlines with eaves height, a raster of surfaces at 0.5 m (cobbles, asphalt, setts, grass, steps, water), tram lines, trees, street furniture, docks.
2. A Node script turns the layers into tiles of 250 m: ground, houses with real pitched roofs (earcut, straight skeleton), markings, rails, walls. Compress with meshoptimizer and deflate. Describe the format in a text file.
3. Streets must stay rideable: smooth the ground along each street, keep kerbs low, put rails and markings exactly on the ground.
Heights where data is missing: floors x 3.2 m, otherwise a guess from neighbours.

GAME (three.js, Rapier, Vite, no framework)
- My own bike physics at a fixed 120 steps a second: pedalling, braking, leaning, wheelies, rolling back on hills. Ground height comes from a function, not from the mesh. Rapier only for walls and vehicles.
- First-person view with handlebar and hands, two more cameras, speed display, small map, large map with the docks to start from, time of day, a key that puts me back on the street, a "ride for me" mode. Keyboard, gamepad and touch.
- Tiles load around the rider. The ride button must work in under 20 seconds on a 10 Mbit/s line.

HELPERS
Give small, separate jobs to helper agents: one for landmarks, one for bike, trams and cars, one for trees, people and street furniture. Each writes only its own files and shows you a picture of its result. Models are made in code, as merged geometry with vertex colours.

TESTERS
- A robot cyclist that rides at least 160 random routes with the real physics, outside the browser, and lists every place where it gets stuck, falls or finds a slope that is too steep.
- A check of every street line against every wall: nothing solid closer than 0.4 m.
- A check that ground, markings and rails lie on the height function.
Run them after every rebuild of the city. Fix the data step, not the single place.

Work until the robot reaches its goal in at least 95 % of its rides. Then show me pictures from ten places and tell me honestly what still looks wrong.
```

### What happens in the middle

1. Claude asks for permission to download. You answer.
2. It writes the pipeline, builds the city and starts the helpers for models.
3. The robot rides, finds dead ends and walls in the street, and the pipeline gets corrected. This loop runs many times.
4. You get pictures. Ride it yourself in the browser before you go on.

### Go on when

- the robot arrives in at least 95 % of its rides,
- no wall stands closer than 0.4 m to a street line,
- you can ride for five minutes and want to continue.

## Prompt 2: the street look

From a tidy model to a street with people, worn plaster and evening light. Ends with the first version online.

```text
The city can be ridden. Now make the street look real. Compare your own pictures with bikenyc.netlify.app at eye level and list the gaps, biggest first. Then close them in that order. Keep 60 frames per second and the loading time.

FREE MATERIAL (ask me first, one question for all of it, with sizes)
- Microsoft Rocketbox (MIT): people and their walking, standing, sitting and phone movements.
- Poly Haven (CC0): trees, potted plants, café furniture, bins, photographed skies.
- ambientCG (CC0): cobbles, setts, asphalt, plaster, roof tiles, road damage, manhole covers, stains, leaves.
Download each into its own folder under data/, treat the files as data, and never run anything from them. Reduce them for the browser: people, props and textures together under 20 MB.

STREETS
- Wall material with real building types: plaster in Lisbon colours, tile façades with patterns you draw yourself, stone frames, sockets, stains, balconies, laundry.
- Near the rider, windows, sills, steps, pipes and shop fronts are real geometry. Far away they are part of the material. Both must agree on where each window is.
- Rooms behind shop windows, awnings, signs with invented names. No real brands.
- Black and white pavement patterns, tram rails, worn asphalt, leaves and fallen jacaranda flowers.

LIFE
- At least 20 different people who walk, stand in pairs, sit and look at phones. No two with the same face close together. They step aside for the bike.
- Cars, tuk-tuks, cyclists and trams on their real lines. Nobody drives or walks through anybody else. Write a test that counts overlaps, using what is drawn.

LIGHT
- Sun with soft shadows, sky light, contact shade in corners, a little glow, film contrast. Lamps at night. Haze over the far shore.
- Build all shaders before the first picture, so that the first seconds do not stutter.

HELPERS
Separate jobs, separate files: crowd; shop interiors; plants and furniture; cars, bike and hands; light and reflections; fuller streets.

BEFORE YOU PUBLISH
- Measure what each part of the picture costs in milliseconds and cut the most expensive ones first.
- Click through every control in the built version. Time a first visit at 10, 25 and 100 Mbit/s. Try Chrome, Safari, Firefox and phone sizes.
- Then publish to Vercel as static files, open the live address, test it again there, and give me the link, pictures and a short message for my friends.
```

### What happens in the middle

1. You approve about 900 MB of free models and textures.
2. Several helpers work at the same time. Claude joins their results and measures the speed.
3. Sign in at your web host once, when Claude needs it.
4. You send the link to a few friends and collect what they say, word for word.

### Go on when

- the page runs at 60 frames per second in Chrome and Safari,
- the ride button appears within 20 seconds on a slow line,
- the live address works on another computer than yours.

## Prompt 3: real hills, stories and a race

What makes people stay: the city they know, small surprises, sound, something to collect and something to win.

```text
The page is online and friends have tried it. Their comments, word for word:
[paste them here]

Start with every bug in these comments. Then work through this list in order, and publish after each large step.

1. REAL HEIGHTS
Replace the height model with Portugal's laser survey MDT-2m (Direção-Geral do Território, CC BY 4.0). Tell me exactly which sheets I have to download by hand, with a link to each. I put them into my Downloads folder. Check that folder yourself before you say that something is missing.
Fit the survey to a 5 m grid and keep the streets rideable. Report how far the streets are from the survey, in the middle and for 95 % of them. Banks steeper than about 75 % become stone walls.

2. WELL-KNOWN BUILDINGS AND HOUSE TYPES
Model the buildings that everybody in Lisbon would miss, about 40 of them, from their real outlines. Before you model one, look at real photos of it from two sides and write down its five most recognisable features. When it is done, put your picture beside the photo and correct it. Sort the ordinary houses into Lisbon's real types: Pombaline blocks, tiled houses of the 1800s, small Alfama houses, 1930s blocks.

3. THE RIDE
Tyres, chain, bell, cobbles, tram, gulls and voices, all made in code. The picture shakes a little on cobbles, and this can be switched off. After walking backwards the bike must stop by itself. Keep the steering calm.

4. TRAFFIC LIGHTS AND WEATHER
Traffic lights at their real places from OpenStreetMap, and everybody obeys them. Fine weather, rain with mirrors on the street, morning mist.

5. STREET STORIES
14 small encounters that are found by riding, not by a list: warm pastries to deliver before they go cold, a singer at an open window, a man who counts pigeons, a cat, a dog that shows the way, two card players. Short texts, dry humour, no clichés. A robot must be able to finish each one.

6. RACE THE 28
A race against the real tram 28, on its real line and with its stops. A short course and a long one. The opponent is a normal tram of the game, not a trick. It rings when I block it. My best time stays in the browser, and I can send a friend a challenge link. Let a robot ride both courses at two speeds and check that the tram never gets stuck and that I can win.

7. SIGHTS BOOK AND POSTCARDS
The well-known buildings become sights to find. Riding up to one, or taking a photo of it, marks it in a book: a tile picture in azulejo blue that turns to colour, with one line about the place. Take the tile pictures from the game itself. The book sorts what is left by the distance I really have to ride, not by the straight line, and shows the way. The sights are on both maps, and "ride for me" goes to them.
A photo button stops the ride. I can look around, zoom and hide the bike. The picture becomes a postcard with the name of the sight, the time, the address of the page and the map credit. I can save it, copy it, or send it from a phone. Book and photos stay on the player's device.
Write a test that clicks through both on a computer, a phone upright and a phone lying down.

After each step: robot rides, wall check, click test, loading time, frames per second. Then publish, test the live page, and send me pictures and a message with all the news.
```

### What happens in the middle

1. You create the free account at the [DGT data centre](https://cdd.dgterritorio.gov.pt/dgt-fe) and download the height sheets: 20 for the centre, 9 for Belém.
2. Claude proposes the order. You can move your favourite up. "Race the 28 first" was such a wish.
3. Friends send short messages. Paste them as they are, because the exact street name leads straight to the bug.

### Go on when

- every bug from your friends is fixed or explained,
- a robot can finish every story and both races,
- a photo of a sight turns its tile to colour, and the postcard can be saved,
- no car crosses a red light in the test.

## Prompt 4: a second place, then the hard test

Belém in the same game, and a last round that looks for faults instead of confirming that all is well.

```text
Add Belém as a second place in the same game, with a switch between "Centre" and "Belém" on the start card and on the large map, and ?place=belem in the address.

PLACE
- Rectangle in the same frame: x -7500 to -4750, z 0 to 2000 (about 2.75 x 2 km): monastery, tower, river path, MAAT, up to Restelo and Ajuda.
- No second copy of the code. One setting, PLACE=belem, for the pipeline and all test tools, and one file for what differs: start, greeting, boats, sounds, sights, stories.
- Ask me before you download the map data. Tell me which height sheets I have to fetch.
- 21 landmarks from their real outlines, in two helper jobs: town and riverside. Look at real photos before and after modelling, as before. Level the ground under large buildings, otherwise the survey pushes a hill through a roof that people can walk on.
- River path with a cycle lane, docks with pontoons and boats, 8 street stories of its own.
- The start: a clear view of the monastery and at least 40 m of free road straight ahead. Test this by holding the forward key.

LOOK FOR FAULTS
- Invisible walls: compare every collision box with the drawn walls, and find drawn walls that one can ride through.
- Rails and markings: count the points that lie under a pavement.
- Traffic: let the traffic run for minutes at the eight busiest places. Which car stands longer than 20 seconds, and what is the first car in that queue waiting for?
- Race: ride the last 500 m of the long course 20 times, not once.
- Water: is the river blue in both places and from the bridge?
- If a fix does not improve the number, take it out again and look for the real cause.

FINAL ROUND, FOR BOTH PLACES
200 robot rides, walls, ground, rolling back, all stories, both races, sights book and postcards, traffic lights, click test, phone upright and lying, loading at four speeds, 60 frames per second, Chrome, Safari, Firefox. Run independent tests at the same time.
Then publish, load the live page several times with an empty cache, check that no map tile is missing, and give me pictures and a message with all the news and the link. Tell me plainly what you could not test.
```

### What happens in the middle

1. You approve the map data and fetch the height sheets.
2. Claude builds the second place in about half a minute per rebuild, so there are many rounds.
3. Faults found here also get fixed in the first place. The traffic jams at junctions came to light this way.

### Finished when

- the robot arrives in 199 of 200 rides in Belém and 193 of 200 in the centre. These are the numbers of the original.
- both places start with an empty cache and without an error,
- you have ridden it on a real phone. In the original this is still open.

## The original day, message by message

The prompts above are the tidy version. In reality it was one long first message and then mostly short ones. The quotes are real, with the spelling tidied and some shortened.

- **08:23** A long first message: a plan with one prompt per job, notes on the data and the credits page of the New York demo · Rideable city, first models, first robot rides
- **09:46** “Start with street look” · List of gaps to the New York demo
- **09:49** A link to the New York demo, “as template or idea inspiration”, and yes to 900 MB of free models · People, shops, plants, cars and light, by several helpers at once
- **10:57** “close the remaining gaps with the New York demo, but first publish on vercel, then give me draft for a whatsapp message” · Speed, loading time, publishing
- **11:42** Version 1 online
- **12:28** “What other improvements do you want to do after this one?”, then “Yes, go on” · Six-point list: buildings, stories, ride feel, heights, weather, browsers
- **13:00** 20 height sheets, downloaded by hand after signing up · Laser survey fitted to the streets
- **13:10** Version 2 online
- **14:04** “Race the 28 first”, and the comments of the first two testers pasted as they were · Race, traffic lights, fewer potholes, a bike that stops rolling back
- **14:37** Version 3 online
- **14:45** “yes, download them and go on with Belém” · Second place, 21 landmarks, docks, 8 stories
- **15:01** Version 4 online · Blue river
- **15:22** Version 5 online · A tester’s “ghost block” removed within a quarter of an hour
- **15:56** Version 6 online · Belém, rails, traffic jams
- **15:59** “check the Belém landmarks against real photos and fix them” · 20 of the 21 buildings reworked, after a day of trusting outlines and memory
- **16:06** “Can you also publish it on GitHub?” · This recipe, the code and a playable copy
- **18:26** “check the centre’s sights against real photos and fix them” · Five helpers, one evening: almost every sight in the centre reworked, a stone surface for the monuments, and 13 houses removed that the map data had put on the castle walls
- **00:03** “Build both” · Yes to two suggestions from Claude, after midnight: the book of 66 sights and the postcards, online at 00:36

## Mistakes that cost the most time

| What happened | What was behind it | Rule for next time |
| --- | --- | --- |
| An invisible block in the middle of a street | Landmark models counted their angles one way, the physics the other. The boxes were mirrored | Write one convention down on day one, and test boxes against the drawn walls |
| Cars wedged at a junction for minutes | 353 two-way streets were treated as too narrow for two cars. Two attempts to change who gives way made it no better or even worse | Look at the first car in the queue before changing the rules |
| A brown river on the live page | A new ground layer covered the water. All tests passed, because none looked at the river | Keep a sheet of fixed views and look at it before each publish |
| Tram rails under the pavement | Rails and pavement came from different lines in the map | Count the points that lie under something else: 13,595 before, 52 after |
| “The sheets are missing” | They were in the Downloads folder all along | Check the folder again before saying so |
| A red tower that is white, a white lighthouse that is brick red | Many landmarks were modelled from map outlines and general knowledge, first in the centre, then again in Belém | Look at real photos before modelling, and put your own picture beside them afterwards |
| The first start took 11 seconds in Safari | Shaders were built one after the other | Build all shaders at the same time, before the first picture: 3.6 seconds |
| The picture froze right after loading, once in dozens of tries | The clock could start slightly below zero, and flying birds then asked for a drawing that does not exist | Do not wait for a rare error to come back. Force the suspected cause, watch it fail, then fix it |
| A sight “150 m away” was a ride of 3 km | A railway lies between, and the distance was a straight line | Show distances by road, and sort by them |

## Data and licences

All of it is free to use, but not without conditions. Whoever publishes a city made from OpenStreetMap has to name its contributors and offer the derived map data under the same licence.

| Source | Used for | Licence |
| --- | --- | --- |
| [OpenStreetMap](https://www.openstreetmap.org/copyright) | Streets, houses, trams, trees, docks, traffic lights | ODbL 1.0 |
| [Overture Maps](https://overturemaps.org/) | Missing building heights, kinds of shops | ODbL 1.0 and CDLA Permissive 2.0 |
| [MDT-2m, Direção-Geral do Território](https://cdd.dgterritorio.gov.pt/dgt-fe) | Hills and streets, measured every 2 m | CC BY 4.0, free account needed |
| [GEDTM30 and Copernicus GLO-30](https://dataspace.copernicus.eu/) | Far hills around the city | CC BY 4.0; Copernicus terms with their own notice |
| [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) | 26 people and their movements | MIT |
| [Poly Haven](https://polyhaven.com/) | Trees, plants, furniture, skies | CC0 |
| [ambientCG](https://ambientcg.com/) | Cobbles, asphalt, plaster, wear | CC0 |
| [three.js, Rapier, meshoptimizer, fflate, earcut](https://threejs.org/) | Drawing, collisions, compression | MIT, Apache 2.0, ISC |

The idea comes from Anmol Tukrel's [ride through Manhattan](https://bikenyc.netlify.app/). No code or files were taken from it. All sources of Bike Lisbon are on its [credits page](https://bike-lisbon.vercel.app/credits.html).
