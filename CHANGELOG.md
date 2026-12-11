# Changelog

## Unreleased
- Applied the BFB.AI v5.0 Lean Operational Profile to CALC as a Tier 2 project, retaining only relevant quality, security, testing, localization and adaptive-layout controls.
- Kept the existing lightweight architecture and continuity documents; did not add unrelated framework infrastructure or high-risk financial-ledger controls.
- CI now initializes the Android app display label as CALC.
- CI now creates a versioned artifact filename: `CALC-v0.1.<run>-debug.apk`.
- Added a version footer to Settings Studio; CI injects the same `0.1.<run>` value used by Android versionName.
- Run 122 passed regression tests and Android debug assembly; its artifact contains `CALC-v0.1.122-debug.apk`.
- Preserved the existing application ID and debug signing identity; no signing-key rotation or destructive migration was performed.
- Consolidated the app icon source to the assistant-created `icon.svg`.
- Removed conflicting root-level icon variants `icon-background.png`, `icon-foreground.png`, and `icon-only.png`.
- Kept Android launcher icon generation sourced from the single SVG via Sharp and Capacitor Assets.
- Recorded that Run 118 was not accepted as the requested visual restoration; broader UI recovery remains open.
- Physical-device validation, visual acceptance, next-build metadata verification and secure signing-material migration remain outstanding.

## Existing functionality
- Arabic-first standard/scientific calculator with strict parser and no `eval`.
- Arabic/English voice-command parser and Android speech recognition integration.
- Offline Smart Tools for percentage, discount, VAT/tax, profit/margin, installments, and date arithmetic.
- Eight-category unit converter and persistent recent calculation history.
- Regression tests and Android debug build workflow.
