# Current execution gate — 2026-12-19

- [x] Correct the scientific landscape layout with an explicit full-height display/keypad grid and complete 4-row/5-row key matrices.
- [x] Add a light-canvas in-app logo variant with identical CALC prism artwork and automatic appearance switching.
- [x] Keep the Android launcher identity canonical and add generated-resource checks.
- [x] Cache npm and font inputs to reduce repeated CI setup time.
- [x] Audit tracked repository contents; retain only CALC source, native integrations, assets, tests and project documentation.
- [x] Add the project README and update continuity records.
- [ ] Pass fresh CI for the latest branch head (tests, Android build, launcher resource checks).
- [ ] Verify landscape layout and light-theme icon on the physical device; keep PR #2 unmerged until accepted.

---

# CALC Roadmap

## Engineering profile
- [x] Classify CALC as BFB.AI Tier 2 (Standard / Moderate) and apply the Lean Operational Profile.
- [x] Keep framework governance proportional; use existing project continuity files rather than adding unused templates or infrastructure.
- [x] Preserve the simple offline-first architecture and existing package identity.

## Phase 0 — Stabilize the baseline
- [x] Select CALC-2-Claude as the primary development baseline.
- [x] Keep development isolated on `feature/smart-tools-foundation`; leave `main` untouched.
- [x] Add regression tests for calculation, Smart Tools, converter, date boundaries, and voice parsing.

## Phase 1 — Offline calculation features
- [x] Standard/scientific calculator with strict parser and no `eval`.
- [x] Percentage, increase/decrease, discount, VAT, profit/margin, and target-margin tools.
- [x] Installment estimate with explicit assumptions.
- [x] Date/duration calculations with leap-day and month-end handling.
- [x] Recent calculation history with restore and deletion.
- [x] Converter engine separated from the app shell.

## Phase 2 — Implement the user's approved visual reference (active)
- [x] Recover the exact visual reference from the user's Dropbox link.
- [x] Obtain the user's explicit approval to adopt that exact image as the sole design authority.
- [x] User authorized a new assistant-designed visual direction when the original Dropbox image pixels could not be accessed; use the generated night-sky concept as the working design brief.
- [ ] Identify presentation-only files/components to change; preserve domain logic and data behavior.
- [x] Implement the approved new visual direction in the existing presentation layer with centralized dark theme tokens and responsive layouts.
- [ ] Preserve Arabic RTL and English LTR, voice, history, converter, Smart Tools and all existing functionality.
- [ ] Run all JS regression tests and Android debug build.
- [ ] Validate rendered screens on phone and tablet; check contrast, text scaling, keyboard, landscape and touch targets.
- [ ] Obtain user visual confirmation before marking design complete.
- [x] Keep the assistant-created `icon.svg` as the sole authored app-icon source.
- [x] Remove competing root-level icon PNG variants.
- [x] Generate Android launcher/adaptive icons from the SVG during CI.
- [x] Set Android display label to CALC in the CI project initialization.
- [x] Give each CI APK a versioned, product-named artifact filename.
- [x] Add the CI-generated version string to the Settings Studio footer.
- [ ] Inspect the APK's launcher resources and verify the generated icon matches `icon.svg`.
- [ ] Verify rendered app label and in-app version footer on a device.
- [ ] Verify voice recognition and TTS on actual Android devices.

### 2026-12-12 — visual correction follow-up
- [x] Audit the CSS cascade and identify legacy gold rules conflicting with the current navy/teal visual direction.
- [x] Apply a scoped navy/teal visual correction to the default CALC dark skin without changing calculator/domain logic.
- [x] Add targeted regression assertions for palette, raised key surfaces, active navigation and settings selection.
- [x] Obtain GitHub Actions run #310; JavaScript regression suite passed.
- [x] Complete Android debug build in Actions run #310.
- [x] Inspect Debug APK archive and verify embedded navy/teal CSS assets.
- [ ] Compare rendered app against approved Figma frame on emulator/physical device.
- [ ] Obtain physical-device confirmation for lock-screen Quick Settings tile behavior.
- [ ] Inspect the resulting debug APK and compare the rendered screen against the approved Figma frame.
- [ ] Obtain physical-device confirmation before marking the visual work complete.
 
## Phase 3 — Consolidation and release readiness
- [ ] Complete feature comparison against CALC and KIMI-CALC.
- [ ] Verify a restorable backup before retiring old repositories.
- [ ] Install and validate a debug APK on real Android devices.
- [ ] Verify phone/tablet layouts, landscape, split-screen, interruption and resume behavior.
- [ ] Review dependency audit findings and resolve/block on material vulnerabilities.
- [ ] Move the debug signing material to protected Actions Secrets through a safe, verified migration; do not rotate the key casually.
- [ ] Archive or delete superseded repositories only after parity and verification.

## Install/update reliability
- [x] Add a stable DEBUG-only signing identity for future CI builds.
- [x] Set monotonic Android versionCode/versionName on each CI build.
- [ ] Verify APK signature fingerprint and version metadata.
- [ ] Establish a safe one-time migration path from previous ephemeral debug signatures.

## Current execution status
The Dropbox reference remains unavailable at pixel level, but the user explicitly authorized a fresh assistant-designed direction. Initial premium night-sky styling is committed on the feature branch. JavaScript regression, Android CI, and physical-device visual validation remain pending; do not equate source commit or CI success with user acceptance.


## Phase 2 corrective batch — user feedback (2026-12-11)
- [x] Set Android product display name to exactly `CALC`; preserve application ID.
- [x] Add BFB.AI textual signature to the in-app version footer.
- [x] Add pure-black and pure-white appearance modes.
- [x] Add standard / matte / glossy finish controls for the active color system.
- [x] Add native Android TTS integration with browser fallback.
- [x] Improve Arabic/English native recognition fallback paths.
- [ ] Run JS regression tests and Android debug build for this corrective batch.
- [ ] Install on Android phone/tablet and test Arabic recognition, English recognition, Arabic TTS, English TTS, permission denial, and missing voice-data behavior.
- [ ] Confirm exact BFB signature artwork/wording if a graphic logo or expanded tagline is required; current implementation uses the concise BFB.AI text mark.


## Haptic feedback
- [x] Add native Android haptic feedback bridge without requesting vibration permission.
- [x] Add tap, success, and error feedback semantics.
- [x] Add persistent Arabic/English enable/disable control.
- [ ] Verify behavior and system-setting compliance on supported Android phone/tablet hardware.


## User clarification corrective batch — 2026-12-11 17:00 UTC
- [x] Set product identity to exactly CALC in the HTML title, app header, and Android build initialization.
- [x] Keep BFB.AI as the exact in-app signature; do not expand or rename it.
- [x] Move Black and White out of the Light/Dark mode selector and into the accent palette.
- [x] Keep Standard, Matte, and Glossy finish choices independent of accent and appearance mode.
- [x] Add explicit black/white surface, key, text, control, and border contrast overrides.
- [x] Make the native haptic bridge report when Android did not perform the requested feedback instead of always resolving success.
- [x] Make native TTS wait briefly for Android engine initialization and check locale voice availability before speaking.
- [ ] Run full JavaScript regression suite and Android debug build for this corrective batch.
- [ ] Inspect APK metadata to verify app label CALC and signature/artifact metadata.
- [ ] Test Arabic voice commands, English voice commands, Arabic TTS, English TTS, and haptics on the user's physical device; all remain NOT_TESTED until then.
- [ ] If Android shows "Installed from ChatGPT", explain this is installer-source attribution controlled by Android, not the app's product name or editable APK publisher field.


## Verification record — Run 160 (2026-12-11)
- [x] JavaScript regression suite — 53 passed, 0 failed.
- [x] Android debug APK build.
- [x] Android build workflow verifies application manifest label is CALC.
- [x] Extracted APK and confirmed CALC appears in its Android resource table.
- [ ] Decode and independently inspect final APK manifest/signing metadata with Android build tools.
- [ ] Install on the user's device and verify update behavior and displayed app name.
- [ ] User confirms Pure Black/Pure White rendering and all three finishes.
- [ ] User verifies Arabic/English speech input, Arabic/English spoken output, and haptic feedback on-device.


## 2026-12-11 17:19 — navigation, settings, voice output and brand follow-up
- [x] Add native Android back interception; Settings closes before tab navigation, and app exit is last resort.
- [x] Return from History/Tools/Converter/Scientific tab to Standard calculator on Back.
- [x] Stop active recognition or speech when Back is pressed.
- [x] Harden Settings Studio opening and expose an actionable error if initialization fails.
- [x] Ensure the settings sheet and panel accept pointer/touch interaction.
- [x] Add full in-app BFB.AI / Built For Benefits signature.
- [x] Serialize TTS output, stop previous utterance, set speech audio attributes, select an installed language voice, and track utterance completion.
- [ ] Run JS regression tests and Android debug build for this batch.
- [ ] User confirms settings controls respond and Android Back stays inside CALC.
- [ ] User confirms whether ChatGPT appears as installer-source attribution or as a field within the install dialog; APK cannot rewrite Android's installer package attribution.
- [ ] Ask user to identify the remaining microphone symptom (wrong transcript, delayed result, repeated transcript, or no recognition) before choosing a targeted recognition fix.
- [ ] Physical test Arabic/English TTS for natural speech without duplicate playback.


## 2026-12-11 17:28 — confirmed signature and intermittent recognition
- [x] Confirm exact in-app signature casing with user: `BFB.Ai`.
- [x] Keep product name `CALC` independent from the BFB.Ai signature.
- [x] Record Android installer-source attribution limitation (`ChatGPT` beneath CALC is not APK-controlled).
- [ ] Rebuild after the final signature-casing update and rerun regression tests.
- [ ] Improve intermittent speech-to-text accuracy without regressing Arabic/English recognition.
- [ ] Physical-device verification of Back navigation, all Settings controls, TTS naturalness/duplication, and speech recognition remains required.


## 2026-12-11 17:30 — intermittent speech recognition quality
- [x] Add parser-aware detection of unusable native recognition candidates.
- [x] Retry through the alternate Arabic/English recognition path only when native candidates do not form a valid CALC voice command.
- [x] Merge unique native and fallback candidates so either language service can supply a usable transcript.
- [ ] Verify Arabic and English speech on the user's Android device, including mixed-language speech and noisy environments.


## 2026-12-11 19:40 — compact navigation, voice controls and signing continuity
- [x] Replace the full-width mode tabs with a compact dropdown beside the CALC title.
- [x] Add a direct Tools shortcut beside Settings.
- [x] Keep Standard, Scientific, Converter and History reachable from the dropdown.
- [x] Add a persistent setting to show/hide microphone and speaker controls.
- [x] Prevent automatic execution when speech alternatives contain multiple distinct valid interpretations.
- [ ] Run regression suite and Android debug build for this batch.
- [ ] Verify compact layout and dropdown behavior on phone and tablet.
- [ ] Test Arabic/English recognition, especially numbers and mixed-language names, on-device.
- [x] Confirm CI decodes the same fixed debug keystore before each debug build.
- [ ] Move the debug signing key from the public repository into protected Actions Secrets without changing its certificate; the current GitHub connector cannot write Actions secrets.
- [ ] If the installed app has a certificate different from the fixed CI key, perform a one-time uninstall/reinstall migration; verify all later APKs update in place.


## Phase 4 — Graphing calculator and interface skins (2026-12-11)
- [x] Add independently selectable CALC, iPhone-inspired, and Samsung One UI-inspired interface skins.
- [x] Persist selected skin locally without changing the calculation engine or user-selected accent/finish settings.
- [x] Add a dedicated Graphing mode reachable from the compact mode menu.
- [x] Plot safe x-based expressions offline using the existing strict expression parser; do not use eval or remote plotting services.
- [x] Support X range, optional manual Y range, automatic Y scaling, and DEG/RAD angle mode.
- [ ] Add multi-function overlays, derivative/tangent analysis, roots and intersections, and a coordinate inspection tool.
- [ ] Run full JavaScript regression suite and Android debug build.
- [ ] Verify graph readability, responsive behavior, and both skins on phone/tablet in light and dark appearance.


## Graphing calculator expansion — 2026-12-11
- [x] Plot up to five functions simultaneously with distinct colors and a legend.
- [x] Auto-scale Y using all plotted functions together.
- [ ] Add numerical root finding, curve intersections, and derivative/tangent analysis with accuracy/conditioning limits.
- [ ] Add tap-to-inspect coordinates and graph zoom/pan controls.
- [ ] Validate graph rendering on phone and tablet in light/dark modes and both device skins.


## Lock-screen Quick Settings launch reliability — 2026-12-11
- [x] Replace background-context Activity launch from the CALC Quick Settings tile with the system-authorized TileService launch API (PendingIntent overload on Android 14+, Intent overload on older versions).
- [ ] Verify tile launch from locked and unlocked states on the user's Android device; CI cannot prove keyguard behavior.
- [ ] Confirm whether lock-screen mode should expose only the basic calculator or require unlocking before showing app content.


## Tablet-first interface redesign — 2026-12-11
- [x] Expand the app canvas to use the tablet's available width instead of the narrow phone-style maximum width.
- [x] Enlarge the calculation/result display area and improve expression/result typography.
- [x] Reduce keypad button visual weight, corner radius, and label size while preserving clear touch targets.
- [x] Use a landscape tablet split layout: large calculation display on one side and compact keypad on the other.
- [x] Keep portrait tablet layout vertically balanced, with a larger display and denser keypad.
- [ ] Run regression tests and Android debug build for the redesign.
- [ ] Verify actual Huawei/Android tablet rendering in portrait and landscape; screenshots/device verification remain pending.


## Repository hygiene — 2026-12-11
- [x] Make CI font downloads fail safely on HTTP errors and verify required font assets before packaging.
- [x] Inspect the complete active-branch file tree and identify the canonical Android build workflow.
- [x] Remove the obsolete root-level build workflow that duplicated and conflicted with the GitHub Actions build.
- [x] Expand ignore rules for local secrets, signing files, generated packages/build output, and IDE state.
- [x] Update project state, changelog, and technical audit with the cleanup and its verification boundaries.
- [x] Run the full regression suite and Android debug build after cleanup (workflow run 208 succeeded).
- [ ] Review current npm audit advisories and resolve material findings without unreviewed major-version upgrades.
- [ ] Perform a follow-up unused-code/dependency review using test and runtime evidence; do not delete feature modules based only on static suspicion.


## Application maintainability — 2026-12-11
- [x] Extract the large inline application IIFE into a dedicated `app.js` file while preserving classic-script execution and engine load order.
- [x] Update Android packaging to include the extracted application script.
- [x] Update regression tests to validate the external script, application syntax, and existing behavior references.
- [x] JavaScript regression suite passed in GitHub Actions run 232.
- [ ] Confirm Android debug build and artifact upload for run 232.
- [ ] Consider CSS extraction as a separate, independently tested follow-up; preserve cascade order and responsive overrides.


## Application maintainability — follow-up
- [x] Extract CSS into `styles.css` without changing rule order, media queries, tokens, or font paths.
- [x] Add CSS packaging and workflow path triggers.
- [x] Update regression coverage for external stylesheet and app script.
- [x] Confirm JavaScript regression suite and Android debug build for CSS extraction (workflow run 241 succeeded; debug artifact uploaded).
- [ ] Perform browser/WebView visual checks on phone and tablet before claiming visual equivalence; CI success does not replace device rendering checks.
- [ ] Review performance and resource loading; avoid claiming extraction alone improves runtime speed.


## Frontend resource-loading review — 2026-12-11
- [x] Verify stylesheet and application script are loaded as local packaged assets after extraction.
- [x] Check CSS imports, font-face declarations, responsive breakpoints, and runtime network references.
- [x] Confirm no recurring JavaScript interval timer or dynamic code execution (`eval` / `new Function`) is present in the application shell.
- [x] Retain CSS cascade unchanged because minification/cascade cleanup has no demonstrated benefit without visual regression evidence.
- [ ] Verify actual WebView rendering, font loading, responsiveness, and interaction on phone and tablet.
- [ ] Reassess the four moderate build-tool npm advisories when upstream fixes become available.


## Accessibility follow-up — 2026-12-11
- [x] Add bilingual accessible names to all four converter controls.
- [x] Add regression tests for converter labels, graph input labels, focus visibility, reduced motion, and safe-area styling.
- [x] Verify the fix with successful JavaScript tests and Android debug APK build (workflow 244).
- [ ] Verify with an actual screen reader (TalkBack) on Android phone and tablet; automated DOM/source checks are not a substitute.


## Settings dialog keyboard accessibility — 2026-12-11
- [x] Move focus into the Settings dialog when opened and restore focus to its opener when closed.
- [x] Keep background application content inert and hidden from assistive technology while the dialog is open.
- [x] Support Escape-to-close and contain Tab/Shift+Tab navigation within the dialog.
- [x] Add regression tests for dialog semantics, focus behavior, background state, and Escape handling.
- [x] Verify JavaScript tests, Android debug build, and artifact upload in workflow 249.
- [ ] Manually verify keyboard operation and TalkBack announcements on Android phone and tablet.


## Bilingual accessible names — 2026-12-11
- [x] Localize primary mode menu accessible name in Arabic and English.
- [x] Localize Settings close control accessible name in Arabic and English.
- [x] Localize graph canvas accessible name in Arabic and English.
- [x] Add regression assertions for dictionary entries and dynamic aria-label assignment.
- [x] Verify JavaScript tests, Android debug build, and artifact uploads in workflow 254.
- [ ] Verify announcements and navigation using TalkBack on Android phone and tablet.


## Choice-control selected-state accessibility — 2026-12-11
- [x] Expose selected/unselected state for settings segmented controls.
- [x] Expose selected/unselected state for accent choices.
- [x] Expose selected/unselected state for converter categories.
- [x] Expose selected/unselected state for Smart Tools categories.
- [x] Add regression assertions for all control families; JavaScript tests passed in workflow 256.
- [x] Confirm Android debug build and artifact upload in workflow 256 (success; `CALC-v0.1.256-debug`, 6,070,894 bytes).
- [ ] Manually verify announcements and state changes with TalkBack on Android phone and tablet.


## Workflow 256 verification — 2026-12-11
- [x] JavaScript regression suite passed.
- [x] Android debug APK build passed.
- [x] Both workflow artifacts uploaded successfully.
- [x] Record artifact SHA-256: `e0886c192b240c9781b667269bc2ed4bc1d9f346c3d6b65e165dd191df71ced5`.
- [ ] Manually verify announcements and selected-state changes with TalkBack on Android phone and tablet.


## Workflow 259 verification — 2026-12-11
- [x] JavaScript regression suite passed.
- [x] Android debug APK build passed.
- [x] Both workflow artifacts uploaded.
- [x] Keyboard focus and touch-target CSS assertions passed.
- [ ] Verify keyboard navigation and TalkBack on physical Android phone/tablet.
- Artifact `CALC-v0.1.259-debug`; 6,071,132 bytes; SHA-256 `78411b999617695e4eda7a1e899c6d238ff7e0437064487c87888ac134d5bb2b`.


## Calculator keypad accessibility — 2026-12-11
- [x] Add localized Arabic/English accessible names for keypad actions, including icon-only backspace.
- [x] Refresh keypad accessible names when application language changes.
- [x] Add regression assertions for localized key names and relocalization.
- [x] Verify JavaScript regression suite, Android debug build, and artifact uploads in workflow 261.
- [ ] Verify announcements and keypad navigation with TalkBack on Android phone and tablet.
- Artifact `CALC-v0.1.261-debug`; 6,071,467 bytes; SHA-256 `9dd1b38fa897a3923360686bcd51db4910cff95752032e216226fa0cb862c34b`.


## Angle-mode accessibility — 2026-12-11
- [x] Localize accessible names for scientific keypad and graph DEG/RAD controls.
- [x] Expose degree/radian selection with `aria-pressed` and keep both controls synchronized.
- [x] Refresh accessible state and labels after language/mode changes.
- [x] Add regression coverage and verify workflow 263 JavaScript tests, Android debug build, and artifact uploads.
- [ ] Verify announcements and mode changes using TalkBack on Android phone and tablet.
- Artifact `CALC-v0.1.263-debug`; 6,071,596 bytes; SHA-256 `db4a7f4688e1f283d07d493cbdc15925741fb64fc82a54933b3d5b5cc0f2aa62`.

## Accessibility verification — Workflow 265 (2026-12-11)
- [x] Add localized accessible names for scientific keypad functions and constants.
- [x] Preserve a safe fallback label for unknown keypad values.
- [x] Add regression tests for representative Arabic/English labels and fallback.
- [x] Pass JavaScript regression suite and Android debug build in Workflow 265.
- [x] Upload versioned debug APK artifact `CALC-v0.1.265-debug` (6,071,785 bytes).
- [ ] Test scientific keypad labels with TalkBack on a physical Android phone/tablet.
- [ ] Verify spoken labels and focus order in both Arabic and English on-device.

## Workflow 266 verification — 2026-12-11
- [x] Add regression coverage for localized names on Settings, Tools, microphone, converter swap, and converter value/unit controls.
- [x] Pass JavaScript regression suite.
- [x] Pass Android debug APK build and upload versioned artifact `CALC-v0.1.266-debug` (6,071,794 bytes).
- [ ] Verify spoken labels and focus traversal using TalkBack on a physical Android phone/tablet.


## Root-finding engine — Workflow 270 (2026-12-12)
- [x] Implement sampled root detection with bisection refinement in the graph engine.
- [x] Cover polynomial roots, degree-mode trigonometric roots, tangent discontinuities, and invalid options with regression tests.
- [x] Preserve the pre-existing graph-engine tests alongside the new cases.
- [x] Pass JavaScript regression suite and Android debug build in Workflow 270.
- [x] Upload debug artifact `CALC-v0.1.270-debug` (6,072,228 bytes; archive digest `sha256:6698ab7495c4d6bb5caefb415c6446f8c249396747b71b0ed7bcf323f9dfac23`).
- [ ] Integrate root-finding results into the graph UI after reviewing the existing graph interaction model.
- [ ] Verify graph UI behavior and accessibility on physical Android phone/tablet.

## Visual identity integration — 2026-12-12
- [x] Generate distinctive editable CALC vector icon in Figma.
- [x] Apply new icon to repository launcher source and seven mobile Figma concepts.
- [x] Integrate branded header, history shortcut, standard/scientific switch, and bottom navigation into app shell.
- [x] Align default dark/light palette with Figma visual direction.
- [x] Add regression assertions; JavaScript suite passed in workflow 278.
- [ ] Verify Android build and downloadable debug APK artifact for workflow 278.
- [ ] Update tablet concept's brand mark when Figma MCP call quota is available.
- [ ] Validate rendered layout and interactions on an Android phone and tablet; CI is not device verification.

### Build verification — workflow 278
- [x] JavaScript regression suite passed (87/87).
- [x] Android debug APK built and artifact uploaded (`CALC-v0.1.278-debug`, artifact ID `16619783585`).
- [x] Extracted APK and visually checked generated Android launcher foreground resource against the Figma icon.
- [ ] User device installation and runtime validation.
- [ ] Update tablet Figma concept brand mark when Figma MCP quota is available.

## Responsive UI repair — 2026-12-12
- [x] Reflow bottom navigation into normal layout so it no longer overlays keypad rows.
- [x] Fit standard/scientific key grids into remaining viewport height.
- [x] Compact header and display for short screens; remove redundant pseudo-header.
- [x] Make settings sheet viewport-bounded and internally scrollable.
- [x] Package `icon.svg` in the Capacitor web assets.
- [x] Workflow 281 tests, Android build, and artifact uploads succeeded; APK extracted and inspected.
- [ ] Install Build 281 on phone/tablet and validate portrait/landscape, settings interactions, and visual layout.

## Visual and lock-screen fixes — 2026-12-12
- [x] Generate and export a second distinct Figma CALC launcher icon; apply it to phone and tablet design marks.
- [x] Compact header to one row and move Scientific beside Standard in footer.
- [x] Hide brand wordmark and footer labels during calculator use while preserving icon controls.
- [x] Strengthen light-theme contrast tokens and secondary/result text across all app sections.
- [x] Add Activity showWhenLocked/turnScreenOn behavior without dismissing keyguard; validate manifest in build.
- [x] Workflow 291 JavaScript regression suite passed.
- [ ] Verify Android build and downloadable debug APK artifact.
- [ ] Test launch and keypad interaction from secure lock screen on the user's device; verify OEM lock-screen Quick Settings policy.
- [ ] Visually validate light theme on every screen and phone/tablet orientations.

## Approved prism icon — final packaging
- [x] User approval recorded for the violet prism identity.
- [x] Correct PNG signature check in the build workflow.
- [x] Add regression test for approved icon palette and prevention of old palette regression.
- [ ] Confirm a new successful Android debug build and APK artifact for the approved icon.
- [ ] Install and verify launcher icon, all screens/settings, and secure lock-screen tile behavior on the user's device.


## Lock-screen access and previous Figma design restoration
- [x] Verify TileService registration, binding permission, QS_TILE action, API 34 PendingIntent path, legacy Intent path, and Activity showWhenLocked/turnScreenOn flags in regression tests.
- [ ] Run tests and Android Debug build for commit `bd0016758f9897d0cfc0da4ee40ec607c105cb35` and verify artifact.
- [ ] Restore previous Figma visual design across app screens while retaining current one-row header, footer, and approved prism launcher icon.
- [ ] Test Quick Settings access while locked on the user's physical device; OEM lock-screen shade policy may require enabling it in device settings.


### Verification still required — Figma / lock screen
- [x] Use Android system theme by default (light/dark), while retaining manual overrides.
- [x] Use Figma teal accent as the default and keep the approved violet prism app icon.
- [x] Wire voice-controls visibility to the actual microphone/speak/status UI.
- [x] Launch the calculator directly from TileService when keyguard is showing; use collapse launch while unlocked.
- [ ] Run the full regression suite and build a Debug APK.
- [ ] Verify Quick Settings access while locked on the user's actual device/OEM. If Quick Settings are disabled on the lock screen by device policy, user must enable that system option; app code cannot override it.

## Build 314 — verified CI Debug package (2026-12-12)
- [x] Fix footer brand text regression (`BFB.Ai` and `Built For Benefits`) in `index.html`.
- [x] JavaScript regression step passed in workflow 314.
- [x] Android `assembleDebug` and Gradle debug signing validation passed.
- [x] Upload and extract `CALC-v0.1.314-debug.apk` (5,592,198 bytes; artifact ZIP 4,955,266 bytes).
- [x] Confirm workflow metadata configures package `com.mohammed.calculator`, versionCode `314`, and versionName `0.1.314`.
- [ ] Install on target Android device and exercise core calculator, scientific, tools, history, settings, voice, and lock-screen flows.
- [ ] Independently verify APK signature and inspect runtime behavior on phone/tablet.
- [ ] Resolve Gradle deprecation warnings before Gradle 9 migration.
- Artifact ID `16641417921`; archive SHA-256 `9bc7aa6534c0b5075dbb2de21b936aaf9600d804dc2496313df787e85155e8ba`.
- Run: https://github.com/Mohammedazizhedia/CALC-2-Claude/actions/runs/49032751308
- Regression result: **99/99 passed** (0 failures), confirmed from the workflow log.


## Current authoritative checkpoint — 2026-12-19
- [x] Promote the active CALC implementation to the canonical main branch.
- [x] Preserve the former main history at archive/main-before-promotion-2026-12-19.
- [x] Diagnose the oversized-key issue: late theme CSS overrode responsive sizing and used viewport-minimum typography that grew excessively on large screens.
- [x] Add a final compact responsive layer for phones, tablet portrait, tablet landscape, desktop, and short landscape windows.
- [x] Add a regression test preventing oversized tablet/desktop keypad typography from returning.
- [x] Verify JavaScript regression suite and Android debug build in Actions run 336.
- [ ] Install the resulting APK and compare actual rendering on a phone and tablet in portrait, landscape, and split-screen.
- [ ] Review the remaining legacy CSS layers and consolidate them into one maintainable visual system after device comparison.
- [ ] Complete source-level comparison of CALC and KIMI-CALC; no unverified code is to be ported.
- [ ] After device verification, retire redundant branches while keeping the pre-promotion archive.


## User layout revision — 2026-12-19
- [x] Move calculator section navigation from the footer into a compact dropdown beside History in the top bar.
- [x] Remove the footer navigation's reserved screen space while retaining its mode-selection behavior and accessibility menu controls.
- [x] Give Standard mode a doubled portrait display allocation and a wider landscape display column.
- [x] Reduce Standard keypad key footprint and numeral typography to preserve a balanced reading/keypad hierarchy.
- [x] Run JavaScript regression tests and Android debug build for this layout revision (Actions run 339: 104/104 tests passed; APK build and upload succeeded).
- [ ] Validate portrait, landscape, tablet and short-height layouts on physical devices; visual acceptance remains pending.


## 2026-12-19 — Calculator layout refinement follow-up
- Widened the top mode dropdown and increased item typography; removed History from the dropdown because the dedicated History shortcut already exists.
- Replaced the Settings control's adjustment-style glyph with a recognizable gear icon.
- Standard mode: increased keypad label size while reducing gaps and slightly increasing key fill within each cell.
- Scientific portrait: explicitly allocated four rows to scientific functions and five rows to primary keys, with a controlled separator to prevent overlap.
- Scientific landscape: made the display and both keypad groups stretch through the available calculator height instead of leaving unused vertical space.
- Automated regression coverage added for all requested layout behaviors. Device rendering and touch validation remain pending until the user tests the APK.

- Follow-up CI initially exposed an overly specific test assertion for the new gear SVG; the assertion was corrected to validate the actual gear path. A fresh full run is pending.

- **Automated validation completed:** GitHub Actions run #350 (`50495130713`) passed: 108 tests, 0 failures; Android debug APK build and both artifact uploads succeeded. APK artifact: `CALC-v0.1.350-debug` (artifact `17312214390`). Physical-device visual/touch validation remains the final acceptance gate.


## 2026-12-19 — Corrective UI pass
- Correct the closed header mode trigger width, restore full-cell keypad sizing with larger key labels, preserve CALC visual styling in pure-white accent mode, and fill the scientific display allocation.
- Regression coverage added; CI and physical-device verification pending.


## 2026-12-19 — Corrective pass v2
- Tightened the selector to the actual closed header trigger and applied a fixed, responsive width there.
- Standard keypad cells now fill their grid slots in both orientations, with larger labels.
- White accent now recolors the complete active CALC skin, including header actions, mode menu, screen, keys, and settings surfaces.
- Fresh CI and physical-device verification remain pending.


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
