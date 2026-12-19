# Latest changes — 2026-12-19

- Scientific landscape now uses a strict full-height layout: display at left, four-row scientific pad and five-row numeric pad at right; keys stretch to their grid cells even on short landscape screens.
- In-app branding changes only the icon canvas between light/dark appearances; the purple 3D calculator prism and lime detail remain identical.
- Android launcher icon remains one stable canonical design and is generated from `icon.svg`; CI now verifies generated density resources.
- GitHub Actions caches npm and downloaded font files to reduce repeated build setup.
- Added README and refreshed project state, roadmap and architecture decisions. No unrelated tracked files were found; generated build folders and signing files remain excluded.

---

## 2026-12-11 — Premium night-sky visual implementation
- Applied a new user-authorized CALC visual direction: deep navy surfaces, teal-blue glass accents, warm gold actions, clearer calculator display, and coordinated tools/history/settings surfaces.
- Updated dark theme defaults and amber accent defaults while retaining user-selectable light/dark modes and existing font/language controls.
- Presentation-layer change only; calculation, voice, converter, Smart Tools and history engines were not intentionally modified.
- Regression and Android build verification are pending; device rendering and visual acceptance are NOT_TESTED.

## 2026-12-12 — Figma-aligned navy / teal visual correction
- Replaced the active CALC dark-skin legacy gold emphasis with the navy and teal palette from the app's existing theme tokens.
- Added layered raised surfaces and tactile depth to the display, keypad, operator/equal keys, navigation, settings, and supporting feature surfaces.
- Scoped the correction to the default CALC dark skin; alternate iPhone/Samsung skins and other appearance modes remain separate.
- Added regression assertions for the actual palette and raised keypad treatment.
- GitHub Actions run #310 completed successfully: JavaScript regression suite and Android Build both passed.
- Inspected artifact `CALC-v0.1.310-debug` (artifact ID `16628218607`): the ZIP contains the Debug APK only; embedded `assets/public/styles.css` includes the new navy/teal design selectors and tokens.
- Device/emulator visual rendering and lock-screen behavior have not yet been verified.
 
# Changelog

## Unreleased
- User supplied the canonical CALC visual reference from Dropbox on 2026-12-11 and explicitly approved it as the sole design authority. Reference: `/CALC/file_00000000384c820aadb08490f88b4cdd.png`.
- Replaced the previous unresolved-reference status: the exact Dropbox file is now identified and user-approved. The connector provides metadata and an Open-in-Dropbox preview but has not exposed the PNG pixels to the implementation workspace; faithful implementation remains blocked until the image can be inspected. No substitute design is authorized.
- Visual implementation scope is presentation-only: preserve calculation, history, voice, converter, Smart Tools, localization and persistence behavior.
- Applied the BFB.AI v5.0 Lean Operational Profile to CALC as a Tier 2 project, retaining only relevant quality, security, testing, localization and adaptive-layout controls.
- Kept the existing lightweight architecture and continuity documents; did not add unrelated framework infrastructure or high-risk financial-ledger controls.
- CI initializes the Android app display label as CALC.
- CI creates a versioned artifact filename: `CALC-v0.1.<run>-debug.apk`.
- Added a version footer to Settings Studio; CI injects the same `0.1.<run>` value used by Android versionName.
- Run 124 completed successfully as an Android debug build; this is not visual acceptance or device verification.
- Preserved the existing application ID and debug signing identity; no signing-key rotation or destructive migration was performed.
- Consolidated the app icon source to the assistant-created `icon.svg`.
- Removed conflicting root-level icon variants `icon-background.png`, `icon-foreground.png`, and `icon-only.png`.
- Physical-device validation, visual acceptance of the rendered implementation, APK metadata verification and secure signing-material migration remain outstanding.

## Existing functionality
- Arabic-first standard/scientific calculator with strict parser and no `eval`.
- Arabic/English voice-command parser and Android speech recognition integration.
- Offline Smart Tools for percentage, discount, VAT/tax, profit/margin, installments, and date arithmetic.
- Eight-category unit converter and persistent recent calculation history.
- Regression tests and Android debug build workflow.


## 2026-12-11 — User feedback corrective batch
- Corrected Android app display name to exactly `CALC`.
- Added BFB.AI footer signature.
- Added Black and Pure White themes; added Standard, Matte, and Glossy color finishes.
- Added native Android text-to-speech integration for Arabic/English result reading, with Web Speech fallback.
- Improved Arabic/English recognition fallback on Android.
- Build and device validation pending.

- Added native Android haptic feedback for key taps, successful calculations, and errors, with a persistent Settings Studio toggle and browser fallback.
- Hardware response remains NOT_TESTED until installed and exercised on a physical device.

- Corrected product identity to CALC only; BFB.AI is the exact in-app signature.
- Moved Black and White to the accent palette, separate from Light/Dark appearance mode; kept Standard/Matte/Glossy as an independent finish control and strengthened monochrome contrast.
- Improved Android TTS initialization handling and locale voice availability checks; changed haptics to report a failed native feedback request honestly.
- Full regression/CI and physical-device voice/TTS/haptic verification pending.

## 2026-12-11 — CALC identity and monochrome correction verified
- Product name set to exactly CALC in the page title, app header, Capacitor initialization, and generated Android application label.
- BFB.AI retained as the exact in-app signature.
- Black and White moved into the accent palette, independent of Light/Dark appearance mode; Standard/Matte/Glossy remain independent finishes.
- Strengthened monochrome surface, key, text, and control contrast.
- Improved native TTS startup/voice availability handling and browser fallback voice selection; haptics now report native failure and respect Android system haptic settings.
- Run 160: 53/53 JavaScript tests passed; Android debug build and artifact upload succeeded. APK extracted and SHA-256 recorded in PROJECT_STATE.md.
- Device testing for visuals, microphone, TTS voices, and haptics remains NOT_TESTED.

- Added native Android Back handling for Settings, tabs, active voice capture, and app exit.
- Hardened Settings Studio opening and touch/pointer handling with visible initialization errors.
- Expanded in-app brand footer to BFB.AI — Built For Benefits.
- Reworked Android TTS to avoid overlapping/repeated utterances and to use speech audio attributes and matching installed voices.
- Device verification and new APK build pending.


## 2026-12-11 — exact brand signature and recognition clarification
- Confirmed the in-app signature's exact casing as `BFB.Ai`; the product name remains `CALC`.
- Kept `Built For Benefits` as the signature tagline.
- Documented that Android's `ChatGPT` installer-source attribution is controlled by the app used to install the APK, not by the APK's product label or in-app signature.
- User clarified speech capture works but transcription accuracy is intermittent; recognition quality remains an open issue.
- Run 170 successfully built the Android debug APK and uploaded artifact `CALC-v0.1.170-debug`. The final signature-case adjustment requires a new build.


## 2026-12-11 — adaptive recognition fallback
- When Android speech recognition returns text that does not parse as a valid calculator voice command, CALC now retries the alternate bilingual recognition route and merges unique transcript candidates. Valid native commands bypass the extra retry. Real-device accuracy remains unverified.


## 0.1.x — 2026-12-11 (work in progress)
- Replaced the full-width calculator mode tabs with a compact dropdown and added a dedicated Tools shortcut beside Settings.
- Added persistent show/hide controls for microphone and speaker buttons.
- Added voice ambiguity protection to avoid executing a calculation when recognition alternatives contain different valid interpretations.
- Confirmed the debug workflow decodes a fixed signing keystore for each CI build. A one-time reinstall may still be needed if the currently installed app was signed with a different key.
- Device-level voice accuracy, UI responsiveness and update-in-place behavior remain pending verification.


## 2026-12-11 — iPhone/Samsung skins and graphing foundation
- Added three interface choices: original CALC, iPhone-inspired styling, and Samsung One UI-inspired styling; each choice is stored independently from appearance mode and calculation settings.
- Added a dedicated Graphing mode for x-based functions, including polynomial and trigonometric expressions, configurable X bounds, optional Y bounds, automatic Y scaling, and DEG/RAD selection.
- Graph evaluation reuses the strict offline expression parser; arbitrary code execution and eval are not used.
- Initial scope is one function at a time. Advanced analysis tools and multi-function plots remain on the roadmap.
- Automated regression and Android debug build verification pending; physical-device rendering remains NOT_TESTED.


## 2026-12-11 — multi-function graphing
- Graphing mode accepts up to five functions on separate lines or separated by semicolons.
- Multiple curves are plotted together with a distinct color per curve and a matching legend.
- Automatic Y-axis range now considers all plotted curves together.
- Regression and Android build verification pending; physical-device visual validation remains NOT_TESTED.


## 2026-12-11 — tablet-first professional layout
- Expanded the tablet app canvas and redesigned the calculator screen to give the expression/result display substantially more space.
- Reduced keypad button visual size, typography, and corner radius for a cleaner, less bulky appearance while retaining a usable grid.
- Added a landscape tablet split composition with the large display separated from the keypad; portrait tablet layout is also tuned for a larger display and denser controls.
- Presentation-layer change only; calculation behavior and feature logic are preserved. Automated verification and physical tablet review pending.


## 2026-12-11 — repository hygiene and workflow consolidation
- Removed the obsolete root-level `build-apk.yml`, leaving the tested GitHub Actions workflow under `.github/workflows/build-apk.yml` as the single Android build definition.
- Expanded `.gitignore` to exclude local environment/signing material, generated Android packages and build output, local Gradle properties, and IDE state.
- Reviewed the active branch tree and retained the application engines, native Android integration, tests, dependencies, approved icon source, and project continuity records.
- No application feature or calculation behavior was intentionally changed. A fresh regression run and Android debug build are required for this cleanup commit.


## 2026-12-11 — CI reliability
- Hardened CI font downloads with HTTP failure checks, bounded retries/timeouts, and asset validation before packaging; workflow run 208 passed regression tests and Android debug packaging.


## Application shell modularization — 2026-12-11
- Moved the app's inline JavaScript into a dedicated `app.js` file without converting it to ES modules or changing the global engine loading model.
- Reduced `index.html` from approximately 85.6 KB to 43.6 KB; extracted application logic is approximately 42.0 KB.
- Updated Android asset packaging and regression coverage. JavaScript tests passed in workflow run 232; Android debug build status pending final workflow completion.


## CSS modularization — 2026-12-11
- Moved the 36 KB embedded CSS block into `styles.css` without changing its contents or rule order.
- Reduced `index.html` to approximately 7.4 KB; it now references `styles.css` and `app.js` as external assets.
- Updated Android asset packaging, CSS workflow triggers, and regression tests. CI verification pending.


## CSS modularization — CI verified (2026-12-11)
- GitHub Actions run 241 completed successfully: JavaScript regression suite, Android debug build, and artifact uploads all passed.
- Debug artifact: `CALC-v0.1.241-debug` (6,069,790 bytes).
- The Android packaging workflow successfully completed with the extracted `styles.css` asset included in its web asset copy step.
- Physical-device installation and rendered visual parity remain unverified.


## Accessibility regression fix — 2026-12-11
- Added Arabic/English accessible names for converter input and unit controls, applied dynamically with the selected UI language.
- Added automated regression tests for converter labels, graph label associations, keyboard focus, reduced motion, and safe-area CSS.
- Verified by GitHub Actions workflow 244: JavaScript tests, Android debug build, and artifact uploads succeeded. Debug artifact: `CALC-v0.1.244-debug`.


## Settings dialog accessibility — 2026-12-11
- Added keyboard focus containment to the Settings dialog, including Escape-to-close, Tab/Shift+Tab cycling, inert background handling, and focus restoration to the opener.
- Added regression coverage for dialog semantics, focus entry/trapping/restoration, background accessibility state, and Escape behavior.
- GitHub Actions workflow 249 passed JavaScript regression tests, Android debug build, and artifact uploads.
- Debug artifact: CALC-v0.1.249-debug (6,070,445 bytes; SHA-256 77e8010ddf77463c0b110873a3bc5d24e65b7048fcccc5a65ab30c07b49a1de7).
- Manual keyboard and TalkBack testing on Android devices remains outstanding.


## Bilingual accessible names — 2026-12-11
- Added Arabic/English accessible names for the primary mode menu, Settings close control, and graph canvas, synchronized with the selected application language.
- Added regression coverage for localized names and dynamic aria-label updates.
- GitHub Actions workflow 254 passed JavaScript tests, Android debug build, and both artifact uploads.
- Debug artifact: CALC-v0.1.254-debug (6,070,860 bytes; SHA-256 0e627abf5b688e508c5c4516566bf6d53c4b101e46cd9ba056f754bdeca4dc56).
- Manual TalkBack and device testing remains outstanding.


## Choice-control selected-state accessibility — 2026-12-11
- Added `aria-pressed` state to settings segmented controls, accent choices, converter categories, and Smart Tools categories.
- Added regression assertions for selected-state synchronization. JavaScript regression tests passed in workflow 256; Android debug build/artifact upload pending at changelog update time.


## 2026-12-11 — Accessibility selected states (build 256)
- Added `aria-pressed` selected/unselected semantics to settings segmented controls and accent palette choices.
- Added selected-state semantics and live state updates to converter and Smart Tools category controls.
- Added regression coverage across all five control families.
- Verified by GitHub Actions workflow 256: JavaScript tests, Android debug build, and artifact uploads all succeeded.
- Artifact: `CALC-v0.1.256-debug` (6,070,894 bytes; SHA-256 `e0886c192b240c9781b667269bc2ed4bc1d9f346c3d6b65e165dd191df71ced5`). Physical TalkBack testing remains outstanding.


## 2026-12-11 — Keyboard focus and touch sizing (build 259)
- Added consistent visible keyboard-focus outlines using the active accent color.
- Standardized important navigation/category controls and voice controls to 48px touch dimensions.
- Added regression assertions. A first assertion version was too strict and failed; it was corrected, then the complete workflow passed.
- Workflow 259 verified JavaScript tests, Android debug build, and artifact uploads.
- Artifact: `CALC-v0.1.259-debug` (6,071,132 bytes; SHA-256 `78411b999617695e4eda7a1e899c6d238ff7e0437064487c87888ac134d5bb2b`). Physical accessibility/device checks remain outstanding.


## 2026-12-11 — Localized keypad accessibility (build 261)
- Added Arabic/English accessible names for keypad actions, including clear, backspace, equals, angle mode, arithmetic operators and decimal point.
- Names refresh when the user changes application language; visible key labels and calculation behavior are unchanged.
- Added regression coverage for localized backspace/equal names and keypad relocalization.
- Workflow 261 passed JavaScript tests, Android debug build, and both artifact uploads.
- Artifact: `CALC-v0.1.261-debug` (6,071,467 bytes; SHA-256 `9dd1b38fa897a3923360686bcd51db4910cff95752032e216226fa0cb862c34b`). TalkBack/device verification remains outstanding.


## 2026-12-11 — Angle-mode accessibility (build 263)
- Added localized Arabic/English accessible labels for the DEG/RAD controls in the scientific keypad and graph screen.
- Exposed current degree/radian selection using `aria-pressed`; updates on both controls when the angle mode changes and after language changes.
- Added regression coverage for localized labels and selected state.
- Workflow 263 passed JavaScript tests, Android debug build, and both artifact uploads.
- Artifact: `CALC-v0.1.263-debug` (6,071,596 bytes; SHA-256 `db4a7f4688e1f283d07d493cbdc15925741fb64fc82a54933b3d5b5cc0f2aa62`). TalkBack/device verification remains outstanding.

## 2026-12-11 — Scientific keypad accessibility (Workflow 265)
- Added Arabic and English accessible names for scientific keypad functions, including trig/inverse trig, constants, grouping symbols, logarithms, square root, powers, factorial, reciprocal and exponential functions.
- Preserved raw-key fallback for unmapped keys and added regression coverage.
- Workflow 265 passed JavaScript tests, Android debug build, and artifact uploads. Artifact: `CALC-v0.1.265-debug` (6,071,785 bytes); archive digest `sha256:cceebf08851ead48455fa908082253cddc0d69734d5b930a4d8448e3bc644552`.
- Physical TalkBack and device-level validation remain outstanding.

## 2026-12-11 — Localized control-label regression coverage (Workflow 266)
- Added regression assertions for localized accessible names on Settings, Tools, microphone, converter swap, and converter value/unit controls.
- Workflow 266 passed JavaScript tests, Android debug build, and both artifact uploads.
- Artifact `CALC-v0.1.266-debug`, 6,071,794 bytes; archive digest `sha256:30f36a53c57bd92d3f7f07ad556a3cc16fb3fffa8b945e5535766f5377bee43c`.


## 2026-12-12 — Root-finding engine and debug build 270
- Added `findRoots(expression, options)` to the graph engine using sampled sign-change detection and bisection refinement.
- Added regression cases for `x^2-4`, degree-mode `sin(x)`, tangent discontinuities, and invalid range/tolerance inputs.
- Restored the original graph-engine test suite and appended the new tests; the corrected test file was validated in Workflow 270.
- Workflow 270 passed JavaScript regression tests, Android debug build, and both artifact uploads. Initial Android dependency resolution was temporarily rate-limited by Maven Central (HTTP 429); the failed job retry passed.
- Artifact: `CALC-v0.1.270-debug` (6,072,228 bytes); archive digest `sha256:6698ab7495c4d6bb5caefb415c6446f8c249396747b71b0ed7bcf323f9dfac23`.
- Engine API only: visible graph-UI integration and physical-device validation remain pending.

## 2026-12-12 — CALC Figma identity and UI integration
- Created a new editable vector app icon in Figma and replaced `icon.svg` with the Figma-exported geometry.
- Updated the seven mobile screen brand marks in the Figma concept file; tablet brand mark follow-up remains open due to the Figma MCP Starter-plan call limit.
- Integrated a branded app header, history shortcut, standard/scientific switch, bottom navigation, and Figma-aligned dark/light palette in the app shell.
- Added regression tests for the icon source and navigation structure. Workflow 278 test suite passed; Android APK build/artifact status is pending verification.
- No calculation, converter, voice, graph, or Smart Tools engine logic changed.

### Workflow 278 verification
- JavaScript regression suite passed: 87/87.
- Android debug build and both artifact uploads succeeded.
- Delivered artifact: `CALC-v0.1.278-debug` (artifact ID `16619783585`; archive digest `sha256:aea9d28a893ef5c853921c50835121e3b9c84f00487a442a3e96cd74652419cb`).
- Extracted APK contains launcher icon resources; the xxxhdpi foreground icon was inspected and matches the new CALC mark. Device installation/runtime remain unverified.

## 2026-12-12 — Responsive layout and settings repair (Build 281)
- Fixed calculator viewport allocation and scientific/standard keypad row clipping by removing fixed bottom navigation and sizing key rows within the available height.
- Removed redundant pseudo-header, compacted header/display on short screens, and added a landscape tablet layout.
- Constrained settings sheet to the viewport with internal scrolling and sticky header.
- Included `icon.svg` in the Capacitor web bundle.
- Workflow 281 passed JavaScript tests, Android build, and both artifact uploads. Debug artifact: `CALC-v0.1.281-debug` (ID `16619819789`).
- APK extracted and inspected; web icon and Android launcher resources are present. Physical-device validation remains outstanding.

## 2026-12-12 — Light contrast, compact navigation, icon v2 and lock-screen support
- Replaced the CALC icon with a second editable Figma-generated orbit/keypad design; applied it to mobile and tablet Figma concepts and exported it to `icon.svg` for Android/web packaging.
- Changed the calculator header to one row; moved Scientific beside Standard in the footer; hide wordmark/tagline and footer text labels while Standard/Scientific calculator is active, retaining action/navigation icons.
- Strengthened light-mode neutral text/surface tokens and explicit result/help/history text colors across screens.
- Added Activity-level show-over-keyguard and turn-screen-on behavior without programmatically dismissing the secure keyguard; build verifies manifest attributes.
- Workflow 291 JavaScript regression suite passed; Android build pending, so no new APK is declared yet. Physical device test remains outstanding.

## 2026-12-12 — Approved prism icon packaging fix
- User approved the new violet prism CALC identity as the official icon.
- Fixed PNG signature validation in the Android asset-generation workflow and added regression coverage for the approved palette.
- A new debug APK for this icon is not yet confirmed; previous v0.1.291 artifact predates this final icon approval.


## 2026-12-12 — Lock-screen launch regression coverage
- Added automated coverage for the existing secure Quick Settings tile launch wiring and lock-screen Activity flags.
- No keyguard dismissal is requested; lock-screen use still requires device/OEM verification.


## 2026-12-12 — Figma theme and lock-screen follow-up
- Defaulted the Figma-inspired calculator to system light/dark mode and the teal accent.
- Fixed voice-control visibility so the setting actually hides/shows the related controls.
- Changed locked Quick Settings tile behavior to launch the safe Activity directly over keyguard; unlocked launches still collapse Quick Settings.
- Added regression tests. Device verification and a successful Debug APK build remain pending.

## 2026-12-12 — CALC Debug build 314 verified
- Corrected the footer branding regression in `index.html` to match the approved `BFB.Ai` and `Built For Benefits` text assertions.
- Workflow 314 passed the JavaScript regression step, Gradle `assembleDebug`, and artifact uploads. Gradle `:app:validateSigningDebug` also passed using the protected debug signing configuration.
- Published artifact `CALC-v0.1.314-debug` (ID `16641417921`; ZIP 4,955,266 bytes; SHA-256 `9bc7aa6534c0b5075dbb2de21b936aaf9600d804dc2496313df787e85155e8ba`). Extracted APK size: 5,592,198 bytes.
- CI build metadata is configured as package `com.mohammed.calculator`, versionCode `314`, versionName `0.1.314`.
- Physical-device installation/runtime and independent APK signature verification are still pending; CI success is not device validation. Gradle emitted deprecation warnings for Gradle 9 compatibility.
- Run: https://github.com/Mohammedazizhedia/CALC-2-Claude/actions/runs/49032751308
- Exact JavaScript regression result: **99 tests passed, 0 failed**.


## 2026-12-19 — CALC main promotion and responsive sizing
- Promoted the active smart-tools implementation to main; preserved the previous main tip in archive/main-before-promotion-2026-12-19.
- Corrected the tablet/desktop keypad sizing cascade with bounded display height, compact key typography, responsive portrait/landscape layouts, and short-height adjustments.
- Added a responsive regression test. GitHub Actions run 336 passed the JavaScript suite and Android debug build.
- Device rendering is still pending; this is not yet a physical-device visual acceptance.
- Artifact: CALC-v0.1.336-debug (ID 17309437460); run https://github.com/Mohammedazizhedia/CALC-2-Claude/actions/runs/50487172371


## 2026-12-19 — Standard display and top navigation
- Expanded the Standard calculator display to roughly twice its prior portrait allocation, with a larger display column in landscape.
- Reduced Standard keypad key dimensions and numeral typography to balance the enlarged display.
- Moved the section switcher from the footer to a dropdown beside History and reclaimed the footer's vertical space.
- Scientific, graphing, converter, tools, and history modes retain their existing selection logic.
- GitHub Actions run 339 passed all 104 JavaScript tests and produced `CALC-v0.1.343-debug.apk` (5,595,530 bytes; SHA-256 `53bb02bdc0beb83c5af7f6066ea77657f2f729e9c2c3a20864049c57e8879287`).
- Physical-device visual verification remains pending.


## 2026-12-19 — Calculator layout refinement follow-up
- Widened the top mode dropdown and increased item typography; removed History from the dropdown because the dedicated History shortcut already exists.
- Replaced the Settings control's adjustment-style glyph with a recognizable gear icon.
- Standard mode: increased keypad label size while reducing gaps and slightly increasing key fill within each cell.
- Scientific portrait: explicitly allocated four rows to scientific functions and five rows to primary keys, with a controlled separator to prevent overlap.
- Scientific landscape: made the display and both keypad groups stretch through the available calculator height instead of leaving unused vertical space.
- Automated regression coverage added for all requested layout behaviors. Device rendering and touch validation remain pending until the user tests the APK.

- Test maintenance: corrected the Settings gear regression assertion to match the actual SVG path; fresh CI verification pending.

- CI run #350 passed all 108 regression tests (0 failures) and produced `CALC-v0.1.350-debug`; APK artifact upload succeeded. Physical-device validation remains pending.


## 2026-12-19 — UI corrections
- Increased the closed mode selector width in the header rather than only widening its expanded menu.
- Restored full-cell keypad dimensions and increased key-label size.
- Preserved the active CALC visual identity when selecting pure white.
- Made the scientific display fill its allocated region in portrait and landscape.


## 2026-12-19 — Follow-up corrections
- Applied the mode selector width directly to the closed header trigger.
- Standard keys now fill their grid cells in both orientations.
- Completed the white-accent recolor for header controls, dropdown, keypad, and settings surfaces.


## Portrait scientific layout and theme-invariant app icon — 2026-12-19
- Corrected the portrait scientific layout at the final cascade: the display now occupies a bounded content-sized row (160–260 CSS px, responsive to viewport height), while the two keypad grids share all remaining calculator height. This removes the oversized dead band caused by the former fractional display row combined with a capped/flex-sized display.
- Kept the four-row scientific function grid and five-row numeric/operator grid fully stretched with no artificial top margin.
- Explicitly preserve the approved violet 3D prism icon unchanged in light and white themes: same `icon.svg`, dark tile, purple prism and lime accent; no theme filter or blend alteration.
- Added regression tests for the final portrait grid sizing and theme-invariant icon rendering.
- Physical-device verification is still required; CI success alone does not prove visual acceptance.


## CI follow-up — 2026-12-19
- Workflow run #357 executed 118 regression tests; 116 passed and 2 newly added assertions failed because the tests expected CSS declarations without the actual formatting whitespace. The Android build step was skipped because the test step failed.
- Corrected the assertions to accept CSS whitespace (`3daae17` then final assertion cleanup `9f9c059`). No application source rollback was needed.
- A fresh CI run for the final assertion commit has not yet been returned by GitHub; do not mark tests/build green or publish a new APK until a successful run is confirmed.
- PR #2 remains open and unmerged. Physical-device visual validation is still pending.


## 2026-12-19 — Landscape and light-brand correction
- Scientific landscape now uses a strict viewport-filling two-column grid: display on the left; scientific functions and numeric keypad in independent, explicitly sized grids on the right. All 4 scientific rows and 5 primary-key rows stretch within the available height, including short landscape viewports.
- The in-app CALC brand mark now selects a light-canvas SVG in light/pure-white appearances and the original dark-canvas SVG in dark/pure-black appearances. Prism gradients, geometry and lime detail remain identical. Android launcher remains one stable cross-theme icon; it is generated from the canonical dark-canvas source.
- Build workflow now caches npm and downloaded font assets, packages both in-app icon variants, and verifies Android launcher icon resources across density buckets after generation.
- Repository hygiene review: all tracked source, native plugins, tests, fonts and documentation are CALC-specific and referenced by build/runtime/tests. No unrelated or generated files were found to delete; generated Android/www/assets/build outputs remain ignored and untracked.
- Added landscape geometry and theme-icon regression coverage. CI/device validation pending.
