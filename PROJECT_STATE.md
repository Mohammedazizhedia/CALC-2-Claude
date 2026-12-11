# CALC Project State

## Canonical development baseline
- Primary repository: `Mohammedazizhedia/CALC-2-Claude`.
- Baseline branch: `main` (untouched).
- Active development branch: `feature/smart-tools-foundation`.
- Product direction: Arabic-first, bilingual (Arabic/English), offline-capable calculator.
- Delivery target: Android debug APK through GitHub Actions / Capacitor.
- Engineering profile: **BFB.AI Tier 2 (Standard / Moderate)**, applied proportionately. This is a consumer utility with voice input, local history/preferences, converters and calculation tools; it is not an accounting ledger, regulated financial system or mission-critical service.

## Applied BFB.AI rules — lean project scope
- Preserve the current simple Capacitor/WebView architecture; no microservices, backend, cloud database, agent hierarchy or heavyweight governance files without a demonstrated requirement.
- Keep core calculation and conversion offline. Do not add Google services or external analytics as incidental dependencies.
- Preserve existing behavior and user data; no destructive cleanup, package-ID changes or signing-identity rotation without explicit approval.
- Use evidence-based status: CI success is not device verification; distinguish VERIFIED, NOT_TESTED and BLOCKED.
- Keep this repository's existing state, roadmap and changelog as the continuity record. Do not create the framework's full reference document set inside this app repo.
- Apply focused regression tests, dependency/security review, Arabic/English and RTL/LTR checks, accessibility/contrast checks, and representative phone/tablet/layout validation before release.
- Maintain import/export, backup/recovery and audit controls only if a corresponding data or business feature is introduced; they are not blanket requirements for the current calculator.

## Integrated capabilities
- Standard and scientific calculator with strict expression parsing; no `eval`.
- Arabic/English voice-command recognition and optional spoken-result playback.
- Unit converter covering length, weight, temperature, speed, area, volume, time, and data.
- Offline Smart Tools: percentage, increase/decrease, discount, tax/VAT, profit, margin, target-margin pricing, installments, and date arithmetic.
- Calculation history: last 100 successful calculations, restore, individual delete, and clear-all.
- Theme mode, accent palette, font, language, and local preference persistence.
- Leap-day and month-end-safe date calculations.
- Automated tests for calculation, Smart Tools, converter, date boundaries, and voice parsing.

## Icon source of truth
- The only retained authored app-icon source is `icon.svg`, the assistant-created blue calculator artwork with a dark navy display and amber equals key.
- Removed the competing root-level `icon-background.png`, `icon-foreground.png`, and `icon-only.png` variants to prevent ambiguity.
- Android launcher resources are generated from `icon.svg` at build time: Sharp rasterizes it to `assets/icon.png`, then Capacitor Assets generates the Android mipmap/adaptive icon resources. Do not add alternate hand-maintained launcher icon files.
- This source-level cleanup does not by itself prove the next APK has the correct icon; inspect the built APK resources before delivery.

## Visual correction status
- Rejected 3D/depth styling was removed from the UI.
- Prior delivery did not meet the user's expectation for restoring the earlier overall app design. Do not mark the visual redesign complete or present a build as final until the original UI baseline is recovered and compared.
- Typography/voice transcript adjustments are present; physical-device validation remains outstanding.

## Build, identity and security status
- CI config now initializes the Android app display label as `CALC`, packages the APK as `CALC-v0.1.<run>-debug.apk`, and injects the matching version into the Settings Studio footer. These changes do not alter package identity.
- Android application ID remains `com.mohammed.calculator`; do not change without explicit approval.
- Workflow generates monotonically increasing versionCode/versionName values from the GitHub Actions run number. Run 122 completed successfully and produced `CALC-v0.1.122-debug.apk` inside artifact `CALC-v0.1.122-debug`. The next run includes the new in-app version footer; verify its rendered display and metadata before marking complete.
- Stable DEBUG signing identity is currently loaded from a repository-tracked Base64 keystore file. Treat this as debug-only and not as a production signing secret. Moving it to GitHub Actions Secrets and any key rotation require a controlled migration; do not rotate or remove it in a way that breaks updates.
- Physical-device validation on Android phones/tablets remains open. HarmonyOS compatibility has not been demonstrated.
- Run 118 previously succeeded with Android `assembleDebug`; its APK was not accepted by the user as a valid visual/icon correction.

## Repository retirement safety
- `CALC-2-Claude` is the active canonical repository.
- `CALC` and `KIMI-CALC` are retirement candidates only after feature-parity review and verified backup.
- No repository has been deleted or archived.

## Working rules
1. Keep development on `feature/smart-tools-foundation` until regression and device tests pass.
2. Preserve existing functions and data behavior.
3. Keep core calculator operations offline.
4. Do not claim physical-device verification based only on CI builds.
5. Do not add framework machinery or optional infrastructure unless a concrete CALC requirement justifies it.
