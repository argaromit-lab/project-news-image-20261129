# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

The user specifies local HTML rendering through the shared Playwright and sharp
render stack. The submission runs a Python standard-library entrypoint offline.

## Users

Readers who missed the world news of Sunday 29 November 2026 and the picture
editors comparing one-image daily digests.

## Product Purpose

Explain the day's consequential events in one dated, attributed news image.

## Operating Context

The bounty reads only `/output/entry.png`. The image is at most 1024 by 1024
pixels and 1 MiB; the user's stricter target is below 350,000 bytes. The source
composition is 2048 by 2048 pixels, reduced with Lanczos3.

## Capabilities and Constraints

The current upgrade contains 46 deduplicated reports from a requested target
of 48. Two rolling-update sections were omitted because their individual
Sunday UTC publication times could not be established. Include source outlets, explicit
epistemic statuses, a UTC chronology, a locator map, and adjacent-day exclusions.
Do not invent exact event times where a source gives only a date. Distinguish a
new Sunday update from the earlier event it updates.

## Brand Commitments

The user pins a warm-newsprint broadsheet with a dominant Sunday date, maroon
italic month, three lead illustrations, two five-column illustrated rows, and
a DATE CHECK footer. The locator map and key share the lower deck with 33 briefs
in two columns; the briefs retain named outlets and full evidence-status labels. Use the bundled
Playfair Display, Oswald, and Inter fonts and bright editorial illustration.

## Evidence on Hand

The current kit and the top three public visual references live outside this
repository under `G:\kits\news-image-20261129-*`. Raw source evidence and local
verification logs stay in the ignored `.makefun-kit/` directory.

## Product Principles

Attribute allegations to the person or institution making them. Let pictures
explain the stories. Keep counts derived from the ledger. Treat thumbnail
reading as a hierarchy check; assess the small briefs at full resolution.
