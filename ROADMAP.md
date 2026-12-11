# CALC Roadmap

## Phase 0 — Stabilize the baseline
- [x] Select CALC-2-Claude as the primary development baseline.
- [x] Create an isolated development branch.
- [x] Record a source-level functional inventory of the current app (device behavior still requires hands-on testing).
- [x] Add automated regression tests for the first Smart Tools calculation engine (percentage, discount, tax, profit/margin, installments, and date arithmetic).
- [x] Replace the permissive expression parser with a strict tested parser; retain the current calculator UI.

## Phase 1 — Smart Tools (offline-first)
- [x] Percentage, increase/decrease, discount, VAT, markup, profit, and target-margin pricing tools.
- [x] Profit / cost / selling-price calculator with explicit margin-vs-markup distinction.
- [x] Installment calculator with principal, down payment, term, and entered rate assumptions (estimate only).
- [x] Date and duration calculator.
- [x] Recent calculation history with restore, individual delete, and clear-all. Favorites remain open.
- [ ] Explainable results: formula, inputs, units, and assumptions.

## Phase 2 — Product quality
- [ ] Improve tablet and phone responsive layouts.
- [ ] Improve accessibility, keyboard support, and screen-reader labels.
- [ ] Add robust input validation and localized number formatting.
- [x] Commit a package lockfile and use `npm ci` with pinned direct Capacitor dependencies. Converter-wide regression tests are in place.
- [ ] Pin font revisions and verify checksums to complete Android build reproducibility.
- [ ] Verify voice recognition and spoken-result TTS on actual Android devices.

## Phase 3 — Consolidation
- [x] Review KIMI-CALC history and voice/TTS features; port persistent history and spoken-result playback. Device-level voice/TTS verification remains open.
- [ ] Port only verified improvements, with regression tests.
- [ ] Generate and install a debug APK on Android.
- [ ] Archive superseded repositories only after successful verification and explicit final review.

## Current priority
Phase 0 is complete at source level. Current priority: finish Smart Tools explainability, resolve dependency audit findings, make the build reproducible, and validate the APK on real Android devices before consolidation.
