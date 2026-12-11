# Changelog

## Unreleased
- Recorded the user's explicit visual-design decision: only the design created in the very first CALC-specific conversation is approved; all later proposals are unapproved.
- Marked visual redesign blocked until the exact first-conversation design artifact is recovered and compared. No substitute design may be invented or silently adopted.
- Applied the BFB.AI v5.0 Lean Operational Profile to CALC as a Tier 2 project, retaining only relevant quality, security, testing, localization and adaptive-layout controls.
- Kept the existing lightweight architecture and continuity documents; did not add unrelated framework infrastructure or high-risk financial-ledger controls.
- CI initializes the Android app display label as CALC.
- CI creates a versioned artifact filename: `CALC-v0.1.<run>-debug.apk`.
- Added a version footer to Settings Studio; CI injects the same `0.1.<run>` value used by Android versionName.
- Run 124 completed successfully as an Android debug build; this is not visual acceptance or device verification.
- Preserved the existing application ID and debug signing identity; no signing-key rotation or destructive migration was performed.
- Consolidated the app icon source to the assistant-created `icon.svg`.
- Removed conflicting root-level icon variants `icon-background.png`, `icon-foreground.png`, and `icon-only.png`.
- Physical-device validation, visual acceptance, APK metadata verification and secure signing-material migration remain outstanding.

## Existing functionality
- Arabic-first standard/scientific calculator with strict parser and no `eval`.
- Arabic/English voice-command parser and Android speech recognition integration.
- Offline Smart Tools for percentage, discount, VAT/tax, profit/margin, installments, and date arithmetic.
- Eight-category unit converter and persistent recent calculation history.
- Regression tests and Android debug build workflow.
