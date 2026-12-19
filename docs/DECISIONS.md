# Current decisions — 2026-12-19

- In-app icon: use `icon.svg` for dark/pure-black appearance and `icon-light.svg` for light/pure-white appearance. The prism geometry and colors are identical; only the canvas changes.
- Android launcher: keep one canonical `icon.svg` identity across system themes. The launcher icon is generated during CI and is not dynamically changed with the in-app theme.
- Scientific landscape: use a viewport-bounded two-column grid; the screen occupies the first column and scientific/numeric key matrices occupy the second, with 4 and 5 rows respectively.
- Repository cleanup: do not delete source, native integrations, tests, fonts or CALC-specific docs. Generated outputs and secrets are excluded through `.gitignore`.
- Build efficiency: cache npm packages and fetched font inputs; retain tests, security audit, stable signing and Android packaging checks.

---

# Architecture and Product Decisions

## 2026-12-11 — Primary repository
**Decision:** Use `CALC-2-Claude` as the primary development baseline.

**Reason:** It has the broadest inspectable scientific calculator and converter implementation among the three reviewed repositories. `KIMI-CALC` remains a reference for capabilities worth porting; `CALC` is a legacy candidate.

**Safety:** Do not delete or overwrite the other repositories until feature parity, APK verification, and a final consolidation review are complete.

## 2026-12-11 — Smart Tools direction
**Decision:** Add an offline-first Smart Tools workspace as a separate app mode.

**Initial scope:** Percentages, increase/decrease, discounts, tax, profit and margin, target-margin pricing, installment estimates, and date duration.

**Reason:** These solve common everyday and small-business calculations while keeping the standard and scientific calculator uncluttered.

**Constraints:** Show formulas and assumptions. Installment results are estimates, not bank offers. Do not add live exchange rates until a reliable provider, timestamp, and stale/offline behavior are defined.

## 2026-12-11 — Expression engine
**Decision:** Replace the permissive inline parser with a standalone, strict expression engine and regression tests.

**Reason:** The prior parser could accept malformed parentheses and had incomplete relative-percentage behavior. The new parser validates syntax and defines precedence explicitly.

## 2026-12-11 — Change isolation
**Decision:** Develop on `feature/smart-tools-foundation`; keep `main` unchanged until regression tests and Android packaging are verified.

**Reason:** The existing app is functional and should remain recoverable while the foundation is stabilized.


## 2026-12-19 — Landscape and light-brand correction
- Scientific landscape now uses a strict viewport-filling two-column grid: display on the left; scientific functions and numeric keypad in independent, explicitly sized grids on the right. All 4 scientific rows and 5 primary-key rows stretch within the available height, including short landscape viewports.
- The in-app CALC brand mark now selects a light-canvas SVG in light/pure-white appearances and the original dark-canvas SVG in dark/pure-black appearances. Prism gradients, geometry and lime detail remain identical. Android launcher remains one stable cross-theme icon; it is generated from the canonical dark-canvas source.
- Build workflow now caches npm and downloaded font assets, packages both in-app icon variants, and verifies Android launcher icon resources across density buckets after generation.
- Repository hygiene review: all tracked source, native plugins, tests, fonts and documentation are CALC-specific and referenced by build/runtime/tests. No unrelated or generated files were found to delete; generated Android/www/assets/build outputs remain ignored and untracked.
- Added landscape geometry and theme-icon regression coverage. CI/device validation pending.
