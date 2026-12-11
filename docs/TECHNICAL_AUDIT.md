# Technical Audit — CALC Foundation

Date: 2026-12-11

## Scope
Source-level review of the baseline and the active `feature/smart-tools-foundation` branch, including the calculator shell, expression engine, Smart Tools engine, history workspace, and Android build workflow. The audit does not claim physical-device verification.

## Architecture
- Single-page HTML application with CSS design tokens and one main JavaScript IIFE.
- Standalone `expression-engine.js` and `smart-tools.js` modules are loaded before the application shell.
- Calculator and Smart Tools calculations run locally; no network service is required for core calculations.
- Capacitor Android wrapper is generated during GitHub Actions.

## Existing and integrated capabilities
- Standard and scientific calculator with trigonometry, inverse trigonometry, logarithms, square root, factorial, powers, and constants.
- Strict expression parsing without `eval`, with tests for precedence, malformed syntax, parentheses, percentages, and scientific functions.
- Arabic/English interface and voice-command recognition through the Capacitor speech plugin with browser fallback.
- Unit converter with eight categories, isolated in `converter-engine.js` and covered by pairwise round-trip tests.
- Theme mode, accent palette, font selection, language selection, and local preference persistence.
- Offline Smart Tools: percentages, increase/decrease, discount, VAT/tax, profit and margin, target-margin pricing, installment estimates, and date duration.
- Persistent local calculation history with a 100-entry cap, restore, individual deletion, and clear-all.
- Optional spoken-result playback using system text-to-speech.

## Verified CI evidence
- GitHub Actions run 75 completed successfully with 29/29 JavaScript tests passing.
- Android `assembleDebug` completed successfully and a `calculator-apk` artifact (about 4.9 MB) was uploaded.
- A separate `calc-package-lock` artifact was generated from the pinned manifest.
- The run 67 APK includes the History workspace, spoken results, standalone converter, and leap-day duration fix.
- The artifact is a debug build; it has not been installed or runtime-tested on physical Android/HarmonyOS hardware.
- This evidence is a CI build only, not an install/runtime test on Android or HarmonyOS hardware.

## Findings and remaining work
1. **Converter correctness:** regression tests now cover every unit pair, affine temperature offsets, invalid values, data/time conversions, and Egyptian feddan. Continue reviewing source factors against authoritative standards before release.
2. **Dependency security:** the successful build log reported 5 npm vulnerabilities (4 moderate, 1 high). Identify the exact dependency tree and remediate before any release.
3. **Dependency reproducibility:** direct Capacitor packages are pinned (core/CLI/Android 8.6.3, speech recognition 8.0.0, assets 4.0.0). A pinned `package.json` and committed `package-lock.json` are now consumed with `npm ci --legacy-peer-deps`. A dedicated lock-sync workflow updates only the lockfile when the manifest changes.
4. **Dependency security:** the first audit found one high-severity `tar` issue and four moderate issues through the build-only `@capacitor/assets` HTML parser chain. A `tar@8.1.7` override was confirmed by CI: the high-severity finding is gone. Four moderate findings remain in the build-only `@capacitor/assets` → `node-html-parser` → `css-select` dependency chain; no critical findings were reported.
4. **Font reproducibility:** font files are downloaded from moving upstream URLs on each build. Vendor approved font files or pin immutable revisions and verify checksums.
5. **Native project reproducibility:** the workflow creates a fresh Capacitor Android project on every run. Move toward a committed, reviewed native project after the baseline is stable.
6. **Voice/TTS parity:** added a speak-result action using the system SpeechSynthesis API and the current interface locale. Android WebView voice availability and Arabic pronunciation still require device testing.
7. **Responsive layout:** verify the five-tab navigation and history list on narrow phones and tablets.
8. **Accessibility:** add keyboard focus styling, announce calculation-history changes, and verify contrast and screen-reader labels.

## CI safety
- The workflow no longer extracts a ZIP and pushes generated commits to the source branch.
- The workflow token now has read-only repository permissions.
- APK artifacts are retained for 30 days.

## Guardrails
- Keep changes isolated on `feature/smart-tools-foundation` until regression and device tests pass.
- Do not delete or archive the other CALC repositories until feature parity and final verification.
- Do not remove existing voice recognition, converter, themes, fonts, or scientific functions.
- Keep history local; calculation expressions/results are not uploaded.
- Do not add live currency rates until a reliable source, timestamp, and stale/offline behavior are specified.
