# CALC

Arabic-first, bilingual (Arabic/English), offline-first scientific calculator, interactive Graph Studio, unit converter, and Smart Tools for Android & Web.

## What's new in v0.2.0
- **Graph Engine & Studio overhaul**: AST-compiled variable evaluator (fixes `x*x`, `x+x`, `x-x`, `x/x`, `x^x`, `x(x+1)`, `2x+x`, `xsin(x)`, `ex`), scientific notation parsing (`1e-3`), `y=` / `f(x)=` stripping, `|x|` absolute value support, pole/discontinuity detection, robust IQR auto-scaling, nice axis ticks, LTR canvas axis rendering (fixes flipped `-10` labels in Arabic RTL), pan/zoom/pinch, interactive trace crosshair tooltip, root markers, legend visibility toggles, quick presets, and PNG export.
- **Redesigned Visual Identity**: Cohesive *Precision Instrument* graphite & optical teal design system across new canonical dark/light vector icons (`icon.svg` / `icon-light.svg`), modular CSS (`src/styles/`), tabular numerals, high-contrast Light/Dark/Pure Black/Pure White themes, Matte/Glossy finishes, and iPhone/Samsung skins.
- **Bug fixes**: Fixed Smart Tools raw `ar|en` pipe strings and duplicate `months` key, fixed `toExpr` global minus replacement, synchronized DEG/RAD between Scientific and Graph modes, fixed history restore dropdown sync, and fixed landscape keypad mode scoping.
- **Repository Reorganization & Process Optimization**: Clean `src/`, `scripts/`, `docs/`, `tests/`, `native/` layout with zero-dependency tooling scripts (`npm run dev`, `npm run check`, `npm test`, `npm run build`, `npm run verify`) and a streamlined CI workflow.

## Development

Requirements: **Node.js 22+** (Java 21 for Android APK builds).

```bash
npm ci --legacy-peer-deps
npm run verify   # static checks + full test suite + web build (www/)
npm run dev      # local preview at http://127.0.0.1:4173
```

## Source map

| Path | Purpose |
|---|---|
| `src/index.html` | Semantic app shell (Arabic RTL / English LTR) |
| `src/styles/` | Modular CSS (`tokens`, `base`, `calculator`, `graph`, `modules`, `settings`, `themes`, `responsive`) |
| `src/js/engines/` | Standalone engines (`expression-engine`, `graph-engine`, `converter-engine`, `smart-tools`, `voice-command-engine`) |
| `src/js/graph-ui.js` | Interactive canvas Graph Studio (pan, zoom, trace, roots, presets, export) |
| `src/js/app.js` | App shell, state, i18n, keypad, voice/TTS, history, settings, converter, tools |
| `src/assets/` | Bundled Arabic font (`IBM Plex Sans Arabic`) and canonical brand icons |
| `scripts/` | Build, static check, dev server, audit gate, and Android preparation scripts |
| `native/android/` | Capacitor 8 Android Java plugins (speech, TTS, haptics, Quick Settings) |
| `tests/` | Engine, graph, UI, accessibility, and Android integration test suite |
| `docs/` | Project state, roadmap, architecture decisions, and audit history |

## Identity & continuity
- **Application ID:** `com.mohammed.calculator` (preserved)
- **In-app signature:** `BFB.Ai · Built For Benefits`
- **CI:** `.github/workflows/build-apk.yml` runs `npm run verify`, then builds the signed debug APK via Capacitor 8 + Gradle.
