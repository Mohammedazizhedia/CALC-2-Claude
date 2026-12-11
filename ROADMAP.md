# CALC Roadmap

## Phase 0 — Stabilize the baseline
- [x] Select CALC-2-Claude as the primary development baseline.
- [x] Create an isolated development branch.
- [ ] Record a complete functional inventory of the current app.
- [x] Add automated regression tests for the first Smart Tools calculation engine (percentage, discount, tax, profit/margin, installments, and date arithmetic).
- [x] Replace the permissive expression parser with a strict tested parser; retain the current calculator UI.

## Phase 1 — Smart Tools (offline-first)
- [ ] Percentage, discount, markup, VAT, and margin calculator.
- [ ] Profit / cost / selling-price calculator with explicit margin-vs-markup distinction.
- [ ] Installment calculator with principal, down payment, term, and entered rate assumptions.
- [ ] Date and duration calculator.
- [ ] Reusable favorites and recent calculations.
- [ ] Explainable results: formula, inputs, units, and assumptions.

## Phase 2 — Product quality
- [ ] Improve tablet and phone responsive layouts.
- [ ] Improve accessibility, keyboard support, and screen-reader labels.
- [ ] Add robust input validation and localized number formatting.
- [ ] Add automated regression tests and a reproducible Android build.
- [ ] Verify voice recognition on actual Android devices.

## Phase 3 — Consolidation
- [ ] Review useful capabilities from KIMI-CALC and CALC.
- [ ] Port only verified improvements, with regression tests.
- [ ] Generate and install a debug APK on Android.
- [ ] Archive superseded repositories only after successful verification and explicit final review.

## Current priority
Complete Phase 0 before introducing new calculator workflows. Then deliver Smart Tools in small modules that do not interfere with the standard/scientific calculator.
