# CALC — Architecture and Product Decisions

## Stable baseline
- Repository: Mohammedazizhedia/CALC-2-Claude; canonical branch: main.
- Accepted baseline: v0.1.368, merged commit 8af8a77eb080ce9e350e63ee5d559133b7a9b356.
- Android application ID remains com.mohammed.calculator.
- Preserve the current Capacitor 8 / JavaScript / CSS / native Android Java architecture unless a measured requirement justifies change.
- Core calculation and conversion remain offline-first. Avoid incidental Google services, external analytics or backend dependencies.

## Visual and icon policy
- In-app mark: icon.svg for dark appearance and icon-light.svg for light appearance.
- The prism artwork, geometry and colors remain the same; only the canvas changes.
- Android launcher icon is generated from canonical icon.svg and remains a stable system identity across device themes.
- Scientific landscape uses a viewport-bounded two-column grid: display on the left, scientific and numeric keypads on the right, with four and five rows respectively.

## Build and security policy
- GitHub Actions is the canonical build path.
- Cache npm and downloaded font assets to reduce repeat setup.
- Keep signing material in protected GitHub Actions Secrets; never commit keystores or passwords.
- Preserve the existing signing identity and package ID unless an explicitly approved migration is planned.
- CI success, artifact availability and user device acceptance are recorded as distinct evidence.

## Repository hygiene
- Keep source engines, native plugins, required fonts/assets, tests and CALC-specific documentation.
- Do not commit generated Android/www/assets folders, dependency directories, APKs or local secrets.
- Delete tracked files only after confirming they are unused by runtime, build, tests and documentation.

## Future development
- The v0.1.368 scope is closed.
- New features start from current main in a new branch with a bounded scope and acceptance criteria.
- Deferred ideas are recorded in FUTURE_ROADMAP.md.
