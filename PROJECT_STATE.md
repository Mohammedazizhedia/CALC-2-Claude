# CALC Project State

## Canonical development baseline
- Primary repository: `Mohammedazizhedia/CALC-2-Claude`
- Baseline branch: `main`
- Active development branch: `feature/smart-tools-foundation`
- Product direction: Arabic-first, bilingual (Arabic/English), offline-capable smart calculator.
- Existing delivery target: Android debug APK through GitHub Actions / Capacitor.

## Baseline capabilities observed
- Standard and scientific calculator modes.
- Expression parser implemented in JavaScript without `eval`.
- Arabic/English voice-command recognition and optional spoken-result output through the device text-to-speech engine.
- Unit converter: length, weight, temperature, speed, area, volume, time, and data. Conversion factors and affine temperature offsets are now isolated in `converter-engine.js` and covered by pairwise round-trip regression tests.
- Theme, accent color, font, and language preferences persisted in localStorage.
- Capacitor Android build workflow and speech-recognition plugin installation.

## Known correctness and engineering risks
- Expression parser does not consistently reject unmatched parentheses.
- Percentage handling is incomplete: the current parser's relative-percent branch does not match the way the percent token is consumed.
- The strict expression engine now has regression tests for precedence, right-associative powers, unary minus, relative percentages, malformed decimals/parentheses, implicit multiplication, division by zero, and scientific functions.
- Added persistent calculation history (up to 100 successful results), individual deletion, clear-all, and restore-to-calculator behavior. History uses a dedicated localStorage key and is separate from calculator preferences.
- Added a speak-result action with Arabic/English locale selection and graceful fallback when device TTS is unavailable.
- Date duration now uses month-end clamping for leap-day anniversaries; tests cover leap-day and month-end boundaries.
- Added a pinned `package.json` manifest, a generated lockfile artifact in CI, and `.gitignore` entries for generated Capacitor/Node outputs. The lockfile is now committed at the repository root. The Android build workflow consumes it with `npm ci --legacy-peer-deps`; a separate workflow regenerates and commits only `package-lock.json` when `package.json` changes.
- Added a `tar@8.1.7` npm override after the audit identified a high-severity transitive `tar` issue; the next build must confirm the override resolves it without breaking Capacitor.
- A separate offline Smart Tools engine now exists in `smart-tools.js`, with Node regression tests in `tests/smart-tools.test.js`.
- GitHub Actions run 37 completed successfully: JavaScript regression tests passed, Android `assembleDebug` succeeded, and the `calculator-apk` artifact was uploaded. This build predates the History workspace; the latest History changes require their own CI run.
- The workflow no longer unpacks archives or pushes commits during a build, and its GitHub token permission is read-only.
- The successful build reported 5 npm dependency vulnerabilities (4 moderate, 1 high); package pinning and dependency remediation remain open before release.
- Direct Capacitor packages are pinned to the 8.6.3 toolchain and speech recognition plugin 8.0.0; Capacitor Assets is pinned to 4.0.0. A committed lockfile and pinned font revisions are still required for full reproducibility.
- Converter values and labels need test coverage, especially temperature offsets and Egyptian feddan conversion.

## Working rules
1. Preserve existing functionality while making changes in small, reviewable batches.
2. Keep the current `main` branch unchanged during the foundation phase.
3. Do not delete the other CALC repositories until the consolidated app is verified.
4. Do not add network-dependent behavior to core calculator operations.
5. Treat financial outputs as estimates with clearly visible assumptions; never imply that an installment calculation is a bank quote.
6. Validate parser and converter logic before UI integration.
