# CALC

Arabic-first, bilingual (Arabic/English), offline-first calculator for Android.

## Current baseline
- **Closed baseline:** CALC v0.1.368.
- **Primary branch:** main.
- **Application ID:** com.mohammed.calculator — keep stable unless a migration is explicitly approved.
- **Latest accepted source:** PR #2, merged into main.
- **Latest verified CI:** [Build #368](https://github.com/Mohammedazizhedia/CALC-2-Claude/actions/runs/50500973819).
- **Debug APK artifact:** CALC-v0.1.368-debug (download from the linked Actions run; artifact retention is time-limited).

## Features
- Standard and scientific calculator with a strict expression parser (no eval).
- Function graphing, unit conversion and offline Smart Tools.
- Arabic/English voice commands, spoken results, haptics and Android Quick Settings integration.
- Local calculation history and configurable appearance, typography and language.
- Responsive phone/tablet layouts with RTL and LTR support.
- Light/dark in-app brand mark variants with consistent prism artwork.

## Development
- Repository: https://github.com/Mohammedazizhedia/CALC-2-Claude
- Stack: Capacitor 8, JavaScript, CSS and native Android Java plugins.
- Node.js 22+, Java 21.

Install dependencies and run tests with: npm ci --legacy-peer-deps, then npm test.

GitHub Actions runs the JavaScript regression suite, dependency audit and Android debug build. The build uses protected GitHub Actions signing secrets, generates the Android launcher icon from icon.svg, checks generated launcher resources and uploads a versioned artifact.

## Source map
| Path | Purpose |
|---|---|
| index.html, styles.css, app.js | App shell, UI and interaction |
| expression-engine.js | Safe expression parsing/evaluation |
| voice-command-engine.js | Arabic/English voice command parsing |
| converter-engine.js | Offline unit conversion |
| graph-engine.js | Function plotting |
| smart-tools.js | Offline practical calculation tools |
| native/android/ | Speech, TTS, haptics, Activity and Quick Settings |
| icon.svg, icon-light.svg | Canonical launcher/dark and light in-app brand assets |
| IBMPlexSansArabic-Bold.ttf | Bundled Arabic font |
| tests/ | Engine, UI, accessibility and native integration tests |
| docs/ | CALC-specific architecture and decisions |
| PROJECT_STATE.md, ROADMAP.md, CHANGELOG.md | Current baseline, release closure and history |
| FUTURE_ROADMAP.md | Deferred proposals for later releases |

## Documentation

See [docs/README.md](docs/README.md) for the documentation index and [docs/REPOSITORY_AUDIT.md](docs/REPOSITORY_AUDIT.md) for the file-retention and build-reference audit.

## Reopening the project
The project is closed at the v0.1.368 baseline, not abandoned or locked. To continue, start from the latest main, review PROJECT_STATE.md, then select a bounded item from FUTURE_ROADMAP.md and create a new feature branch.

## Repository hygiene
Generated folders (node_modules/, www/, android/, assets/), build outputs, local IDE files and signing material are excluded. Do not commit generated APKs, keystores, passwords or local environment files.
