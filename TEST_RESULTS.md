# Test results — crow-bd (run #638, 2026-12-15 09:00 slot)

- Unit: `node tests/run-tests.js` — **39/39 passed**.
- Smoke: `node tests/smoke.mjs` — **34/34 passed** (17 checks @1280px +
  17 @390px, headless Chromium via raw CDP, file://), 0 page errors,
  0 http(s) network requests, no horizontal overflow.
- Hand-verified in smoke: 6 tabs, 6 fact cards, "20 km" fact present,
  3 species cards, search "Corvus" = 2, identify default = House Crow,
  coexistence all-ticked = 100/100, empty-place sighting rejected,
  "Ramna Park" ×12 sighting added, 40 quiz options, quiz score 1/10 with
  one correct answer, বাংলা toggle + Bengali digits.
- Repairs: 0. First run of both suites passed.
