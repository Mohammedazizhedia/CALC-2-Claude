# Changelog

## Unreleased
- Established CALC-2-Claude as the primary baseline for consolidation.
- Created an isolated feature branch for the smart-tools foundation.
- Documented the baseline feature inventory and known parser/build risks.
- Added a separate offline Smart Tools calculation engine for percentages, discount, tax, profit/margin, installment estimates, and date arithmetic.
- Added automated regression tests and a CI test step before Android packaging.
- Integrated a new Smart Tools workspace into the app without replacing the standard, scientific, or converter modes.
- Replaced the permissive calculator expression parser with a strict parser that validates parentheses, malformed expressions, percentage semantics, and operator precedence.
- Added persistent calculation history (up to 100 successful results) with restore, individual deletion, and clear-all.
- Added spoken calculation results using the device's Arabic or English text-to-speech voice when available.
- Removed build-time ZIP extraction and automatic Git pushes; restricted the build workflow token to read-only.
- Pinned direct Capacitor dependencies and added an npm audit summary to the CI build log.
- Extracted all eight unit-converter categories into `converter-engine.js`; added tests for every unit-pair round trip, temperature offsets, data/time conversions, Egyptian feddan, and Arabic numeral input.
- Corrected date-duration arithmetic at leap-day anniversaries and month-end boundaries; added regression coverage for calendar clamping.
- Added an exact-version Capacitor package manifest and `tar@8.1.7` override; CI now reports dependency audit details and exports the generated lockfile.
- Added build concurrency and path filters so documentation-only changes do not launch Android builds and superseded builds are cancelled.
- Committed `package-lock.json` and switched the Android build to `npm ci`; a dedicated workflow keeps the lockfile synchronized with `package.json`.


## 2026-12-11 — Premium visual foundation
- Added a new custom layered calculator icon in SVG and included SVG changes in the Android build workflow path filters so launcher assets are regenerated.
- Expanded Settings Studio with saved controls for corner geometry, compact/comfortable density, motion effects, and font scale.
- Improved settings panel presentation for phone and larger screens; preserved 3D depth on/off and intensity options with reduced-motion support.
- Added regression tests for UI preference persistence, flat fallback, and icon structure.
- Verification baseline before this UI batch: GitHub Actions run 77 passed 29 tests and Android assembleDebug; the UI batch itself awaits its own CI run and device testing.


## 2026-12-11 — Bilingual voice and lock-screen access
- Added standalone voice command engine and tests for Arabic/Egyptian Arabic and English number/operator phrases, Arabic numerals, decimals, and scientific commands.
- Complete spoken expressions are evaluated immediately; parser is independent of the selected app UI language.
- Added native Android speech recognition plugin using API 34+ automatic language detection and language switching, constrained to ar-EG and en-US. Legacy plugin/browser fallback retained.
- Added Quick Settings tile, lock-screen-visible MainActivity declaration, and native icon asset. Phone remains keyguard-protected; no credential bypass is implemented.
- Build run 105 passed the JavaScript regression suite and Android assembleDebug. The downloaded APK was inspected and contains the bilingual parser, native recognition plugin, Quick Settings tile service, and tile icon. Physical-device validation is still pending.


## 2026-12-11 — Android speech compile correction
- Corrected the API 34+ language-switch sensitivity constant to `RecognizerIntent.LANGUAGE_SWITCH_BALANCED` and constrained the auto-switch languages using `EXTRA_LANGUAGE_SWITCH_ALLOWED_LANGUAGES`.
- Root cause confirmed from Gradle compiler output; prior JavaScript regression suite passed. Awaiting a clean Android build after this correction.

## 2026-12-11 — User-directed visual and voice correction
- Removed the rejected 3D depth styling and its Settings Studio controls; restored a flat visual direction while retaining non-depth personalization.
- Increased core typography clarity and added an on-screen voice status/transcript line.
- Native Android recognition now forwards partial speech results to the app, and partial results are requested from the recognizer.
- Fixed spoken trigonometric phrases so the generated expressions are accepted by the calculator engine; added direct evaluation tests.
- Recovered and retained the previously approved launcher icon from `icon.svg`; the run 114 APK was inspected and confirmed to contain this design.
- Build runs 112 and 113 caught two regression-test defects, both corrected. Run 114 passed all 46 JavaScript tests and Android `assembleDebug`; the APK artifact was downloaded and its launcher icon verified.


## 2026-12-11 — Stable debug updates
- Added a persistent DEBUG-only Android signing keystore for GitHub Actions, replacing ephemeral per-run debug certificates.
- Android CI builds now receive monotonically increasing `versionCode` values based on the GitHub Actions run number and a matching `0.1.<run>` version name.
- First transition from earlier ephemeral-signed APKs may require one uninstall/reinstall; app-local data may be cleared. This migration risk is documented and must be addressed before asking the user to replace an installation containing valuable data.
- Run 118 is validating the new workflow.
