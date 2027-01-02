# Newcastle city model

An interactive 3D model of Newcastle and Gateshead city centre, drawn in the manner of a mill-town painting.

- `docs/` is the finished website. GitHub Pages serves this folder. `docs/whole/` is the same model in one piece, which the website is cut from.
- `build/` holds the scripts that make it, `data/` the height survey they read.

## Changing the model

    bash setup.sh        # once per machine: lays out the working folders under /home/claude
    bash build/g.sh      # rebuilds docs/whole/ (a minute or two)
    python3 build/check.py   # optional: checks views, traffic and trains (needs Playwright, and three@0.170.0 in /home/claude/node)

Where things live: landmark buildings and streets are in `build/*.js`, road, rail and ground shapes in `build/*.py`, the menu of views in `build/make.py`.
The stretch by the map edge and the trimming at the cut are in `build/edge.py`.
`centre.js` is partly generated: edit `gates.js`, `uni.js`, `gnr.js`, `jes.js`, `leaz.js` (Castle Leazes, Keelmen's Hospital), `hill.js` (Manors) and `boul.js` instead for those areas.
The Manors station path, the student block and the New Bridge Street back wings are in `build/manors.py`.
New Bridge Street, the Laing, St Dominic's and Gateshead Stadium Metro are in `build/nbs.py` and `build/nbs.js`.

Roads that stopped short, doubled back or sat at the wrong level (City Road, St James Road, the Glasshouse Bridge and others) are put right in `build/mend.py`.

The Holy Jesus Hospital is in `build/holy.py` and `build/holy.js`; the Jesmond, St Thomas', Summerhill and other terraces and Jesmond Old Cemetery are in `build/terr.py` and `build/terr.js`.

Flyover decks that run into one another are joined up in `build/deck.py`. Streets missing from the first version, including bus-only roads, service roads and back lanes, are listed in `build/lost.json` and painted on by `build/lost.py`.
Upright retaining walls are cut by `build/hill.py`; the names shown on the map are the `LABELS` list in `build/make.py`.
Open the site through a web server (`python3 -m http.server -d docs`), not by double-clicking `index.html`.

## Sources

Building outlines and streets: © OpenStreetMap contributors, ODbL. Heights: Environment Agency LiDAR, Open Government Licence v3.0. Listed building data: Historic England, Open Government Licence. The page itself carries the full credits.

The junction round Swan House and its subways are in `build/swan.py`; the bridge at the foot of Byker Bank, the west end of the Byker Wall and Gateshead's West Street are in `build/byker.py`; Heaton's and Sandyford's terraces are traced from the height survey by `build/heaton.py` and drawn by `build/terr.js`. `build/buses.py` routes the bus map along the model's own streets and writes `build/bus.json`; run it again if the streets change.

The Redheugh Bridge is drawn by `build/redh.js`, following the curve set in `build/byker.py`; the flyovers and slip roads at the north end of the motorway are joined into single decks by `build/deck.py`.

Where a road meets a bridge, `build/bed.py` makes the ground, the road and the deck agree: it levels the approach, builds sloping banks and carries the tarmac under the end of the deck. `build/level.sh` finds the places, by driving every road over the finished model (`dump.py`, `roadcheck.py`, `rough.py`, `bedfind.py`), and should be run again whenever roads or bridges change. Places better left alone are in `bedskip.json`.

The seven petrol stations, and the drive-throughs (KFC in Byker, McDonald's by Gateshead Stadium) and the Byker Morrisons, are placed by `build/fuel.py` and drawn by `build/fuel.js`.

Roads that pass under the railway on flat modern bridges (Elizabeth Street, Coulthards Lane) are opened up by `build/under.py`.

The Gateshead end of the Redheugh Bridge (railway line, ground, joined carriageways and abutments) is put right by `build/redg.py`.

The retaining wall and trees along Skinnerburn Road, the tunnel under Askew Road and the Metro tunnel mouth near Gateshead Stadium are made by `build/skin.py`.

The Cooperage and its white neighbour on the Close are placed by `build/coop.py` and drawn by `build/coop.js`.

The steps, terrace and retaining wall at the two street corners of St James' Park are made by `build/park.py` and `build/park.js`.

The ruined lead mill on Skinnerburn Road and the houses of Cormorant Drive, Dunston Promenade and Collingwood Terrace are placed by `build/mill.py` and drawn by `build/mill.js`; Rose Street and the estate behind it are traced from the height survey by `build/teams.py`.

Arthur's Hill is traced from the height survey by `build/arthur_trace.py` (run by hand) and placed by `build/arthur.py`. The street names shown by the Street names button were read off the OpenStreetMap picture, corrected by hand in `build/street_fix.json` and placed by `build/streets.py`.

Gateshead's terraces and estates are traced by `build/area_trace.py` and placed by `build/gatehomes.py`; the Civic Centre is drawn by `build/civic.js`.

The Town Moor and the streets round it were added beyond the old edge. `build/frames.py` lays out the survey and the map pictures, `build/moor_roads.py` traces them, `build/moor_build.py` turns them into `moor.json` and `moor_ground.png` (settings read by eye are in `cfg_moor.py`), and `build/extend.py` joins them to the map on every build. `build/moor.js` draws the bridges, the Palace of Arts, cattle, golf flags and allotment huts. The careful map is now made up of several rectangles, listed in `city.json` as `cut`.

Byker beyond the old edge, out to Chillingham Road Metro, was added in the same way: `python3 moor_build.py byk2` with settings in `cfg_byk2.py`. It also carries on the main line and the Metro and lays out the shops of Shields Road from the survey; `build/byk2.js` draws the two stations and the Byker Wall.

## The website loads in pieces

The map visitors see (`docs/`) is the finished model cut into 420 m squares, so that a browser fetches only what is near, with a rough uncoloured sketch of the surrounding city beyond a dashed line. `build/g.sh` makes the model in one piece in `docs/whole/`; `build/segments/` then cuts it up: `dumpt.py` runs the model once and saves its shapes, `bake.py` packs them (with the surround from `sketch.py`, which needs the survey files), and `page.py` makes the page around `stream.js` and `work.js`. The roads in the surround are in `sketch_roads.json`, traced from OpenStreetMap by `trace_roads.py`. `docs/test/` only forwards old links to the main page.
