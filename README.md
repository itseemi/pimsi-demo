# PIMSI — Humanitarian Intelligence Platform (Demo)

> **When access fails, people die waiting for data.**
>
> Every day, displaced people depend on whether a convoy route is open, a water
> point is functional, or a market price has spiked beyond survival. The
> decisions that save or cost lives are made by coordinators — often without a
> single unified intelligence source. PIMSI was built to close that gap.

PIMSI (Predictive Infrastructure for Humanitarian Strain) is a single-file
humanitarian intelligence platform that synthesises conflict, displacement,
food-price, health, climate and utility signals into one actionable **Rs
score**, with maps, state-level boards, SITREPs and field-facing views.

**Author:** Eddy Murphy Itse — Lead Architect & Technical Founder, Stride
Resilience Global · GitHub: [@itseemi](https://github.com/itseemi)

---

## ⚠️ Demo data notice — read first

This repository is a **demo**. It is designed to load instantly and never break
in front of an audience:

- Boards load from an **embedded snapshot** baked into `index.html`
  (status chips read `EMBEDDED · 2026-12-19`). There is **no backend and no
  localhost API** in this build.
- **Seeded scores are illustrative demo data**, not operational figures.
  Entries added to complete coverage are flagged in-app as
  `DEMO SEED — verify`, with placeholder Rs values and zero counts — they are
  not invented statistics and must not be cited.
- Sudan headline totals in the snapshot (9.58M IDPs, 2,938 conflict events,
  18 states) come from the author's Sudan gap-analysis work; state-level
  seeded scores around them remain demo values until replaced with sourced
  data.
- Where a public live feed is shape-compatible (e.g. Open-Meteo weather,
  USGS earthquakes), the app may refresh opportunistically; on any failure it
  silently keeps the embedded snapshot. A live refresh never blocks first
  paint.
- **Do not use this demo for operational decisions.** Production use requires
  sourced, dated, attributed data pipelines (see Limitations).

## Features

- Animated cover story: convoy route → water point → market price → Rs score
- Global Access Observatory: continent view, access dials, public heatmap
- Country and state boards — Sudan 18/18 states, Nigeria 36 states + FCT
- Leaflet maps (OpenStreetMap tiles with CARTO fallback if OSM is blocked)
- Six-axis Rs scoring per state (see Methodology)
- SITREP generation, alerts, commodity/market boards, resource-exchange board
  (seeded listings), messaging and admin views (demo data)
- Bright theme by default with dark toggle; readable minimum font sizes
- Single HTML file — no build step

## Screenshots

> _Placeholder — add screenshots before publishing, then embed them here:_
>
> 1. Open `index.html`, capture: (a) cover/landing, (b) observatory heatmap,
>    (c) Sudan state board/map, (d) a SITREP.
> 2. Save as `screenshots/landing.png`, `screenshots/observatory.png`,
>    `screenshots/sudan-board.png`, `screenshots/sitrep.png`.
> 3. Uncomment the lines below.
>
> <!-- ![Landing](screenshots/landing.png) -->
> <!-- ![Observatory](screenshots/observatory.png) -->
> <!-- ![Sudan board](screenshots/sudan-board.png) -->
> <!-- ![SITREP](screenshots/sitrep.png) -->

## Methodology — the Rs score

Rs is a composite strain score (0–100, higher = more strain) built from six
axes, each scored 0–100 per state:

| Axis | Signal it represents |
|---|---|
| Displacement | IDP volume and movement pressure |
| Conflict | Conflict-event density and route/access blockage |
| Food / price | Market price volatility and food-access stress |
| Utility | Water, power and basic-service functionality |
| Health | Health-service strain and outbreak risk |
| Climate | Climate hazards (flood, drought, heat) |

State Rs values in this demo are seeded to demonstrate the interface and
ranking behaviour. A production calibration would: normalise each axis from
sourced indicators, weight axes transparently (weights published with the
score), show uncertainty and data-freshness per axis, and validate rankings
against field assessments before any operational use. Scores must always be
presented with source, date and a route for affected communities and partners
to contest them.

## Data sources & limitations

- **Embedded snapshot (demo):** seeded data in `index.html`, as of 2026-12-19.
- **Basemap:** © OpenStreetMap contributors; CARTO basemap fallback.
- **Optional live refresh:** public no-key feeds only (Open-Meteo, USGS);
  failure falls back to the embedded snapshot.
- **Libraries (CDN):** React 18, ReactDOM, Babel standalone, Leaflet 1.9.4.
  First load therefore needs internet; true offline/2G use needs the
  libraries hosted locally and JSX pre-compiled (next step).
- No backend, accounts, or sync server in this demo; any sign-in, messaging,
  payment or admin screens are interface demonstrations with seeded data.
- ReliefWeb and similar humanitarian APIs require an approved app name/key
  and a data pipeline — intentionally not faked here.

## Run locally

No build step. Either open `index.html` directly in a browser, or serve it:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Serving over HTTP is recommended (map tiles and CDN scripts behave best with
a real origin).

## Publish with GitHub Pages

1. Create a repository (e.g. `pimsi-demo`) and push this folder's contents.
2. In the repo: **Settings → Pages → Build and deployment → Deploy from a
   branch**, branch `main`, folder `/ (root)`.
3. The demo will be live at `https://itseemi.github.io/pimsi-demo/`.
4. Add that URL to the repo's About section and pin the repo on your profile.

## Licence

All rights reserved — see [LICENSE](LICENSE). This demo is published for
portfolio and evaluation purposes; contact the author for any other use.

## Author

**Eddy Murphy Itse** · Lead Architect & Technical Founder, Stride Resilience
Global · Humanitarian data, MEAL, information management, GIS and early
warning · https://github.com/itseemi
