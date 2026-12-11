# CALC Roadmap

## Phase 0 — Stabilize the baseline
- [x] Select CALC-2-Claude as the primary development baseline.
- [x] Keep development isolated on `feature/smart-tools-foundation`; leave `main` untouched.
- [x] Add regression tests for calculation, Smart Tools, converter, date boundaries, and voice parsing.

## Phase 1 — Offline calculation features
- [x] Standard/scientific calculator with strict parser and no `eval`.
- [x] Percentage, increase/decrease, discount, VAT, profit/margin, and target-margin tools.
- [x] Installment estimate with explicit assumptions.
- [x] Date/duration calculations with leap-day and month-end handling.
- [x] Recent calculation history with restore and deletion.
- [x] Converter engine separated from the app shell.

## Phase 2 — Visual quality and product polish
- [x] Keep the assistant-created `icon.svg` as the sole authored app-icon source.
- [x] Remove competing root-level icon PNG variants.
- [x] Generate Android launcher/adaptive icons from the SVG during CI.
- [x] Remove rejected 3D/depth UI treatment.
- [ ] Recover and compare the earlier accepted overall app design; current visual work is not approved.
- [ ] Inspect the next APK's launcher resources and verify the generated icon matches `icon.svg`.
- [ ] Validate typography, contrast, and responsive layouts on phone/tablet.
- [ ] Verify voice recognition and TTS on actual Android devices.

## Phase 3 — Consolidation and release readiness
- [ ] Complete feature comparison against CALC and KIMI-CALC.
- [ ] Verify a restorable backup before retiring old repositories.
- [ ] Install and validate a debug APK on real Android devices.
- [ ] Verify phone/tablet layouts, landscape, and split-screen.
- [ ] Archive or delete superseded repositories only after parity and verification.

## Install/update reliability
- [x] Add a stable DEBUG-only signing identity for future CI APKs.
- [x] Set monotonic Android versionCode/versionName on each CI build.
- [ ] Verify the next APK's signature fingerprint and version metadata.
- [ ] Establish a safe one-time migration path from previous ephemeral debug signatures.
