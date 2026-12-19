# CALC

Arabic-first, bilingual (Arabic/English), offline-capable calculator for Android.

## Features
- Standard and scientific calculation with a strict expression parser (no `eval`).
- Function graphing, unit conversion, and offline Smart Tools.
- Arabic/English voice commands, spoken results, haptics and Android Quick Settings integration.
- Local calculation history and configurable appearance, typography and language.
- Responsive phone/tablet layouts with RTL and LTR support.

## Development
- Repository: https://github.com/Mohammedazizhedia/CALC-2-Claude
- Active correction branch: `feature/standard-display-and-top-menu`
- Android application ID: `com.mohammed.calculator` (stable; do not change without approval).
- Stack: Capacitor 8, JavaScript, CSS and native Android Java plugins.
- Node.js 22+, Java 21.

Install dependencies and run regression tests:

```bash
npm ci --legacy-peer-deps
npm test
```

GitHub Actions runs the regression suite, audits dependencies, builds the Android debug APK with the protected stable signing identity, generates launcher icons from `icon.svg`, verifies Android density resources and uploads a versioned artifact named `CALC-v0.1.<run>-debug`.

## Source map
| Path | Purpose |
|---|---|
| `index.html`, `styles.css`, `app.js` | App shell, UI and interaction |
| `expression-engine.js` | Safe expression parsing/evaluation |
| `voice-command-engine.js` | Arabic/English voice command parsing |
| `converter-engine.js` | Offline unit conversion |
| `graph-engine.js` | Function plotting |
| `smart-tools.js` | Offline practical calculation tools |
| `native/android/` | Speech, TTS, haptics, Activity and Quick Settings |
| `icon.svg`, `icon-light.svg` | Canonical dark/light in-app brand marks; same prism artwork |
| `IBMPlexSansArabic-Bold.ttf` | Bundled Arabic font required by the build |
| `tests/` | Engine, UI, accessibility and native integration regression tests |
| `docs/` | CALC-specific architecture and feature documentation |
| `PROJECT_STATE.md`, `ROADMAP.md`, `CHANGELOG.md` | Current state, closed work plan and history |

## Repository hygiene
Generated folders (`node_modules/`, `www/`, `android/`, `assets/`, build outputs), local IDE files and signing material are ignored. Do not commit generated APKs, keystores, passwords or local environment files.
