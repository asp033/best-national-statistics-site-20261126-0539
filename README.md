# Lion City Statistics — a Singapore national statistics site

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/asp033/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/asp033/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

An entry for the [make.fun](https://make.fun) competition
[best-national-statistics-site-20261126-0539](https://make.fun/bounty/best-national-statistics-site-20261126-0539):
**"Make the best national statistics site."**

**Lion City Statistics** is an original Singapore national statistics site,
built from scratch in plain HTML/CSS/JavaScript (no libraries, no network, no
`eval`/`new Function`). It covers population, economy, employment and income,
prices, housing, education, health, and transport and tourism, with real
figures sourced from Singapore's Department of Statistics and other agencies
(mostly 2024, population as of June 2024), each figure labelled with its
source and year. Charts are hand-drawn with canvas/SVG; every control works
(search, sorting, chart toggles, navigation), on desktop and on a phone.

## Use it

Serve `app/` with any static HTTP server (for example `node serve.ts`,
which serves it at http://localhost:8080) and open `index.html`. No network
request is made.

## Hand in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
into `/output` and writes `/output/dossier.json` with the vendored
`vendor/makefun-frontend.ts` library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Running it twice produces byte-identical `/output` trees.
