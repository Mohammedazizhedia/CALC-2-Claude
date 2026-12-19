# CALC — Project State

**Status:** CLOSED — stable baseline accepted  
**Baseline:** v0.1.368  
**Primary repository:** https://github.com/Mohammedazizhedia/CALC-2-Claude  
**Primary branch:** main  
**Merged work:** PR #2 — https://github.com/Mohammedazizhedia/CALC-2-Claude/pull/2  
**Verified CI:** #368 — https://github.com/Mohammedazizhedia/CALC-2-Claude/actions/runs/50500973819  
**Merged baseline commit:** 8af8a77eb080ce9e350e63ee5d559133b7a9b356

## Accepted baseline
- User confirmed the final device checks: scientific landscape layout and light-theme brand icon are accepted.
- Portrait and landscape calculator layouts are included.
- The in-app icon switches between dark and light canvas variants while preserving the same prism artwork.
- Android launcher artwork is generated from canonical icon.svg; generated density resources are checked during CI.
- Standard/scientific calculation, graphing, conversion, Smart Tools, history, voice/TTS, haptics and Quick Settings integrations remain part of the source baseline.
- The app remains Arabic-first, bilingual, RTL/LTR capable and offline-first for core calculations.

## Verification evidence
- CI run #368 completed successfully.
- JavaScript regression suite passed.
- Android debug build completed successfully.
- Launcher icon resource validation passed.
- APK artifact: CALC-v0.1.368-debug, artifact ID 17315171668.
- User confirmed the final device checks. This is user acceptance, not a claim of independent laboratory/device-matrix certification.

## Identity and continuity safeguards
- Android application ID: com.mohammed.calculator.
- Preserve the existing signing identity stored in GitHub Actions Secrets. Never rotate or replace it without explicit approval and a migration plan.
- Keep main as the stable source of truth.
- The feature branch and PR are historical implementation context; new work must branch from current main.
- No unrelated tracked files or generated build outputs were identified in the repository tree. Source engines, native Android plugins, fonts, tests and CALC documentation are required project files.
- Generated android/, www/, assets/, dependencies and signing material are build-time/local outputs and remain excluded from Git.

## Reopening the project
This closure freezes the v0.1.368 scope; it does not prevent future changes. For new work:
1. Start from the latest main.
2. Read this file and FUTURE_ROADMAP.md.
3. Select one bounded feature track and define acceptance criteria.
4. Create a new feature branch and keep the accepted baseline intact.
5. Test, build and document the new release before merging.

## Current next action
None. The current release scope is closed. Future proposals are recorded separately in FUTURE_ROADMAP.md.


## Repository hygiene — final tracked-tree audit
- Reviewed the complete recursive `main` tree and cross-checked runtime script loading, Android copy steps, native integration copy, test glob, package manifest/lockfile and asset usage.
- No tracked file was proven unused; no source, test, asset, dependency manifest or required documentation was deleted.
- Preserved the dated foundation audit under `docs/archive/` and added a current audit plus documentation index.
- Confirmed generated Android/web/assets/dependency outputs and signing material remain excluded by `.gitignore`.
- Historical branches remain visible for recovery/traceability; `main` alone is canonical. The available GitHub integration did not expose a safe branch-delete action, so no branch refs were rewritten or force-deleted.
- See `docs/REPOSITORY_AUDIT.md` for the complete decisions and limits.
