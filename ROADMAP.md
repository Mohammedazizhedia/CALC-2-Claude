# CALC Roadmap

## Phase 0 — Stabilize the baseline
- [x] Select CALC-2-Claude as the primary development baseline.
- [x] Create an isolated development branch; keep `main` untouched.
- [x] Inventory the source-level features.
- [x] Add regression tests for the expression engine, Smart Tools, converter, and date boundaries.

## Phase 1 — Offline calculation features
- [x] Standard and scientific calculation with strict parser and no `eval`.
- [x] Percentage, increase/decrease, discount, VAT, markup, profit, and target-margin tools.
- [x] Installment estimate with explicit rate assumptions.
- [x] Date and duration calculator with leap-day/month-end handling.
- [x] Recent calculation history with restore, individual delete, and clear-all.
- [x] Converter engine separated from the main application shell.
- [ ] Explainable Smart Tools results: formula, inputs, units, and assumptions.

## Phase 2 — Visual quality and product polish
- [x] Create a distinct premium vector launcher-icon direction.
- [x] Add vector-to-PNG generation to the Android build pipeline.
- [x] Reorganize settings into a cohesive Settings Studio.
- [x] Establish a flat visual baseline; 3D depth treatment was removed after user feedback.
- [ ] Validate the new icon on launcher masks and themed-icon mode.
- [ ] Review every app surface for consistent flat surfaces, pressed/focused states, and readable contrast.
- [ ] Improve phone/tablet adaptive layouts and screen-reader/keyboard support.
- [ ] Pin font revisions and verify checksums.
- [ ] Verify voice recognition and spoken-result TTS on actual Android devices.
- [x] Add bilingual Arabic/English spoken-command parser and Android API 34+ automatic language switching integration.
- [x] Complete clean Android debug build for bilingual voice and lock-screen entry points (run 105).
- [ ] Install and validate voice recognition and lock-screen access on Galaxy S25.

## Phase 3 — Consolidation and release readiness
- [x] Review KIMI-CALC history and voice/TTS features; port history and spoken-result playback.
- [ ] Complete feature-by-feature comparison against CALC and KIMI-CALC.
- [ ] Verify a restorable backup before retiring old repositories.
- [ ] Build and install a debug APK on real Android devices.
- [ ] Verify tablet and phone layouts, including landscape and split-screen.
- [ ] Archive or delete superseded repositories only after parity and verification.

## Current priority
Finish and verify the new visual system and launcher icon, complete dependency audit remediation, then run physical-device checks before repository retirement.

## User correction priorities — 2026-12-11
- [x] Remove the rejected 3D treatment and return to flat surfaces.
- [x] Improve key/result/navigation typography sizing and weight.
- [x] Add visible partial voice transcription feedback.
- [x] Correct spoken trigonometric function syntax and add engine-level regression tests.
- [x] Recover and verify the previously approved launcher icon (`icon.svg`) in the run 114 APK.
- [ ] Validate voice capture, recognition accuracy, and typography visually on the Galaxy S25.
- [ ] Tune the voice flow based on the actual device test, not CI alone.


## Install/update reliability — 2026-12-11
- [x] Identify per-run ephemeral Android debug keystore as the cause of incompatible APK signatures.
- [x] Add a stable DEBUG-only signing identity for future CI APKs.
- [x] Set monotonic Android versionCode/versionName on each CI build.
- [ ] Verify run 118 APK signature fingerprint and version metadata.
- [ ] Provide a safe one-time migration/backup path before replacing installations signed with previous ephemeral keys.
