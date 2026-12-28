# CALC — Changelog

## v0.2.0 — Graph overhaul, Precision redesign & architecture cleanup (2026-12-24)
- **Expression & Graph Engine**: Replaced fragile regex `x` replacement with an AST compiler (`compile()`), fixing `x*x`, `x+x`, `x-x`, `x/x`, `x^x`, `x(x+1)`, `2x+x`, `xsin(x)`, and `ex`. Added scientific notation parsing (`1e-3`, `2.5E+3`), `|x|` balanced bars, `sqrt`/`cbrt`/`abs`/`exp`/hyperbolic functions, `y=`/`f(x)=` assignment stripping, pole/discontinuity jump detection, IQR auto-Y scaling, nice axis ticks, and partial per-series error isolation.
- **Interactive Graph Studio (`src/js/graph-ui.js`)**: Forced canvas `direction = 'ltr'` to prevent flipped negative axis numbers in Arabic RTL, added `ResizeObserver`, smooth viewport edge clamping, pan/wheel/pinch zoom, crosshair trace tooltip, toggleable root markers, legend visibility toggles, quick presets, and PNG export.
- **Visual Identity Redesign**: Unified *Precision Instrument* graphite & optical teal identity with new canonical dark/light SVG marks, modular CSS (`src/styles/`), tabular numerals, cleaner finishes and skins, and scoped landscape keypad grid rules.
- **Bug fixes**: Fixed Smart Tools raw `ar|en` pipe labels and duplicate `months` key, fixed `toExpr` global minus replacement, synced DEG/RAD toggle with Graph Studio, switched history restore to `selectMode('std')`, and removed duplicate key in `voice-command-engine.js`.
- **Repository & Process Optimization**: Reorganized source under `src/`, scripts under `scripts/`, and state/roadmap docs under `docs/`; added `.editorconfig`, `npm run dev`, `npm run check`, `npm run build`, and `npm run verify`; streamlined `.github/workflows/build-apk.yml`.

## v0.1.368 — Accepted baseline (2026-12-19)
- Corrected scientific calculator landscape geometry with a full-height display and independently sized scientific/numeric key grids.
- Preserved the portrait layout correction and improved short-landscape sizing.
- Added a light-canvas in-app brand mark that preserves the canonical purple prism artwork.
- Kept the Android launcher identity canonical and added generated-resource checks.
- Optimized CI setup by caching npm dependencies and downloaded font assets.
- Refreshed README, project state, release roadmap and architecture decisions.
- CI #368: JavaScript regression suite passed; Android debug build and artifact upload succeeded.
- PR #2 merged into main after user acceptance of the remaining visual checks.

## Earlier milestones
- Standard and scientific calculator with strict expression parsing.
- Offline Smart Tools and unit conversion engines.
- Function graphing.
- Arabic/English voice commands and spoken results.
- Local calculation history and appearance/language preferences.
- Android haptics and Quick Settings integration.

## Future proposals
Deferred feature proposals are tracked in FUTURE_ROADMAP.md; they are not included in v0.1.368.
