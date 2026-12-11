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

## Build and dependency status
- Run 118 previously succeeded with Android `assembleDebug`; its APK was not accepted by the user as a valid visual/icon correction.
- A new build is triggered by the icon-source cleanup. Verify artifact, signing certificate, version metadata, and extracted launcher resources before sharing.
- Stable DEBUG signing identity and monotonically increasing Android version codes are configured in the workflow. First transition from earlier ephemeral-signed APKs may require one uninstall/reinstall and could clear app-local data.
- Physical-device validation on Android phones/tablets remains open. HarmonyOS compatibility has not been demonstrated.

## Repository retirement safety
- `CALC-2-Claude` is the active canonical repository.
- `CALC` and `KIMI-CALC` are retirement candidates only after feature-parity review and verified backup.
- No repository has been deleted or archived.

## Working rules
1. Keep development on `feature/smart-tools-foundation` until regression and device tests pass.
2. Preserve existing functions and data behavior.
3. Keep core calculator operations offline.
4. Do not claim physical-device verification based only on CI builds.
