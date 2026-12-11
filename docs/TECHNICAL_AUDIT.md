# Technical Audit — CALC Foundation

Date: 2026-12-11

## Scope
Source-level review of the active `feature/smart-tools-foundation` branch: calculator shell, expression engine, Smart Tools, history, converter, settings, icon source, and Android build workflow. This is not a physical-device audit.

## Architecture
- Single-page HTML/CSS/JavaScript app, Arabic-first and RTL.
- `expression-engine.js`, `smart-tools.js`, and `converter-engine.js` are standalone modules.
- Core calculations are local/offline.
- Capacitor Android project is generated in CI; APK output is currently debug-only.

## Functional inventory
- Standard and scientific calculator with strict parser and no `eval`.
- Arabic/English speech recognition and spoken-result playback.
- Unit converter: length, weight, temperature, speed, area, volume, time, and data.
- Smart Tools: percentage, percentage change, discount, tax/VAT, profit/margin, target-margin pricing, installment estimate, and date duration.
- Local history capped at 100 entries with restore/delete/clear.
- Theme mode, accent, font, language, and local preferences.
- Date arithmetic clamps month-end dates and handles leap-day anniversaries.

## Visual implementation under validation
- `icon.svg` is the editable vector source for the new original calculator icon.
- CI uses pinned Sharp to rasterize the vector and Capacitor Assets to generate Android launcher resources.
- Settings are grouped into Appearance, Depth & 3D, and Personalization & Language.
- 3D depth is optional and persistent; intensity choices are subtle, balanced, and strong.
- CSS elevation affects keypad buttons, primary controls, result surfaces, and cards. Reduced-motion preference remains respected.
- Verify contrast, adaptive masks, visual hierarchy, and tablet/phone responsiveness in the rendered APK.

## CI evidence
- Run 75: 29/29 JavaScript tests passed; Android `assembleDebug` succeeded.
- Run 77: 29/29 JavaScript tests passed; Android `assembleDebug` succeeded using `npm ci --legacy-peer-deps`.
- Run 48800246582 is the first CI build after the icon/settings update; final status and artifact inspection are still pending.
- No physical install/runtime test has been completed on an Android or HarmonyOS device.

## Risks and follow-up
1. Four moderate npm audit findings remain in the build-only `@capacitor/assets` HTML parser dependency chain; the high-severity `tar` issue was removed by the `tar@8.1.7` override.
2. Font URLs currently track moving upstream paths; vendor immutable versions and checksums.
3. Android project generation is dynamic in CI; consider committing a reviewed native project once the foundation stabilizes.
4. Arabic voice recognition and TTS need device validation.
5. Verify focus, semantics, 48dp touch targets, and contrast across themes.
6. Verify adaptive icon crop, launcher masking, and themed icon behavior.
7. Test narrow phones, large tablets, landscape, and split-screen.
8. Do not infer HarmonyOS support from an Android build.

## CI safety and repository policy
- Build workflow has read-only contents permission and no ZIP extraction/automatic source commits.
- `npm ci` uses a committed lockfile; a separate workflow updates only the lockfile after manifest changes.
- Keep changes on the feature branch until verified.
- Do not delete/archive CALC or KIMI-CALC until parity review and backup verification are complete.
