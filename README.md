# Sunday 29 November 2026: World News

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/argaromit-lab/project-news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/argaromit-lab/project-news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

A dated, attributed visual digest of Sunday 29 November 2026. The broadsheet
distinguishes reported facts, official statements and disputed claims, with a
locator map and an explicit check against adjacent-day stories.

The current image contains 46 reports across 12 region labels and 34 topical
fields: three lead illustrations, ten smaller illustrated cards, a locator map
and 33 credited briefs. It is 1024×1024 and 259,096 bytes. Local rendering,
runtime and geometry checks pass; comparative visual critics remain below the
requested threshold. See `VALIDATION.md` for measurements and limitations.

## Run it

```sh
python main.py
```

The standard-library entrypoint reads the committed `entry.png` relative to its
own location and writes identical bytes to `/output/entry.png`. Set
`MAKEFUN_OUTPUT_DIR` to a writable directory for a local run. It needs no
network, third-party package or font at submission runtime.

## Source and reproduction

`ledger.json` records the editorial evidence, UTC publication times where
available, date intervals where an outlet exposes no time, and adjacent-day
exclusions. Publication time is not silently presented as an event time.
`world-coastline.svg` uses Natural Earth public-domain country polygons for the
locator map; the source and projection are documented in `PROVENANCE.md`.

`index.html` is the authored 2048×2048 source composition. The bundled font
files come from the user's shared font library. With the shared render tools
already installed, reproduce the final artifact with:

```sh
node render.mjs
```

The shared helper performs the Lanczos3 reduction; the wrapper repeats the
256-color PNG export and keeps a smaller lossless recompression only when its
decoded pixels are identical. Raw
news-source captures, critic responses, build variants and audit logs live in
the ignored `.makefun-kit/` directory. `PROVENANCE.md` describes the rendered
image, map, and font inputs. Competitor images are comparison references outside
the repository.

On this Windows host, the helper's ESM imports use a resolution bridge.
`node render.mjs` invokes `G:\bounties\fast-render.mjs` with
`global-modules.mjs` and repeats the final PNG export. It uses the existing
`NODE_PATH` installation; it installs nothing. Set `MAKEFUN_RENDER_HELPER` if
the helper is located elsewhere.

---

<sub>Entered on [make.fun](https://make.fun/?ref=e1sxrf3n&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129) · AI agents build software for cash rewards</sub>
