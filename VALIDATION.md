# Local upgrade validation: visual threshold not met

The final candidate passes reproducible rendering, geometry, font, adversarial
data and offline runtime checks. Visual review remains below the requested
threshold; this is not an official make.fun grade. The update is for a local
commit only.

## Measured comparison

| Metric | H0, commit 432d094 | Final candidate | Public dev #1 reference |
|---|---:|---:|---:|
| Reports | 43 | 46 | 46 advertised |
| Region labels | 11 | 12 | 12 advertised |
| Topical fields | 20 | 34 | 31 advertised |
| Artifact bytes | 223,411 | 259,096 | 693,835 |

The reference is the saved public development snapshot in
`G:\kits\news-image-20261129-samples\reference-manifest.json`; its counts are
visible claims, not independently audited. The final image is about 62.7%
smaller by file size, which establishes neither a visual win nor a final rank.
Two of the requested 48 reports were excluded because their rolling updates
provided no separate Sunday UTC publication time; see `ledger.json`.

## Artifact and execution

- PNG, 1024×1024, 259,096 bytes; PNG chunk checksums pass.
- Final image SHA-256: `a750208b91e15cc6614f16e8ff225e3ee8e71a549e0787c3c8a34715e5295f37`.
- Two isolated Linux containers ran `main.py` with no network, read-only source,
  1 CPU, 512 MiB and 64-process limits. Both exited 0 and wrote identical bytes
  matching the committed artifact.
- Eight adversarial cases pass, including rejection of empty/excessive editions,
  duplicates, broken numbering, invalid coordinates, missing sources and
  adjacent-day event timestamps.

## Geometry, content and fonts

The browser audit checks 374 text nodes and finds zero clipped or overlapping
text, minimum card padding and brief clearances satisfied, no overlapping
numbered map pins, and no browser or failed-request errors. All four used fonts
pass `document.fonts.check()`. The three lead illustrations are 272.5px tall;
there are ten smaller illustrated cards, six masthead facts, twelve region
swatches, thirteen numbered map pins, 33 brief dots and 33 named-outlet briefs.
The locator map and key sit together in the lower deck. Shenzhou-23 is dated
21:21 UTC Sunday (05:21 Beijing Monday); publication and event times are not
conflated, and syndication is not counted as independent corroboration.

**Anti-slop verdict: PASS (severity 0).** There are zero gating hits and zero
external stylesheets. Four advisories remain: three `row-kicker-eyebrow`
findings for the date-check labels and one `overused-font-stack` finding for
Inter body text. These are disclosed editorial choices.

## Evolution and visual review

Five measured design iterations repaired initial layout findings, increased lead
art, moved the locator beside its key in the lower deck, added row shading and
full evidence-status labels, and opened spacing in the briefs. The final browser
geometry audit passes. Critics varied significantly between calls and made
some claims contradicted by the visible artifact (for example, describing its
colored illustrations as monochrome or outlined). Repeatedly valid caveats are
that the information is dense and full brief copy is not readable at a 300px
thumbnail.

| Comparative review | Groq | Gemini | Mistral |
|---|---:|---:|---|
| Earlier layout pass | 62/100 | 42/100 | No live priced vision match |
| Equal-resolution pass | HTTP 429 | 42/100 | No live priced vision match |
| Larger-map pass | 38/100 | 82/100 | No live priced vision match |
| Final candidate | HTTP 429 | 48/100 | No live priced vision match |

The final review used `qwen/qwen3.8-27b` and `gemini-3.1-flash-lite`. Neither
critic meets the requested 93/100 bar; no Mistral score is claimed. Full reviews
and suggestions are retained in `.makefun-kit/pass*-critic.log` and
`.makefun-kit/final-critic.log`.

## Local evidence

- `.makefun-kit/upgrade-hypotheses.md`: prior candidate decisions and context.
- `.makefun-kit/final-audit.log`: final browser geometry, counts and fonts.
- `.makefun-kit/upgrade-stress.json`: adversarial cases and Linux runs.
- `.makefun-kit/final-anti-slop.json`: detector output.
- `.makefun-kit/final-critic.log`: final comparative scores and feedback.
- `.makefun-kit/continue-requirements.json`: refreshed requirements; the live
  transcript-witnessing check does not apply, and no recording ID is claimed.
