# CALC Project State

## Canonical development baseline
- Primary repository: `Mohammedazizhedia/CALC-2-Claude`.
- Baseline branch: `main` (untouched).
- Active development branch: `feature/smart-tools-foundation`.
- Product direction: Arabic-first, bilingual (Arabic/English), offline-capable calculator.
- Delivery target: Android debug APK through GitHub Actions / Capacitor.

## Integrated capabilities
- Standard and scientific calculator with strict expression parsing; no `eval`.
- Arabic/English voice-command recognition and optional spoken-result playback.
- Unit converter covering length, weight, temperature, speed, area, volume, time, and data; engine isolated in `converter-engine.js`.
- Offline Smart Tools: percentage, increase/decrease, discount, tax/VAT, profit, margin, target-margin pricing, installments, and date arithmetic.
- Calculation history: last 100 successful calculations, restore, individual delete, and clear-all.
- Theme mode, accent palette, font, language, and local preference persistence.
- Leap-day and month-end-safe date calculations.
- Automated tests for expression parsing, Smart Tools, converter conversions, date boundaries, and inline JavaScript syntax.

## Current visual and interaction work
- Added `icon.svg` as the original vector source for a premium calculator launcher icon: soft-blue background, white calculator body, dark navy display, dimensional blue keycaps, and a warm amber equals key. It takes inspiration from modern Samsung-style icon polish without using Samsung branding or copying its mark.
- Android build rasterizes `icon.svg` through Sharp into the Easy Mode `assets/icon.png` input, then generates Android launcher assets with Capacitor Assets. The run 114 APK was inspected: its `ic_launcher.png` visibly contains the approved soft-blue/white calculator with the amber equals key.
- Reorganized the settings panel into Appearance, Depth & 3D, and Personalization & Language sections.
- Added a persisted 3D depth preference with Flat / Enabled modes and Subtle / Balanced / Strong intensity. It applies to calculator keys, primary controls, result surfaces, and cards; the user can turn it off.
- The visual changes are isolated to presentation and preferences; calculator, scientific, converter, Smart Tools, history, and voice calculation logic are not intentionally changed.

## Build and dependency status
- GitHub Actions run 75 succeeded: 29/29 JavaScript tests passed and Android `assembleDebug` succeeded. Its APK is a debug build and was not physically installed or runtime-tested.
- GitHub Actions run 77 succeeded after switching the build to `npm ci --legacy-peer-deps`; 29/29 tests passed and Android `assembleDebug` succeeded.
- Latest visual/icon build is tracked in GitHub Actions run 48800246582; record its final result here after completion.
- Direct Capacitor dependencies are pinned; `package-lock.json` is committed and maintained by a dedicated lock-sync workflow.
- `tar@8.1.7` override removed the previous high-severity audit finding. Four moderate findings remain in the build-only Capacitor Assets HTML-parser dependency chain; investigate before release.
- Fonts are still downloaded from moving upstream URLs; pin immutable revisions and checksums.
- Physical-device validation on Android phones/tablets remains open. HarmonyOS compatibility has not been demonstrated.

## Repository retirement safety
- `CALC-2-Claude` is the active canonical repository.
- `CALC` and `KIMI-CALC` are retirement candidates only after feature-parity review and verified backup.
- No repository has been deleted or archived. The available GitHub connection does not expose a repository-delete/archive operation.

## Working rules
1. Keep all development on `feature/smart-tools-foundation` until regression and device tests pass.
2. Preserve existing functions and data behavior; presentation-only changes must not alter calculation engines.
3. Do not delete or archive the other repositories until feature parity and recoverable backups are confirmed.
4. Keep core calculator operations offline.
5. Display installment calculations as estimates with their assumptions, never as bank quotes.
6. Do not claim physical-device verification based only on CI builds.


## Premium UI redesign batch — 2026-12-11
- Replaced the previous highly saturated calculator artwork with a custom soft-blue, layered calculator identity: floating display, tactile keycaps, warm equals accent, and restrained dimensional lighting. The Android build rasterizes the SVG source and regenerates platform icons from it.
- Expanded Settings Studio with persistent controls for button/card geometry, comfortable/compact density, motion reduction, and small/normal/large typography, alongside the existing theme, accent, font family, language, and 3D depth controls.
- Added responsive settings-panel behavior: bottom sheet on phones and centered dialog on larger screens. Added reduced-motion support and retained the flat-depth fallback.
- Added UI regression checks for the new settings controls and vector icon. Device-level visual verification is still required; do not claim 3D hardware acceleration or physical-device validation until tested.
- GitHub Actions run 77 succeeded with npm ci, 29/29 tests, and Android assembleDebug; audit reports 0 high/critical and 4 moderate build-time dependency findings in the Capacitor Assets parsing chain.


## Bilingual voice and lock-screen access batch — 2026-12-11
- Extracted spoken-command parsing into voice-command-engine.js, decoupling recognition language from the application UI language. Arabic and English examples include "اتنين جمع اتنين", "اتنين زائد اتنين", and "two plus two". Valid complete expressions are evaluated immediately after recognition; clear/undo commands remain supported.
- Added Android 14+ native speech recognition integration requesting automatic language detection and balanced language switching constrained to ar-EG and en-US. The existing Capacitor/browser recognizer remains a fallback on devices where the platform recognizer or language-switch capability is unavailable. Recognition depends on device speech service and downloaded language models; runtime validation on the Galaxy S25 is pending.
- Added a Quick Settings tile and marked MainActivity to show over the keyguard for calculator quick access. The device remains locked; this does not bypass PIN/biometric authentication. Tile behavior and Samsung lock-screen shortcut behavior require physical-device verification.
- Added parser and Android integration regression tests. Initial voice/lock-screen CI run 95 passed JavaScript tests but failed Android compilation because the language-switch mode constant was referenced from `SpeechRecognizer` instead of `RecognizerIntent`; the allowed-language extra was also corrected to the language-switch-specific key. Fix committed on the feature branch. Build run 105 (`48804215987`) succeeded: JavaScript regression suite and Android assembleDebug both passed. The `calculator-apk` artifact was downloaded and inspected; APK contains `assets/public/voice-command-engine.js`, `BilingualSpeechRecognitionPlugin`, `CalculatorQuickTileService`, and the Quick Settings drawable. Verified APK SHA-256: `cfe7e2707f42e89857ad5f0f91a1eae30d451471be51877396ac1d73f13729aa` (6,695,971 bytes). Physical-device validation on Galaxy S25 remains pending.


## Visual and voice correction batch — 2026-12-11
- User feedback rated the previous visual pass 0/10: text was difficult to read, the 3D treatment was disliked, and the expected previously selected icon was missing.
- Reverted the new 3D depth treatment to a flat surface system and removed the depth controls from Settings Studio. Retained shape, density, motion, theme, accent, font-family, font-size, and language preferences.
- Increased baseline typography sizing/weight for the expression, result, keypad, and navigation; added a visible live voice transcript/status line.
- Android speech plugin now emits partial recognition text to the web UI; partial results are enabled. The UI subscribes to the partial-result event and shows interim text rather than remaining silent until recognition finishes.
- Corrected spoken trigonometric phrases such as "sin thirty" / "cos sixty" to valid function-call expressions and added tests that evaluate them through the strict calculator expression engine.
- CI run 112 exposed a malformed regex escape in the new spoken-trigonometry test; run 113 then exposed an overly strict floating-point equality assertion. Both test defects were corrected. CI run 114 (48809076136, commit b14522f) passed all 46 JavaScript tests and is currently running Android assembleDebug; no new APK is considered verified until packaging and artifact upload complete.
- Recovered the prior CALC conversation context: the previously approved icon is the existing `icon.svg` (soft-blue background, white calculator body, dark display, raised blue keys, amber equals key). No separate image attachment ID/path was available because the approved artwork is already versioned in the repository.
- Physical microphone behavior and visual legibility still require user/device confirmation on the Galaxy S25. CI can verify code/build, not actual microphone capture, speech-service language models, or visual preference.

- Run 112: failed in JavaScript tests (trigonometric argument normalization regex).
- Run 113: 45/46 tests passed; remaining failure was floating-point precision in the regression assertion, not calculator output. Assertion corrected to use a numeric tolerance.
- Run 114: 46/46 JavaScript tests passed; Android `assembleDebug` and APK artifact upload completed successfully.


## Stable Android debug installation identity — 2026-12-11
- Root cause of forced reinstall: the CI workflow created a fresh Android debug keystore on each GitHub-hosted runner. APKs from separate runs therefore did not share a signing certificate, so Android could reject in-place updates.
- Added one persistent DEBUG-only keystore to the development branch and configured CI to place it at the standard Android debug-keystore path before Gradle packaging. Certificate SHA-256: `F3:C0:B1:29:A4:B8:DD:89:C6:CA:C7:8E:BD:B9:20:D8:1D:5E:AB:61:73:6E:D5:89:DF:A2:7E:E8:C4:F4:C7:1E`.
- CI now assigns `versionCode = GITHUB_RUN_NUMBER` and `versionName = 0.1.<run number>`, so subsequent APKs have monotonically increasing Android version codes.
- This is a public, development-only signing identity because the repository is public. It must never be reused for a production/release signing key.
- Important migration limitation: older APKs were signed by ephemeral runner-generated keys. Android cannot update those with the new persistent key. The first install signed with the persistent key may still require one uninstall/reinstall, which clears app-local data. Do not uninstall an existing installation containing valuable history/settings until an export/backup path is available or the data is confirmed disposable.
- Build run 118 is the first validation of the persistent-signing workflow; do not treat the change as complete until CI verifies the signature and version metadata.
