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
- Added `icon.svg` as the original vector source for a premium calculator launcher icon: deep navy/blue/violet identity, raised calculator keys, cyan edge lighting, and a distinctive amber equals key. It takes inspiration from modern Samsung-style icon polish without using Samsung branding or copying its mark.
- Android build now rasterizes the vector icon through pinned Sharp and passes the generated icon to Capacitor Assets for launcher asset generation.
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
