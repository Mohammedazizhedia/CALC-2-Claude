# CALC — Future Proposals

> Status: deferred backlog. None of the items below is part of the closed CALC v0.1.368 baseline. Work starts only when the user reopens the project and selects a scope.

## Purpose
Preserve the next-stage ideas in one place without reopening the completed release roadmap. The current stable app remains usable as-is; future work should be delivered in small, independently testable releases.

## Suggested order

### F1 — Core optimization and reliability
- Unify the calculation pipeline so standard, scientific, graphing and smart tools share consistent parsing and numeric behavior.
- Review decimal precision, rounding policy, large integer handling (BigInt where appropriate), locale-aware number input/output and edge cases.
- Optimize startup time, memory use, rendering and repeated calculations; introduce caching or workers only where profiling proves they help.
- Add broader property-based/regression tests for precision, overflow, invalid expressions and locale/RTL behavior.

**Exit criteria:** documented numeric rules, no regressions in existing calculations, measured performance improvement, complete offline behavior.

### F2 — Financial intelligence
- Interest and compound-interest calculators.
- Loan, repayment and amortization schedules with clear assumptions.
- Savings goals and periodic contributions.
- Inflation and purchasing-power comparisons.
- Installments, break-even analysis, profit, margin and pricing scenarios.
- Side-by-side scenario comparison and exportable summaries.

**Exit criteria:** transparent formulas and assumptions, boundary tests, clear distinction between estimates and financial advice.

### F3 — Engineering and mathematics toolkit
- Area, paint, tiles, concrete and material quantity estimators.
- Engineering and scientific unit conversions.
- Angles, equations, matrices and complex numbers.
- Statistics and probability tools.
- Numerical differentiation and integration.
- Number-base conversion and advanced numeric utilities.

**Exit criteria:** formulas documented, unit consistency verified, precision and range tests added, results understandable to non-specialists.

### F4 — Time and productivity
- Work-hour and overtime calculations.
- Date intervals, age and duration tools.
- Shift schedules and recurring time plans.
- Time-zone comparisons and conversion.

**Exit criteria:** daylight-saving/time-zone edge cases and calendar boundaries tested where relevant; offline-first operation retained where possible.

### F5 — Smart input and learning aids
- Natural/smart input that recognizes common calculation phrasing.
- Optional step-by-step solution explanations.
- Searchable formula/reference library.
- Reusable saved inputs, favorites and templates.
- Scenario comparison, calculation notes and history improvements.

**Exit criteria:** normal keypad input remains fast and predictable; smart interpretation is optional and never silently changes a calculation.

### F6 — Export, sharing and personal workflow
- Export selected calculations and summaries to PDF/CSV.
- Share formatted calculations and formulas.
- Import/export user templates and preferences with explicit user control.
- Optional local backup/restore with integrity checks.

**Exit criteria:** user data remains local by default; export formats are validated; backup restore is tested before any migration.

### F7 — Health and fitness calculators (optional)
- BMR/TDEE and macro estimates with transparent assumptions.
- Activity and goal calculators.

**Guardrails:** informational estimates only, no diagnosis or treatment claims; clearly communicate uncertainty and encourage qualified professional guidance for medical decisions.

## Delivery rules for future work
1. Start from the latest main and read PROJECT_STATE.md before changing code.
2. Create a focused feature branch for the selected proposal; do not reopen the closed release branch.
3. Agree on scope and acceptance criteria before implementation.
4. Keep core calculator behavior offline-first and avoid unnecessary permissions, analytics or services.
5. Add tests alongside each feature; run the complete regression suite and Android build.
6. Update CHANGELOG.md, PROJECT_STATE.md and this file when work starts or closes.
7. Preserve application ID, package identity and stable signing credentials unless the user explicitly approves a migration.
8. Do not create an APK unless it is needed for validation or requested.

## Current status
- CALC v0.1.368: closed baseline.
- Future proposals: recorded, not started.
- Next step when returning: choose one F-track and define a bounded release.
