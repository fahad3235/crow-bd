# 🐦‍⬛ Crow BD — কাক

Offline bilingual (EN/বাংলা) field guide to the crows of Bangladesh: the house
crow (পাতি কাক, *Corvus splendens*), the large-billed crow (দাঁড় কাক,
*Corvus macrorhynchos*), and their long-tailed corvid cousin the rufous
treepie (হাঁড়িচাচা).

**Live:** https://fahad3235.github.io/crow-bd/ · **Repo:** https://github.com/fahad3235/crow-bd

MUSE Project Factory Ω run #638 (2026-12-15, 09:00 slot).

## Problem

The crow is the most familiar bird in Bangladesh and one of the least
looked-at. Most people cannot say whether the black bird on the wire is a
পাতি কাক or a দাঁড় কাক, why it follows the rubbish cart, or how to live with
a noisy nesting pair without harming it. This app answers those questions
offline, in English and বাংলা, with every fact labelled by its source.

## Features

- **Guide** — 6 source-labelled fact cards (2 true crow species; house crow
  ~40 cm / 245–370 g; up to 20 km daily travel; 3–5 eggs; 16–17 day
  incubation; Least Concern status) plus a do-not-harm / never-handle-a-sick-
  crow warning.
- **Species** — both crows and the rufous treepie with EN/বাংলা/scientific
  names, kind badges, approximate size bars, where to look and field notes;
  search in any of the three names, kind filter, favourites.
- **Identify** — neck colour / size / bill-and-tail ranking helper with an
  honesty note (shortlist, not certain ID).
- **Coexist** — 5-point home checklist scored 0–100 with a specific fix for
  every gap (covered bins, roof food, water bowl, nest trees, junk food).
- **Sightings** — private localStorage log with validation (place required,
  no future dates, count 1–10,000), strict JSON export/import, typed-DELETE
  erase. Ships empty.
- **Quiz** — 10 bilingual questions from the checked facts, best score
  persisted.
- EN/বাংলা toggle persisted, Bengali digits in বাংলা mode, zero network
  requests, responsive to 390px, dark-mode aware.

## Stack

Vanilla HTML/CSS/JS. No dependencies, no build step, no backend.

## Prerequisites

Any modern browser. Node.js only if you want to run the tests.

## Install & run

```bash
git clone https://github.com/fahad3235/crow-bd.git
cd crow-bd
# open index.html directly, or serve it:
python3 -m http.server 8000   # then http://localhost:8000
```

## Testing

```bash
node tests/run-tests.js   # 39 unit tests over the pure helpers
node tests/smoke.mjs      # 34 headless-Chromium checks at 1280px + 390px
```

See `TEST_RESULTS.md` for the recorded run.

## Environment

No environment variables, no secrets, no API keys.

## Deployment

GitHub Pages, `main` branch, root folder. Any static host works — copy the
files as-is.

## Limitations

- Sizes are approximate field values; individual birds vary.
- The ID helper is a shortlist aid, not a certain identification.
- The coexistence score is a household checklist, not an official standard.
- Facts are a checked snapshot (sources named in the Guide), not a live
  database.

## Status

PUBLISHED_AND_VERIFIED (see TEST_RESULTS.md). MIT-style reuse welcome;
please keep the source labels with the facts.
