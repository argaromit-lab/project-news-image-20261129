# Local upgrade validation: visual threshold not met

The current artifact passes local rendering, layout and offline runtime
checks. Four comparative critic invocations did not meet the requested
minimum of 93/100 from each critic. This checkpoint is for a local commit;
it is not an official make.fun grade.

## Measured comparison

| Metric | H0, commit 432d094 | Current H2/H3 | Public dev #1 reference |
|---|---:|---:|---:|
| Reports | 43 | 46 | 46 advertised |
| Region labels | 11 | 12 | 12 advertised |
| Topical fields | 20 | 34 | 31 advertised |
| Artifact bytes | 223,411 | 242,852 | 693,835 |

The reference is the saved public development snapshot in
`G:\kits\news-image-20261129-samples\reference-manifest.json`. Its counts are
visible claims, not independently audited. Our artifact is about 65.0% smaller;
this measurement establishes no visual win or final rank. Two reports from
the requested 48 were excluded because their rolling-update sections exposed
no separate Sunday UTC publication time; see `ledger.json`.

## Artifact and execution

- PNG, 1024×1024, 242,852 bytes; every PNG chunk checksum passes.
- Two source renders have identical bytes. Separate RGB comparison inputs
  preserve every decoded pixel of the original images.
- Two fresh Linux containers run `main.py` with no network, a read-only
  repository, 1 CPU, 512 MiB and 64-process limits. Both exit 0 and write the
  exact committed image bytes. Startup-inclusive times were 18.124s and 0.510s;
  they are local measurements, not a runtime benchmark against #1.
- Eight adversarial cases pass, covering the valid edition and rejection of
  empty/excessive editions, duplicates, broken numbering, invalid coordinates,
  missing sources and adjacent-day event timestamps.

SHA-256 of both renders and both Linux outputs:

```text
ee96f003f53bedf7c3184ea21ef73889f03984a39795ddded39104ffe64dd620
```

## Geometry, content and fonts

The browser audit checks 374 text nodes and reports zero clipped or overlapping
text boxes, at least 12px card padding, 12px brief badge clearance, no overlapping
numbered map pins, and no browser script or failed-request errors. All four
font faces used by this composition pass `document.fonts.check()`.

There are three 272.5px-tall lead drawings, ten smaller illustrated cards,
six masthead facts, twelve region swatches, thirteen numbered map pins and
33 brief dots. The briefs occupy three equal columns of eleven. Shenzhou-23
is explicitly dated 21:21 UTC on Sunday, equivalent to 05:21 Beijing on Monday.
Source publication times are distinguished from event times. Syndication is
disclosed and does not count as independent corroboration.

**Anti-slop verdict: PASS (severity 0).** There are zero gating hits, four
advisory hits and zero external stylesheets. The remaining advisory choices
are deliberate editorial elements:

| Guard | Hits | Action | Why it matters |
|---|---:|---|---|
| `row-kicker-eyebrow` | 3 | Retain the three DATE CHECK labels | They distinguish exclusions and the UTC conversion. |
| `overused-font-stack` | 1 | Retain the requested Inter family | It provides the specified body typography. |

## Evolution and visual review

H1's initial geometry audit reported 35 findings, so it was not accepted as
the final candidate. H2 repaired the measured layout issues and passed the
audit. H3 retained H2's pixels; alternate lossless deflate strategies achieved
no additional size reduction. The final RGB control changes encoding only.

| Critic invocation | Groq | Gemini | Mistral |
|---|---|---|---|
| H1 | 32/100 | 88/100 | No live priced vision match |
| H2 | 58 reported; complete prose not retained | Timeout | No live priced vision match |
| H3 | 58/100 | 48/100 | No live priced vision match |
| Final RGB control | HTTP 429; no score | 48/100 | No live priced vision match |

Groq used `qwen/qwen3.8-27b`; Gemini used `gemini-3.1-flash-lite`. Every
complete review and its three suggestions was read. Some claims about map
position, background color and overlap conflict with the rendered image or
the geometry measurements. Other concerns remain valid: the supporting
type is dense, the map is compact, and the small briefs are not comfortably
readable at 300px. Their 22px source type becomes about 3.22px there.
The RGB control does not resolve these concerns or make the critic gate pass.

## Local evidence

- `.makefun-kit/upgrade-hypotheses.md`: candidate decisions and limitations.
- `.makefun-kit/upgrade-h3-audit.json`: final geometry and font checks.
- `.makefun-kit/upgrade-stress.json`: eight cases and two Linux executions.
- `.makefun-kit/upgrade-final-determinism.json`: render hashes and RGB equality.
- `.makefun-kit/upgrade-final-anti-slop.json`: exact detector findings.
- `.makefun-kit/upgrade-*-critic.log`: retained critic results and suggestions.
- `.makefun-kit/upgrade-final-requirements.json`: refreshed requirements;
  `transcripts_witnessed.applies` is false, so no live-recording ID is claimed.

Authorship and transcript checks must be read from the latest kit-check log;
earlier coverage percentages are not carried forward as current results.
