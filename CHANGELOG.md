# Changelog

## Unreleased
- Established CALC-2-Claude as the primary baseline for consolidation.
- Created an isolated feature branch for the smart-tools foundation.
- Documented the baseline feature inventory and known parser/build risks.
- Added a separate offline Smart Tools calculation engine for percentages, discount, tax, profit/margin, installment estimates, and date arithmetic.
- Added automated regression tests and a CI test step before Android packaging.
- Integrated a new Smart Tools workspace into the app without replacing the standard, scientific, or converter modes.
- Replaced the permissive calculator expression parser with a strict parser that validates parentheses, malformed expressions, percentage semantics, and operator precedence.
