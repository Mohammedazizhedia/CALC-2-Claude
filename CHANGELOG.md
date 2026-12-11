# Changelog

## Unreleased
- Consolidated the app icon source to the assistant-created `icon.svg`.
- Removed conflicting root-level icon variants `icon-background.png`, `icon-foreground.png`, and `icon-only.png`.
- Kept Android launcher icon generation sourced from the single SVG via Sharp and Capacitor Assets.
- Recorded that Run 118 was not accepted as the requested visual restoration; broader UI recovery remains open.
- Stable DEBUG signing and monotonic version metadata are configured; validate the first fixed-key migration carefully.

## Existing functionality
- Arabic-first standard/scientific calculator with strict parser and no `eval`.
- Arabic/English voice-command parser and Android speech recognition integration.
- Offline Smart Tools for percentage, discount, VAT/tax, profit/margin, installments, and date arithmetic.
- Eight-category unit converter and persistent recent calculation history.
- Regression tests and Android debug build workflow.
