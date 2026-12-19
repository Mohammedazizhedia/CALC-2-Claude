# Current verified work — 2026-12-19

- Active branch: `feature/standard-display-and-top-menu`; PR #2 remains open and unmerged pending user visual acceptance.
- Latest correction: scientific landscape is explicitly allocated as a full-height display column plus two independently sized keypad grids (4 scientific rows / 5 numeric rows); portrait retains its bounded display row and full-height key area.
- In-app CALC branding switches between `icon.svg` (dark canvas) and `icon-light.svg` (light canvas) while preserving the same purple prism artwork. Android launcher uses the single canonical `icon.svg` for consistent identity across system themes.
- CI now caches npm/font inputs and checks generated launcher resources. Build/test result for this latest correction is pending; do not reuse the previous run #360 as validation of these changes.
- Repository hygiene: tracked files are app source, isolated calculation engines, native Android integrations, required fonts, tests, build workflow, and CALC-specific docs. No unrelated or generated files are present to delete. Generated `android/`, `www/`, `assets/`, dependency/build output and signing material remain ignored.
- Required next gate: fresh CI (all tests + Android APK + launcher icon resource checks), then user validation of landscape and light-theme branding on device.

---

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

## Visual design authority — binding user decision
- **The sole approved CALC visual design is the exact image supplied by the user through Dropbox on 2026-12-11 and explicitly approved by the user.**
- Canonical reference file: `/CALC/file_00000000384c820aadb08490f88b4cdd.png`.
- Dropbox preview: https://www.dropbox.com/preview/CALC/file_00000000384c820aadb08490f88b4cdd.png
- This supplied image supersedes the earlier unresolved attempt to recover the first-conversation design. The user explicitly said to adopt this image and finish.
- No later proposal, speculative redesign, 3D alternative, or assistant-generated concept is approved. Match the supplied reference rather than inventing a new direction.
- Implementation must preserve all existing calculation, history, voice, converter, Smart Tools, localization, and persistence behavior. Visual work must not rewrite domain logic.
- Required execution: inspect current source and tests; map each visible reference element to the current implementation; change only necessary presentation files/components; centralize design tokens; implement responsive Arabic RTL and English LTR; run regression tests and Android debug CI; validate screenshots/device rendering before claiming visual completion.
- Status update (2026-12-11): the user explicitly authorized a fresh assistant-designed visual direction (“على ذوقك”). The implementation now uses a premium night-sky palette (deep navy, teal-blue glass surfaces, warm gold actions), responsive calculator surfaces and refined settings/tools/history styling. This is a new user-authorized design direction, not a claim that the inaccessible Dropbox reference was visually inspected or reproduced. Current source change is presentation-layer CSS plus theme-token defaults; domain engines remain untouched. Build and runtime/device checks are pending.

## Visual correction — 2026-12-12 (Figma-aligned navy / teal pass)
- Corrected the CALC skin's dark appearance to use the approved deep-navy and teal palette already defined by the application theme tokens; removed the conflicting legacy gold emphasis from the active calculator surface.
- Reworked the display, keypad, operator/equal keys, bottom navigation, settings sheet, and supporting tools/history surfaces with layered raised treatments and teal active states.
- Kept the correction scoped to `data-skin="calc"` + dark appearance so the optional iPhone/Samsung skins and Light/Black/White palettes remain independent.
- Files changed: `styles.css` and `tests/premium-ui.test.js`. No calculation, history, converter, voice, Smart Tools, package ID, Android signing, or native behavior files changed.
- Source commits: visual CSS `82193f759a667348a44a80dacabace36985c65b5`; visual regression assertions `956ff16f396266e5d810b4acee0f8c43a8e16deb`.
- Verification: GitHub Actions run #310 completed SUCCESS on source/test commit `956ff16f396266e5d810b4acee0f8c43a8e16deb`; both JavaScript regression tests and Android Build steps passed. Debug artifact `CALC-v0.1.310-debug` (artifact ID `16628218607`, 4,954,022-byte ZIP) was downloaded and inspected. ZIP contains exactly `CALC-v0.1.310-debug.apk` (5,590,654 bytes). APK assets contain the newly committed navy/teal CSS selectors and tokens (`#09101C`, `#8CE8D4`) in `assets/public/styles.css`. Artifact is Debug only; no Release APK was produced. Static artifact inspection is complete; visual rendering on an emulator/physical device and lock-screen behavior remain NOT_VERIFIED.
 
## Icon source of truth
- The only retained authored app-icon source is `icon.svg`, the assistant-created blue calculator artwork with a dark navy display and amber equals key.
- Removed the competing root-level `icon-background.png`, `icon-foreground.png`, and `icon-only.png` variants to prevent ambiguity.
- Android launcher resources are generated from `icon.svg` at build time: Sharp rasterizes it to `assets/icon.png`, then Capacitor Assets generates the Android mipmap/adaptive icon resources. Do not add alternate hand-maintained launcher icon files.
- This source-level cleanup does not by itself prove the next APK has the correct icon; inspect the built APK resources before delivery.

## Build, identity and security status
- CI config initializes the Android app display label as `CALC`, packages the APK as `CALC-v0.1.<run>-debug.apk`, and injects the matching version into the Settings Studio footer. These changes do not alter package identity.
- Android application ID remains `com.mohammed.calculator`; do not change without explicit approval.
- Workflow generates monotonically increasing versionCode/versionName values from the GitHub Actions run number. Run 160 is the latest CI-built debug APK (artifact `CALC-v0.1.160-debug`); Run 140 was previously delivered. CI success is not evidence of visual acceptance or device verification.
- Stable DEBUG signing identity is currently loaded from a repository-tracked Base64 keystore file. Treat this as debug-only and not as a production signing secret. Moving it to GitHub Actions Secrets and any key rotation require a controlled migration; do not rotate or remove it in a way that breaks updates.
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
5. Do not add framework machinery or optional infrastructure unless a concrete CALC requirement justifies it.
6. The Dropbox image above is the only approved visual reference; implement it faithfully and do not substitute another design.


## User feedback and corrective batch (2026-12-11 16:34 UTC)
- The Android product label is exactly `CALC`; the stable application ID remains `com.mohammed.calculator`.
- Added a visible `BFB.AI` signature in the in-app version footer. This is a text mark, not a supplied logo asset.
- Added true black and pure-white theme modes and a global finish selector (standard, matte, glossy) applied to the selected accent palette.
- Added a native Android TextToSpeech Capacitor plugin and routed result speech through it first, retaining browser speech as fallback.
- Improved native Arabic/English speech-recognition fallback: Android 14+ attempts automatic language detection first, then explicit ar-EG and en-US recognition if needed; older Android versions use explicit locale fallback.
- Status: source changes committed; device microphone permissions, installed Arabic/English speech services, TTS voice availability, pronunciation quality, and actual hardware operation remain NOT_TESTED until exercised on the user's Android device.


## Haptic feedback implementation (2026-12-11)
- Added a native Android Capacitor haptics plugin using Android View.performHapticFeedback, which follows the device's system haptic setting without requesting vibration permission.
- Added light key-tap feedback, confirmation feedback after successful calculations, and a distinct rejection feedback for calculation errors; browser vibration is a fallback only when the native plugin is unavailable or fails.
- Added a persistent Arabic/English Haptic Feedback toggle in Settings Studio; enabled by default and independently switchable.
- Status: implementation committed; Android build and physical-device haptic response still require validation. Actual strength/pattern depends on device hardware and system settings.


## Corrective requirements — user clarification (2026-12-11 17:00 UTC)
- Product name is exactly `CALC` (C-A-L-C); do not use `Calculator`, `Calculator Plus`, or the Arabic generic app name as the product identity. The Android build now initializes the application label as `CALC`.
- The in-product brand signature is exactly `BFB.AI`. Do not substitute `Benefit.ai`, expand the wording, or use another signature.
- Black and White are accent-palette selections, not entries in the Light/Dark appearance-mode selector. They force genuinely black/white surfaces and corresponding high-contrast text. The Standard/Matte/Glossy finish selector remains independent.
- Pure Black: black background and surfaces with readable white text and visible borders/keys. Pure White: white background and surfaces with dark readable text and visible borders/keys.
- Voice recognition (Arabic and English), spoken-result playback (Arabic and English), and haptic response are reported by the user as not working. Treat all as unresolved defects until instrumented and tested on the physical device. Source presence and CI success are not proof of working behavior.
- Android's "Installed from ChatGPT" attribution, if that is the label the user is seeing, is supplied by the Android installer/host app and cannot be changed by the APK. The app's own name remains CALC and its in-app signature is BFB.AI.
- Corrective code batch: CALC app title/label, independent monochrome accent palettes, improved black/white contrast overrides, TTS initialization wait and language-availability checks, and truthful native haptic-result reporting. Regression/CI validation pending.


## Verified corrective build — Run 160 (2026-12-11 17:08 UTC)
- Branch: `feature/smart-tools-foundation`; commit: `e737bbc6e39d42ee6e05facf7c33b1f0851c52c3`.
- GitHub Actions: SUCCESS — [Run 160](https://github.com/Mohammedazizhedia/CALC-2-Claude/actions/runs/48832664278).
- JavaScript regression suite: 53 passed, 0 failed.
- Android debug build and artifact upload: SUCCESS.
- Artifact: `CALC-v0.1.160-debug`; extracted APK size 6,702,103 bytes; SHA-256 `984afedc49cd09fb55d18cec0af870e37b24a5d91fdbc8649d13b04147da590d`.
- Workflow verified the generated Android manifest application label as CALC; the APK resource table contains the CALC string.
- Not verified: full binary manifest decoding, installation/update on the user's device, black/white visual rendering, voice recognition, speech playback, or physical haptic response.


## User-reported defects and corrective batch — 2026-12-11 17:19 UTC
- User reports Android install UI still shows `ChatGPT` beneath/alongside the app name. The APK controls the application label (`CALC`); Android's "installed from" / installer-source attribution is supplied by the installing host package and cannot be renamed from inside an APK. The in-app Settings Studio now displays the full brand signature `BFB.AI` / `Built For Benefits`. Need a screenshot of the exact install screen if the word ChatGPT is not the installer-source attribution.
- User reports Android Back exits CALC instead of navigating back. Added native OnBackPressedDispatcher interception and a JS navigation handler: close Settings first, stop active microphone/speech, return from non-standard tabs to the calculator, and only then allow app exit.
- User reports Settings Studio controls stopped responding. Added safer opening with visible error reporting, explicit pointer/touch interaction on the settings sheet, and regression coverage. Physical verification still pending.
- User reports spoken output sounds musical/repetitive and recording remains imperfect. Reworked native TTS to serialize utterances, stop previous output, use speech audio attributes, prefer a matching installed voice, and resolve only after utterance completion. Recognition still requires user-side symptom details and physical testing.
- No new APK has been delivered for this batch yet; build and regression status pending.


## Brand signature clarification — 2026-12-11 17:28 UTC
- User explicitly confirmed the exact in-app signature casing as `BFB.Ai`.
- The app product/display name remains exactly `CALC`; `BFB.Ai` is the signature only.
- The Settings Studio footer now uses `BFB.Ai` (case-sensitive) with the user-approved tagline `Built For Benefits`.
- The installer-source label `ChatGPT` shown by Android beneath CALC is not the app signature and is controlled by the host installer package; an APK cannot rewrite it.
- Run 170 (`c59bba3da545eb4d9c69df4b2ded99fdbfe6551c`) succeeded and produced `CALC-v0.1.170-debug`; this build predates the final `BFB.Ai` casing correction.
- User clarified microphone recognition is intermittent: speech is captured, but transcription accuracy is inconsistent. Recognition-quality tuning remains open; do not treat this as a microphone permission or total capture failure.


## Recognition accuracy refinement — 2026-12-11 17:30 UTC
- User clarified the microphone captures speech but transcription quality is intermittent, rather than failing every time.
- Updated the app recognition flow: when Android returns candidates that the calculator's voice-command parser cannot interpret, it now tries the alternate bilingual recognition path and merges unique candidates before giving up. Valid native commands are accepted immediately to avoid unnecessary duplicate listening.
- This is a targeted reliability improvement, not proof of improved accuracy on every device or language service. Physical-device tests remain NOT_TESTED.


## User-requested compact navigation and voice controls — 2026-12-11 19:40 UTC
- Replaced the full-width Standard / Scientific / Converter / Tools / History tab strip with a compact top bar: mode dropdown, direct Tools shortcut, and Settings button beside the CALC title.
- Mode selection remains available for Standard, Scientific, Converter, and History; Tools opens directly from its dedicated top-bar button.
- Added a persistent Settings Studio preference to show or hide the microphone and spoken-result speaker controls together. Existing voice capability remains intact when hidden.
- Added ambiguity protection for voice alternatives: if recognition returns multiple distinct valid interpretations (for example, competing numbers), CALC does not silently execute one; it asks the user to repeat the command.
- This guard reduces accidental wrong calculations but does not prove improved speech-to-text accuracy. Device testing in Arabic and English is still NOT_TESTED.
- Android CI continues to use the fixed debug keystore file debug-signing.keystore.b64 decoded to $HOME/.android/debug.keystore before assembleDebug. This is a stable debug signing identity in the workflow, not a release signing key. A previously installed APK signed with a different certificate may require one final uninstall before migrating to this stable identity; subsequent builds using this same key should update in place.
- Security follow-up: the debug keystore is currently tracked in a public repository. Do not rotate it casually because that breaks update compatibility. Move it to a protected GitHub Actions Secret in a controlled migration; the available GitHub connection cannot create repository Actions secrets, so this cannot be completed from the current integration.


## Graphing and device-inspired skins — 2026-12-11
- Added persistent CALC / iPhone-inspired / Samsung One UI-inspired interface skin selection. Skins affect presentation only and remain independent of the user's appearance mode, accent, finish, font, and calculator behavior.
- Added a dedicated Graphing mode with safe offline sampling through the existing strict expression parser (no eval), support for x-based functions and implicit multiplication, configurable X/Y ranges, automatic Y scaling, and DEG/RAD angle selection.
- Graphing supports expressions such as x^2, sin(x), and 2x+1. This first graphing foundation plots a single function; derivatives, roots, intersections, inequalities, parametric/polar plots, and multi-function overlays are not included in this batch.
- Regression tests and Android debug build are triggered by the source commit. Physical-device visual verification remains NOT_TESTED until exercised on Android hardware.


## Graphing expansion — multi-function plotting (2026-12-11)
- Graphing mode now accepts up to five independent x-based functions, one per line (or separated by semicolons), and plots them together with distinct line colors and a legend.
- Automatic Y scaling considers all plotted series together; manual X/Y bounds and DEG/RAD remain supported.
- Safe sampling continues to use the strict offline expression parser and does not execute arbitrary code.
- Automated verification and Android debug CI are pending. Multi-function plotting is source-implemented but has not yet been visually verified on a physical device.


## Lock-screen launch investigation — 2026-12-11
- The project includes an Android Quick Settings tile intended to launch CALC, and the generated manifest marks MainActivity as showWhenLocked/turnScreenOn.
- Root cause found in the tile service: while locked, it attempted to start MainActivity using getApplicationContext().startActivity(), which Android background-activity-launch restrictions can reject.
- Replaced that path with TileService.startActivityAndCollapse (PendingIntent overload on Android 14+, Intent overload on older versions), preserving the existing show-on-lock-screen manifest behavior.
- The launch path is source-corrected and regression-covered; physical verification from the lock screen remains NOT_TESTED. Lock-screen privacy behavior (basic calculator only vs unlock-first) still requires the user's preference.


## Tablet layout redesign — 2026-12-11
- User reported the current tablet presentation was visually poor and requested a substantially more professional redesign, a larger calculation display, and smaller keypad buttons.
- Updated the responsive presentation layer only: wider tablet canvas, larger display and typography, compact keypad styling, and a dedicated landscape split layout that gives the display its own large column while keeping the keypad organized beside it.
- Portrait tablets retain a larger result panel above a denser keypad. Calculation/parser behavior, voice flows, graph engine, navigation actions, and persisted settings are not intentionally changed.
- Automated tests/build and physical tablet verification are pending; do not claim the new appearance is validated until the new APK is installed and checked in portrait and landscape.


## Repository cleanup and latest verified build — 2026-12-11 20:00 UTC
- Active branch remains `feature/smart-tools-foundation`; `main` remains untouched.
- Removed the obsolete root `build-apk.yml`; `.github/workflows/build-apk.yml` is now the only Android APK build workflow.
- Hardened `.gitignore` for local environment files, signing material, generated APK/AAB/class/log files, local Gradle properties, and IDE state. CI-generated `www/`, `android/`, and `assets/` remain excluded from source control.
- Recursive branch-tree inspection found no committed APK or signing-keystore file; the active workflow obtains signing material from protected Actions secrets.
- Latest verified build before this cleanup: workflow run 206, commit `5aad67412108a2e0ef14a8f13765b28934de25a7`, successful JavaScript regression suite and Android debug build; artifact `CALC-v0.1.206-debug`. The APK was downloaded and delivered separately. The cleanup changes have not yet been built.
- Dependency audit from run 206 reported 4 moderate, 0 high, and 0 critical findings in the build-only `@capacitor/assets` dependency chain (`node-html-parser`, `css-select`, `css-what`); npm reported no automatic fix. The workflow has since been hardened to fail on high/critical findings or an invalid audit report while retaining moderate findings as warnings. This does not certify the dependency tree as vulnerability-free.
- Physical-device verification and user acceptance of the tablet redesign remain NOT_TESTED.


## CI asset validation — 2026-12-11
- Latest CI hardening makes remote font downloads fail loudly on HTTP errors, retries transient failures with bounded timeouts, and verifies the downloaded font files are non-empty before Android packaging. Workflow run 208 completed successfully after this change: regression tests, font checks, Android debug build, and artifact upload all passed.


## Application shell modularization — 2026-12-11
- Extracted the 42 KB inline application IIFE from `index.html` into `app.js`; the HTML shell is now about 43.6 KB instead of 85.6 KB.
- Kept all five standalone engines loaded before `app.js`, preserving their global initialization order and the existing IIFE boundary.
- Updated the canonical Android workflow to copy `app.js` into `www/` alongside the HTML and engine files.
- Updated regression tests to inspect the combined shell/application source and added a syntax/load-order check for the external application script.
- GitHub Actions run 232: JavaScript regression suite passed; Android debug build was still running at the time of this state update. Do not call the APK build successful until the run completes.
- `main` remains source-identical for the six affected test files; all feature work is on `feature/smart-tools-foundation`.


## CSS extraction — 2026-12-11
- Extracted the complete 36,188-character embedded style block verbatim into `styles.css`; `index.html` now links it as an external stylesheet and contains no inline style block.
- Kept the CSS rule order, responsive media queries, design tokens, font-face declarations, and relative font URLs unchanged.
- Updated Android workflow triggers for `*.css` and packages `styles.css` into `www/` beside `index.html` and `app.js`.
- Updated six HTML/application regression suites to include the extracted CSS source and strengthened the syntax/asset test to verify the stylesheet link and key CSS declarations.
- GitHub Actions workflow 241 completed successfully on commit `f86d11d5ad737825f08eedee060be3d8bccd15ab`: JavaScript regression suite, Android debug build, and both artifact uploads passed. Artifact `CALC-v0.1.241-debug` is available (6,069,790 bytes; SHA-256 digest recorded by GitHub as `8998b13d9b1d68523a29dd72f320c35efd43fdff0e8f4c34c543b88701f0b77b`). The run's source commit is an ancestor of the current feature branch; subsequent commits only update continuity documentation. Device/WebView visual parity remains NOT_TESTED.


## Resource-loading and frontend performance review — 2026-12-11
- Static review after CSS extraction: `styles.css` is approximately 35.3 KB; it has no `@import`, uses four local packaged font files with `font-display: swap`, and contains 11 responsive media queries.
- `index.html` loads the six classic scripts at the end of the body in the existing dependency order; `styles.css` is linked from the head. No inline scripts/styles remain.
- `app.js` contains no runtime `fetch()` or hard-coded HTTP(S) requests, no `eval`/`new Function`, no recurring interval, and only short-lived toast/TTS initialization timers. Core resources are packaged locally for offline use.
- No safe, measurable reason was found to minify CSS/JS, rewrite the cascade, or remove selectors in this pass. The stylesheet contains many `!important` declarations; changing them without rendered visual regression evidence would be risky.
- npm audit in workflow 241 remains 4 moderate / 0 high / 0 critical findings in the build-only `@capacitor/assets` dependency chain; npm reported no automatic fix. This remains a tracked dependency-maintenance item, not a runtime app vulnerability finding.
- Next validation: inspect actual WebView loading/rendering and test on phone/tablet; CI does not establish visual or interaction parity.


## Accessibility regression fix — CI verified (2026-12-11)
- Added bilingual accessible names to converter value/unit controls (`vA`, `uA`, `vB`, `uB`) through `aria-label` updates whenever the UI language changes.
- Added regression coverage for converter accessible names, associated graph labels, keyboard focus styles, reduced-motion support, and safe-area styling.
- Workflow 244 passed all JavaScript tests, Android debug build, and both artifact uploads. Artifact: `CALC-v0.1.244-debug` (6,069,928 bytes; SHA-256 `025597527f0a7484af861d6ccd9fb92a758a8b997e1719f717138787aff68ebe`).
- Physical screen-reader testing and device verification remain NOT_TESTED.


## Settings dialog keyboard accessibility — CI verified (2026-12-11 20:46 UTC)
- Settings dialog now saves the element that opened it, moves keyboard focus to the close control on opening, marks the background application inert and hidden from assistive technology, and restores the background and prior focus on closing.
- Added Escape-to-close behavior and a Tab/Shift+Tab focus trap within the dialog; the fallback focus target is the Settings button if the original opener is no longer connected.
- Added regression tests for dialog semantics, initial focus, background inertness, forward/reverse focus trapping, focus restoration, and Escape handling; updated the existing navigation/settings regression assertions.
- GitHub Actions workflow 249 succeeded on feature/smart-tools-foundation at commit 4f26aae1d568750ae1e65e000e73384ffe3e6d4b: JavaScript regression suite, Android debug build, and artifact uploads all passed.
- Debug artifact: CALC-v0.1.249-debug, 6,070,445 bytes; SHA-256 77e8010ddf77463c0b110873a3bc5d24e65b7048fcccc5a65ab30c07b49a1de7.
- Workflow: https://github.com/Mohammedazizhedia/CALC-2-Claude/actions/runs/48871931877
- Physical keyboard navigation and TalkBack behavior remain NOT_TESTED on Android hardware; source-level automated checks do not establish complete accessibility conformance.
- main remains unchanged at 974289718e0cccd0271743f6be2f2ee45f1f1aa4.


## Bilingual accessible names — CI verified (2026-12-11 21:41 UTC)
- Added Arabic/English accessible names for the primary mode menu, Settings close control, and graph canvas; names update through the existing language application routine.
- Added regression coverage for both language dictionaries and dynamic aria-label assignment.
- GitHub Actions workflow 254 succeeded: JavaScript regression suite, Android debug build, and both artifact uploads passed.
- Debug artifact: `CALC-v0.1.254-debug`, 6,070,860 bytes; SHA-256 `0e627abf5b688e508c5c4516566bf6d53c4b101e46cd9ba056f754bdeca4dc56`.
- Workflow: https://github.com/Mohammedazizhedia/CALC-2-Claude/actions/runs/48881421730
- Physical screen-reader and Android device verification remain NOT_TESTED.
- main remains unchanged at 974289718e0cccd0271743f6be2f2ee45f1f1aa4.


## Choice-control selected-state accessibility — validation pending (2026-12-11 22:30 UTC)
- Added `aria-pressed` state to settings segmented controls, accent choices, converter categories, and Smart Tools categories; selected state follows the same state used for the visual active class.
- Added regression assertions for all five control families. JavaScript regression suite passed in workflow 256; Android debug build and artifact upload are still pending.
- Source commit: fb60482e3c9659e6652e3023305ed1a877cbe169; test commit: 931d33ee674badb19e34736072f1dc1f84a5a3fa.


## Verified accessibility-state build — 2026-12-11 22:38 UTC
- Workflow 256 completed successfully on `feature/smart-tools-foundation`; run: https://github.com/Mohammedazizhedia/CALC-2-Claude/actions/runs/48889503003.
- JavaScript regression suite, Android debug build, and both artifact uploads completed successfully.
- Debug artifact: `CALC-v0.1.256-debug`, 6,070,894 bytes; artifact SHA-256: `e0886c192b240c9781b667269bc2ed4bc1d9f346c3d6b65e165dd191df71ced5`.
- Source/test commit for this batch: `931d33ee674badb19e34736072f1dc1f84a5a3fa`; CI success verifies the code at that commit.
- Selected-state accessibility is implemented for settings segmented controls, accent choices, converter categories, and Smart Tools categories. TalkBack/device verification remains NOT_TESTED.


## Verified accessibility refinement — Workflow 259 (2026-12-11 22:42 UTC)
- Workflow 259 completed successfully on `feature/smart-tools-foundation`: https://github.com/Mohammedazizhedia/CALC-2-Claude/actions/runs/48891147657.
- JavaScript regression suite, Android debug build, and both artifact uploads succeeded.
- Added visible `:focus-visible` indicators for buttons, role buttons, inputs, selects, and textareas, plus 48px minimum touch sizing for key navigation/category controls and 48px microphone/speaker controls.
- Added regression assertions for focus indicators and touch sizing. The first test attempt exposed an overly strict regex in the new test (not an app build defect); the assertion was corrected and the rerun passed.
- Artifact: `CALC-v0.1.259-debug`, 6,071,132 bytes; SHA-256 `78411b999617695e4eda7a1e899c6d238ff7e0437064487c87888ac134d5bb2b`.
- Physical device, TalkBack, actual touch comfort, and keyboard-navigation checks remain NOT_TESTED.


## Verified accessibility refinement — Workflow 261 (2026-12-11 22:54 UTC)
- Workflow 261 completed successfully on `feature/smart-tools-foundation`; run: https://github.com/Mohammedazizhedia/CALC-2-Claude/actions/runs/48892917775.
- JavaScript regression suite, Android debug build, and both artifact uploads succeeded.
- Added Arabic/English accessible names to calculator keypad actions, including the icon-only backspace key; labels refresh when the application language changes.
- Debug artifact: `CALC-v0.1.261-debug`, 6,071,467 bytes; SHA-256 `9dd1b38fa897a3923360686bcd51db4910cff95752032e216226fa0cb862c34b`.
- Physical TalkBack, actual keypad announcement quality, and device operation remain NOT_TESTED.


## Verified angle-mode accessibility — Workflow 263 (2026-12-11 23:24 UTC)
- Workflow 263 completed successfully on `feature/smart-tools-foundation`: https://github.com/Mohammedazizhedia/CALC-2-Claude/actions/runs/48897421348.
- JavaScript regression suite, Android debug build, and both artifact uploads succeeded.
- Added localized Arabic/English accessible names and `aria-pressed` degree/radian state for the scientific keypad angle toggle and graph angle toggle; state refreshes when toggled or language changes.
- Debug artifact: `CALC-v0.1.263-debug`, 6,071,596 bytes; SHA-256 `db4a7f4688e1f283d07d493cbdc15925741fb64fc82a54933b3d5b5cc0f2aa62`.
- Physical TalkBack and device verification remain NOT_TESTED.

## Accessibility batch — Workflow 265 (2026-12-11)
- Added localized Arabic/English accessible names for scientific keypad functions: trigonometric and inverse-trigonometric functions, parentheses, π, Euler's constant, logarithms, square root, powers, factorial, reciprocal, and exponential functions.
- Unknown keys retain the existing raw-value fallback rather than receiving a fabricated label.
- Added regression assertions for representative localized function labels and fallback behavior.
- Workflow 265 (`48899471063`) completed successfully: JavaScript regression suite passed, Android debug build succeeded, and artifacts uploaded.
- Debug APK artifact: `CALC-v0.1.265-debug`, 6,071,785 bytes. GitHub artifact archive digest: `sha256:cceebf08851ead48455fa908082253cddc0d69734d5b930a4d8448e3bc644552` (this is the artifact archive digest, not a separately extracted APK digest).
- Physical TalkBack, device rendering, and actual tablet/phone interaction remain NOT_TESTED.
- Active branch remains `feature/smart-tools-foundation`; `main` was not modified. At verification, `main` was `974289718e0cccd0271743f6be2f2ee45f1f1aa4`; feature branch comparison: 418 ahead, 12 behind (diverged).

## Verified localized control-label regression build — Workflow 266 (2026-12-11)
- Added regression coverage confirming the existing localized accessible names for Settings, Tools shortcut, microphone, converter swap, and converter input/unit controls remain present.
- Workflow 266 (`48899890478`) completed successfully on `feature/smart-tools-foundation`: JavaScript regression suite passed, Android debug build succeeded, and both artifacts uploaded.
- Debug artifact: `CALC-v0.1.266-debug`, 6,071,794 bytes; GitHub artifact archive digest `sha256:30f36a53c57bd92d3f7f07ad556a3cc16fb3fffa8b945e5535766f5377bee43c`.
- This test-only batch confirms the existing bilingual control-label implementation remains covered; no user-facing control behavior was changed in this batch.
- Physical TalkBack and device-level verification remain NOT_TESTED.


## Root-finding engine and verified debug build — Workflow 270 (2026-12-12)
- Added and regression-tested `findRoots(expression, options)` in `graph-engine.js`: sampled sign-change detection with bisection refinement.
- Coverage includes polynomial roots (`x^2-4`), degree-mode `sin(x)` roots, rejection of a tangent discontinuity, and invalid range/tolerance inputs.
- Preserved the original `tests/graph-engine.test.js` suite and appended root-finding tests after review caught an earlier test-file replacement mistake. The corrected commit is `d1620a4c0bc0c0c154d14b6194c52265e46d2dc9`.
- Workflow 270 (`48962696702`) ultimately completed successfully: JavaScript regression suite, Android debug build, and both artifact uploads passed. The first build attempt was rate-limited by Maven Central (HTTP 429); retrying the failed job succeeded without source changes.
- Debug APK artifact: `CALC-v0.1.270-debug`, 6,072,228 bytes; GitHub artifact archive digest `sha256:6698ab7495c4d6bb5caefb415c6446f8c249396747b71b0ed7bcf323f9dfac23`.
- Root finding is currently an engine API; integration into the visible graph UI is not yet verified. Physical-device, TalkBack, and graph interaction tests remain NOT_TESTED.
- Active branch remains `feature/smart-tools-foundation`; `main` remains at `974289718e0cccd0271743f6be2f2ee45f1f1aa4` and was not modified. Current comparison: 431 commits ahead, 12 behind (diverged).

## Figma visual integration — 2026-12-12
- Figma design file: https://www.figma.com/design/utXWymQzN0RW1gcWVI2J0t
- Generated a new editable vector CALC app mark in Figma (node `6:73`): midnight navy tile, teal mathematical arc/key grid, warm amber equals bars.
- Replaced repository `icon.svg` with the exported Figma vector geometry. Existing Android build workflow already rasterizes this SVG into the launcher asset; package ID and debug signing identity are unchanged.
- Updated seven existing mobile brand marks across calculator, graph, smart tools, settings, light-theme calculator, converter, and history concepts to use the new icon. The tablet concept remains to be updated in Figma because the Figma MCP Starter-plan call limit was reached; the mobile concepts were screenshot-checked after the proportional-scale correction.
- Integrated the design direction into the app shell: branded header, history shortcut, standard/scientific segmented switch, four-item bottom navigation, updated dark/light CALC palette, and refined keypad/display surfaces. Calculation engines and domain behavior were not changed.
- Added regression coverage for the Figma icon contract and navigation hierarchy. Workflow 278 JavaScript regression suite passed; Android build is still pending at the time of this update. No APK is claimed until artifact upload is verified.
- Device screenshot/installation and tablet runtime validation remain NOT_TESTED.

### Visual integration build verification — workflow 278
- Workflow run: https://github.com/Mohammedazizhedia/CALC-2-Claude/actions/runs/48982763456
- Run number: 278; head commit `d222b7768cd558b423237ae8b5882a79897d5d99`.
- JavaScript regression suite: PASS (87 tests, 87 passed).
- Android Build: PASS; both artifact upload steps: PASS.
- Debug APK artifact: `CALC-v0.1.278-debug`, artifact ID `16619783585`, 4,707,549 bytes ZIP; archive digest `sha256:aea9d28a893ef5c853921c50835121e3b9c84f00487a442a3e96cd74652419cb`.
- Downloaded and extracted APK: `/mnt/data/calc278/CALC-v0.1.278-debug.apk` (5,325,414 bytes). APK archive contains Android launcher mipmap resources; extracted xxxhdpi foreground icon visually matches the new CALC vector mark.
- Installation and runtime validation on user devices remain NOT_TESTED.

### Responsive UI repair — workflow 281 (2026-12-12)
- Commit: `9add0eab1979a1c86be695ff3d4c1a80007cd7d7`.
- Corrected viewport sizing so the calculator screen, standard/scientific key grids, and bottom navigation share the available height; navigation is in normal flex flow rather than fixed over the keypad.
- Removed the redundant pseudo-header; compacted header and display on short viewports; added landscape tablet layout.
- Settings sheet now has bounded viewport height, internal scrolling, sticky settings header, and compact row spacing.
- Added `icon.svg` to the Capacitor web asset copy step so the app header's brand image resolves.
- Workflow 281: JavaScript regression suite PASS; Android Build PASS; APK and package-lock artifact uploads PASS.
- Debug APK artifact `CALC-v0.1.281-debug`, ID `16619819789`, ZIP 4,710,191 bytes; extracted APK `/mnt/data/calc281/CALC-v0.1.281-debug.apk`, 5,327,346 bytes.
- APK archive inspection confirms `assets/public/icon.svg` and Android launcher mipmap resources are packaged. Device installation, settings persistence interaction, and actual viewport rendering remain NOT_TESTED.

### High-contrast theme, compact calculator navigation, Figma icon v2 and lock-screen launch — 2026-12-12
- New Figma AI-generated editable icon node `9:73`: turquoise orbital loop around a keypad, champagne-gold keys, electric-blue glint, midnight navy tile. Exported SVG replaces repository `icon.svg`; the same mark is now applied to seven mobile Figma brand marks and the tablet rail mark. The mobile calculator concept now has a one-row header, no brand wordmark/tagline while calculating, five footer destinations with Scientific beside Standard, and hidden footer text labels while calculating.
- `styles.css` / `app.js`: stronger light-mode semantic tokens and darker output/result/help text across calculator, graph, converter, tools, history and settings; one-row header; five-column bottom navigation; hide brand copy and footer labels in `std`/`sci` modes while retaining icons/actions.
- `index.html` / `app.js`: removed the separate header mode switch and wired Scientific as a first-class footer destination. `selectMode` now highlights the actual selected nav item.
- `native/android/MainActivity.java`: enables `setShowWhenLocked(true)` and `setTurnScreenOn(true)` on API 27+, with legacy window flags on older devices. It deliberately does not call `requestDismissKeyguard`; the phone remains locked. Workflow validates matching activity manifest attributes. Quick Settings tile remains the system-authorized launch route.
- Regression suite on workflow 291: PASS. Android build is still running; no APK artifact is confirmed yet. Run: https://github.com/Mohammedazizhedia/CALC-2-Claude/actions/runs/48986819528
- Physical-device validation is still required, especially secure lock-screen interaction and OEM Quick Settings policy. Android may require enabling Quick Settings access from lock screen in device settings.

### Approved CALC prism icon and final packaging correction — 2026-12-12
- User explicitly approved the new violet prism launcher identity. `icon.svg` is the canonical source and Capacitor Assets generates Android launcher resources from it.
- The initial PNG verification failed because the workflow compared a literal escaped string instead of the PNG signature bytes. Fixed to compare `bytes.fromhex('89504e470d0a1a0a')`; the generated image itself was produced by Sharp as a 1024x1024 PNG.
- Regression tests now assert the approved violet/graphite/lime palette and reject the previous icon palette.
- Commit with corrected workflow: `b2a3f930111b5df17c1bc1635d3015389a4be489`; regression test commit: `e204c8e101e022c7b55c97481fc82e3af87fd765`.
- No APK for the approved icon is confirmed yet. The latest workflow run lookup has not returned a run for the corrected commit. Do not distribute the older v0.1.291 artifact as the approved-icon build.


### Lock-screen Quick Settings verification hardening — 2026-12-12
- Reviewed the existing Android implementation: `CalculatorQuickTileService` is declared in the generated manifest by the build workflow; Android 14+ uses immutable `PendingIntent` with `startActivityAndCollapse(PendingIntent)`, older versions use the Intent overload; `MainActivity` uses `setShowWhenLocked(true)` and `setTurnScreenOn(true)` without dismissing the keyguard.
- Added regression assertions for TileService registration, permission/action, API-specific launch paths, and non-dismissal of keyguard. Test commit: `bd0016758f9897d0cfc0da4ee40ec607c105cb35`.
- Device verification remains required. The OEM/device must permit Quick Settings while locked; CALC cannot override a device policy that hides or disables the shade on the lock screen.
- The requested restoration of the previous Figma visual design has not yet been ported to the app. Preserve the current one-row header, footer, and approved violet prism launcher icon during that work.


## 2026-12-12 — Figma defaults, settings persistence, and lock-screen launch correction
- Figma calculator frame `3:23` remains the visual reference; retain the current brand/header/footer structure and approved violet prism launcher icon.
- Default appearance is now `system`, following Android's light/dark preference; the default accent is the Figma teal palette rather than amber. Explicit light/dark choices remain available.
- The voice-controls preference now hides the microphone, speak action, and voice-status row together.
- Quick Settings tile now checks `TileService.isLocked()`; while keyguard is showing it launches the safe calculator Activity directly from the TileService, as Android guidance specifies. On an unlocked device it retains the API-appropriate collapse launch.
- Automated regression coverage added for these behaviors. Physical-device lock-screen verification and the resulting Debug APK are still pending; do not claim lock-screen success until tested on the target device.

### Android Debug build verification — workflow 314 (2026-12-12)
- Commit: `3014374dfcb39dcb0b7704704a981be7a0ba8b1d` on `feature/smart-tools-foundation`; `main` was not modified.
- Workflow run 314 completed successfully: JavaScript regression step PASS; Gradle `assembleDebug` PASS; `:app:validateSigningDebug` PASS; both artifact uploads PASS.
- Debug artifact: `CALC-v0.1.314-debug`, artifact ID `16641417921`, ZIP size 4,955,266 bytes; archive SHA-256 `9bc7aa6534c0b5075dbb2de21b936aaf9600d804dc2496313df787e85155e8ba`.
- Extracted APK: `CALC-v0.1.314-debug.apk`, 5,592,198 bytes. Workflow sets application ID `com.mohammed.calculator`, versionCode `314`, versionName `0.1.314`, and requires protected debug signing secrets. Device installation/runtime and independent APK signature verification remain NOT_TESTED.
- Build log reports Gradle deprecation warnings for future Gradle 9 compatibility; no build failure.
- Run: https://github.com/Mohammedazizhedia/CALC-2-Claude/actions/runs/49032751308
- Exact JavaScript regression totals from the workflow log: **99 tests, 99 passed, 0 failed**.


## Canonical branch and responsive correction — 2026-12-19
- **Canonical/default branch: main.** It now points to 160fcf1480ef2f3c1363ba076ca411bf13defd71, the promoted feature/smart-tools-foundation revision plus the responsive sizing correction and regression guard.
- The previous main tip (fbe263d072dd88c7de63948772b17ef0880d45f8) is preserved at archive/main-before-promotion-2026-12-19; its font assets and test-only commits were not destroyed.
- feature/smart-tools-foundation remains as a temporary compatibility branch at the same promoted revision. The tests/premium-ui.test.js branch contains no independent product feature; retain it until final branch cleanup.
- Root cause of oversized controls: late, high-specificity theme CSS overrode earlier responsive rules, including .screen flex sizing and .k typography based on 5vmin. This made the keypad scale with large tablet viewports.
- Added a final responsive sizing authority after all legacy theme rules: bounded display height, compact key typography, touch-sized but non-oversized controls, portrait tablet layout, landscape split layout, and short-landscape adjustments. Added a regression assertion that guards the final cascade.
- CI run 336 passed: JavaScript regression suite, Android debug build, and artifact upload. Artifact CALC-v0.1.336-debug, ID 17309437460, ZIP size 4,959,174 bytes, SHA-256 bc76bfa979d6fbf8bccadb1499f448586ceb3007434e59984bc1c5f87fdd94c5. Run: https://github.com/Mohammedazizhedia/CALC-2-Claude/actions/runs/50487172371
- Source/CI status is VERIFIED. Physical phone/tablet visual comparison, touch-feel, and real-device orientation/split-screen behavior remain NOT_VERIFIED; do not mark the design fully accepted until checked on devices.
- Feature inventory retained: standard/scientific calculation, strict expression engine, Arabic/English voice input and TTS, graphing, unit conversion, Smart Tools (percentage, increase/decrease, discount, tax, profit/margin, target-margin pricing, installments, date arithmetic), history, theme/settings, and Android Quick Settings/lock-screen integration.
- No extra product feature was proven from the small legacy CALC repository or the source-unindexed KIMI-CALC repository during this pass. Do not port unverified code. Keep the old repositories untouched pending a source-level parity review.


## Layout revision in progress — 2026-12-19
- Working branch: `feature/standard-display-and-top-menu`, based on the latest `main` checkpoint.
- Standard mode now allocates approximately twice the portrait height to the display, increases the display column in landscape, and reduces key size/typography.
- Section navigation is moved from the bottom bar to a dropdown adjacent to History; the bottom bar no longer consumes layout space.
- Automated verification: 104/104 JavaScript tests passed; Android Debug APK build and artifact upload succeeded in Actions run 339.
- APK: `CALC-v0.1.343-debug.apk` (5,595,530 bytes; SHA-256 `53bb02bdc0beb83c5af7f6066ea77657f2f729e9c2c3a20864049c57e8879287`).
- Physical-device visual validation and user acceptance remain pending.


## Latest UI follow-up — 2026-12-19
- Branch: `feature/standard-display-and-top-menu`.
- Changes: wider mode menu without duplicate History, gear-shaped Settings icon, larger Standard key labels with tighter spacing, explicit Scientific portrait row sizing, and full-height Scientific landscape grid.
- Automated workflow status: pending for commit `05a16447c4c750384dafdbd28a2a7f0ddc601178`.
- Physical-device visual validation: NOT_TESTED.

- Regression-test correction: the Settings icon assertion now checks the actual SVG gear path rather than expecting a circle element. Fresh CI verification pending.

## Validation update — 2026-12-19
- CI run #350: SUCCESS (`50495130713`). Regression suite: 108 passed / 0 failed.
- Android debug build: SUCCESS; APK artifact `CALC-v0.1.350-debug` (`17312214390`).
- APK SHA-256: `9db99790810bbebbaf944ab53233a2d84824e1c83791d975be877ae87a486cf1`.
- Branch remains `feature/standard-display-and-top-menu`; PR #2 is open and mergeable. Physical-device visual/touch validation is still pending.


## UI corrective pass — 2026-12-19
- Active branch: `feature/standard-display-and-top-menu`.
- Scope: closed header selector width, actual keypad size, pure-white theme parity, and scientific display height/unused-space correction.
- Source and regression assertions updated; awaiting CI. Physical-device verification remains pending.


## Corrective pass v2 — 2026-12-19
- Corrected header selector sizing against the actual header DOM.
- Standard keypad sizing now applies across portrait and landscape.
- Expanded white-accent styling across the complete CALC skin instead of only the screen and keypad.
- Regression assertions added; fresh CI and device validation pending.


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
