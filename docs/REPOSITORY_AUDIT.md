# CALC — Current Repository Audit

**Audit date:** 2026-12-19  
**Audited ref:** `main` after PR #2 merge and v0.1.368 acceptance  
**Purpose:** Verify repository hygiene, source retention, build dependencies and safe deletion candidates.

## Result

**No tracked source, test, asset, configuration or documentation file was proven unused. No tracked file was deleted in this audit.** The repository is already compact and CALC-only. Removing files based on names or age would risk breaking runtime behavior, Android packaging, regression coverage or project continuity.

## Canonical structure

| Area | Retained contents | Why it stays |
|---|---|---|
| Root app shell | `index.html`, `styles.css`, `app.js` | Loaded by the Android WebView; UI and application behavior |
| Calculation engines | `expression-engine.js`, `voice-command-engine.js`, `smart-tools.js`, `converter-engine.js`, `graph-engine.js` | Explicitly loaded by `index.html` and copied into the Android web bundle |
| Brand assets | `icon.svg`, `icon-light.svg` | Launcher source and theme-aware in-app brand mark; validated by tests/build |
| Font asset | `IBMPlexSansArabic-Bold.ttf` | Copied and validated by the Android build |
| Native Android | `native/android/**` | Copied into generated Android project and covered by integration tests |
| Tests | `tests/*.test.js` | All files are included by the canonical `node --test tests/*.test.js` command |
| Build/dependencies | `.github/workflows/**`, `package.json`, `package-lock.json` | CI build, lockfile synchronization and reproducible dependency installation |
| Documentation | `README.md`, root state/roadmap/changelog, `docs/**`, `FUTURE_ROADMAP.md` | User handover, architecture decisions, feature specification, historical audit and deferred work |

## Reference and build checks

- The six browser scripts referenced by `index.html` are all present in the tracked root.
- The canonical Android workflow copies all six scripts, both SVG brand assets, the HTML/CSS shell and required font into the generated `www/` bundle.
- The workflow copies `native/android/**` into the generated Android project.
- The CI test command includes every tracked test file under `tests/`.
- `package-lock.json` is required by `npm ci`; `sync-lockfile.yml` maintains it when the manifest changes.
- The Android project, web bundle, generated icon raster and downloaded font cache are build outputs, not source-of-truth files.

## Generated files and secrets

The existing `.gitignore` excludes generated `android/`, `www/`, `assets/`, `node_modules/`, Gradle/build output, local properties, APK/AAB files, logs, IDE state, environment files and signing material. Signing keys and passwords must remain in protected GitHub Actions Secrets and must never be committed.

## Deletion decisions

- **No source files deleted:** every app module has a runtime/build reference.
- **No tests deleted:** the workflow executes the entire test glob; tests protect current features and regressions.
- **No required assets deleted:** both icon variants and the bundled font are consumed by app/build logic.
- **No package files deleted:** manifest and lockfile are required for deterministic CI installation.
- **Historical technical audit retained:** moved to `docs/archive/TECHNICAL_AUDIT_2026-12-11.md` to preserve its dated evidence without presenting it as current.
- **No build output or secret was found in the tracked tree.**

## Branch retention

- `main` is the sole canonical development baseline.
- `archive/main-before-promotion-2026-12-19` is intentionally retained as a recovery point.
- Historical feature branches are not part of the active source structure. They are left intact in this pass because the available GitHub connection does not expose a branch-delete action; no destructive ref rewrite was attempted.
- The old feature branch containing the merged PR work is historical only. New work must branch from current `main`.

## Validation evidence and limits

- The accepted CI run #368 completed successfully, including the JavaScript regression step, Android build and artifact upload.
- The user accepted the remaining landscape and light-theme icon checks on device.
- This audit is a tracked-tree/reference/build-configuration review. It does not claim a new Android build was run after documentation-only audit updates, nor does it claim that untracked local files on a developer machine were inspected.

## Future maintenance rules

1. Keep source files at the root while the current HTML and CI workflow use root-relative paths; move them only with coordinated runtime, build and test updates.
2. Keep one canonical build workflow and one lockfile source of truth.
3. Add every new source module to the HTML loader, CI copy list and relevant tests as one change.
4. Delete a file only after reference search, runtime/build/test review and a passing regression build.
5. Start all future feature work from the latest `main`; preserve the v0.1.368 baseline.
