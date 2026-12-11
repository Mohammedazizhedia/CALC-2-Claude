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
