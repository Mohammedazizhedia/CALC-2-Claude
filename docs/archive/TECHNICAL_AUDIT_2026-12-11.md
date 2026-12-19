# Historical Technical Audit — 2026-12-11

This document is preserved as a dated audit trail from the foundation phase. It is not the current repository status. See [REPOSITORY_AUDIT.md](../REPOSITORY_AUDIT.md) for the current dependency and file-retention review.

---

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


## Repository hygiene review — 2026-12-11
- Reviewed the complete recursive tree on `feature/smart-tools-foundation`; retained the app's HTML shell, standalone calculation engines, native Android bridge sources, regression tests, approved icon source, font asset, package manifest/lockfile, and continuity documents.
- Removed the obsolete root-level `build-apk.yml`. It duplicated the active `.github/workflows/build-apk.yml` but used a different build recipe, unpacked a hard-coded ZIP, and attempted an automatic source commit/push. The GitHub Actions workflow under `.github/workflows/` is the single build source of truth.
- Expanded `.gitignore` for local environment files, signing material, generated Android packages/classes/logs, local Gradle properties, and IDE state. Generated `www/`, `android/`, and `assets/` remain ignored because CI recreates them.
- The active build workflow requires the four protected signing secrets and does not need a signing keystore committed to the source tree. No keystore or APK is present in the inspected branch tree.
- Run 206 npm audit output: 4 moderate findings, 0 high, 0 critical. The affected chain is the build-only `@capacitor/assets` dev dependency and transitive `node-html-parser`, `css-select`, and `css-what`; npm reported no automatic fix available. These are development/build-time dependencies, not the app's runtime calculation engines. The workflow now fails on high/critical findings or an invalid audit report, while moderate findings remain visible warnings for this debug-only build. Reassess before release or when upstream fixes become available.
- This was a source/repository hygiene review, not a runtime, visual, accessibility, or physical-device audit.


## CI asset validation — 2026-12-11
- Hardened the three Google Fonts downloads in the active workflow with HTTP failure handling, bounded retries, connection/total timeouts, non-empty file checks, and file-type inspection. This prevents silent HTML error pages or empty downloads from being passed into Android packaging.


## Static source safety and reference scan — 2026-12-11
- Verified all five browser-side engines referenced by `index.html` are present in the repository and are copied into the generated web bundle by the canonical workflow.
- Verified native Android Java/XML integration files are included by the workflow's `native/android/*` copy step; regression tests are included in the CI test command.
- Reviewed dynamic HTML insertion points: user history, graph labels, tool labels, and calculation results are written through `textContent`/DOM nodes; `innerHTML` use is limited to clearing containers or inserting fixed, source-controlled icon markup.
- No `eval`, `new Function`, or `document.write` use was found in the inspected app shell.
- No source modules or native files were deleted in this pass because each tracked runtime component has a build or app reference; no orphaned source file was proven.
- Verification: workflow run 208 passed after the CI font-validation change; its logs confirmed all three downloaded fonts and the committed IBM Plex Arabic font were recognized as TrueType files, the npm audit gate reported 4 moderate / 0 high / 0 critical findings, and Gradle completed with `BUILD SUCCESSFUL`.


## Application script extraction — 2026-12-11
- `index.html` originally contained a 42,050-character inline application script and five external engine scripts. The inline script was extracted verbatim into `app.js` and remains a classic script wrapped in the same IIFE.
- `index.html` now references `app.js` after `expression-engine.js`, `voice-command-engine.js`, `smart-tools.js`, `converter-engine.js`, and `graph-engine.js`; engine order is unchanged.
- The canonical Android build copies `app.js` into `www/`, ensuring the script is present in the packaged WebView assets.
- Six HTML/source regression suites now combine `index.html` and `app.js` when inspecting behavior; the syntax suite separately verifies no inline application script remains and compiles `app.js` with `vm.Script`.
- Workflow run 232 passed the JavaScript regression step. Android build completion and artifact upload remain pending; no device runtime verification is claimed.


## CSS extraction — 2026-12-11
- The single embedded style block (36,188 characters) was moved verbatim to `styles.css`; `index.html` now links it from the document head.
- Rule order, responsive breakpoints, font-face definitions, design tokens, and relative font paths were preserved exactly by extracting the original block contents.
- Android workflow now watches `*.css` changes and copies `styles.css` to `www/` before Capacitor packaging.
- Six source-based regression tests now include `styles.css` when checking application UI and behavior; syntax test checks the external link and stylesheet invariants.
- GitHub Actions run 241 completed successfully: JavaScript regression suite, Android debug build, and artifact uploads passed. Artifact `CALC-v0.1.241-debug` was uploaded (6,069,790 bytes). The workflow's Android packaging step includes `styles.css` in the generated `www/` assets. Browser/WebView visual parity and physical-device installation remain NOT_TESTED.


## Frontend resource-loading review — 2026-12-11
- `styles.css` is 36,188 characters (~35.3 KiB), contains no CSS `@import`, and defines four local fonts (`Cairo`, `Tajawal`, `IBM Plex Sans Arabic`, `Amiri`) with `font-display: swap`. The Android workflow downloads/validates the three remote source fonts and copies all four font files into `www/fonts/` before Capacitor packaging.
- The HTML links the stylesheet in the head and loads the six classic scripts at the end of the body in dependency order. There are no remaining inline script or style blocks.
- Static scan of `app.js` found no runtime `fetch()` or hard-coded HTTP(S) requests, no `eval`/`new Function`, and no recurring interval timer. Only transient toast and TTS initialization timeouts were found.
- Core resources are local in the packaged WebView bundle, supporting offline operation after installation. Font acquisition is a CI-time network step, not an app runtime request.
- No minification or cascade rewrite was applied: the CSS is modest in size, and the existing stylesheet contains 150 `!important` declarations whose safe consolidation requires rendered visual regression coverage. No selectors or feature code were removed based on static suspicion.
- Workflow 241 npm audit: 4 moderate, 0 high, 0 critical findings, all in the build-only `@capacitor/assets` dependency chain (`node-html-parser`, `css-select`, `css-what`); no automatic fix was offered. Keep this visible and reassess when upstream fixes become available.
- This review is static source inspection only. It does not establish WebView paint performance, font flash behavior, memory use, visual equivalence, or device interaction quality.


## Accessibility source audit — 2026-12-11
- The four converter fields now receive bilingual `aria-label` values from the current language dictionary during `applyLang()`, keeping names synchronized when switching Arabic/English.
- Graph expression and range controls have associated `<label for>` elements. Existing CSS includes visible focus treatment, reduced-motion handling, and safe-area inset support.
- New regression suite covers these contracts. Workflow 244 completed successfully, including Android debug build and artifact upload (`CALC-v0.1.244-debug`, 6,069,928 bytes).
- Remaining limitation: source-level assertions do not prove TalkBack announcement quality, focus order, or real device usability. Perform manual TalkBack testing on phone/tablet before claiming full accessibility conformance.


## Settings dialog accessibility — 2026-12-11
- app.js now stores the dialog opener, focuses the close control on open, sets the application background to inert and aria-hidden=true, restores the background on close, and returns focus to the opener (or Settings fallback).
- Escape closes the dialog. Tab and Shift+Tab are constrained to visible, enabled focusable controls inside the dialog.
- Added tests/dialog-accessibility.test.js for modal semantics, focus entry, background inertness, forward/reverse focus trapping, focus restoration, and Escape. Updated navigation/settings regression coverage to assert the new behavior.
- Workflow 249 completed successfully: JavaScript regression suite, Android debug build, and artifact uploads all passed. Artifact CALC-v0.1.249-debug is 6,070,445 bytes (SHA-256 77e8010ddf77463c0b110873a3bc5d24e65b7048fcccc5a65ab30c07b49a1de7).
- Automated source tests do not prove real keyboard usability or TalkBack announcement order; physical-device verification remains outstanding.


## Bilingual accessible names — 2026-12-11
- The primary mode menu, Settings close control, and graph canvas now receive Arabic/English accessible names from the existing language dictionary during `applyLang()`.
- Regression coverage verifies the language entries and the dynamic aria-label assignments.
- Workflow 254 completed successfully: JavaScript regression suite, Android debug build, and artifact uploads passed. Artifact CALC-v0.1.254-debug is 6,070,860 bytes (SHA-256 0e627abf5b688e508c5c4516566bf6d53c4b101e46cd9ba056f754bdeca4dc56).
- This is source/CI verification only; actual TalkBack announcement quality and device accessibility remain unverified.


## Choice-control selected-state accessibility — 2026-12-11
- Added `aria-pressed=true/false` to each settings segmented option and accent swatch, with state reflecting the current application setting.
- Converter category and Smart Tools category buttons now expose selected state and update it whenever the active category changes.
- Regression test covers all five control families. Workflow 256 completed successfully: JavaScript regression suite, Android debug build, and artifact uploads all passed. Artifact `CALC-v0.1.256-debug` is 6,070,894 bytes (SHA-256 `e0886c192b240c9781b667269bc2ed4bc1d9f346c3d6b65e165dd191df71ced5`).
- Source-level tests do not prove TalkBack announcement quality or device behavior.


## Workflow 256 completion — 2026-12-11
- Confirmed job status `completed/success`; JavaScript regression step, Android `Build` step, and both artifact upload steps completed successfully.
- Uploaded debug artifact: `CALC-v0.1.256-debug`, 6,070,894 bytes. Artifact digest: `sha256:e0886c192b240c9781b667269bc2ed4bc1d9f346c3d6b65e165dd191df71ced5`.
- This validates CI packaging only. TalkBack, actual touch/focus behavior, voice, haptics, visual rendering, and installation/update on physical devices remain NOT_TESTED unless separately confirmed.


## Workflow 259 — completed
- Workflow 259 completed successfully: regression suite, Android debug build, and both artifact uploads passed.
- The added CSS provides visible keyboard focus for common interactive controls and 48px touch sizing for selected key controls.
- Artifact `CALC-v0.1.259-debug` (6,071,132 bytes; SHA-256 `78411b999617695e4eda7a1e899c6d238ff7e0437064487c87888ac134d5bb2b`).
- CI does not establish physical-device behavior; TalkBack, keyboard navigation, visual fit, and touch comfort remain unverified on hardware.


## Localized calculator keypad accessibility — Workflow 261
- Added `aria-label` values for calculator keypad actions, including the icon-only backspace control.
- Labels are localized for Arabic and English and refreshed by the existing language-application routine.
- Added regression coverage for key-name mapping, icon-only backspace, equals, and language refresh.
- Workflow 261 completed successfully: JavaScript regression suite, Android debug build, and both artifact uploads passed.
- Artifact `CALC-v0.1.261-debug`: 6,071,467 bytes; SHA-256 `9dd1b38fa897a3923360686bcd51db4910cff95752032e216226fa0cb862c34b`.
- Actual TalkBack announcements and device usability remain NOT_TESTED.


## Angle-mode accessibility — Workflow 263
- Added Arabic/English accessible names and `aria-pressed` selected state to the scientific keypad and graph DEG/RAD controls.
- Both controls update their accessibility state when the mode changes; `applyLang()` refreshes localized labels/state.
- Regression coverage was added. Workflow 263 completed successfully: JS tests, Android debug build, and both artifact uploads passed.
- Artifact `CALC-v0.1.263-debug`: 6,071,596 bytes; SHA-256 `db4a7f4688e1f283d07d493cbdc15925741fb64fc82a54933b3d5b5cc0f2aa62`.
- Actual TalkBack announcements and physical device behavior remain NOT_TESTED.

## Scientific keypad accessibility — Workflow 265 (2026-12-11)
- Extended the localized `keyName(v)` mapping with Arabic and English accessible labels for trigonometric/inverse-trigonometric functions, parentheses, π, Euler's constant, natural/common logarithms, square root, square/power, factorial, reciprocal, and exponential keys.
- Unmapped keys continue to use the original key value as fallback.
- Added regression assertions for representative localized labels and fallback behavior.
- Workflow 265 (`48899471063`) passed the JavaScript regression suite, Android debug build, and both artifact upload steps.
- Uploaded debug artifact `CALC-v0.1.265-debug`, 6,071,785 bytes; archive digest `sha256:cceebf08851ead48455fa908082253cddc0d69734d5b930a4d8448e3bc644552`.
- This is CI/source verification only. TalkBack pronunciation, focus traversal, and real-device behavior remain NOT_TESTED.

## Localized primary-control label regression — Workflow 266 (2026-12-11)
- Added source regression assertions for localized accessible names applied by `applyLang()` to Settings, Tools shortcut, microphone, converter swap, and converter value/unit controls.
- Workflow 266 (`48899890478`) passed the JavaScript regression suite, Android debug build, and both artifact uploads.
- Artifact `CALC-v0.1.266-debug`, 6,071,794 bytes; archive digest `sha256:30f36a53c57bd92d3f7f07ad556a3cc16fb3fffa8b945e5535766f5377bee43c`.
- This batch added regression coverage; it did not alter runtime behavior. Physical TalkBack and device verification remain NOT_TESTED.


## Root-finding engine audit — Workflow 270 (2026-12-12)
- Added `findRoots(expression, options)` to the graph engine. The algorithm scans the requested interval for sign changes and refines candidate roots by bisection.
- Regression coverage exercises `x^2-4`, degree-mode `sin(x)`, a tangent discontinuity, and invalid range/tolerance inputs.
- The original graph-engine regression suite was restored and retained; new tests were appended rather than replacing prior coverage.
- Workflow 270 passed JavaScript regression tests, Android debug build, and artifact uploads. Initial dependency downloads encountered Maven Central HTTP 429; retrying the failed job completed successfully.
- Artifact `CALC-v0.1.270-debug`: 6,072,228 bytes; archive digest `sha256:6698ab7495c4d6bb5caefb415c6446f8c249396747b71b0ed7bcf323f9dfac23`.
- Limitation: this confirms engine-level behavior only. It does not prove the feature is exposed in the graph UI or validated on a physical device.

## 2026-12-12 visual integration audit
- Scope: presentation shell, theme token defaults, icon source, and UI regression assertions only.
- `icon.svg` now contains the new Figma-generated 1024px vector mark; the existing workflow rasterizes this SVG for Android launcher resources. APK icon resources have not yet been inspected in the current build.
- `index.html` uses the new brand header, history shortcut, standard/scientific mode controls, and bottom section navigation. `app.js` only wires those controls and updates default palette tokens; calculation engines were not edited.
- `styles.css` adds responsive Figma-aligned navigation and visual treatments. Need device-level verification for small screens, tablet landscape/portrait, RTL/LTR, and light/dark modes.
- `tests/premium-ui.test.js` now asserts the new icon geometry/colors and navigation contract. Workflow 278 JavaScript tests: PASS. Android build/artifact: PENDING at audit time.
- Known limitation: seven mobile Figma marks were updated and screenshot-checked; the tablet Figma concept mark still shows the prior monogram pending Figma MCP quota availability.
- Accessibility: existing automated keyboard-focus and touch-target checks remain; TalkBack and physical-device accessibility are NOT_TESTED.

### Workflow 278 build result
- Workflow 278 completed successfully: test suite 87/87 PASS; Android Build PASS; APK artifact upload PASS.
- Artifact `CALC-v0.1.278-debug`, ID `16619783585`, archive SHA-256 `aea9d28a893ef5c853921c50835121e3b9c84f00487a442a3e96cd74652419cb`.
- APK was extracted and inspected. Android mipmap launcher resources are present; the xxxhdpi foreground image matches the new navy/teal/amber CALC mark.
- This validates CI packaging and icon resource generation, not actual installation, app runtime, visual fidelity, TalkBack, or tablet behavior on physical hardware.

## 2026-12-12 — Build 281 responsive layout audit
- Changed CSS layout only plus build asset copy and regression assertions; no calculation/domain engines modified.
- Bottom navigation now participates in normal flex layout (no fixed overlay). Key grids use bounded rows and `min-height:0` so scientific/standard keys fit available height.
- Settings panel is viewport-constrained with internal vertical scrolling and sticky header.
- Build workflow now copies `icon.svg` to `www/`, matching the header image source.
- Workflow 281 passed JavaScript regression suite, Android build, and both artifact uploads.
- Artifact `CALC-v0.1.281-debug`, ID `16619819789`; extracted APK inspected and contains `assets/public/icon.svg` and Android mipmap launcher assets.
- CI packaging is verified. Physical device rendering, interaction, settings persistence, TalkBack, and tablet orientation remain NOT_TESTED.

## 2026-12-12 — High contrast, compact navigation, icon and keyguard audit
- Light palette neutral tokens updated to `bg #F2F5F8`, `surface #FFFFFF`, `key #E7EDF2`, `text #101B2A`, `muted #34465B`, `line #C5D0DA`; selected secondary/result/help text receives explicit darker colors. Accent colors retained; no engine logic changed.
- Header now uses one horizontal row; Standard and Scientific are direct footer tabs. Active calculator mode hides wordmark/tagline and footer text labels while retaining the icon-only navigation and top actions.
- Figma icon node `9:73` exported to `icon.svg`; seven mobile mark slots and tablet mark slot updated. Mobile concept screenshot confirms the single-row icon header and five-item footer.
- Native Activity enables showWhenLocked/turnScreenOn for API 27+ and legacy window flags otherwise; does not request keyguard dismissal. Quick Settings launch still depends on Android/OEM lock-screen tile policy and must be verified on-device.
- Workflow 291 JavaScript suite PASS; Android build remains in progress, artifact not yet confirmed. Physical-device visual/accessibility/lock-screen checks NOT_TESTED.

## 2026-12-12 — Approved icon packaging validation correction
- `sharp` successfully rasterizes the approved `icon.svg` to `assets/icon.png` at 1024x1024. The first validation implementation compared escaped literal text instead of PNG signature bytes and therefore failed despite valid rasterization.
- Corrected the workflow to compare the PNG signature against `bytes.fromhex('89504e470d0a1a0a')`, then verify dimensions.
- Regression tests assert graphite/violet/lime identity and disallow the prior teal/gold palette.
- Corrected workflow commit `b2a3f930111b5df17c1bc1635d3015389a4be489`; test commit `e204c8e101e022c7b55c97481fc82e3af87fd765`. New APK remains unverified pending a workflow run on the corrected commit.


## 2026-12-12 — Lock-screen launch path review
- Existing implementation uses a system-bound `TileService` with `BIND_QUICK_SETTINGS_TILE` and `QS_TILE` intent action injected into the generated manifest.
- API 34+ launches via immutable `PendingIntent` passed to `startActivityAndCollapse`; pre-34 uses the Intent overload. MainActivity opts into `setShowWhenLocked(true)` and `setTurnScreenOn(true)`; it intentionally does not request keyguard dismissal.
- Added regression tests for these contracts in commit `bd0016758f9897d0cfc0da4ee40ec607c105cb35`.
- Automated source checks cannot prove the system shade is accessible while locked or that OEM policy permits it; physical-device validation remains NOT_TESTED.


## 2026-12-12 — Lock-screen behavior and settings audit
- Android's TileService reference states that a safe action may launch an Activity directly from the service while the device is locked; unsafe actions should use `unlockAndRun`. CALC's calculator is treated as a safe action.
- Updated `CalculatorQuickTileService.onClick()` to call `isLocked()` and use `startActivity(intent)` for keyguard; unlocked flow uses `startActivityAndCollapse(PendingIntent)` on API 34+ and the Intent overload on earlier supported versions.
- Activity keeps `setShowWhenLocked(true)` and `setTurnScreenOn(true)`; it does not dismiss the keyguard.
- Default theme fallback is now `system`; default accent is Figma teal. Voice visibility setting now controls all three related UI elements.
- Regression tests added. These source-level checks do not replace testing on the target device. Android may restrict Quick Settings on a secure lock screen depending on OEM/user settings.
