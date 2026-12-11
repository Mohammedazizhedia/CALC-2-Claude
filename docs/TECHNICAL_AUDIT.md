# Technical Audit — Baseline

Date: 2026-12-11

## Scope
Reviewed the current `main` branch `index.html` and `.github/workflows/build-apk.yml`. This is a source-level audit; it is not a device test or a successful APK build.

## Architecture
- Single-page HTML application.
- CSS design tokens and responsive layouts embedded in `index.html`.
- JavaScript is wrapped in a single IIFE.
- Calculator parser is handwritten and avoids `eval`.
- Converter data and UI logic are embedded in the same script.
- Capacitor is initialized during the GitHub Actions build.

## Existing feature inventory
- Standard calculator.
- Scientific functions: trigonometry, inverse trigonometry, logarithms, square root, factorial, powers, constants.
- Arabic and English labels and voice command normalization.
- Speech recognition through Capacitor plugin when available, browser API fallback otherwise.
- Unit converter with eight categories.
- Theme mode, accent palette, font selection, language selection.
- Local preference persistence.

## Findings and fixes
1. **Parenthesis validation:** fixed by requiring every opening parenthesis and function call to close.
2. **Percentage semantics:** fixed; standalone percentages and relative addition/subtraction now have explicit behavior.
3. **Malformed input:** repeated decimals, trailing operators, empty arguments, and mismatched parentheses are rejected.
4. **Exponentiation:** right associativity and unary-minus precedence are covered by regression tests (`2^3^2` and `-2^2`).
5. **Strict parser:** the new `expression-engine.js` replaces the old permissive parser in the app shell.
5. **Converter:** add tests for affine temperature conversion, precision, invalid numeric input, and all unit factors.
6. **Build reproducibility:** workflow downloads fonts from external URLs on each run and creates a new Capacitor project during each build. Pinning dependencies and making the build deterministic should be a separate task.
7. **Workflow side effects:** the workflow commits extracted ZIP contents back into the repository. A build should not silently rewrite its source branch.

## Guardrails
- Do not replace the parser or UI wholesale before a test baseline exists.
- Keep changes isolated on `feature/smart-tools-foundation`.
- Do not remove existing voice, converter, themes, fonts, or scientific functions.
- Do not introduce live currency rates in the first Smart Tools release; add them only with a trustworthy data source, timestamp, and offline/stale-data behavior.
